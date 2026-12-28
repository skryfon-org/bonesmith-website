# Bonesmith website

Marketing and documentation site for [Bonesmith](https://github.com/skryfon-org/bonesmith) (`npm create bonesmith`).
React 19, Vite, Tailwind v4, prerendered to static HTML.

```sh
npm install
npm run dev      # local dev server
npm run build    # tsc, client build, SSR build, prerender every route into dist/
npm run lint
```

- Content lives in `src/docs/pages.tsx` (docs), `src/lib/faq.ts`, and `src/pages/`.
- Site constants (repo, version, URL) are in `src/lib/site.ts`; update `VERSION`, and add an entry to `src/pages/Changelog.tsx`, for each Bonesmith release.
- `.github/workflows/pages.yml` deploys to GitHub Pages at the domain in `public/CNAME`. To change the domain, update that file and the URL in `src/lib/site.ts`, `scripts/prerender.mjs` and `index.html`.
