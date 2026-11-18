# Website Implementation Report — Design Revision: Break the Grid

## 1. Executive Summary

In response to the design critique, the personal portfolio website for **Durgesh Pranendra Mishra** (`dumbgesh`) has been completely overhauled from a box-heavy, templated layout into **Minimalist Chaos — Experimental Digital Editorial**.

The repetitive design language (heavy black bordered cards, universal hard shadows, washi tape on every container, and cookie-cutter grids) has been completely dismantled. In its place is an unboxed, spontaneous broadsheet composition characterized by generous whitespace, mixed typographic scales (monumental sans + flowing Georgia italics + monospace annotations), intentional asymmetry, and distinct editorial treatments for each section.

---

## 2. Key Visual & Architectural Changes

| Section / Element | Previous Box-Heavy Pattern | Revised "Minimalist Chaos" Composition |
|:---|:---|:---|
| **Global Theme** | Repetitive `border-2 border-charcoal`, `shadow-hard`, and washi tape on all containers. | Removed uniform borders and tape strips. Introduced delicate hairline rules (`border-charcoal/15`), editorial serif typography (`Georgia, italic`), animated underline links, and loose marginalia. |
| **Header & Nav** | Heavy bordered top bar with boxed action button. | Minimalist, airy header with hairline border, lowercase unboxed links (`[projects]`, `[experience]`), and inline `hello →` trigger. |
| **01 — Home / Hero** | Rigid layout flanked by a profile spec box and index card. | **Boxes completely removed.** Monumental name lockup (`DURGESH` in bold sans, `Pranendra` in electric blue Georgia italic, `MISHRA` in heavy sans), overlapping tilted `[dumbgesh]` sticker, hand-drawn arrow scribble (`↳`), free-floating introduction, and loose right-side marginalia. |
| **Currently Building** | Boxed button alongside primary CTA. | Transformed into an unpinned, interactive status pill (`• Currently Building: Kya-Ray & Pipelines ▾`) with an unpretentious floating popover. |
| **02 — Projects** | Two identical cards with identical split grids + 4 identical catalogue cards. | **Unboxed broadsheet spreads.** Kya-Ray is presented as a large-scale editorial spread with a subtly tilted visual preview (`[fig. 01]`). Asthma Prediction has an inverted composition with the evaluation dossier on the left and an honest clinical insight callout. The catalogue is replaced by a clean, minimalist **editorial index table**. |
| **03 — Experience** | Three identical boxed cards with washi tape. | **Three distinct editorial treatments.** Academics sits in an open typographic column; Industry is presented as an indented list with dashes; Recognition is given expressive visual emphasis with a tilted `3rd Place` stamp badge and highlighted research topic. |
| **04 — Skills & Stack** | Rigid divide-y table rows. | Loose, expressive typographic specimen layout across the 5 approved categories without progress bars or logo grids. |
| **05 — Writings** | Large bordered card with sub-cards for topics. | Unboxed, poetic statement on "Thinking in Public" with an understated list of forthcoming topics. |
| **06 — Contact** | Large boxed email panel. | Monumental `LET'S TALK.` headline with massive, clickable email (`mishradurgeshpranendra@gmail.com`) and loose horizontal platform links. |
| **Footer** | Heavy bordered footer. | Clean, airy publication colophon with a subtle link to `/real`. |

---

## 3. Responsive Behavior & Accessibility

- **Responsive Wrapping:** Fluid typography (`clamp()`) and natural word breaks prevent clipping or horizontal overflow on narrow viewports (tested at 390px mobile and 1440px desktop).
- **Reduced Motion:** Full `@media (prefers-reduced-motion: reduce)` compliance resets all hover translations and smooth scrolling for users who prefer minimal movement.
- **Keyboard Navigation:** High-contrast focus outlines (`:focus-visible`) and complete keyboard accessibility for the mobile drawer and `CurrentlyBuilding` status popover (`Escape` key, click outside, `aria-expanded`).

---

## 4. Verification Results

- **ESLint:** Passed (0 errors, 0 warnings).
- **Next.js Production Build:** Passed (`npm run build` static export succeeded with all routes prerendered).
- **Screenshots:**
  - [production-desktop.png](file:///c:/portfolio/docs/screenshots/production-desktop.png) (Desktop viewport)
  - [production-mobile.png](file:///c:/portfolio/docs/screenshots/production-mobile.png) (Mobile viewport)
  - [production-desktop-full.png](file:///c:/portfolio/docs/screenshots/production-desktop-full.png) (Full desktop broadsheet)
  - [production-mobile-full.png](file:///c:/portfolio/docs/screenshots/production-mobile-full.png) (Full mobile flow)
