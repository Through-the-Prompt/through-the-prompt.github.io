
import { defineConfig, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import mermaid from "astro-mermaid";
import sitemap from "@astrojs/sitemap";
import { codeTheme } from "./src/lib/code-theme.ts";
import { readdirSync, readFileSync } from "node:fs";


// Sitemap <lastmod>: each piece's latest date from its frontmatter (updated,
// completed, published or started), keyed by its URL path. Listing pages take
// the newest date of anything on the site.
const routes = {
  articles: "articles",
  videos: "videos",
  experiments: "lab/experiments",
  projects: "lab/projects",
};
const lastModified = new Map();
for (const [collection, route] of Object.entries(routes)) {
  const dir = new URL(`./src/content/${collection}/`, import.meta.url);
  for (const file of readdirSync(dir).filter((f) => /\.mdx?$/.test(f))) {
    const text = readFileSync(new URL(file, dir), "utf8");
    if (/^draft:\s*true/m.test(text)) continue;
    const dates = [...text.matchAll(/^(?:updatedDate|completedDate|pubDate|startedDate):\s*["']?([\d-]+)/gm)]
      .map((match) => new Date(match[1]))
      .filter((date) => !Number.isNaN(date.getTime()));
    if (dates.length) {
      const id = file.replace(/\.mdx?$/, "");
      lastModified.set(`/${route}/${id}/`, new Date(Math.max(...dates)));
    }
  }
}
const newest = new Date(Math.max(0, ...[...lastModified.values()].map(Number)));

export default defineConfig({
  site: "https://through-the-prompt.github.io",
  // Served at the domain root: the repository is through-the-prompt.github.io.
  // Pull request previews build with BASE_PATH=/pr-preview/pr-<number>/.
  base: process.env.BASE_PATH ?? "/",

  // Fenced code in markdown uses the same brand theme as <CodeBlock>.
  markdown: {
    shikiConfig: { theme: codeTheme },
  },

  // Fonts are downloaded from Google once, at build time, and served from
  // this site: visitors never contact Google. Astro also generates size-matched
  // fallbacks so text doesn't jump when the fonts arrive. The family names in
  // the design tokens stay as the fallbacks behind these variables.
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Archivo",
      cssVariable: "--font-archivo",
      weights: [700, 800],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["ui-sans-serif", "system-ui", "sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "IBM Plex Sans",
      cssVariable: "--font-plex-sans",
      weights: [400, 500, 600, 700],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["ui-sans-serif", "system-ui", "sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "IBM Plex Mono",
      cssVariable: "--font-plex-mono",
      weights: [400, 500, 600],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["ui-monospace", "SFMono-Regular", "monospace"],
    },
  ],

  integrations: [
    // Mermaid first, so it turns ```mermaid blocks into diagrams before Shiki
    // highlights them as code. Rendered in the browser; colours come from the
    // site's theme variables (see "Diagrams" in global.css), not Mermaid's themes.
    mermaid({
      theme: "base",
      autoTheme: false,
      enableLog: false,
      mermaidConfig: {
        fontFamily: "var(--font-sans)",
        flowchart: { curve: "basis", padding: 16, nodeSpacing: 40, rankSpacing: 56, wrappingWidth: 260 },
      },
    }),
    mdx(),
    sitemap({
      filter: (page) => !page.includes("/404"),
      serialize(item) {
        const base = (process.env.BASE_PATH ?? "/").replace(/\/$/, "");
        const path = new URL(item.url).pathname.slice(base.length) || "/";
        const date = lastModified.get(path) ?? (lastModified.size ? newest : undefined);
        if (date) item.lastmod = date.toISOString();
        return item;
      },
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});