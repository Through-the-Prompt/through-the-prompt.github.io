# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: working software engineers and architects who want real depth on AI: how models and agents work, and how to build with them in production. Secondary: a wider technical audience (tech leads, PMs, students) who want understanding without hype. Pieces are written for engineers first but should stay readable for that wider group.

Readers arrive to read a deep-dive, watch a video, or follow an experiment or project in the Lab, and come back for new work.

## Product Purpose

Through the Prompt is an independent publication on the meeting point of artificial intelligence, software engineering and the ideas shaping the future of technology. It exists to look beneath the surface: explain how things work, show what becomes possible by building it, and question what it means.

Success over the next year:
- Readers return for new articles, videos and Lab updates.
- The site supports and grows the companion video channel (videos link out to YouTube).
- The site works as a credible showcase of the author's thinking and building.

## Positioning

Substance over frequency, understanding over hype. Where most AI coverage reports news or sells tools, Through the Prompt pairs critical writing with working builds: articles and videos sit next to a Living Lab of real experiments and projects, so claims are backed by things that were actually made, including what didn't work.

## Operating Context

- Content lives in four collections: articles (formats incl. deep-dive), videos (tutorials etc., hosted on YouTube), experiments and projects (the Living Lab, with a status such as exploring).
- Three editorial topics: Artificial Intelligence, Engineering, Perspectives. The Lab is the fourth way in.
- Readers move between topic pages, Explore, the Lab and related-content links across collections.
- Read in both light and dark themes.

## Capabilities and Constraints

- Static site (Astro + MDX), deployed to GitHub Pages at the root of `through-the-prompt.github.io`.
- Design tokens come from the sibling `design/` package; both themes must work.
- Terminology: "Through the Prompt" (publication), "Living Lab" / "Lab", "experiments", "projects", "deep-dive".
- Undecided: newsletter/subscription, comments, search.

## Brand Commitments

- Name: Through the Prompt. Tagline: "Think. Build. Explore." (also "THINK / BUILD / EXPLORE").
- Authorship: a solo author writing as the editorial "we". No per-piece bylines or personal branding by default.
- Voice: curious, critical, practical, honest about limitations. Plain and specific: say what a piece covers, which tool or model, what broke. No slogans, no fragment triplets ("Think. Build. Explore." appears once, in the footer), no "X worth Y" or "Less X. More Y." headlines, no "curiosity". (Decided 2026-12-16 when the site was stripped of AI-template copy.)
- Mascot: Nex (`public/assets/nex-mascot.png`) is a core brand asset and must be kept in future work.

## Evidence on Hand

- One article (`understanding-ai-agents`), one video (`building-with-local-models`, placeholder YouTube URL), one experiment (`running-ai-locally`), one project (`agent-framework`).
- About page copy: manifesto, three principles, four areas.
- No testimonials, reader numbers, subscriber counts or press. Do not invent them.

## Product Principles

1. **Think critically.** Question assumptions and the hype; explain mechanisms, not just outcomes.
2. **Build practically.** Back ideas with working examples, architectures and experiments.
3. **Explore openly.** Share discoveries and limitations, including what failed.
4. **Signal over noise.** Every piece should leave the reader with something worth thinking about; no filler or volume for its own sake.
5. **Reading comes first.** The content is the product; everything else serves getting into it and coming back.

## Accessibility & Inclusion

WCAG 2.2 AA in both light and dark themes: contrast, keyboard navigation, screen reader structure, and `prefers-reduced-motion` (already honoured by the motion system).
