// Runs on the home PC. Takes requests from the Worker (through a Cloudflare Tunnel)
// and generates one sound at a time with audio.cpp. Prompts are never logged.
import { execFile } from "node:child_process";
import { randomUUID, timingSafeEqual } from "node:crypto";
import { readFile, rm } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";

const { SFX_KEY, SFX_CLI, SFX_MODEL, SFX_PORT = "8788" } = process.env;
if (!SFX_KEY || SFX_KEY.length < 32 || !SFX_CLI || !SFX_MODEL) {
  console.error("Set SFX_KEY (32+ characters), SFX_CLI and SFX_MODEL.");
  process.exit(1);
}

const MAX_SECONDS = 8;
// seconds: roughly how long this PC takes for an 8 second clip
const MODES = {
  fast: { seconds: 6, args: [] },
  detailed: { seconds: 25, args: ["--num-inference-steps", "50"] },
  punchy: { seconds: 38, args: ["--num-inference-steps", "50", "--request-option", "guidance_scale=4"] },
};
// the Worker gives up after 95 seconds, so don't accept work that would take longer than this
const MAX_BACKLOG = 80;
let waiting = 0;
let backlog = 0;
let queue = Promise.resolve();

const send = (res, status, body) => {
  res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
  res.end(JSON.stringify(body));
};

const allowed = (header) => {
  const a = Buffer.from(String(header ?? ""));
  const b = Buffer.from(SFX_KEY);
  return a.length === b.length && timingSafeEqual(a, b);
};

async function readJson(req) {
  let body = "";
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 2000) throw new Error("too large");
  }
  return JSON.parse(body);
}

async function generate(prompt, seconds, mode) {
  const out = join(tmpdir(), `sfx-${randomUUID()}.wav`);
  // an argument array, no shell: the prompt can't become a command
  const args = [
    "--task", "gen", "--family", "stable_audio", "--model", SFX_MODEL,
    "--backend", "vulkan", "--threads", "8",
    "--text", prompt, "--duration-seconds", String(seconds), "--out", out,
    ...MODES[mode].args,
  ];
  try {
    await new Promise((resolve, reject) => {
      execFile(SFX_CLI, args, { timeout: 90_000, windowsHide: true, maxBuffer: 8 << 20 }, (error) =>
        error ? reject(error) : resolve(),
      );
    });
    return await readFile(out);
  } finally {
    await rm(out, { force: true });
  }
}

createServer(async (req, res) => {
  try {
    if (!allowed(req.headers["x-sfx-key"])) return send(res, 403, { error: "forbidden" });
    if (req.method === "GET" && req.url === "/health") return send(res, 200, { ok: true, waiting });
    if (req.method !== "POST" || req.url !== "/generate") return send(res, 404, { error: "not found" });

    const input = await readJson(req).catch(() => null);
    const prompt = typeof input?.prompt === "string" ? input.prompt.trim() : "";
    const seconds = input?.seconds;
    // printable English only, and nothing that reads as a command-line flag
    if (!/^[\x20-\x7e]{3,200}$/.test(prompt) || prompt.startsWith("-")) {
      return send(res, 400, { error: "Use 3 to 200 characters of plain English." });
    }
    if (!Number.isInteger(seconds) || seconds < 1 || seconds > MAX_SECONDS) {
      return send(res, 400, { error: `Length must be 1 to ${MAX_SECONDS} seconds.` });
    }
    const mode = input.mode ?? "fast";
    if (!Object.hasOwn(MODES, mode)) return send(res, 400, { error: "Unknown mode." });
    const cost = MODES[mode].seconds;
    if (backlog + cost > MAX_BACKLOG) return send(res, 429, { error: "The queue is full. Try again in a minute." });

    waiting++;
    backlog += cost;
    const job = queue.then(async () => (res.destroyed ? null : generate(prompt, seconds, mode)));
    queue = job.catch(() => {});
    try {
      const started = Date.now();
      const wav = await job;
      if (!wav) return;
      console.log(`generated ${seconds}s ${mode} in ${((Date.now() - started) / 1000).toFixed(1)}s`);
      res.writeHead(200, { "Content-Type": "audio/wav", "Content-Length": wav.length, "Cache-Control": "no-store" });
      res.end(wav);
    } finally {
      waiting--;
      backlog -= cost;
    }
  } catch (error) {
    console.error("generation failed:", error.code ?? error.signal ?? "unknown");
    if (!res.headersSent) send(res, 500, { error: "Generation failed." });
  }
}).listen(Number(SFX_PORT), "127.0.0.1", () => console.log(`sfx gateway on 127.0.0.1:${SFX_PORT}`));
