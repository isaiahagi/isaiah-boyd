# isaiahboyd.xyz

Personal homepage in the academic-profile layout (floating nav, profile on the left, sections on the right), in deep blue
with text set straight on a looping rain video. Next.js (static export), React and TypeScript, with one plain CSS file.

- `components/background.tsx`: the video. Web encodes are in `public/video/`
  (Cloudflare assets must be under 25 MiB each).
- `components/scroll.tsx`: eased wheel, keyboard and section-link scrolling, and the dashed scroll indicator.
- `components/avatar.tsx`: the live Discord avatar and decoration through Lanyard, with `public/img/profile.png` as fallback.
  The Discord account has to stay in the Lanyard server.

## Edit the content

Everything shown on the site (about text, experience, publications, game development, languages, contacts, 3D work) is in
`lib/content.ts`. Gallery images are in `public/showcase/`.

## Develop

```sh
npm install
npm run dev
```

`npm run build` writes the site to `out/` and `npm run typecheck` checks types.
`npm run preview` builds and serves it through the Worker. Restart it after another build.

## Also in this repo

Learn AI is written in `public/learnai/index.md` and `pro.md`. A line that starts with a bare URL becomes
a link preview card. After adding a link, run `npm run learnai -- --embeds` to save its preview to
`embeds.json`, then commit that file.

`public/taco/` holds the Taco BOMBs pages and `public/sfx/` the whiplash sound tester. `worker.js` runs the
visitor counter, the benchmarks API and the learnai and sfx subdomains.

## Deploy

Cloudflare Workers Builds deploys pushes to `main`. `wrangler.jsonc` runs `npm run build` and uploads `out/`.
To deploy by hand: `npx wrangler deploy`. (`scripts/fix-export.mjs` makes builds made on Windows match.)
