/**
 * Search metadata: page titles and schema.org structured data (JSON-LD).
 * Layout.astro renders whatever a page passes as `jsonLd`; pages build it
 * with these helpers so every article and video describes itself the same way.
 */

export const SITE_NAME = "Through the Prompt";

/**
 * Google Search Console: the content value of the HTML-tag verification
 * method (Settings → Ownership verification → HTML tag). Empty renders nothing.
 */
export const GOOGLE_SITE_VERIFICATION = "x8ZztTW3anEl0uOmAldlPxLAlT3k5IeMvrF4oFYGqek";

/**
 * The author of every article and video. Add profile URLs (LinkedIn, GitHub,
 * YouTube…) to `sameAs`: they tell search engines these pages and those
 * profiles are the same person.
 */
export const AUTHOR = {
    name: "Pascal Wilbrink",
    jobTitle: "Software architect",
    knowsAbout: ["Software architecture", "Java", "AI engineering"],
    sameAs: [
        "https://www.linkedin.com/in/pascal-wilbrink",
        "https://github.com/pascalwilbrink",
    ],
};

export function person(site: URL | undefined) {
    return {
        "@type": "Person",
        "@id": absolute(`${base()}about/#author`, site),
        name: AUTHOR.name,
        jobTitle: AUTHOR.jobTitle,
        knowsAbout: AUTHOR.knowsAbout,
        url: absolute(`${base()}about/`, site),
        ...(AUTHOR.sameAs.length ? { sameAs: AUTHOR.sameAs } : {}),
    };
}

const SUFFIX = ` — ${SITE_NAME}`;
const TITLE_LIMIT = 60; // roughly what Google shows before truncating

/** "Title — Through the Prompt", or the bare title when the suffix would be cut off anyway. */
export function pageTitle(title: string) {
    return title.length + SUFFIX.length <= TITLE_LIMIT ? `${title}${SUFFIX}` : title;
}

export const absolute = (path: string, site: URL | undefined) =>
    new URL(path, site ?? "http://localhost:4321").href;

const base = () => import.meta.env.BASE_URL;

/** The publisher, referenced by id from every article and video. */
export function organization(site: URL | undefined) {
    return {
        "@type": "Organization",
        "@id": absolute(`${base()}#organization`, site),
        name: SITE_NAME,
        url: absolute(base(), site),
        logo: {
            "@type": "ImageObject",
            url: absolute(`${base()}assets/logo.svg`, site),
            width: 1024,
            height: 1024,
        },
        email: "hello@pwilbrink.dev",
    };
}

export function website(site: URL | undefined) {
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": absolute(`${base()}#website`, site),
        name: SITE_NAME,
        url: absolute(base(), site),
        description:
            "Articles, videos and experiments on AI systems, software architecture and the trade-offs that show up in production.",
        inLanguage: "en",
        publisher: organization(site),
    };
}

export function breadcrumbs(site: URL | undefined, trail: { name: string; path: string }[]) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: trail.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.name,
            item: absolute(crumb.path, site),
        })),
    };
}

interface ArticleInput {
    title: string;
    description: string;
    url: string;
    image: string;
    published: Date;
    modified?: Date;
    section?: string;
    tags: string[];
    wordCount?: number;
    series?: { name: string; url: string; part: number };
}

export function blogPosting(site: URL | undefined, article: ArticleInput) {
    return {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: article.title,
        description: article.description,
        url: article.url,
        mainEntityOfPage: { "@type": "WebPage", "@id": article.url },
        image: [article.image],
        datePublished: article.published.toISOString(),
        dateModified: (article.modified ?? article.published).toISOString(),
        articleSection: article.section,
        keywords: article.tags.join(", ") || undefined,
        wordCount: article.wordCount,
        ...(article.series && {
            position: article.series.part,
            isPartOf: {
                "@type": "CreativeWorkSeries",
                name: article.series.name,
                url: article.series.url,
            },
        }),
        inLanguage: "en",
        author: person(site),
        publisher: organization(site),
    };
}

/** YouTube id from a watch, share or embed URL. Undefined for placeholders. */
export function youtubeId(url: string) {
    const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})(?![\w-])/);
    return match?.[1];
}

/** "18:42" or "1:02:05" as ISO 8601, "PT18M42S". */
export function isoDuration(duration?: string) {
    if (!duration) return undefined;
    const parts = duration.split(":").map(Number);
    if (parts.some(Number.isNaN)) return undefined;
    const [h, m, s] = parts.length === 3 ? parts : [0, ...parts];
    return `PT${h ? `${h}H` : ""}${m ? `${m}M` : ""}${s ? `${s}S` : ""}` || undefined;
}

interface VideoInput {
    title: string;
    description: string;
    url: string;
    videoUrl: string;
    published: Date;
    duration?: string;
    thumbnail?: string;
}

/** VideoObject, only for a real YouTube video: Google needs a thumbnail and embed. */
export function videoObject(site: URL | undefined, video: VideoInput) {
    const id = youtubeId(video.videoUrl);
    if (!id) return undefined;
    return {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: video.title,
        description: video.description,
        url: video.url,
        thumbnailUrl: [video.thumbnail ?? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`],
        uploadDate: video.published.toISOString(),
        duration: isoDuration(video.duration),
        embedUrl: `https://www.youtube.com/embed/${id}`,
        contentUrl: `https://www.youtube.com/watch?v=${id}`,
        inLanguage: "en",
        publisher: organization(site),
    };
}

interface LabEntryInput {
    title: string;
    description: string;
    url: string;
    image: string;
    started: Date;
    modified?: Date;
    topics: string[];
}

/** A Living Lab experiment or project write-up. */
export function labEntry(site: URL | undefined, entry: LabEntryInput) {
    return {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        headline: entry.title,
        description: entry.description,
        url: entry.url,
        mainEntityOfPage: { "@type": "WebPage", "@id": entry.url },
        image: [entry.image],
        datePublished: entry.started.toISOString(),
        dateModified: (entry.modified ?? entry.started).toISOString(),
        keywords: entry.topics.join(", ") || undefined,
        inLanguage: "en",
        author: person(site),
        publisher: organization(site),
    };
}

interface CollectionInput {
    name: string;
    description: string;
    path: string;
    items: { title: string; href: string }[];
}

/** A listing page (a topic, Explore, the Lab) and the pieces on it, in order. */
export function collectionPage(site: URL | undefined, page: CollectionInput) {
    const url = absolute(page.path, site);
    return {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: page.name,
        description: page.description,
        url,
        inLanguage: "en",
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: absolute(base(), site) },
        mainEntity: {
            "@type": "ItemList",
            numberOfItems: page.items.length,
            itemListElement: page.items.map((item, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: item.title,
                url: absolute(item.href, site),
            })),
        },
    };
}
