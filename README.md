# isaiahboyd.xyz

Personal research homepage in the academic-profile layout (top bar, photo and links on the left, bulleted sections on the right): about, research interests, research papers, selected projects,
other work and contact. Geist type, pure white or pure black, and a light/dark toggle that remembers the choice
(localStorage, applied before first paint by the script in `app/layout.tsx`).
Next.js (static export), React and TypeScript, with one plain CSS file. The only client-side scripts are the theme
toggle and the live GitHub star and fork counter.

## Edit the content

Everything shown on the site (about text, interests, papers, projects, tools, experience, 3D work) is in
`lib/content.ts`. Star and fork numbers there are snapshots shown until GitHub answers; refresh them when you edit.
Papers link to `isaiahagi/cpu/papers` on GitHub. Gallery images are in `public/showcase/`; the profile photo is `public/img/profile.png`.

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
