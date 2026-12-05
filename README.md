# isaiahboyd.xyz

My name and my live Discord profile, from [Lanyard](https://github.com/Phineas/lanyard). Next.js (static
export), React and TypeScript.

## Develop

```sh
npm install
npm run dev
```

`npm run build` writes the site to `out/` and `npm run typecheck` checks types.
`npm run preview` builds and serves it through the Worker.

## Also in this repo

Learn AI is written in `public/learnai/index.md` and `pro.md`. A line that starts with a bare URL becomes
a link preview card. After adding a link, run `npm run learnai -- --embeds` to save its preview to
`embeds.json`, then commit that file.

The home page background is a Unity web build of an animated night meadow, framed from `public/meadow/`
(`components/meadow-background.tsx`). To update it, rebuild it in the Unity project and replace the files in
`public/meadow/Build/`. Visitors without WebGL 2 see `poster.jpg` instead.

`public/taco/` holds the Taco BOMBs pages. `worker.js` runs the visitor counter, the benchmarks API and
the learnai subdomain.

## Deploy

Cloudflare Workers Builds deploys pushes to `main`. `wrangler.jsonc` runs
`npm run build` and uploads `out/`. To deploy by hand: `npm run deploy`.
