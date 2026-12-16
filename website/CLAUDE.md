# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

"Through the Prompt" — a static content site (articles, videos, lab experiments, projects) on AI and software engineering. Built with Astro 7, MDX, Tailwind CSS v4 (via `@tailwindcss/vite`) and `@astrojs/sitemap`. Requires Node >= 22.23.4 (Astro refuses to run on older versions).

## Commands

Run from this `website/` directory:

- `npm run dev` — dev server at `localhost:4321`. Per `AGENTS.md`, start it in background mode: `npx astro dev --background`, then manage it with `astro dev stop | status | logs`. That bypasses the `predev` hook, so run `npm run tokens` first if the design tokens changed.
- `npm run build` — production build to `dist/`. The `prebuild` hook first builds the design tokens in `../design`, so that folder needs its own `npm install`.
- `npm run tokens` — rebuild only the design tokens
- `npm run preview` — serve the built site
- `npx astro check` — type-check `.astro` files (needs `@astrojs/check`, which isn't installed yet). There's no lint or test setup; `npm run build` validates content against the collection schemas.

## Architecture

**Content collections** (`src/content.config.ts`): four collections — `articles`, `videos`, `experiments`, `projects` — each loaded with `glob()` from `src/content/<name>/**/*.{md,mdx}` and validated by a Zod schema. Frontmatter must match the schema or the build fails. Things to know:
- `articles` and `videos` restrict `topics` to the enum `artificial-intelligence | engineering | perspectives`, and each has its own `format` enum. `experiments`/`projects` take free-form `topics` and have a `status` enum.
- Every collection has `draft` (pages filter with `!data.draft`) and `featured`.
- Every collection takes an optional `cover` (`src`, required `alt`, optional `credit` with `name` and `url`). An Unsplash `images.unsplash.com` URL is cropped, resized and converted by Unsplash's CDN through `lib/cover.ts`, which also makes the 1200×630 share image and adds Unsplash's referral parameters to credit links; the photo is not stored in the repo. Articles and Lab pages show it with `components/CoverHero.astro` (photo on top, title block on a blurred panel over it); video pages use it as the player's poster, and a real video then loads only when the reader presses play.
- Detail pages end with `components/NextUp.astro`, fed by `getNext()` in `lib/content.ts`: the next older story (or Lab entry), wrapping round, skipping items already under Related when it can.
- `related: string[]` holds entry IDs (the file name without extension) from *any* collection, resolved with `getRelated()` (see below).

**Series**: a series is a file in `src/content/series/<id>.md` (`title`, `description`, optional `plannedParts` and `cover`). An article joins it with `series: { id, part }` in its frontmatter. Each part then shows "Part N of M" under its byline, the list of parts at the end (`components/SeriesNav.astro`, which counts unpublished parts instead of naming them), and "Up next" points to the next published part. `/series/<id>/` is the overview, built once at least one part is published. `getSeries()` in `lib/content.ts` returns a series and its visible parts. Its companion code lives in a separate repository, `local-rag-chatbot`, with a `part-N` tag per part.

**Drafts**: `draft: true` keeps a piece off the published site, but `npm run dev` shows it (`isVisible()` in `lib/content.ts`), with a "Draft" marker on the article and in the series list, so you can write and preview it. The series "Building a RAG chatbot with local AI" has eight draft parts with outlines as notes.

**Diagrams**: write a fenced ` ```mermaid ` block in any `.md` or `.mdx` file. `astro-mermaid` (first in `integrations` in `astro.config.mjs`, so it runs before Shiki) turns it into a diagram that Mermaid draws in the browser, with the `base` theme. Its colours come from the site's variables in the "Diagrams" section of `global.css`, so diagrams follow dark mode; in a flowchart, `class nodeId on` highlights a node in brand orange. Node labels can use `<b>`, `<small>` and `<br/>`.

**Copyable snippets in MDX** (`src/components/content/`): `Terminal`, `CodeBlock` and `Prompt`, each with a copy button (shared logic in `scripts/copy.ts`). The detail pages pass them to `<Content components={mdxComponents} />`, so MDX files use them without importing. Wrap a fenced block in `CodeBlock` and `Prompt` rather than passing multi-line text as a prop: MDX strips leading spaces from multi-line JSX attributes, and the fenced block keeps them (`lib/fenced.ts` reads it back).

~~~mdx
<Terminal command="npm install shiki" />
<Terminal title="Run a model" commands={["ollama pull llama3.2", "ollama run llama3.2"]} output="success" />

<CodeBlock title="agent.ts">
```ts
const agent = createAgent({ tools });
```
</CodeBlock>

<Prompt title="Code review" model="Claude Sonnet 5.5">
```text
Review this diff for {{language}}.
```
</Prompt>
~~~

Terminal copies only the commands (no `$`, no output). CodeBlock shows line numbers above five lines and never copies them. Prompt marks `{{placeholders}}` in ember and copies them as written. All code, fenced or not, uses the brand Shiki theme in `lib/code-theme.ts`, set in `astro.config.mjs`.

**SEO** (`src/lib/seo.ts`): `Layout` takes `type`, `published`, `modified`, `section`, `tags`, `image` and `jsonLd`, and renders Open Graph, `article:*` tags (articles only) and JSON-LD. Articles emit `BlogPosting` + `BreadcrumbList`; videos emit `VideoObject` only once `videoUrl` is a real YouTube link; the homepage emits `WebSite`. Lab entries emit `TechArticle` + `BreadcrumbList`; topic pages, Explore and the Lab index emit `CollectionPage` (an `ItemList` of their pieces) + `BreadcrumbList`. Every page except the 404 gets a canonical link and `max-image-preview:large`; the 404 passes `noindex`. The sitemap adds `lastmod` from each piece's frontmatter dates (see `astro.config.mjs`) and leaves out the 404. To verify Google Search Console with the HTML-tag method, put the tag's content value in `GOOGLE_SITE_VERIFICATION` in `lib/seo.ts`. Use `pageTitle()` for titles: it drops the "— Through the Prompt" suffix when the result would pass 60 characters. Set `updatedDate` in frontmatter when you revise a piece.

**Content helpers** (`src/lib/content.ts`): `getAllContent()` flattens every non-draft entry from all four collections into a `ContentItem` (type, title, date, topics, `kind`, `meta` such as reading time, duration or status, and `href`), newest first. `getStories(topic?)` returns only articles and videos, `pickFeatured()` returns the first `featured` item or else the newest, and `getRelated(ids)` resolves `related` frontmatter. Label maps (`topicLabels`, `formatLabels`, `statusLabels`) and URL builders also live here. Listing pages (home, Explore, topic pages, Lab) all build from these, so a new markdown file appears everywhere without editing pages. Build URLs with `item.href` or the helpers, never by hand.

**Routing** (`src/pages/`): topic landing pages (`engineering`, `artificial-intelligence`, `perspectives`), `explore`, `about`, `lab/index`, and dynamic detail routes `articles/[slug]`, `videos/[slug]`, `lab/experiments/[slug]` and `lab/projects/[slug]` using `getStaticPaths()` over the non-draft collection. The two lab detail pages share `styles/experiment.css`.

**Base path**: the site is served at the domain root (`base: "/"` in `astro.config.mjs`), because the repository is named `through-the-prompt.github.io`. Still build links as `` `${import.meta.env.BASE_URL}path/` `` (pages assign it to a `base` const), and never hard-code absolute paths, including for `public/` assets: a future base path then needs one config change. `public/robots.txt` now works, since it sits at the domain root.

**Fonts**: Archivo, IBM Plex Sans and IBM Plex Mono are self-hosted through Astro's `fonts` config in `astro.config.mjs` (downloaded at build, served from `_astro/fonts/`), exposed as `--font-archivo`, `--font-plex-sans` and `--font-plex-mono` and mapped onto `--font-display/sans/mono` in `global.css`. `Layout.astro` renders them with `<Font />`. No request goes to Google.

**Layout & styling**: every page wraps its content in `src/layouts/Layout.astro` (head/meta/OG, self-hosted fonts, Header/Footer, theme init) and imports its own stylesheet from `src/styles/<page>.css` (e.g. `article.css`, `topic.css`). Page CSS uses plain classes; only `components/Hero.astro` uses Tailwind utilities.

**Design tokens**: colours, fonts and spacing come from the `@through-the-prompt/design` package (`file:../design`), whose generated CSS `global.css` imports. That CSS defines `--ttp-*` variables: light values on `:root`, dark on `:root[data-theme="dark"]`. `global.css` maps them to the short aliases the page CSS uses (`--background`, `--surface`, `--foreground`, `--muted`, `--border`, `--primary`, `--ember`, `--counterlight`, …). Its `@theme inline` block exposes them to Tailwind and defines `--color-brand-orange` and `--font-display/sans/mono`. To change a value, edit `design/tokens/`, not `global.css`. Use the aliases rather than hex values so both themes work.

**Theming**: dark mode is driven by `data-theme` on `<html>`. An inline script in `Layout.astro` sets it before paint from `localStorage("theme")`, falling back to the system `prefers-color-scheme`. `components/layout/ThemeToggle.astro` toggles it and saves the choice.

**Motion**: `components/motion/Reveal.astro` renders an element with `data-reveal` plus direction/delay/duration CSS vars; `src/scripts/motion.ts` (loaded by the layout) adds `is-visible` via IntersectionObserver and honours `prefers-reduced-motion`. Animation styles live in `styles/motion.css`.
