# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/safedeal-ai/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** SafeDeal AI
**Generated:** 2026-08-25 20:51:39
**Verified overlay:** 2026-08-25 (AGENT.md + UI UX Pro Max domain searches)
**Category:** Legal Tech SaaS (AI contract review)
**Design Dials:** Variance 3/10 (Centered / Minimal) | Motion 3/10 (Subtle) | Density 2/10 (Spacious)

---

## Verification Notes

UI UX Pro Max recommended **Trust & Authority + Conversion** with **Minimalism & Swiss Style**. Those pattern and style choices are kept.

The auto-picked **navy / gold + EB Garamond / Lato** palette is a traditional law-firm pairing. It is **not** used. AGENT.md and the masterplan require:

- Soft off-white background (`#F9FAF8`)
- Forest / sage green accents and buttons
- Dark charcoal body text (not harsh black)
- Clean modern sans-serif (Inter or Open Sans)

**Verified replacements:**

- **Color:** Real Estate / Property trust teal (`#0F766E` primary, white on-primary) from `--domain color` — forest/teal authority, not emerald neon.
- **Typography:** **Minimal Swiss** (Inter / Inter) from `--domain typography` — matches Swiss Style and AGENT.md.
- **Icons:** Phosphor outline — `Clock`, `FileText`, `Shield` / `Lock` from `--domain icons`.
- **Stack:** Next.js App Router — `priority` on LCP images; keep `'use client'` on leaf components only.

---

## Global Rules

### Color Palette

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary | `#0F766E` | `--color-primary` |
| On Primary | `#FFFFFF` | `--color-on-primary` |
| Secondary | `#4F6F62` | `--color-secondary` |
| On Secondary | `#FFFFFF` | `--color-on-secondary` |
| Accent/CTA | `#1B5E4B` | `--color-accent` |
| On Accent/CTA | `#FFFFFF` | `--color-on-accent` |
| Background | `#F9FAF8` | `--color-background` |
| Foreground | `#2C3338` | `--color-foreground` |
| Card | `#FFFFFF` | `--color-card` |
| Card Foreground | `#2C3338` | `--color-card-foreground` |
| Muted | `#EEF4F0` | `--color-muted` |
| Muted Foreground | `#4B5563` | `--color-muted-foreground` |
| Border | `#D5DDD6` | `--color-border` |
| Destructive | `#DC2626` | `--color-destructive` |
| On Destructive | `#FFFFFF` | `--color-on-destructive` |
| Ring | `#0F766E` | `--color-ring` |

**Color Notes:** Soft off-white canvas + forest/sage trust greens + charcoal text. Alternate section surfaces use `--color-muted` (`#EEF4F0`, very pale sage).

### Typography

- **Heading Font:** Inter
- **Body Font:** Inter
- **Mood:** minimal, clean, swiss, functional, professional
- **Google Fonts:** [Inter](https://fonts.google.com/specimen/Inter)
- **Implementation:** `next/font/google` — Inter with weights 400, 500, 600, 700. Do not use a CSS `@import` for fonts.

**Scale (spacious, Swiss):**

| Role | Size | Weight | Tracking |
|------|------|--------|----------|
| Display | `clamp(2.25rem, 4vw, 3.5rem)` | 700 | `-0.03em` |
| H1 | `2rem` / `32px` | 600 | `-0.02em` |
| H2 | `1.5rem` / `24px` | 600 | `-0.01em` |
| Body | `1.125rem` / `18px` | 400 | `0` |
| Small / labels | `0.875rem` / `14px` | 500 | `0.04em` uppercase for labels only |

### Spacing Variables

*Density: 2/10 — Spacious*

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `24px` / `1.5rem` | Standard padding |
| `--space-lg` | `32px` / `2rem` | Card padding |
| `--space-xl` | `48px` / `3rem` | Large gaps |
| `--space-2xl` | `64px` / `4rem` | Section vertical padding (mobile+) |
| `--space-3xl` | `96px` / `6rem` | Hero / desktop section padding |

### Shadow Depths

Keep shadows sharp and light — Swiss Style, not soft-glow SaaS.

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(44,51,56,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 12px rgba(44,51,56,0.06)` | Cards, buttons |
| `--shadow-lg` | `0 10px 24px rgba(44,51,56,0.08)` | Elevated cards |
| `--shadow-xl` | `0 20px 40px rgba(44,51,56,0.10)` | Featured panels |

### Focus

WCAG 2.2 visible focus: `outline: 2px solid currentColor; outline-offset: 2px` with ring color `--color-ring`. Do not use a 1px low-contrast glow as the only indicator.

---

## Component Specs

### Buttons

```css
.btn-primary {
  background: var(--color-accent);
  color: var(--color-on-accent);
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: background-color 200ms ease, box-shadow 200ms ease;
  cursor: pointer;
}

.btn-primary:hover {
  background: var(--color-primary);
}

.btn-primary:focus-visible {
  outline: 2px solid var(--color-ring);
  outline-offset: 2px;
}

.btn-secondary {
  background: transparent;
  color: var(--color-primary);
  border: 2px solid var(--color-primary);
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: background-color 200ms ease, color 200ms ease;
  cursor: pointer;
}

.btn-secondary:hover {
  background: var(--color-muted);
}
```

Do not use layout-shifting hover transforms (`translateY`, `scale`) on buttons.

### Cards

```css
.card {
  background: var(--color-card);
  color: var(--color-card-foreground);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 24px;
  box-shadow: var(--shadow-sm);
  transition: box-shadow 200ms ease;
}

.card:hover {
  box-shadow: var(--shadow-md);
}
```

Cards that are not links/buttons must not use `cursor: pointer`.

### Inputs

```css
.input {
  padding: 12px 16px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  font-size: 16px;
  color: var(--color-foreground);
  background: var(--color-card);
  transition: border-color 200ms ease, box-shadow 200ms ease;
}

.input:focus-visible {
  border-color: var(--color-primary);
  outline: 2px solid var(--color-ring);
  outline-offset: 2px;
}
```

---

## Style Guidelines

**Style:** Minimalism & Swiss Style

**Keywords:** Clean, simple, spacious, functional, white space, high contrast, geometric, sans-serif, grid-based, essential

**Best For:** Enterprise apps, dashboards, documentation sites, SaaS platforms, professional tools

**Key Effects:** Subtle hover (200-250ms), smooth transitions, sharp shadows if any, clear type hierarchy, fast loading

### Page Pattern

**Pattern Name:** Trust & Authority + Conversion (adapted for beta waitlist)

- **Conversion Strategy:** Human-in-the-loop + enterprise security badges. Low-friction email waitlist. Lifetime grandfathered pricing as the closer — never fabricate waitlist counts or countdown scarcity. Q3 limited spots may be noted as static copy only.
- **CTA Placement:** Primary **"Join the Exclusive Beta Waitlist"** in the hero and a secondary duplicate in the nav. Final waitlist form at page end.
- **Section Order (masterplan):** Nav → Hero & Core Value (incl. Triple Threat grid) → Architecture & Playbook → Trust, Guardrails & CTA → Footer

---

## Motion

**Scroll Reveal** (Subtle) — Trigger: scroll (viewport enter) | Duration: 300-400ms | Easing: `power1.out`

```js
gsap.from(el, { opacity: 0, y: 12, duration: 0.35, ease: 'power1.out', scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none reverse' } });
```

**Framework notes:** Register ScrollTrigger once. Skip non-essential motion when `prefers-reduced-motion: reduce` and render the final state immediately.

- Keep the y offset small (8-16px) so it reads as a fade, not a slide
- Do not hide below-the-fold SEO content as `opacity: 0` without a no-JS fallback
- `toggleActions: 'play none none reverse'` avoids replaying on every scroll direction change

---

## Anti-Patterns (Do NOT Use)

- Outdated design
- Hidden credentials
- AI purple/pink gradients
- Greenwashing / fake eco claims
- Fabricated scarcity, fake waitlist counts, or auto-rotating logo carousels without pause/stop
- Traditional law-firm serif + navy/gold (conflicts with AGENT.md)
- Cyberpunk / Orbitron / neon greens

### Additional Forbidden Patterns

- **Emojis as icons** — Use Phosphor SVG icons
- **Missing cursor:pointer** — Interactive controls only
- **Layout-shifting hovers** — Avoid scale/translate that shift layout
- **Low contrast text** — Maintain 4.5:1 minimum for body text
- **Instant state changes** — Transitions 150-300ms
- **Invisible focus states** — 2px visible focus ring required

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (Phosphor SVG)
- [ ] All icons from one family and weight (`regular` outline)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
- [ ] `next/image` `priority` only on above-fold LCP images
- [ ] Page files remain Server Components; client interactivity is leaf-only
