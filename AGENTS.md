# AGENTS.md

## Project

This repository contains Aaron Uurman's personal blog, built with Astro and Markdown content.

## Commands

- `npm ci` — install dependencies from the lockfile.
- `npm run dev` — start the local Astro development server.
- `npm run check` — run Astro and TypeScript checks.
- `npm run ci` — run the full validation suite and production build.
- `npm run build` — generate the static site in `dist/`.
- `npm run preview` — preview the generated site locally.
- `npm run preview:cloudflare` — build and preview with Wrangler.
- `npm run deploy` — build and deploy static assets to Cloudflare Workers.

Use the Node.js version in `.node-version`.

## Conventions

- Keep the site statically generated unless a requirement clearly needs server-side rendering.
- Put blog content in `src/posts/` and follow the established frontmatter style.
- Keep Astro, TypeScript, and Markdown formatting consistent with the surrounding files.
- Prefer small, focused changes. Do not edit generated `dist/` output.
- Run relevant checks and a production build before proposing changes.

## Deployment

The site is deployed as Cloudflare Workers Static Assets. Wrangler configuration lives in `wrangler.jsonc`; generated files are served from `dist/`.

Do not deploy or change DNS without explicit approval. Do not commit credentials, `.dev.vars`, or `.wrangler/` files.
