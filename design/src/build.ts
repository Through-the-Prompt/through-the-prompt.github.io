import StyleDictionary from "style-dictionary";
import type { Config } from "style-dictionary/types";

const BASE_TOKENS = "tokens/base/**/*.json";

/** CSS variables are emitted as `--ttp-*` so they never clash with Tailwind's `--color-*` theme namespace. */
const CSS_PREFIX = "ttp";

const themes = {
  light: ":root",
  dark: ':root[data-theme="dark"]',
} as const;

type Theme = keyof typeof themes;

/** Primitive tokens (palette, typography, spacing) shared by every theme. */
const baseConfig: Config = {
  source: [BASE_TOKENS],
  platforms: {
    css: {
      transformGroup: "css",
      prefix: CSS_PREFIX,
      buildPath: "dist/css/",
      files: [{ destination: "base.css", format: "css/variables" }],
    },
    ts: {
      transformGroup: "js",
      buildPath: "dist/ts/",
      files: [
        { destination: "base.js", format: "javascript/es6" },
        { destination: "base.d.ts", format: "typescript/es6-declarations" },
      ],
    },
  },
};

/**
 * Semantic tokens for one theme. Base tokens are `include`d so references
 * resolve, but only the theme's own tokens (`isSource`) are written out.
 */
function themeConfig(theme: Theme): Config {
  const onlyTheme = { filter: "isSource" as const };

  return {
    include: [BASE_TOKENS],
    source: [`tokens/themes/${theme}.json`],
    hooks: {
      filters: { isSource: (token) => token.isSource === true },
    },
    platforms: {
      css: {
        transformGroup: "css",
        prefix: CSS_PREFIX,
        buildPath: "dist/css/",
        files: [
          {
            destination: `${theme}.css`,
            format: "css/variables",
            options: { selector: themes[theme] },
            ...onlyTheme,
          },
        ],
      },
      ts: {
        transformGroup: "js",
        buildPath: `dist/ts/`,
        files: [
          { destination: `${theme}.js`, format: "javascript/es6", ...onlyTheme },
          {
            destination: `${theme}.d.ts`,
            format: "typescript/es6-declarations",
            ...onlyTheme,
          },
        ],
      },
    },
  };
}

async function build(): Promise<void> {
  const configs = [baseConfig, ...(Object.keys(themes) as Theme[]).map(themeConfig)];

  for (const config of configs) {
    const sd = new StyleDictionary(config);
    await sd.hasInitialized;
    await sd.buildAllPlatforms();
  }
}

await build();
