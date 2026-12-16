import type { ThemeRegistration } from "shiki";

/**
 * Syntax colours from the brand palette, on the dark panel (#101114) used in
 * both site themes. Every token colour meets WCAG AA (4.5:1) on the panel.
 * Used by components/content/CodeBlock.astro and by markdown fenced code
 * (astro.config.mjs), so all code on the site looks the same.
 */
export const codeTheme: ThemeRegistration = {
    name: "through-the-prompt",
    type: "dark",
    colors: {
        "editor.background": "#101114",
        "editor.foreground": "#e5e5e5",
    },
    tokenColors: [
        {
            scope: ["comment", "punctuation.definition.comment"],
            settings: { foreground: "#8c8c8c", fontStyle: "italic" },
        },
        {
            scope: [
                "keyword",
                "storage",
                "storage.type",
                "keyword.control",
                "keyword.operator.new",
                "keyword.operator.expression",
            ],
            settings: { foreground: "#ff9a40" },
        },
        {
            scope: ["string", "string.quoted", "string.template", "markup.inline.raw"],
            settings: { foreground: "#9cc3ff" },
        },
        {
            scope: ["constant.numeric", "constant.language", "constant.character", "support.constant"],
            settings: { foreground: "#ffc08a" },
        },
        {
            scope: ["entity.name.function", "support.function", "meta.function-call"],
            settings: { foreground: "#f5f5f5", fontStyle: "bold" },
        },
        {
            scope: ["entity.name.type", "entity.name.class", "support.type", "support.class", "entity.other.inherited-class"],
            settings: { foreground: "#7fb0ff" },
        },
        {
            scope: ["variable.parameter", "meta.parameter"],
            settings: { foreground: "#e5e5e5", fontStyle: "italic" },
        },
        {
            scope: ["entity.name.tag", "meta.tag"],
            settings: { foreground: "#ff9a40" },
        },
        {
            scope: ["entity.other.attribute-name", "support.type.property-name", "meta.object-literal.key"],
            settings: { foreground: "#c9dcff" },
        },
        {
            scope: ["punctuation", "meta.brace", "keyword.operator"],
            settings: { foreground: "#a3a3a3" },
        },
        {
            scope: ["markup.heading", "markup.bold"],
            settings: { foreground: "#ff9a40", fontStyle: "bold" },
        },
        {
            scope: ["markup.inserted"],
            settings: { foreground: "#86efac" },
        },
        {
            scope: ["markup.deleted"],
            settings: { foreground: "#fca5a5" },
        },
    ],
};
