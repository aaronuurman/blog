# Aaron Uurman's personal website

It's a website mainly focused to make notes, share tips and give an overview who I'm.
I usually experience with new tech on this site and write some blog posts - so it will probably be endless ongoing project.

## Local development

Use Node.js 24 (see `.node-version`) and npm.

```sh
npm ci
npm run dev      # http://localhost:9988
npm run check    # Astro and TypeScript diagnostics
npm run build    # Static HTML and assets in dist/
npm run preview  # Serve the production build locally
```

## Quality checks

Run `npm run ci` after `npm ci` to reproduce the pull request checks locally.
GitHub Actions also runs these checks on pushes to `master`.

- `npm run check` checks Astro templates and TypeScript.
- `npm run check:format` checks formatting. Use `npm run format` to fix it.
- `npm run check:spelling` checks the README and Markdown content, excluding code examples. Add verified names and technical terms to `cspell.json`.
- `npm run build` generates the production site.
- `npm run check:links` checks the generated HTML in `dist/` for broken internal links, fragments and assets. External sites are skipped.

## Writing posts

Create `src/posts/<slug>/index.md` and put its cover image in the same folder.
Astro generates `/<slug>/`, the homepage and tag listings at build time.

```markdown
---
title: My post
date: 2026-01-15
image: ./cover.jpg
tags: [linux, cli]
published: true
---

Write the post in Markdown here.
```

Set `published: false` to exclude a post from the build. See `src/content.config.ts`
for optional credits and resources. Existing PlantUML diagrams use local SVGs;
regenerate them from the adjacent `.puml` files with `plantuml -tsvg -nometadata diagram.puml` after editing.

Other Markdown pages live in `src/pages/` and use `src/layouts/Page.astro`.

## Deployment

Netlify builds and publishes `dist/` using `netlify.toml`. Set `PUBLIC_DISQUS_NAME`
to the Disqus shortname to enable comments. The existing `GATSBY_DISQUS_NAME`
setting is also supported. The contact form uses Netlify Forms.

#### Build status:

[![Netlify Status](https://api.netlify.com/api/v1/badges/99967961-8a55-4c06-895e-2a7e6768fd22/deploy-status)](https://app.netlify.com/sites/aaronuurman/deploys)
