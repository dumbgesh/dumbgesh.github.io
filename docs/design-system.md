# Design System Foundation

## 1. Design Direction & Philosophy

**Contemporary Editorial Web Design with a Restrained Neo-Brutalist Influence.**

This portfolio is art-directed as an independent digital publication rather than a conventional developer portfolio or generic SaaS product. The aesthetic balances high-density editorial storytelling, asymmetric layouts, bold geometric structures, and deliberate restraint.

### Core Principles

- **Strong Editorial Typography:** Deliberate typographic hierarchy drawing inspiration from print broadsheets and modernist digital publications.
- **Generous Whitespace:** Purposeful negative space framing dense content blocks to create rhythm and breathing room.
- **Asymmetric Compositions:** Dynamic, offset multi-column layouts and rhythmic page pacing rather than uniform card grids.
- **Clear Visual Hierarchy:** Distinct scale shifts between monumental display headlines, narrative lead copy, readable body passages, and monospace technical metadata.
- **Bold Geometric Elements:** Sharp edges, unrounded borders (`rounded-none`), crisp framing dividers, and solid block accents.
- **Crisp Borders & Selective Hard Shadows:** High-contrast 1px and 2px borders paired with unblurred offset drop shadows (`2px`, `4px`, `8px`) without fuzzy blur radii.
- **Intentional Use of Colour:** White dominates the canvas (>80%). Electric blue anchors the brand identity and primary interaction states. Yellow serves as an editorial accent for badges, tags, and markers. Dark charcoal provides structural contrast and crisp legibility. Muted slate supports secondary metadata.
- **Responsive Pacing:** Preserves editorial structure across screen sizes with fluid type scaling and responsive column adjustments.

### Aesthetics to Avoid

- Generic SaaS templates and components.
- Pill-shaped buttons and heavily rounded cards.
- Glassmorphism, blurry backdrops, and faux-depth shadows.
- Generic multi-stop gradients.
- Gratuitous, unprompted animations or decorative clutter.

---

## 2. Approved Colour Palette

The palette is strictly restricted to five deliberate colours. No unauthorized tints, gradients, or supplemental accent hues are to be introduced.

| Token | Name | Hex Code | Role & Usage |
| :--- | :--- | :--- | :--- |
| `--color-canvas` / `--color-white` | White | `#FFFFFF` | **Dominant Canvas:** Primary surface, full-bleed backgrounds, clean content paper. Must dominate the overall visual weight. |
| `--color-electric` / `--color-primary` | Electric Blue | `#315BFF` | **Signature Brand Colour:** Hero callouts, primary action links, featured section headers, key interactive states. |
| `--color-yellow` / `--color-accent` | Yellow | `#FFD84D` | **Accent Highlight:** Metadata badges, category tags, editorial highlight callouts, selected notification markers. |
| `--color-charcoal` / `--color-foreground` | Dark Charcoal | `#171717` | **Primary Ink & Structure:** High-contrast body typography, structural borders, neo-brutalist hard drop shadows. |
| `--color-slate-muted` / `--color-muted` | Muted Slate | `#64748B` | **Secondary Editorial Ink:** Dates, reading times, footnotes, category subtitles, subtle hairline dividers. |

---

## 3. Typography Roles & Type Scale

The typographic hierarchy is structured to create distinct editorial contrast between narrative content, monumental titles, and technical data.

### Font Families
- **Sans-Serif (Body & Display):** Geist Sans (`var(--font-geist-sans)`) paired with clean system fallbacks (`ui-sans-serif, system-ui, -apple-system, sans-serif`).
- **Monospace (Metadata & System):** Geist Mono (`var(--font-geist-mono)`) paired with code fallbacks (`ui-monospace, monospace`).

*Note: Existing font configuration is retained per Task 01 guidelines without introducing unapproved font files.*

### Typographic Roles

| Role | Class / Utility | Scale / Weight / Leading | Purpose |
| :--- | :--- | :--- | :--- |
| **Display / Monumental** | `.type-display` / `text-5xl sm:text-7xl lg:text-8xl` | `88px - 96px`, ExtraBold / Black (`800`/`900`), `leading-[0.95]`, `tracking-tighter` | Magazine-style hero statements, issue titles, impactful opening declarations. |
| **Headline 1 (Major)** | `.type-h1` / `text-4xl sm:text-5xl` | `36px - 48px`, Bold (`700`), `leading-[1.1]`, `tracking-tight` | Primary section titles, case study headers, essay titles. |
| **Headline 2 (Section)** | `.type-h2` / `text-2xl sm:text-3xl` | `24px - 30px`, Bold (`700`), `leading-[1.2]`, `tracking-tight` | Article sections, milestone subheadings, project groupings. |
| **Headline 3 (Subhead)** | `.type-h3` / `text-xl sm:text-2xl` | `20px - 24px`, SemiBold (`600`), `leading-snug`, `tracking-normal` | Subsection headers, panel headings, list item titles. |
| **Lead / Abstract** | `.type-lead` / `text-lg sm:text-xl` | `18px - 20px`, Normal (`400`), `leading-relaxed`, Charcoal (`#171717`) | Editorial introductions, article abstracts, prominent summary statements. |
| **Body (Default)** | `.type-body` / `text-base` | `16px`, Normal (`400`), `leading-relaxed`, Charcoal (`#171717`) | Standard reading copy, narratives, long-form paragraphs. |
| **Caption / Metadata** | `.type-caption` / `text-xs sm:text-sm` | `12px - 14px`, Medium (`500`), `leading-normal`, Muted Slate (`#64748B`) | Figure captions, publish dates, reading duration, secondary attributes. |
| **Mono Technical** | `.type-mono` / `font-mono text-xs sm:text-sm` | `12px - 14px`, Medium (`500`), `tracking-wider`, Uppercase | Issue markers, status badges, version labels, index numbers, technical specs. |

---

## 4. Spacing, Borders & Shadows

### Spacing & Layout Rhythm
- Base modular spacing follows Tailwind's 4px unit grid (`p-4`, `p-6`, `p-8`, `p-12`, `p-16`, `p-24`).
- Generous page gutters: `px-6 sm:px-12 lg:px-16` for fluid, breathable reading margins.
- Section spacing: `py-16 sm:py-24 lg:py-32` to preserve spacious publication pacing.
- Container max-width: `.layout-container` (`max-w-7xl mx-auto`).

### Border Conventions
- Borders are crisp, high-contrast, and geometric.
- Standard structural border: `1px solid #171717` (`border border-charcoal` or `border-border`).
- Heavy accent border: `2px solid #171717` (`border-2 border-charcoal`).
- Subtle division border: `1px solid #64748B` (`border border-slate-muted` or `border-border-subtle`).
- Corner radius: Neo-brutalist preference is `rounded-none`. Avoid rounded curves (`rounded-xl`, `rounded-2xl`).

### Hard Shadow Utilities
True to restrained neo-brutalism, shadows are solid offsets with zero blur (`0px` blur radius):

| Utility Class | CSS Definition | Recommended Usage |
| :--- | :--- | :--- |
| `shadow-hard-sm` | `2px 2px 0px 0px #171717` | Small tags, compact buttons, inline callout chips. |
| `shadow-hard` | `4px 4px 0px 0px #171717` | Default card offset, interactive buttons, framed callouts. |
| `shadow-hard-lg` | `8px 8px 0px 0px #171717` | Hero visual blocks, floating editorial panels. |
| `shadow-hard-blue` | `4px 4px 0px 0px #315BFF` | Signature electric blue hover and focus accents. |
| `shadow-hard-yellow` | `4px 4px 0px 0px #FFD84D` | Editorial accent badges, selected states. |

---

## 5. Token Usage Guide

### In Tailwind CSS Classes (Tailwind v4 `@theme`)

```html
<!-- Editorial Section Header -->
<header class="border-b-2 border-charcoal pb-6 mb-12">
  <div class="flex items-center gap-3 mb-2">
    <span class="type-mono px-2 py-0.5 bg-yellow text-charcoal border border-charcoal shadow-hard-sm">
      ISSUE 01
    </span>
    <span class="type-caption uppercase tracking-widest text-slate-muted">
      Curated Portfolio
    </span>
  </div>
  <h1 class="type-display text-charcoal">
    Selected Works & <span class="text-electric">Dispatches</span>
  </h1>
</header>

<!-- Neo-Brutalist Editorial Card -->
<article class="bg-canvas border-2 border-charcoal p-8 shadow-hard hover:shadow-hard-lg transition-none">
  <div class="type-caption text-slate-muted mb-2">Architectural Engineering</div>
  <h2 class="type-h2 text-charcoal mb-4">Autonomous Reasoning Systems</h2>
  <p class="type-body text-charcoal mb-6">
    Explorations in verifiable agentic workflows and deterministic execution boundaries.
  </p>
  <a href="#" class="inline-flex items-center gap-2 type-mono text-electric hover:underline underline-offset-4">
    Read Publication &rarr;
  </a>
</article>
```

### In CSS Variables

Tokens can also be accessed directly via CSS custom properties:
- `var(--color-canvas)` (`#FFFFFF`)
- `var(--color-electric)` (`#315BFF`)
- `var(--color-yellow)` (`#FFD84D`)
- `var(--color-charcoal)` (`#171717`)
- `var(--color-slate-muted)` (`#64748B`)
- `var(--shadow-hard)` (`4px 4px 0px 0px #171717`)
