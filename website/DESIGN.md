---
name: Through the Prompt
description: An engineer's lab notebook for AI and software engineering. Think. Build. Explore.
colors:
  ember-signal: "#ff7a00"
  ember: "oklch(0.723 0.190 50.5)"
  ember-bright: "oklch(0.825 0.115 56.4)"
  ember-deep: "oklch(0.570 0.164 44.4)"
  ember-ink: "oklch(0.550 0.160 44)"
  logo-orange: "#ff7a00"
  counterlight: "oklch(0.622 0.189 259.3)"
  counterlight-signal: "#3b82f6"
  counterlight-deep: "oklch(0.420 0.150 262)"
  ash: "oklch(0.439 0.004 60)"
  paper: "#f5f5f5"
  paper-surface: "#ffffff"
  paper-ink: "#080808"
  paper-muted: "#666666"
  paper-rule: "#dedede"
  night: "#080808"
  night-surface: "#1a1a1a"
  night-ink: "#f5f5f5"
  night-muted: "#a3a3a3"
  night-rule: "#303030"
  code-ground: "#101114"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(56px, 8vw, 96px)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.05em"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(38px, 5vw, 64px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.045em"
  article-title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(44px, 7vw, 82px)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(22px, 2.2vw, 28px)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.035em"
  body:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.9
  body-small:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "11px"
    fontWeight: 500
    letterSpacing: "0.08em"
  code:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.8
rounded:
  none: "0px"
  hairline: "2px"
  full: "50%"
spacing:
  page: "2rem"
  gutter: "24px"
  inset: "56px"
  section-y: "120px"
  section-x: "7%"
components:
  button-signal:
    backgroundColor: "{colors.ember-signal}"
    textColor: "{colors.paper-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
  button-ink:
    backgroundColor: "{colors.paper-ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "15px 20px"
  button-ink-hover:
    backgroundColor: "{colors.ember-signal}"
    textColor: "{colors.paper-ink}"
  text-link:
    textColor: "{colors.paper-ink}"
    padding: "0 0 6px"
  tag:
    textColor: "{colors.paper-muted}"
    rounded: "{rounded.none}"
    padding: "7px 10px"
  card:
    backgroundColor: "{colors.paper-surface}"
    rounded: "{rounded.none}"
    padding: "24px"
  featured-card:
    rounded: "{rounded.none}"
    padding: "56px"
---

# Design System: Through the Prompt

## Overview

**Creative North Star: "The Lab Notebook"**

Through the Prompt looks like a working engineer's notebook that happens to be typeset well. Every surface reads as a page that has been measured and annotated: fine 1px rules divide it, small mono labels mark it like specimen tags ("01 — WHY WE EXIST", "THINK / BUILD / EXPLORE", coordinates in the corners of diagrams), and huge, tightly set Archivo headlines state the idea. The notebook is honest about its structure. Grids, numbering and borders stay visible instead of hiding behind soft cards.

Colour is used the way an engineer uses a highlighter. The pages are neutral paper (light) or night (dark), and one warm ember marks what matters: the full stop after a page title, a list marker, the hovered border. A cool counterlight blue is its rare counterpart, used for secondary marks in diagrams and the occasional underline. NEX, the resident robot, is the one figurative element: a friendly character who sits inside this precise system without softening it.

The site rejects the glossy look of AI marketing: no purple-to-blue gradients, no glassmorphism, no floating soft-shadow cards, no stock "neural network" imagery. Diagrams are drawn from the notebook's own vocabulary of rotated squares, orbits, crosses and grids.

**Key Characteristics:**
- Square corners everywhere; circles only for dots, orbits and round icon buttons.
- 1px rules and tonal surfaces carry all structure; flat, with no shadows and no glows. One exception: the homepage hero (see below).
- Plain section headings without numbers or eyebrows; mono is kept for real metadata (dates, types, status, tools).
- Oversized display type with very tight negative tracking, often with one ember word or an ember full stop.
- One warm accent (ember) and one cool counter-accent (counterlight), both used sparingly.
- Two full themes (paper and night) driven by `data-theme`, built from the same tokens.

## Colors

A neutral grey-scale notebook, lit by a single ember and, rarely, a counterlight blue.

### Primary
- **Ember Signal** (#ff7a00): the brand orange (`--color-brand-orange`). Used for accent words, heading full stops, mono section numbers, list markers, blockquote rules, hover borders, the brand symbol bars, the signal button and the focus outline.
- **Ember** (oklch(0.723 0.190 50.5)): the theme `--primary`. The token-system version of the same accent, used by Tailwind utilities (`bg-primary`, `text-primary`) in the hero.
- **Ember Ink** (oklch(0.550 0.160 44)): the light theme's `--accent-text`. Every ember *text* on paper (accent words, section numbers, arrows, hovered titles) uses `--accent-text`, which is Ember Ink on paper (4.7:1) and Ember Signal on night (7.7:1).
- **Logo Orange** (#ff7a00): the doorway mark (`public/assets/logo.svg`, `favicon.svg`) and the brand full stop beside it. It is the same value as Brand Orange, kept as its own token so the logo can be changed on its own; one orange across the site, never a second red-orange.
- **Ember Bright** (oklch(0.825 0.115 56.4)) and **Ember Deep** (oklch(0.570 0.164 44.4)): the hover state of primary buttons (`hover:bg-ember`) and the dark end of the ember gradient token.

### Secondary
- **Counterlight** (oklch(0.622 0.189 259.3)) / **Counterlight Signal** (#3b82f6): the cool counter-accent. Used for secondary diagram strokes (ellipses, the inner squares), a faint radial wash behind featured visuals, the underline on secondary links, and the rule lines framing NEX.
- **Counterlight Deep** (oklch(0.420 0.150 262)): reserved for dark-ground variants of the counter-accent.

### Neutral
- **Paper** (#f5f5f5) / **Paper Surface** (#ffffff): light-theme page and raised surface.
- **Night** (#080808) / **Night Surface** (#1a1a1a): dark-theme page and surface.
- **Ink** (#080808 on paper, #f5f5f5 on night): headings, body text in the article, strong text.
- **Muted** (#666666 on paper, #a3a3a3 on night): article paragraphs, descriptions, mono labels, nav links.
- **Rule** (#dedede on paper, #303030 on night): every 1px border, divider and grid line.
- **Ash** (oklch(0.439 0.004 60)): a warm grey for quiet secondary marks.
- **Code Ground** (#101114): code blocks, dark in both themes.

### Named Rules
**The Highlighter Rule.** Ember marks one thing per block: one word, one full stop, one number, one border on hover. If two ember elements compete in the same view, one of them is wrong.

**The Counterweight Rule.** Counterlight never takes the lead. It appears only next to ember (in a diagram, under a link, beside NEX) to balance it, never as a fill or a button colour.

**The Type Role Rule.** Every font size is a role token (`--type-label` 11px, `ui` 12, `small` 14, `body-sm` 15, `body` 16, `prose` 18, `lead`, `title` 24, `title-lg`, `headline-sm`, `headline`, `headline-lg`, `figure`, `display-sm`, `display`, `display-xl`), defined in `design/tokens/base/typography.json`; in Tailwind use `text-(length:--type-*)`. Nothing renders below 11px. Long-form text is 18px / 1.7 at a 34em (~70 character) measure in foreground ink. Headings use `text-wrap: balance`, paragraphs `text-wrap: pretty`. Archivo loads 700 and 800 only; Plex Mono 400–600; Plex Sans 400–700.

**The Panel Rule.** Always-dark inset panels (diagrams, code windows, video frames) use `--panel` (#101114) with `--panel-foreground` / `--panel-muted`, and reset `--accent-text` to the bright brand orange inside them, because Ember Ink is for light grounds only. An inverted button (foreground fill) lets its arrow inherit the button text colour. The logo colour (`--logo`) is the brand orange; it marks the logo and the brand-name full stop; the signal green (`--signal-green`) marks a "completed" status only.

**The Layer Rule.** Element defaults (`a`, `body`, headings, focus ring, skip link) live in `@layer base` in `global.css`, so Tailwind utilities beat them and unlayered page CSS beats both. Never add unlayered element selectors to `global.css`.

**The Alias Rule.** Site chrome (header, footer, `.eyebrow`, `.text-link`) lives in `layout.css`, loaded on every page; page stylesheets (`home.css`, `topic.css`, …) load only on their own page and never style another page's classes. Page CSS uses the short aliases (`--background`, `--surface`, `--foreground`, `--muted`, `--border`, `--primary`, `--accent-text`, `--color-brand-orange`) so both themes work. Surfaces that stay dark in both themes (the Living Lab band) use the `--ttp-color-neutral-*` primitives. Raw hex values in page CSS are drift.

## Typography

**Display Font:** Archivo (fallback ui-sans-serif, system-ui). A wide, confident grotesque, set heavy (700 to 800) and tracked very tight so headlines read as single solid shapes.
**Body Font:** IBM Plex Sans (fallback ui-sans-serif, system-ui). A plain, technical text face for long reading, set with generous leading.
**Label/Mono Font:** IBM Plex Mono (fallback ui-monospace, SFMono-Regular). The notebook's annotation hand: section numbers, eyebrows, meta lines, captions, code.

### Hierarchy
- **Display** (800, 56px to 96px, line-height 0.95, tracking -0.05em): the home hero only ("Through the Prompt."), ending on an ember word.
- **Article Title** (700, clamp(44px, 7vw, 82px), line-height 1.04): article and detail page headers.
- **Headline** (700, clamp(38px, 5vw, 64px), line-height 1, tracking -0.045em): section headings, usually ending in an ember full stop. Lab and newsletter headlines run larger (clamp(48px, 6vw, 78px)).
- **Title** (700, clamp(22px, 2.2vw, 28px), line-height 1.15, tracking -0.035em): card titles and topic rows.
- **Body** (400, 16px, line-height 1.9): article prose, in muted with ink for strong text. Measure stays around 680 to 720px.
- **Body Small** (400, 13 to 14px, line-height 1.8): descriptions, intros and card copy, always muted.
- **Label** (Mono 500, 10 to 11px, never smaller, tracking 0.08em, uppercase): eyebrows, section indices, meta, captions, footer lines.

### Named Rules
**The Tight Headline Rule.** Every Archivo heading uses negative tracking, from -0.035em on titles to -0.05em on the display. Default tracking reads as a bug; going past -0.05em closes the word spaces ("Worthyour") and is also a bug.

**The Annotation Rule.** Anything that is metadata (dates, reading time, kinds, numbers, coordinates) is set in uppercase mono label type, never in the body face.

## Layout

- **Container:** sections are `min(1440px, 100%)` wide with 120px vertical and 7% horizontal padding (85px / 6% under 760px). The header and footer share the 7% inset.
- **Grids:** asymmetric two-column splits (1.1fr / 0.9fr in the hero and featured card, 1.2fr / 0.8fr in the newsletter), three-column card grids with a 24px gutter, and rule-separated list rows (topic rows: 70px number / title / description / arrow).
- **Rhythm:** section headings sit 48px above content; mono labels sit 24px above headings; article h2 has 64px above and 20px below.
- **Breakpoints:** 1100px (nav tightens, hero stacks its bottom row), 900px (article sidebar collapses), 760px (single column, mobile header), 600px, and 380px (smallest type adjustments).
- **Whitespace** is generous and structural. Density goes up only inside the Lab "window" and code blocks.

## Elevation & Depth

The system is flat. Depth comes from tone (page versus surface) and 1px rules, never from shadows or glows.

**Shadow Vocabulary:** none. No glows, washes or shadows anywhere: panels are flat `--panel`, diagrams are 1px line drawings with at most one solid orange point, and a featured card is marked by size and a 2px ember top rule, never a gradient. The old glow, gradient and animation tokens have been deleted from `global.css`.

**The one exception: the homepage hero** (from the brand board, 2026-12-16). The hero is a dark band in both themes (`#050505`), with an abstract SVG backdrop in `components/HeroBackdrop.astro`: a planet horizon whose rim runs from counterlight blue to ember, three light rays from the bright point, faint orbits, stars and city lights, all fading to black behind the copy and along the bottom. The glow lives only there. The "Newest" panel on it is a translucent dark panel with a 1px light edge. Topic pages can opt into the same treatment: pass a backdrop to `TopicPage` (`<NetworkBackdrop slot="backdrop" />`) and the title becomes a full-width dark band with a 1px ember bottom rule. Each topic takes one motif from the brand board's visual language: Artificial Intelligence uses "Connected systems" (`components/NetworkBackdrop.astro`: blue nodes and links, an ember cluster and a wireframe cube). Engineering uses "Layers & depth" (`components/LayersBackdrop.astro`: a stack of blue isometric planes with point grids, the top plane in ember carrying three linked blocks). Perspectives uses "Portals & possibilities" (`components/PortalBackdrop.astro`: a lit doorway on a perspective floor grid under a blue night sky, spilling ember toward the viewer). Explore uses "Structure & clarity" as search (`components/LensBackdrop.astro`: an even field of blue points with an ember lens magnifying the patch under it); it renders the band markup directly, since Explore is not a `TopicPage`. The Living Lab band carries NEX instead of a motif (`src/assets/nex-lab.png`, NEX studying a glowing wireframe cube), standing on the band's bottom edge over faint graph paper (`components/LabBackdrop.astro`) with a warm glow at the cube. The 404 page uses the same composition as the Lab, reusing `LabBackdrop`, with NEX puzzled over an empty cube (`src/assets/nex-404.png`). About uses the brand mark itself (`components/MarkBackdrop.astro`: the logo doorway as a dark slab with an ember rim and glow, reflected on a dark floor). Below 1180px the art dims to a texture so it never sits under the title. Nowhere else gets glows or gradients.

### Named Rules
**The Flat Page Rule.** A notebook page has no drop shadows. To separate something, give it a surface tone or a 1px rule. To show that it is interactive, change its border to ember on hover.

## Shapes

- **Corners:** square (0px) for every button, card, tag, input, code block and image frame. The 2px hairline radius exists in one place only. Circles (50%) are for status dots, orbit diagrams and the round arrow button.
- **Borders:** 1px solid `--border` is the universal divider. The only thicker rule is the 3px ember left border on blockquotes.
- **Form language:** the doorway of the logo mark is the brand's own shape; the 45-degree rotated square (diagram cores, featured shapes) is the signature motif, with orbits, small square crosses and 40px or 80px grids as supporting marks.

### Named Rules
**The Square Corner Rule.** If it is a container, it has square corners. The token `--radius` (0.625rem) and Tailwind's `rounded-*` scale exist but go against the system.

## Components

### Buttons
Blunt, square and labelled like switches.
- **Signal button** (header "Follow along →"): Ember Signal fill, #080808 text, 11px weight 700, padding 12px 16px, square. Hover goes lighter (#ff9638).
- **Ink button** (`.button-dark`): foreground fill with background text, padding 15px 20px, 12px weight 700, square, with the arrow pushed to the right (gap 38px). The arrow rests 10px in and slides out on hover (transform only, so the button never changes width and nothing beside it moves); the fill turns Ember Signal with #080808 text.
- **Light button** (`.button-light`): the same anatomy, #f5f5f5 fill, used on the dark Lab band.
- **Focus:** a 2px Ember Signal outline with a 3px offset (global `:focus-visible`).

### Text Link
A 12px, weight 600 link with a 1px Ember Signal underline rule (6px below) and an ember arrow. The arrow rests 8px in and slides out on hover (transform only; the link keeps its width). Prose links inside articles use a normal ember text decoration with a 4px offset.

### Cards
- **Article card:** a square art panel (surface fill, 1px rule, aspect 1.25) with mono index and type labels in its corners, then meta, a title and muted copy. On hover the panel's border turns ember, the title turns ember, and a corner arrow appears.
- **Featured card:** a two-column bordered block: diagram panel on the left, content (56px padding) on the right, with a rule-topped mono footer and a round arrow button. On hover the border turns ember.
- **Related card:** surface fill, 1px rule, 24px padding, mono ember type label. On hover the border turns ember and the card lifts 3px.

### Topic Row
A full-width, rule-separated row: ember mono number, Archivo title, muted description, arrow. On hover it gains surface fill and 16px inline padding, and the arrow turns ember and nudges 4px right.

### Tags
Square chips: 1px rule, muted 11px text, padding 7px 10px.

### Navigation
An 84px header with a bottom rule. On the left, the brand: the doorway logo mark (26px high, `Logo.astro`, inlined from `public/assets/logo.svg` without its black tile), then "THROUGH THE PROMPT" in 13px Archivo 800 with an ember full stop. In the centre, muted 12px nav links that turn ink on hover. On the right, the theme toggle, "About" and the signal button. Under 760px the nav links and the theme toggle's word label are hidden (the toggle keeps its aria-label and a 44px target).

### Eyebrow
Retired. Sections open with a plain heading; mono labels carry only real metadata.

### NEX (signature)
The robot mascot image, framed by a counterlight bottom rule and a thin vertical counterlight line, with an ember block on the right edge and a mono caption row ("Meet NEX" / "The resident robot"). NEX is a core brand asset and keeps its descriptive alt text.

### Menu (1100px and below)
Below 1100px the section links leave the bar for a "MENU" button (mono label plus a two-line icon that crosses into an X), 44px tall. It opens a full-width panel inside the header: numbered rows (mono index in accent text, Archivo 22px label, arrow), 60px tall, separated by 1px rules, with the "Follow along" action as a full-width orange bar beneath them on phones. The current page is underlined with a 1px ember rule, as in the desktop nav. Escape closes the panel and returns focus to the button. Without JavaScript the panel stays open under the bar. Links come from `src/lib/navigation.ts`, which also feeds the desktop nav and the footer's READ / BUILD columns.


The Living Lab band's evidence panel: a ruled, square panel listing the real experiments and projects, newest first (up to three), never placeholder code. Mono header ("LAB LOG" / entry count) and footer ("LAST UPDATED" / date) sit on 1px rules; each entry shows type and status in label type, an Archivo title (whose link covers the whole entry), a muted description and its tools. Hover tints the entry 4% and nudges the arrow; keyboard focus outlines the whole entry. The band is dark in both themes, built from the `--ttp-color-neutral-*` primitives, and is lifted one step with top and bottom rules on the night theme.


A #101114 ground in both themes, #f5f5f5 text, 13px mono with line-height 1.8, 24px padding, square corners. Inline code sits on surface fill with a 1px rule.

## Do's and Don'ts

### Do:
- **Do** open sections with a plain heading, and keep the ember full stop for page titles only.
- **Don't** add filler that looks like data: invented coordinates, IDs ("EX-001", "FIG 001"), "SYSTEM STATUS" labels, slogan strips ("BUILD · TEST · LEARN"), decorative node diagrams, "END OF ARTICLE" sign-offs or "Editor's pick" on a one-author site. If a label isn't true and useful, cut it.
- **Don't** pad a page with lists of sub-topics that have no content behind them. A short honest page beats a long invented one.
- **Do** use 1px `--border` rules to divide content, and change the border to Ember Signal (#ff7a00) on hover to show that something is interactive.
- **Do** keep every container square (0px radius).
- **Do** set metadata in IBM Plex Mono, uppercase, 9 to 10px, tracking 0.08em.
- **Do** track Archivo headings tightly (-0.035em to -0.085em) and set them at 700 to 800.
- **Do** use the theme aliases (`--background`, `--surface`, `--foreground`, `--muted`, `--border`) so every component works in both paper and night.
- **Do** keep NEX present as the brand's figurative element.

### Don't:
- **Don't** add drop shadows, glows or lift shadows; depth is tone and rules only. The homepage hero backdrop is the single sanctioned glow.
- **Don't** use rounded cards, pill buttons or Tailwind `rounded-*` on containers.
- **Don't** colour text with `--color-brand-orange` (#ff7a00 is 2.4:1 on paper). Use `--accent-text` for ember text; keep Ember Signal for fills, rules, borders and marks.
- **Don't** use counterlight as a fill or a button colour.
- **Don't** hard-code hex values in page CSS when an alias exists.
- **Don't** reach for AI-marketing tropes: purple gradients, glassmorphism, neural-network stock art.
- **Don't** use more than one ember highlight per block.

## Motion

Motion is slow and quiet, and all of it is off under `prefers-reduced-motion` (shared keyframes and rules in `styles/motion.css`, eases `--ease-out` and `--ease-in-out`).

- **Arrival:** the art in each dark band fades up (1.6s). The band's copy then rises in reading order, 120ms apart, and NEX steps up last. On the homepage the headline words arrive first (`Reveal`), then the intro, the buttons, NEX, and the "Newest" panel sliding in from the right.
- **Ambient:** each band's picture has one or two slow loops (5–11s, alternate) that never compete with the text: the hero's bright point breathes, its stars and city lights twinkle and the outer orbit turns; light pulses travel along the AI network's warm links; the Engineering blocks float and their links carry dashed traffic; the Perspectives doorway breathes; the Explore lens ring turns; the About mark and the Lab glow breathe. NEX sways slightly on the homepage.
- **Scrolling:** rows in lists (`.reveal-row` with a capped `--stagger` index) fade up as they enter the viewport, 70ms apart. Hover transitions on those rows are never delayed.
- **Explore:** rows that come back after a filter change fade up instead of popping in.
- **Pages:** a cross-document view transition fades the old page out and the new one up; the header stays put.
- **Copying:** the copy button's check mark draws itself.
