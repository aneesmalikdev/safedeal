# Page Override: Landing

Overrides `MASTER.md` for the public marketing landing page only.

## Purpose

Capture beta waitlist emails and pitch the multi-agent legal review pipeline to in-house counsel, legal ops, and freelance attorneys — and to investors scanning the same page.

## CTA (overrides MASTER generic "Contact Sales")

- **Primary:** "Join the Exclusive Beta Waitlist"
- **Nav secondary:** same waitlist action (button, not a fake link)
- **Closing form:** email capture + lifetime grandfathered pricing incentive
- Do not show a waitlist count unless it is current, verified, and dated
- Q3 limited spots: static copy only — no countdown animation

## Layout (masterplan wireframe)

1. **Top nav:** `logo.png` left · "How it Works" + "Guardrails" center anchors · Join Waitlist right
2. **Hero & Core Value** (`#hero`): off-white `--color-background` · hook + narrative + primary CTA · Triple Threat grid (`Clock`, `FileText`, `Shield`)
3. **Architecture & Playbook** (`#how-it-works`): pale sage `--color-muted` · `flowchart.png` · four agents · playbook-as-standard
4. **Trust, Guardrails & CTA** (`#guardrails`): off-white again · human-in-the-loop · encryption / never-train-public-models · closing hook · final form
5. **Footer:** copyright, contact email, privacy

## Assets

- Nav: `/logo.png` via `next/image` (priority — likely LCP). This file is a **full lockup** (shield mark + serif wordmark + tagline), not a tiny favicon-style glyph. Size and crop for the bar will be decided when we plan the header.
- Architecture: `/flowchart.png` (not priority)
- Icons: Phosphor `Clock`, `FileText`, `Shield`, `Lock` — `aria-hidden` when beside visible text

## Stack notes

- `app/page.tsx` stays a Server Component
- Waitlist form and mobile nav toggle are Client leaf components
- Skip GSAP until Section 1 is planned; when added, honor `prefers-reduced-motion`
