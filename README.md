# isaiahboyd.xyz

One-page portfolio in `#95608a` and black: the hero GIF, a player with every piece of work under it, and an about section.
Next.js (static export), React and TypeScript, with one plain CSS file.

- `app/page.tsx`: the page. The hero GIF is `public/img/mewtwo.webp`; CSS recolors it.
- `components/work.tsx`: the player and thumbnails, also served alone at `/showcase`.
- `components/dock.tsx`: the menu at the top of the page.
- `components/scroll.tsx`: eased wheel, keyboard and section-link scrolling, and the dashed scroll indicator.

## Edit the content

Everything shown on the site (about text, experience, stack, contacts, 3D work) is in
`lib/content.ts`. Clips and posters are in `public/work/`, thumbnails (400x225) in `public/work/thumbs/`, stills in
`public/showcase/`.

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
