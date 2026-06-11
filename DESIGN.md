# Cosmos — Style Reference
> Linen gallery wall with floating polaroids

**Theme:** light

Cosmos is a refined, sophisticated interface built on a navy-and-cream palette. The background is pure white (#FFFFFF) — clean and open. Deep navy (#1A2744) anchors all structural elements — nav, headings, buttons, and footer — giving the system authority without relying on pure black. Body copy runs in mid navy (#374766); captions and labels in soft navy (#7A8AA6). Antique gold (#C9A86C) is the single warm accent: it appears on section eyebrow labels (The Problem, Integrations, etc.), the accent word or phrase within every section H2, stat callouts, and decorative rules. Forest green (#2D5A3D) appears only on a small number of secondary eyebrow labels and live state indicators. Type is Instrument Sans (free humanist sans-serif via Google Fonts, self-hosted by Next.js) — weight 400 for display and heading copy; weight 600 for buttons and labels. Surfaces are flat with a single 16px signature radius. No gradients, no shadows.

## Tokens — Colors

| Name | Value | Token | Role |
|------|-------|-------|------|
| Deep Navy | `#1A2744` | `--color-deep-navy` | Nav, all headings, CTA buttons, footer, icon fills — the primary structural anchor |
| White | `#FFFFFF` | `--color-white` | Page background — clean, open base |
| Warm Stone | `#E8DFCA` | `--color-warm-stone` | Card fills, alternate section backgrounds — one step deeper than White |
| Antique Gold | `#C9A86C` | `--color-antique-gold` | **Heading accent** — the colored word/phrase inside every section H2 (e.g. "real estate teams", "in minutes"). Also: section eyebrow labels when colored gold, stat callouts, decorative horizontal rules. Never a large surface fill |
| Mid Navy | `#374766` | `--color-mid-navy` | All body copy — readable navy, softer than the structural Deep Navy |
| Soft Navy | `#7A8AA6` | `--color-soft-navy` | Captions, labels, metadata, muted UI — lightest legible navy tone |
| Forest Green | `#2D5A3D` | `--color-forest-green` | Accent only — eyebrow section labels and live/active state indicators. Two or three uses per page maximum |
| Navy Border | `rgba(26, 39, 68, 0.12)` | `--color-border` | All card borders and dividers — faint navy tint, almost invisible |

## Tokens — Typography

### Instrument Sans — Free humanist sans-serif on Google Fonts, self-hosted via Next.js `next/font/google`. Warm, legible letterforms designed for UI — high x-height and open apertures make it read cleanly at every size. · `--font-instrument-sans`
- **Weights available:** 400, 500, 600, 700
- **Display/headings:** weight 400 — clean and confident at large sizes
- **Body:** weight 400
- **Buttons and labels:** weight 600 — clearly heavier than body text
- **Italic:** True italic variant available; use `fontStyle: 'italic'` for accent phrases (e.g. the italic gold word in the Problem section headline uses Georgia italic — other sections use Instrument Sans regular)

### Heading Color Pattern

Every H2 section heading follows a two-color split:
- **Main text:** Deep Navy `#1A2744` — the primary heading color
- **Accent word / phrase (the `<span>`):** Antique Gold `#C9A86C` — always the last phrase in the heading, e.g. "real estate teams", "in minutes", "existing sales stack"

This is the single most consistent typographic rule in the system. Never use Soft Navy (`#7A8AA6`) or Mid Navy (`#374766`) for heading span accents.
- **Sizes:** 14, 15, 16, 18, 24, 26, 33, 38, 58, 66, 74
- **Line height:** 0.85–0.90 at 74px, 1.06–1.10 at 33–38px, 1.50 at 14–16px
- **Letter spacing:** -0.0500em at 74/66/58px, -0.0400em at 38/33px, -0.0200em at 24/26px, -0.0110em at 18/16px, 0 at 14/15px
- **CSS var:** `--font-instrument-sans` injected by Next.js font loader; fallback stack: `"Instrument Sans", sans-serif`

### Type Scale

| Role | Size | Line Height | Letter Spacing | Token |
|------|------|-------------|----------------|-------|
| caption | 14px | 1.5 | — | `--text-caption` |
| body | 16px | 1.5 | -0.18px | `--text-body` |
| subheading | 18px | 1.29 | -0.2px | `--text-subheading` |
| heading-sm | 24px | 1.2 | -0.48px | `--text-heading-sm` |
| heading | 33px | 1.1 | -1.32px | `--text-heading` |
| heading-lg | 38px | 1.08 | -1.52px | `--text-heading-lg` |
| display | 58px | 1.06 | -2.32px | `--text-display` |
| display-xl | 74px | 0.8 | -3.7px | `--text-display-xl` |

## Tokens — Spacing & Shapes

**Base unit:** 4px

**Density:** comfortable

### Spacing Scale

| Name | Value | Token |
|------|-------|-------|
| 4 | 4px | `--spacing-4` |
| 8 | 8px | `--spacing-8` |
| 16 | 16px | `--spacing-16` |
| 20 | 20px | `--spacing-20` |
| 24 | 24px | `--spacing-24` |
| 32 | 32px | `--spacing-32` |
| 40 | 40px | `--spacing-40` |
| 48 | 48px | `--spacing-48` |
| 72 | 72px | `--spacing-72` |
| 200 | 200px | `--spacing-200` |

### Border Radius

| Element | Value |
|---------|-------|
| cards | 16px |
| inputs | 16px |
| buttons | 16px |
| imageTiles | 12px |
| videoContainer | 16px |

### Layout

- **Page max-width:** 1280px
- **Section gap:** 80px
- **Card padding:** 16px
- **Element gap:** 24px

## Components

### Primary Filled Button
**Role:** Main conversion action (Book a Live Demo, Try Demo)

Deep Navy (#1A2744) fill, White (#FFFFFF) text, Instrument Sans weight 600, 16px font-size, 16px border-radius, 16px vertical / 24px horizontal padding. No shadow, no border. Opacity drops to 0.82 on hover.

### Secondary Outlined Button
**Role:** Secondary action (Hear a Sample Call, Book Walkthrough)

Transparent fill, 1px Navy Border, Deep Navy text, 16px radius, 16px/24px padding. Border darkens on hover. Identical sizing to the primary button so they pair as a row.

### Pill Navigation Bar
**Role:** Top-of-page floating navigation

A single horizontal pill containing the logo (8-dot cluster glyph), Explore / Careers links, centered search input, and Login / Sign up. Background is Paper White with subtle border, 9999px radius, hovers just below the top edge of the viewport with no shadow.

### Search Input
**Role:** Global search inside the nav pill

Borderless text input with a leading magnifier icon, placeholder 'Search Cosmos...' in Stone (#6e6a69). Transparent fill so it sits flush inside the nav pill. 16px text, weight 400.

### Floating Image Tile
**Role:** Scattered collage images in the hero

User-content image cropped to ~12px border-radius, floating at slight rotations or in a loose grid around the hero text. No caption, no border, no shadow — the image is the component. Sized 60–140px, positioned absolutely around the centered headline.

### Feature Image Card
**Role:** Three-up feature row showing product capabilities

Large image-first card with a 16px radius. The image fills the card edge-to-edge; below it sits a cosmosOracle weight 400 label at 18px (e.g. 'By color'). No visible border, no shadow, no background color — the image defines the card. Three cards sit in a 3-column grid with 24px gap.

### Video Container
**Role:** Full-bleed film/video embed

A 16px-radius container spanning the page max-width, holding a video poster with a 9-dot loading animation overlaid in white at center. Split text overlay: 'Watch' left-aligned and 'the film' right-aligned at 38px weight 350, with a play triangle between. Small caption 'featuring Odessa Azion' centered near the bottom.

### AI Content Detection Overlay
**Role:** AI-generated image warning card

Paper White surface with 12px radius, ~280px wide, positioned top-right inside a feature card. Title 'AI content' in Ink Black 16px weight 500, body 'Content detected as likely generated by AI' in Stone 14px. Below: three text buttons — 'Show' (Ink Black, 16px radius, white fill), 'Blur' (neutral), 'Hide' (neutral).

### Text Link with Play Icon
**Role:** Inline call-to-action link (Watch our new film)

Inline at 18px weight 400, Ink Black, preceded by a small triangle play icon. No underline by default; subtle color shift on hover. Used for tertiary navigation cues that should not compete with the button row.

### Theme Toggle
**Role:** Light/dark mode switch in the nav

A small icon-only button (sun/moon glyph) at the right edge of the nav pill, before the Login/Sign up cluster. 32×32px hit area, no visible border, 9999px radius on hover background.

### Eyebrow Label
**Role:** Small uppercase section pre-title

cosmosOracle weight 500, 15–16px, tracked at 0em, rendered as 'COSMOS' above the hero headline. Sets the editorial tone: small, all-caps, almost a stamp rather than a label.

### Dot Cluster Logo
**Role:** Brand mark in nav and favicon

Eight small dots arranged in a 3×3 grid with the center dot removed. Always White (#FFFFFF) on Deep Navy nav backgrounds, always at ~18px in the nav, larger at marketing contexts.

## Do's and Don'ts

### Do
- Use White (#FFFFFF) as the root page background — never pure white at the page level.
- Use Deep Navy (#1A2744) for nav, all headings, CTA buttons, and the footer — it is the single structural anchor.
- Use Mid Navy (#374766) for all body copy.
- Use Soft Navy (#7A8AA6) for captions, labels, and metadata.
- Use Warm Stone (#E8DFCA) for card backgrounds and alternate section fills.
- Use Antique Gold (#C9A86C) for the `<span>` accent word inside every section H2, all section eyebrow labels colored gold, stat callouts, and decorative rules — never a large surface fill.
- Use Forest Green (#2D5A3D) only for eyebrow section labels and live/active indicators — max two or three times per page.
- Apply Navy Border (`rgba(26, 39, 68, 0.12)`) to all card borders and dividers.
- Apply 16px border-radius to every container, button, and input.
- Position the nav as a single floating cream pill at the top of every page.

### Don't
- Do not use pure #000000 for any text — Deep Navy (#1A2744) is the darkest value in the system.
- Do not use pure #ffffff as a surface — White (#FFFFFF) is the lightest surface.
- Do not use Forest Green (#2D5A3D) for headings, body text, buttons, or backgrounds — it is an accent only.
- Do not use Antique Gold as a fill for buttons or large surfaces — accent text and decorative rules only.
- Do not apply shadows to cards or buttons — depth comes from White → Warm Stone → Deep Navy layering.
- Do not mix border-radius values — 16px everywhere, 12px only for image tiles.
- Do not set body text larger than 18px or below 14px.

## Surfaces

| Level | Name | Value | Purpose |
|-------|------|-------|---------|
| 0 | White | `#FFFFFF` | Root page background — the open, warm base |
| 1 | Warm Stone | `#E8DFCA` | Card fills, alternate section backgrounds — one step deeper |
| 2 | Deep Navy | `#1A2744` | Nav, headings, buttons, footer — the structural anchor |

## Elevation

Cosmos is intentionally flat: no drop shadows on cards, buttons, or the navigation pill. Elevation is communicated through the three-level surface ramp — White (#FFFFFF) at the base, Warm Stone (#E8DFCA) for cards and alternate sections, Deep Navy (#1A2744) for the highest-contrast structural surfaces (nav, footer, dark bands). Resist adding shadows; the contrast between cream, stone, and navy creates perceived depth without them.

## Imagery

Imagery is the product, not decoration. The hero scatters small cropped image tiles (60–140px) at 12px radius around the centered text like polaroids pinned to a gallery wall. The three feature cards lead with edge-to-edge photography and collage — vivid red florals, warm beige bag silhouettes, and moody purple portraiture — each carrying the only chromatic color in the interface. The video container uses a cinematic still (green-tiled interior, soft focus) with a 9-dot loading animation overlaid in white. There are no illustrations, no abstract graphics, no 3D renders. Icons are minimal stroked linework in Ink Black, used sparingly (magnifier, play triangle, sun/moon, social glyphs). Photography style across the collage feels curated and editorial: high contrast, varied subjects, no unified color treatment — the variety is the point.

## Layout

Page is centered with a ~1280px max-width content well, though the hero uses full-bleed positioning for the scattered image tiles. The hero is a centered text stack: eyebrow ('COSMOS') → 74px headline → two-button row, all vertically and horizontally centered while image tiles float around the periphery at varied rotations. Below the hero, the video container spans the full content width at 16px radius. The feature row is a strict 3-column grid with 24px gap, each cell leading with an image and trailing with a 18px label. Navigation is a single floating pill bar that hovers near the top of the viewport on every page, containing logo, two text links, centered search, theme toggle, and Login/Sign up — it never duplicates into a secondary bar. Vertical rhythm between sections is generous (80px+), giving each band room to breathe like separate gallery rooms.

## Agent Prompt Guide

**Quick Color Reference**
- structural / nav / headings / buttons / footer: #1A2744 (Deep Navy)
- background: #FFFFFF (White)
- card / section alt: #E8DFCA (Warm Stone)
- text body: #374766 (Mid Navy)
- text muted / labels / captions: #7A8AA6 (Soft Navy)
- heading accent span (colored word inside every H2): #C9A86C (Antique Gold)
- section eyebrow labels (gold variant, e.g. "The Problem"): #C9A86C (Antique Gold)
- stat callouts and decorative rules: #C9A86C (Antique Gold)
- accent (eyebrow labels, live indicator only): #2D5A3D (Forest Green)
- border: rgba(26, 39, 68, 0.12) (Navy Border)

**3-5 Example Component Prompts**
1. *Hero headline*: Center a 74px cosmosOracle weight 350 headline in #0d0d0d with letter-spacing -3.7px and line-height 0.80. Above it place a 15px weight 500 'COSMOS' eyebrow in Ink Black, tracked at 0. Below place a two-button row: a filled Ink Black button with white 16px text at weight 500, 16px radius, 16px/24px padding, beside a white outlined button with 1px Ink Black border at 12% opacity, identical radius and padding. All on a #f7f5f3 canvas.

2. *Feature image card*: A 3-column grid card with 16px radius, edge-to-edge image filling the card (no padding around the image), and a 18px cosmosOracle weight 400 label in Ink Black below the image at 16px top spacing. No border, no shadow. Gap between cards: 24px.

3. *Floating image tile (hero collage)*: A 100px square user-content image with 12px border-radius, positioned absolutely with a slight 2–4° rotation, no border, no shadow, sitting on the Linen Canvas around the hero text. No caption.

4. *Video container*: A full-width (within 1280px max) 16:9 container with 16px radius, holding a photographic poster image. Overlay a 3×3 grid of 8 white dots (center removed) at 60% opacity in the center. Place 'Watch' left-aligned and 'the film' right-aligned at 38px weight 350 in white, with a small white play triangle between them. Small 14px caption 'featuring …' centered near the bottom in white at 70% opacity.

5. *AI content overlay*: A 280px wide Paper White (#ffffff) card with 12px radius, positioned top-right of a feature image. Title 'AI content' in 16px weight 500 Ink Black, body text 'Content detected as likely generated by AI' in 14px Stone. Three text buttons below: 'Show' as a small filled Ink Black button (16px radius, white text, 8px/16px padding), 'Blur' and 'Hide' as neutral text buttons in Stone.

## Typography Signature

The defining typographic choice is weight-400 Instrument Sans at every display size — no bold, no heavy weight. The large display headlines (68–74px) use weight 400, letter-spacing -0.05em, and line-height 0.90, which makes them feel architectural and calm rather than aggressive. Within each H2 section heading, the final phrase is wrapped in a `<span>` at Antique Gold (#C9A86C) — this two-color heading pattern is the single most consistent rule in the system. Buttons and labels step up to weight 600 and use pill shapes (border-radius: 9999px) with a button-in-button trailing arrow circle. The exception to Instrument Sans is the italic word in the Problem section headline, which uses Georgia italic for contrast — this is the only serif usage.

## Image-First Component Rule

Cosmos is a visual product, so the component system intentionally limits UI chrome and lets images do the work. The rule: if a component is not navigation, input, or a button, it is probably an image card with a small text label. Resist building dashboards, tables, or data-dense UI; this system is for galleries, feeds, and discovery surfaces where the image is the unit of value.

## Similar Brands

- **Are.na** — Same white canvas, monochrome UI that stays out of the way of user-curated imagery, and an editorial single-typeface approach to a visual bookmarking product
- **Pinterest** — Image-led grid systems and the philosophy that color belongs to user content, not the interface chrome
- **VSCO** — Gallery-wall aesthetic with floating image tiles, minimal text UI, and a single warm neutral background that frames rather than competes with photography
- **Cargo (cargo.site)** — Portfolio-first visual discovery tools that use restrained typography and generous whitespace to let creator imagery dominate

## Quick Start

### CSS Custom Properties

```css
:root {
  /* Colors — Surfaces */
  --color-warm-cream:  #FFFFFF;
  --color-warm-stone:  #E8DFCA;

  /* Colors — Structural */
  --color-deep-navy:   #1A2744;

  /* Colors — Typography */
  --color-mid-navy:    #374766;
  --color-soft-navy:   #7A8AA6;

  /* Colors — Accents */
  --color-antique-gold:  #C9A86C;
  --color-forest-green:  #2D5A3D;

  /* Colors — Border */
  --color-border: rgba(26, 39, 68, 0.12);

  /* Typography — Font Families */
  --font-instrument-sans: "Instrument Sans", sans-serif;

  /* Typography — Scale */
  --text-caption: 14px;
  --leading-caption: 1.5;
  --text-body: 16px;
  --leading-body: 1.5;
  --tracking-body: -0.18px;
  --text-subheading: 18px;
  --leading-subheading: 1.29;
  --tracking-subheading: -0.2px;
  --text-heading-sm: 24px;
  --leading-heading-sm: 1.2;
  --tracking-heading-sm: -0.48px;
  --text-heading: 33px;
  --leading-heading: 1.1;
  --tracking-heading: -1.32px;
  --text-heading-lg: 38px;
  --leading-heading-lg: 1.08;
  --tracking-heading-lg: -1.52px;
  --text-display: 58px;
  --leading-display: 1.06;
  --tracking-display: -2.32px;
  --text-display-xl: 74px;
  --leading-display-xl: 0.8;
  --tracking-display-xl: -3.7px;

  /* Typography — Weights */
  --font-weight-w350: 350;
  --font-weight-regular: 400;
  --font-weight-medium: 500;

  /* Spacing */
  --spacing-unit: 4px;
  --spacing-4: 4px;
  --spacing-8: 8px;
  --spacing-16: 16px;
  --spacing-20: 20px;
  --spacing-24: 24px;
  --spacing-32: 32px;
  --spacing-40: 40px;
  --spacing-48: 48px;
  --spacing-72: 72px;
  --spacing-200: 200px;

  /* Layout */
  --page-max-width: 1280px;
  --section-gap: 60px;
  --card-padding: 16px;
  --element-gap: 24px;

  /* Border Radius */
  --radius-xl: 12px;
  --radius-2xl: 16px;
  --radius-2xl-2: 19px;

  /* Named Radii */
  --radius-cards: 16px;
  --radius-inputs: 16px;
  --radius-buttons: 16px;
  --radius-imagetiles: 12px;
  --radius-videocontainer: 16px;

  /* Surfaces */
  --surface-warm-cream: #FFFFFF;
  --surface-warm-stone: #E8DFCA;
  --surface-deep-navy:  #1A2744;
}
```

### Tailwind v4

```css
@theme {
  /* Colors — Surfaces */
  --color-warm-cream:  #FFFFFF;
  --color-warm-stone:  #E8DFCA;

  /* Colors — Structural */
  --color-deep-navy:   #1A2744;

  /* Colors — Typography */
  --color-mid-navy:    #374766;
  --color-soft-navy:   #7A8AA6;

  /* Colors — Accents */
  --color-antique-gold:  #C9A86C;
  --color-forest-green:  #2D5A3D;

  /* Colors — Border */
  --color-border: rgba(26, 39, 68, 0.12);

  /* Typography */
  --font-instrument-sans: "Instrument Sans", sans-serif;

  /* Typography — Scale */
  --text-caption: 14px;
  --leading-caption: 1.5;
  --text-body: 16px;
  --leading-body: 1.5;
  --tracking-body: -0.18px;
  --text-subheading: 18px;
  --leading-subheading: 1.29;
  --tracking-subheading: -0.2px;
  --text-heading-sm: 24px;
  --leading-heading-sm: 1.2;
  --tracking-heading-sm: -0.48px;
  --text-heading: 33px;
  --leading-heading: 1.1;
  --tracking-heading: -1.32px;
  --text-heading-lg: 38px;
  --leading-heading-lg: 1.08;
  --tracking-heading-lg: -1.52px;
  --text-display: 58px;
  --leading-display: 1.06;
  --tracking-display: -2.32px;
  --text-display-xl: 74px;
  --leading-display-xl: 0.8;
  --tracking-display-xl: -3.7px;

  /* Spacing */
  --spacing-4: 4px;
  --spacing-8: 8px;
  --spacing-16: 16px;
  --spacing-20: 20px;
  --spacing-24: 24px;
  --spacing-32: 32px;
  --spacing-40: 40px;
  --spacing-48: 48px;
  --spacing-72: 72px;
  --spacing-200: 200px;

  /* Border Radius */
  --radius-xl: 12px;
  --radius-2xl: 16px;
  --radius-2xl-2: 19px;
}
```
