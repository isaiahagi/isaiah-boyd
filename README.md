# isaiahboyd.xyz

Portfolio and resume: showcase, projects, agent skills and contact, on top of an animated night meadow.
Next.js (static export), React and TypeScript, with plain CSS.

## Edit the content

Everything shown on the site (projects, skills, showcase pieces, experience, stack) is in `lib/content.ts`.
Showcase images are in `public/showcase/`.

## Develop

```sh
npm install
npm run dev
```

`npm run build` writes the site to `out/` and `npm run typecheck` checks types.
`npm run preview` builds and serves it through the Worker. Restart it after another build.

## The meadow

The background is a Unity web build, framed from `public/meadow/` (`components/meadow-background.tsx`). It sits in
the root layout so it keeps running between pages. To update it, rebuild it in the Unity project and replace the
files in `public/meadow/Build/`. Visitors without WebGL 2 see `poster.jpg` instead.

## Also in this repo

Learn AI is written in `public/learnai/index.md` and `pro.md`. A line that starts with a bare URL becomes
a link preview card. After adding a link, run `npm run learnai -- --embeds` to save its preview to
`embeds.json`, then commit that file.

`public/taco/` holds the Taco BOMBs pages. `worker.js` runs the visitor counter, the benchmarks API and
the learnai subdomain.

## Deploy

Cloudflare Workers Builds deploys pushes to `main`. `wrangler.jsonc` runs `npm run build` and uploads `out/`.
To deploy by hand: `npx wrangler deploy`. (`scripts/fix-export.mjs` makes builds made on Windows match.)
