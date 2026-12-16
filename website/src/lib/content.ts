import { getCollection, type CollectionEntry } from "astro:content";

const base = import.meta.env.BASE_URL;

export type ContentType = "Article" | "Video" | "Experiment" | "Project";

/** The three editorial topics used by articles and videos. */
export type TopicKey = "artificial-intelligence" | "engineering" | "perspectives";

export const topicLabels: Record<TopicKey, string> = {
    "artificial-intelligence": "Artificial Intelligence",
    engineering: "Engineering",
    perspectives: "Perspectives",
};

export const formatLabels: Record<string, string> = {
    "deep-dive": "Deep Dive",
    tutorial: "Tutorial",
    explainer: "Explainer",
    "build-log": "Build Log",
    opinion: "Opinion",
    conversation: "Conversation",
    demonstration: "Demonstration",
};

export const statusLabels: Record<string, string> = {
    planning: "Planning",
    exploring: "Exploring",
    "in-progress": "In progress",
    "in-development": "In development",
    active: "Active",
    completed: "Completed",
    paused: "Paused",
    archived: "Archived",
};

/** A single entry from any collection, flattened for listings and cards. */
export interface ContentItem {
    id: string;
    type: ContentType;
    title: string;
    description: string;
    /** Publication date, or the latest update for lab entries. */
    date: Date;
    /** Editorial topic keys (articles and videos only). */
    topicKeys: TopicKey[];
    /** Human-readable topics: editorial labels or free-form lab topics. */
    topics: string[];
    tags: string[];
    /** Format label (articles and videos) or status label (lab entries). */
    kind: string;
    /** Reading time, video duration or status. */
    meta: string;
    featured: boolean;
    href: string;
    /** Only ever true in local development (see isVisible). */
    draft: boolean;
    /** Articles in a series: which series, and which part. */
    series?: { id: string; part: number };
}

/** The call to action for an entry, by type: what the reader will do there. */
export const actionLabels: Record<ContentType, string> = {
    Article: "Read article",
    Video: "Watch video",
    Experiment: "View experiment",
    Project: "View project",
};

/** Where every "see all" link points, with one name everywhere. */
export const libraryLinkLabel = "Everything on the site";

/**
 * Whether an entry is built. Drafts are left out of the published site, but
 * shown in local development (npm run dev) so they can be written and
 * previewed; pages mark them as drafts there.
 */
export const isVisible = ({ data }: { data: { draft: boolean } }) =>
    import.meta.env.DEV || !data.draft;
const notDraft = isVisible;

export function readingTime(body: string | undefined): number {
    const words = body?.trim().split(/\s+/).filter(Boolean).length ?? 0;
    return Math.max(1, Math.round(words / 200));
}

export function formatDate(
    date: Date,
    style: "long" | "short" | "month" = "long",
): string {
    const options: Intl.DateTimeFormatOptions =
        style === "month"
            ? { month: "long", year: "numeric" }
            : { day: "numeric", month: style, year: "numeric" };
    return new Intl.DateTimeFormat("en-GB", options).format(date);
}

export const experimentHref = (id: string) => `${base}lab/experiments/${id}/`;
export const projectHref = (id: string) => `${base}lab/projects/${id}/`;

function fromArticle(entry: CollectionEntry<"articles">): ContentItem {
    const { data } = entry;
    return {
        id: entry.id,
        type: "Article",
        title: data.title,
        description: data.description,
        date: data.updatedDate ?? data.pubDate,
        topicKeys: data.topics,
        topics: data.topics.map((topic) => topicLabels[topic]),
        tags: data.tags,
        kind: formatLabels[data.format] ?? data.format,
        meta: `${readingTime(entry.body)} min read`,
        featured: data.featured,
        href: `${base}articles/${entry.id}/`,
        draft: data.draft,
        series: data.series,
    };
}

function fromVideo(entry: CollectionEntry<"videos">): ContentItem {
    const { data } = entry;
    return {
        id: entry.id,
        type: "Video",
        title: data.title,
        description: data.description,
        date: data.updatedDate ?? data.pubDate,
        topicKeys: data.topics,
        topics: data.topics.map((topic) => topicLabels[topic]),
        tags: data.tags,
        kind: formatLabels[data.format] ?? data.format,
        meta: data.duration ? `${data.duration} watch` : "Video",
        featured: data.featured,
        href: `${base}videos/${entry.id}/`,
        draft: data.draft,
    };
}

function fromExperiment(entry: CollectionEntry<"experiments">): ContentItem {
    const { data } = entry;
    return {
        id: entry.id,
        type: "Experiment",
        title: data.title,
        description: data.description,
        date: data.updatedDate ?? data.startedDate,
        topicKeys: [],
        topics: data.topics,
        tags: data.tools,
        kind: statusLabels[data.status] ?? data.status,
        meta: statusLabels[data.status] ?? data.status,
        featured: data.featured,
        href: experimentHref(entry.id),
        draft: data.draft,
    };
}

function fromProject(entry: CollectionEntry<"projects">): ContentItem {
    const { data } = entry;
    return {
        id: entry.id,
        type: "Project",
        title: data.title,
        description: data.description,
        date: data.updatedDate ?? data.startedDate,
        topicKeys: [],
        topics: data.topics,
        tags: data.technologies,
        kind: statusLabels[data.status] ?? data.status,
        meta: statusLabels[data.status] ?? data.status,
        featured: data.featured,
        href: projectHref(entry.id),
        draft: data.draft,
    };
}

const newestFirst = (a: ContentItem, b: ContentItem) =>
    b.date.getTime() - a.date.getTime();

/** Every published entry across all collections, newest first. */
export async function getAllContent(): Promise<ContentItem[]> {
    const [articles, videos, experiments, projects] = await Promise.all([
        getCollection("articles", notDraft),
        getCollection("videos", notDraft),
        getCollection("experiments", notDraft),
        getCollection("projects", notDraft),
    ]);

    return [
        ...articles.map(fromArticle),
        ...videos.map(fromVideo),
        ...experiments.map(fromExperiment),
        ...projects.map(fromProject),
    ].sort(newestFirst);
}

/** Articles and videos, newest first, optionally limited to one topic. */
export async function getStories(topic?: TopicKey): Promise<ContentItem[]> {
    const all = await getAllContent();
    return all.filter(
        (item) =>
            (item.type === "Article" || item.type === "Video") &&
            (!topic || item.topicKeys.includes(topic)),
    );
}

/** The first featured story, falling back to the newest one. */
export function pickFeatured(items: ContentItem[]): ContentItem | undefined {
    return items.find((item) => item.featured) ?? items[0];
}

/** Resolve `related` IDs (from any collection) in the order they are listed. */
export async function getRelated(ids: string[]): Promise<ContentItem[]> {
    if (ids.length === 0) return [];
    const all = await getAllContent();
    return ids
        .map((id) => all.find((item) => item.id === id))
        .filter((item): item is ContentItem => item !== undefined);
}

/**
 * The piece to read after this one: the next older story (articles and
 * videos), or the next older Lab entry for Lab pages. After the oldest it
 * wraps round to the newest, so every piece has a next one when there are two
 * or more. Related items are skipped when there's an alternative, so the
 * "Up next" link doesn't repeat a card shown under Related.
 */
export async function getNext(
    id: string,
    pool: "stories" | "lab",
    skip: string[] = [],
): Promise<ContentItem | undefined> {
    const all = await getAllContent();
    const items = all.filter((item) =>
        pool === "stories"
            ? item.type === "Article" || item.type === "Video"
            : item.type === "Experiment" || item.type === "Project",
    );
    const index = items.findIndex((item) => item.id === id);
    if (index === -1 || items.length < 2) return undefined;

    const ordered = [...items.slice(index + 1), ...items.slice(0, index)];
    return ordered.find((item) => !skip.includes(item.id)) ?? ordered[0];
}


export interface Series {
    id: string;
    title: string;
    description: string;
    href: string;
    /** Planned number of parts, if set; otherwise the number of parts so far. */
    total: number;
    /** The visible parts, in order. */
    parts: ContentItem[];
}

export const seriesHref = (id: string) => `${base}series/${id}/`;

/** A series and its visible parts, or undefined if it has none to show. */
export async function getSeries(id: string): Promise<Series | undefined> {
    const entry = (await getCollection("series", isVisible)).find((s) => s.id === id);
    if (!entry) return undefined;
    const parts = (await getAllContent())
        .filter((item) => item.series?.id === id)
        .sort((a, b) => a.series!.part - b.series!.part);
    if (parts.length === 0) return undefined;
    return {
        id,
        title: entry.data.title,
        description: entry.data.description,
        href: seriesHref(id),
        total: Math.max(entry.data.plannedParts ?? 0, parts.at(-1)!.series!.part),
        parts,
    };
}
