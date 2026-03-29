# Design Context — CrystalEdge Exterior Cleaning

## Archetype
- **Name:** glacier-glass-clean-precision
- **Colour family:** Cool (OKLCH hue 200-270)
- **Profile:** profile-cool.css — sharp corners, thin borders, uppercase labels, geometric precision
- **Visual identity:** Translucent glacial surfaces, crystalline frost effects, light refracting through ice. Every surface has clarity and sharpness. The glassmorphism panels create depth without weight.
- **This site should feel:** Pristine, precise, refreshing
- **This site should NOT feel:** Generic, cluttered, heavy

## Brand Token Overrides (from mood: pristine, precise, refreshing)
- **Animation base duration:** 0.5s (modern — medium speed)
- **Stagger delay:** 0.08s (quick cascade, technical feel)
- **Heading font-weight override:** 600-700 (medium-bold, crisp)
- **Preferred section density:** Systematic (consistent spacing with strategic variation)
- **Border treatment:** Thin/sharp (1px, minimal radius)
- **Hover intensity:** Moderate (translateY, border-color shifts)
- **Layout tendency:** Mixed (structured grids with occasional asymmetry)

## Expanded Colour Tokens

| Token | Value | Use For |
|-------|-------|---------|
| --clr-primary | `oklch(55% 0.16 235)` | Glacial blue — CTAs, key highlights, active states |
| --clr-primary-light | `oklch(70% 0.16 235)` | Hover states, emphasis, link text |
| --clr-primary-muted | `oklch(45% 0.08 235)` | Subtle backgrounds, disabled states |
| --clr-accent | `oklch(73% 0.13 185)` | Frost teal — badges, dividers, counters |
| --clr-accent-muted | `oklch(53% 0.08 185)` | Accent backgrounds, tinted panels |
| --clr-surface-1 | `oklch(11% 0.01 235)` | Page background (deepest) |
| --clr-surface-2 | `oklch(15% 0.01 235)` | Card backgrounds |
| --clr-surface-3 | `oklch(23% 0.02 235)` | Borders, elevated surfaces |
| --clr-surface-4 | `oklch(29% 0.03 235)` | Highest elevation, hover states |
| --clr-text-primary | `oklch(95% 0.005 235)` | Headings, primary body text |
| --clr-text-secondary | `oklch(75% 0.02 235)` | Supporting text, descriptions |
| --clr-text-muted | `oklch(55% 0.02 235)` | Labels, captions, fine print |

### Opacity Rules
- Gradient overlays on dark backgrounds: **minimum 0.15 opacity**
- Card borders: `border-base-300` or `border-accent/20` (visible)
- Subtle backgrounds: `bg-primary/10` to `bg-primary/20`
- Text on dark backgrounds: use `var(--clr-text-secondary)` minimum

## Typography
- **Heading:** `var(--font-heading)` = Plus Jakarta Sans — crisp, bold, modern geometric sans. Weight 600-700 for headings.
- **Body:** `var(--font-body)` = Inter Tight — compact, technical, highly legible. Weight 400-500.
- **Scale:** Use type classes — `type-hero`, `type-section`, `type-card`, `type-body-lg`, `type-body`, `type-small`
- **DO NOT hardcode text-4xl, text-2xl, etc.**

## Signature Effects

### 1. Prismatic-Border Cards (Services Section)
Use the `.card-prismatic` class from archetype.css. Conic gradient border that intensifies on hover.
```tsx
<div className="card-prismatic">
  {/* Card content */}
</div>
```

### 2. Mist-Fade Sections (Section Transitions)
Use `.mist-fade-top` and `.mist-fade-bottom` classes from archetype.css to blur section edges.
```tsx
<section className="section-standard mist-fade-top relative">
  {/* Section content */}
</section>
```

### 3. Lens-Flare CTA (CTA Button)
Add `.btn-lens-flare` class to the primary CTA button. Light streak sweeps on hover.
```tsx
<a className="btn-profile btn-lens-flare">Get Your Free Quote</a>
```

## Layout Rules for This Build
- **Hero layout:** Glassmorphism panel centred over gradient background. Use glass-panel class.
- **Primary card pattern:** Prismatic-border cards in offset grid (SectionOffsetGrid)
- **Container widths:**
  - Narrow: `max-w-4xl` for testimonials, stats
  - Standard: `max-w-6xl` for services, process
  - Wide: `max-w-7xl` for hero
- **Section spacing:**
  - `section-spacious` for hero, CTA
  - `section-standard` for testimonials, services, process
  - `section-compact` for stats bar
- **Section dividers:** Mist-fade transitions (no hard lines)
- **Section backgrounds:**
  - `section-bg-deep` for hero, CTA
  - `section-bg-gradient` for services, process
  - `section-bg-texture` for testimonials (grid pattern)
  - `section-bg-frost` for stats

## Anti-Patterns for This Build
- Do NOT center every heading — testimonials and process use left-aligned headings
- Do NOT use symmetrical 3-column grids — services uses offset grid, testimonials uses stacked/asymmetric
- Do NOT use the same section-bg for consecutive sections
- Do NOT make all sections the same density
- Do NOT use emoji icons — use Lucide React
- Do NOT use `.card-archetype` — use `.card-featured`, `.card-standard`, `.card-compact`, or `.card-prismatic`
- Do NOT hardcode text sizes — use type classes
- Do NOT use `transition-all` — specify properties

## What Already Exists (do not rebuild)
- `Reveal.tsx` — scroll animation wrapper. `<Reveal direction="up|left|right" delay={0}>`.
- `StaggerGroup.tsx` — stagger children. `<StaggerGroup staggerDelay={0.08}>`.
- `src/styles/profile.css` — cool profile: card tiers, badges, buttons, dividers, section bgs.
- `src/styles/archetype.css` — glass-panel, card-prismatic, mist-fade, btn-lens-flare, frost-grain, section-bg-frost.
- `src/components/effects/` — WaveDivider, GradientSweep, RingBorder, TracePath, GlowCursor, ParticleField.
- `src/components/layouts/` — SectionBentoGrid, SectionZigzag, SectionFullBleed, SectionStatsBar, etc.
- `globals.css` — Tailwind + DaisyUI crystaledge theme + font tokens configured.
- `config/site.ts` — all business info. `palette.ts` — hex values for OG images.
