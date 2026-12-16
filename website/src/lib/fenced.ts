/**
 * Read a fenced code block that MDX rendered into a component's slot: its
 * <pre> HTML, its language, and the raw text exactly as written. Wrapping a
 * fenced block is how CodeBlock and Prompt keep indentation, which MDX strips
 * from multi-line JSX attributes.
 */
const decode = (html: string) =>
    html
        .replace(/<[^>]+>/g, "")
        .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
        .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'")
        .replace(/&amp;/g, "&");

export function readFenced(html: string) {
    const pre = html.match(/<pre[\s\S]*<\/pre>/)?.[0];
    if (!pre) return undefined;
    const inner = pre.match(/<code[^>]*>([\s\S]*)<\/code>/)?.[1] ?? "";
    return {
        pre,
        lang: pre.match(/data-language="([^"]+)"/)?.[1],
        text: decode(inner).replace(/\s+$/, ""),
    };
}
