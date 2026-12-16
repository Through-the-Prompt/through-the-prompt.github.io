
import { defineConfig, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { codeTheme } from "./src/lib/code-theme.ts";

const isProduction = process.env.NODE_ENV === "production";

export default defineConfig({
  site: "https://through-the-prompt.github.io",
  base: isProduction ? "/website/" : "/",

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
    mdx(),
    sitemap(),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});