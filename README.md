# CAISS website

[Website](https://simulamet.github.io/caiss-website/) · [Centre at Simula](https://www.simula.no/research/research-centres/caiss-centre-ai-security-and-safety)

Astro 7, TypeScript, Tailwind CSS, MDX and Svelte. The archive chart loads Observable Plot on demand. Pagefind indexes the generated HTML during the production build.

## Development

Use Node 24 and pnpm 11.25.0. Run `pnpm install --frozen-lockfile` and `pnpm dev`. Use `pnpm build && pnpm preview` to test full-text search on the production build.

## Editing

- Add Markdown profiles in src/content/people. The filename is the Simula profile slug. An optional alias matches an alternative author name.
- Add MDX papers in src/content/publications. Copy the fields from an existing entry, quote the ISO date, and list authors in publication order. Use the Moltbook paper as a template for interactive figures. Only accept MDX from trusted contributors because it can execute code.
- Source reports are listed in the [CAISS catalogue](https://www.simula.no/research/research-centres/caiss-centre-ai-security-and-safety/caiss-reports). The activity chart uses the [published archive counts](https://arxiv.org/abs/2605.13860). Profiles link to the original Simula directory.
- Edit navigation and metadata in src/layouts/Site.astro and styles in src/style.css.

## Publishing from main

Use Settings → Pages → Deploy from a branch → main → / (root). Run `pnpm publishable` before committing edits and include the generated root files in the same commit. This replaces the generated directories listed in scripts/stage.mjs. Keep manually authored pages under src. The .nojekyll file disables Jekyll. For a domain change, update site and base in astro.config.mjs and rebuild.

The self-hosted Geist and Source Serif 4 fonts use the SIL Open Font License. See public/fonts for notices.
