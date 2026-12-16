
import { defineConfig } from "astro/config";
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

  integrations: [
    mdx(),
    sitemap(),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});