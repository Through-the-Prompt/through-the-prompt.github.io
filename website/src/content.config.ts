
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";


// A cover photo (see lib/cover.ts). The description is required, so no cover
// ships without one; credit links the photographer.
const coverSchema = z
    .object({
        src: z.string().url(),
        alt: z.string().min(1),
        credit: z.object({ name: z.string(), url: z.string().url() }).optional(),
    })
    .optional();

const articleSchema = z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),

    topics: z.array(z.enum([
        "artificial-intelligence",
        "engineering",
        "perspectives",
    ])),

    format: z.enum([
        "deep-dive",
        "tutorial",
        "explainer",
        "build-log",
        "opinion",
    ]),

    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    cover: coverSchema,

    related: z.array(z.string()).default([]),
    // Part of a series (src/content/series/<id>.md): which one, and which part.
    series: z
        .object({ id: z.string(), part: z.number().int().positive() })
        .optional(),
});

const videoSchema = z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),

    topics: z.array(z.enum([
        "artificial-intelligence",
        "engineering",
        "perspectives",
    ])),

    videoUrl: z.string().url(),
    duration: z.string().optional(),
    format: z.enum([
        "tutorial",
        "explainer",
        "deep-dive",
        "conversation",
        "demonstration",
    ]),

    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    thumbnail: z.string().optional(),

    related: z.array(z.string()).default([]),
    cover: coverSchema,
});

const experimentSchema = z.object({
    title: z.string(),
    description: z.string(),
    status: z.enum([
        "planning",
        "exploring",
        "in-progress",
        "completed",
        "paused",
    ]),

    startedDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    completedDate: z.coerce.date().optional(),

    topics: z.array(z.string()).default([]),
    tools: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    related: z.array(z.string()).default([]),
    cover: coverSchema,
});

const projectSchema = z.object({
    title: z.string(),
    description: z.string(),
    status: z.enum([
        "planning",
        "in-development",
        "active",
        "completed",
        "archived",
    ]),

    startedDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    completedDate: z.coerce.date().optional(),

    topics: z.array(z.string()).default([]),
    technologies: z.array(z.string()).default([]),

    repository: z.string().url().optional(),
    liveUrl: z.string().url().optional(),

    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    related: z.array(z.string()).default([]),
    cover: coverSchema,
});

const articles = defineCollection({
    loader: glob({
        base: "./src/content/articles",
        pattern: "**/*.{md,mdx}",
    }),
    schema: articleSchema,
});

const videos = defineCollection({
    loader: glob({
        base: "./src/content/videos",
        pattern: "**/*.{md,mdx}",
    }),
    schema: videoSchema,
});

const experiments = defineCollection({
    loader: glob({
        base: "./src/content/experiments",
        pattern: "**/*.{md,mdx}",
    }),
    schema: experimentSchema,
});

const projects = defineCollection({
    loader: glob({
        base: "./src/content/projects",
        pattern: "**/*.{md,mdx}",
    }),
    schema: projectSchema,
});

// A series of articles: its name and introduction. Articles join it with
// series.id in their frontmatter; parts are ordered by series.part.
const series = defineCollection({
    loader: glob({ base: "./src/content/series", pattern: "**/*.{md,mdx}" }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        /** How many parts are planned, for "Part 2 of 8". */
        plannedParts: z.number().int().positive().optional(),
        draft: z.boolean().default(false),
        cover: coverSchema,
    }),
});

export const collections = {
    series,
    articles,
    videos,
    experiments,
    projects,
};
