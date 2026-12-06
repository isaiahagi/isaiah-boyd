import { DurableObject } from "cloudflare:workers";

const HOUR = 60 * 60 * 1000;

// Counts unique visitors. Only salted hashes of IP addresses are stored, never the addresses.
export class VisitorCounter extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.storage.sql.exec("CREATE TABLE IF NOT EXISTS visitors (id TEXT PRIMARY KEY)");
    ctx.blockConcurrencyWhile(async () => {
      this.salt = await ctx.storage.get("salt");
      if (!this.salt) {
        this.salt = crypto.randomUUID();
        await ctx.storage.put("salt", this.salt);
      }
    });
  }

  count() {
    return this.ctx.storage.sql.exec("SELECT COUNT(*) AS n FROM visitors").one().n;
  }

  async add(ip) {
    const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(this.salt + ip));
    const id = [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
    this.ctx.storage.sql.exec("INSERT OR IGNORE INTO visitors (id) VALUES (?)", id);
    return this.count();
  }
}

// Keeps one shared copy of the Artificial Analysis data. The free API allows 100 requests a day,
// so it refreshes every 6 hours at most, and waits an hour after a failed try.
export class Benchmarks extends DurableObject {
  async get() {
    const saved = await this.ctx.storage.get(["data", "triedAt"]);
    const data = saved.get("data");
    const now = Date.now();
    const fresh = data && now - data.updated < 6 * HOUR;
    if (fresh || !this.env.AA_API_KEY || now - (saved.get("triedAt") || 0) < HOUR) return data || null;

    await this.ctx.storage.put("triedAt", now);
    try {
      const models = [];
      for (let page = 1, more = true; more && page <= 10; page++) {
        const res = await fetch(`https://artificialanalysis.ai/api/v2/language/models/free?page=${page}`, {
          headers: { "x-api-key": this.env.AA_API_KEY },
        });
        if (!res.ok) throw new Error(`Artificial Analysis returned ${res.status}`);
        const body = await res.json();
        models.push(...body.data.map((m) => ({
          name: m.name,
          creator: m.model_creator?.name ?? "",
          intelligence: m.evaluations?.artificial_analysis_intelligence_index ?? null,
          speed: m.performance_v3?.mean_output_tokens_per_second ?? null,
          input: m.pricing?.price_1m_input_tokens ?? null,
          output: m.pricing?.price_1m_output_tokens ?? null,
        })));
        more = body.pagination?.has_more;
      }
      const next = { updated: now, models };
      await this.ctx.storage.put("data", next);
      return next;
    } catch (error) {
      console.error(error);
      return data || null;
    }
  }
}

// GET reads the total, POST records this visitor and returns the total.
async function visitors(request, env, url) {
  const counter = env.VISITORS.get(env.VISITORS.idFromName("learnai"));
  let count;

  if (request.method === "GET") {
    count = await counter.count();
  } else if (request.method === "POST") {
    // only the page itself may record a visit
    if (request.headers.get("Origin") !== url.origin) return new Response(null, { status: 403 });
    const ip = request.headers.get("CF-Connecting-IP");
    const bot = /bot|crawl|spider|preview|headless/i.test(request.headers.get("User-Agent") || "");
    count = ip && !bot ? await counter.add(ip) : await counter.count();
  } else {
    return new Response(null, { status: 405, headers: { Allow: "GET, POST" } });
  }

  return Response.json({ count }, { headers: { "Cache-Control": "no-store" } });
}

const SFX_HOST = "sfx.isaiahboyd.xyz";

const noStore = (body, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

// Forwards to the gateway on the home PC (scripts/sfx-gateway.mjs), which does the generating.
function gateway(env, path, init = {}, timeout = 95_000) {
  return fetch(env.SFX_ORIGIN + path, {
    ...init,
    headers: { ...init.headers, "x-sfx-key": env.SFX_KEY },
    signal: AbortSignal.timeout(timeout),
  });
}

async function sfx(request, env, url) {
  const ready = env.SFX_ORIGIN && env.SFX_KEY;

  if (url.pathname === "/api/status" && request.method === "GET") {
    const online = ready && (await gateway(env, "/health", {}, 6000).then((r) => r.ok, () => false));
    return noStore({ online: Boolean(online) });
  }
  if (url.pathname !== "/api/generate") return noStore({ error: "Not found." }, 404);
  if (request.method !== "POST") return new Response(null, { status: 405, headers: { Allow: "POST" } });
  // only the page itself may ask for sounds
  if (request.headers.get("Origin") !== url.origin) return noStore({ error: "Forbidden." }, 403);
  if (Number(request.headers.get("Content-Length")) > 2000) return noStore({ error: "Request too large." }, 413);

  const { success } = await env.SFX_LIMIT.limit({ key: request.headers.get("CF-Connecting-IP") || "unknown" });
  if (!success) return noStore({ error: "Slow down: a few sounds per minute." }, 429);

  const offline = () => noStore({ error: "The generator is offline right now." }, 503);
  if (!ready) return offline();
  try {
    const res = await gateway(env, "/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: await request.text(),
    });
    const type = res.headers.get("Content-Type") || "";
    if (res.ok && type.startsWith("audio/")) {
      return new Response(res.body, { headers: { "Content-Type": type, "Cache-Control": "no-store" } });
    }
    // pass the gateway's own messages through, but not Cloudflare's error pages
    return type.startsWith("application/json") && res.status !== 403 ? new Response(res.body, res) : offline();
  } catch (error) {
    console.error(error);
    return offline();
  }
}

// Serves a folder of the site as the root of its own subdomain.
async function folder(request, env, url, prefix) {
  url.pathname = prefix + url.pathname;
  const response = await env.ASSETS.fetch(new Request(url, request));

  // redirects point inside the folder, which the subdomain adds by itself
  const location = response.headers.get("Location");
  if (!location?.startsWith(prefix + "/")) return response;
  const fixed = new Response(response.body, response);
  fixed.headers.set("Location", location.slice(prefix.length));
  return fixed;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/visitors") {
      return visitors(request, env, url);
    }

    if (url.pathname === "/api/benchmarks") {
      if (request.method !== "GET") return new Response(null, { status: 405, headers: { Allow: "GET" } });
      const data = await env.BENCHMARKS.get(env.BENCHMARKS.idFromName("artificial-analysis")).get();
      if (!data) return Response.json({ error: "unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
      return Response.json(data, { headers: { "Cache-Control": "public, max-age=900" } });
    }

    if (url.hostname === SFX_HOST) {
      return url.pathname.startsWith("/api/") ? sfx(request, env, url) : folder(request, env, url, "/sfx");
    }

    if (url.hostname === "learnai.isaiahboyd.xyz") return folder(request, env, url, "/learnai");

    return env.ASSETS.fetch(request);
  }
};
