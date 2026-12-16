# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository layout

"Through the Prompt" is a content site on AI and software engineering. The repository holds independent npm projects; there is no root `package.json`, so run commands from inside each folder.

- `website/` — the Astro 7 + MDX + Tailwind v4 static site, deployed to GitHub Pages at `through-the-prompt.github.io` (the repository is `Through-the-Prompt/through-the-prompt.github.io`, so the site is served at the domain root). See `website/CLAUDE.md` for commands and architecture.
- `design/` — design tokens built with Style Dictionary 5 from a TypeScript build script; the website consumes them.

## Deploy

`.github/workflows/deploy.yml` runs on every push to `main` (or by hand): `npm ci` in `design/` and `website/`, `npm run build` in `website/` (which builds the tokens first), then publishes `website/dist` to GitHub Pages. Pages must be set to "GitHub Actions" as its source in the repository settings. The repository root is this folder, so both projects are checked out together and `file:../design` resolves.

## design/

- `npm run build` — cleans and regenerates `dist/` (via `tsx src/build.ts`)
- `npm run typecheck` — `tsc --noEmit`

Tokens are DTCG-format JSON (`$value` / `$type`). `tokens/base/` holds primitives (palette, typography, spacing); `tokens/themes/<theme>.json` holds semantic tokens that reference base tokens, e.g. `{color.neutral.950}`. `src/build.ts` runs one Style Dictionary instance for the base tokens and one per theme. Theme runs `include` the base tokens so references resolve, and the `isSource` filter writes out only the theme's own tokens. CSS variables are prefixed `--ttp-` so they can't collide with Tailwind's `--color-*` namespace. Output goes to `dist/css/{base,light,dark}.css` (light on `:root`, dark on `:root[data-theme="dark"]`, the same selector the website's theme toggle sets) and to `dist/ts/*.js` with `.d.ts` declarations. To add a theme, add its JSON file and its selector to the `themes` map in `src/build.ts`.

The package is published locally as `@through-the-prompt/design` (`exports`: `./css/*` → `dist/css/*`, `./tokens/*` → `dist/ts/*`). The website depends on it via `file:../design` and builds it before `dev`/`build`, so token changes reach the site without copying values.
