# Design Rationale — AVN Holidays

## Brand & Positioning

AVN Holiday Networks is a Mysore-based, relationship-driven travel agency. The site prioritises **phone enquiry** over online checkout — every major section leads to `tel:` links and enquiry forms. Visual language reflects warmth, trust, and editorial travel-magazine quality rather than generic SaaS templates.

## Colour System

| Token | Value | Role |
|-------|-------|------|
| Ocean Teal | `#0d5c63` | Primary brand, headers, CTAs |
| Ocean Dark | `#094347` | Footer, hero overlays |
| Sunset Gold | `#e8a87c` | Accent highlights, secondary CTAs |
| Coral | `#d4725c` | Eyebrows, badges, emphasis |
| Green | `#3d7a4a` | WhatsApp, success states |
| Sand / Cream | `#f5f0e8` / `#faf7f2` | Section backgrounds |
| Charcoal | `#2c2c2c` | Body text |

Warm neutrals avoid cold grey palettes common in AI-generated travel sites. No purple gradients or glassmorphism.

## Typography

- **Playfair Display** — headline serif with character; evokes magazine editorial.
- **Source Sans 3** — clean humanist sans for body copy.
- Tabular numerals enabled for phone numbers, stats, and pricing.

## Layout Philosophy

- **Photo-led** hero with Ken-Burns animation (respects `prefers-reduced-motion`).
- **Asymmetric grids** on home sections — 4-column destinations, 3-column hotels.
- **Soft rounded cards** (`rounded-2xl`) with warm shadows (`shadow-warm`).
- Transparent sticky header over hero; solid cream background on scroll.

## Iconography

Bespoke inline SVG icons (sun, palm, mountain, car, bed, map-pin) — no emoji, no icon font dependencies.

## Motion

Framer Motion for scroll reveals, card hover lift/zoom, hero crossfade, testimonial carousel. All animations degrade gracefully when reduced motion is preferred.

## Data Architecture

Typed TypeScript data layer (`src/data/`) is CMS-ready. All image references centralized in `images.ts` for single-point updates.

## Accessibility & SEO

- Semantic HTML, descriptive alt text, `tel:` links for all phones.
- TravelAgency JSON-LD in root layout.
- Per-page metadata, `sitemap.ts`, `robots.ts`, dynamic OG image.

## Anti-Patterns Avoided

- No stock-photo grid sameness without labeling
- No fake hotel property photos (representative placeholders labeled)
- No dark-mode auto-toggle that fights warm brand palette
- No online payment flows (out of scope per brief)
