import type { APIRoute } from "astro";
import { getStories } from "../lib/content";

const escape = (value: string) =>
    value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

/** New articles and videos, for feed readers. Linked from "Follow along". */
export const GET: APIRoute = async ({ site }) => {
    const origin = site ?? new URL("http://localhost:4321");
    const absolute = (path: string) => new URL(path, origin).href;
    const stories = await getStories();

    const items = stories
        .map(
            (story) => `    <item>
      <title>${escape(story.title)}</title>
      <link>${absolute(story.href)}</link>
      <guid>${absolute(story.href)}</guid>
      <description>${escape(story.description)}</description>
      <pubDate>${story.date.toUTCString()}</pubDate>
      <category>${escape(story.type)}</category>
    </item>`,
        )
        .join("\n");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Through the Prompt</title>
    <link>${absolute(import.meta.env.BASE_URL)}</link>
    <atom:link href="${absolute(`${import.meta.env.BASE_URL}rss.xml`)}" rel="self" type="application/rss+xml" />
    <description>Articles and videos on AI systems, software engineering and the trade-offs that show up in production.</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;

    return new Response(xml, {
        headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
    });
};
