# Agent Operating Manual & Architecture Guide

## Project Identity
- **Name:** Durgesh Pranendra Mishra
- **Digital Identity:** `dumbgesh`
- **Domain:** Data Science, Machine Learning, AI Engineering
- **Institution:** SDBI (B.Sc. in Data Science)
- **Creative Direction:** Minimalist Chaos — Experimental Digital Editorial (Contemporary editorial broadsheet + unboxed asymmetric composition)

---

## Approved Design Tokens
- **Canvas / White:** `#FFFFFF` (dominant, generous whitespace)
- **Electric Blue:** `#315BFF` (signature editorial accent & key interactive highlights)
- **Yellow:** `#FFD84D` (restrained accent markers and badge highlights)
- **Dark Charcoal:** `#171717` (typography ink, hairline framing rules)
- **Muted Slate:** `#64748B` (marginalia, secondary metadata, dates)

---

## Technical Stack & Conventions
- **Framework:** Next.js 16 (App Router, Turbopack)
- **UI Library:** React 19
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4 (`@import "tailwindcss"`, custom `@theme`)
- **Fonts:** Geist Sans (`--font-geist-sans`), Geist Mono (`--font-geist-mono`), and Georgia (`--font-serif`, editorial italics)

---

## Design Principles: Minimalist Chaos
- **Whitespace as Structural Canvas:** Negative space frames monumental typographic moments without artificial box containers.
- **Unboxed Broadsheet Layouts:** Removal of repetitive cards, heavy hard shadows, and washi-tape decorations.
- **Mixed-Type Composition:** Monumental sans titles paired with flowing editorial serif italics (`Georgia`) and monospaced marginalia.
- **Deliberate Asymmetry & Overlaps:** Tilted stickers (`[dumbgesh]`), hand-drawn arrow scribbles (`↳`), and offset metadata.
- **Section-Specific Treatments:**
  - *Home:* Monumental typography, unboxed introduction, inline interactive status detail, loose right-side marginalia.
  - *Projects:* Distinct asymmetrical spreads for Kya-Ray and Asthma Prediction; clean editorial index table for catalogue builds.
  - *Experience & Recognition:* 3 distinct typographic voices (no identical cards); QuantFusion symposium highlighted with a tilted stamp badge.
  - *Skills:* Loose typographic specimen layout across 5 approved domains; no progress bars or logo grids.
  - *Writings:* Unboxed poetic statement on thinking in public; Forthcoming topics list.
  - *Contact:* Enormous direct email link (`mishradurgeshpranendra@gmail.com`) and loose social links.
  - */real:* Standalone private personal archive gateway placeholder.

---

## Standard Workflows
- **Lint:** `npm run lint` (ESLint 9 with Next.js configuration)
- **Build:** `npm run build` (Production static export verification)
- **Dev Server:** `npm run dev` (Runs on `http://localhost:3000`)
- **Production Preview:** `npm run start -- -p 3001`
