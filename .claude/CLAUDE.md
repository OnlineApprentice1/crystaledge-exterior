# CrystalEdge Exterior Cleaning — Quick Reference

**Trade:** Pressure Washing & Exterior Cleaning | **Location:** Peterborough, ON
**Archetype:** glacier-glass-clean-precision (Cool) | **Fonts:** Plus Jakarta Sans / Inter Tight

## Colour Tokens (OKLCH)
| Token | Value |
|-------|-------|
| --clr-primary | oklch(55% 0.16 235) |
| --clr-primary-light | oklch(70% 0.16 235) |
| --clr-primary-muted | oklch(45% 0.08 235) |
| --clr-accent | oklch(73% 0.13 185) |
| --clr-accent-muted | oklch(53% 0.08 185) |
| --clr-surface-1 | oklch(11% 0.01 235) |
| --clr-surface-2 | oklch(15% 0.01 235) |
| --clr-surface-3 | oklch(23% 0.02 235) |
| --clr-surface-4 | oklch(29% 0.03 235) |
| --clr-text-primary | oklch(95% 0.005 235) |
| --clr-text-secondary | oklch(75% 0.02 235) |
| --clr-text-muted | oklch(55% 0.02 235) |

## Mandatory Classes
- Cards: `card-featured`, `card-standard`, `card-compact` (NOT card-archetype)
- Buttons: `btn-profile`, `btn-profile-ghost`, `btn-lens-flare`
- Type: `type-hero`, `type-section`, `type-card`, `type-body`, `type-body-lg`, `type-small`
- Labels: `badge-label` | Sections: `section-spacious`, `section-standard`, `section-compact`

## Homepage Section Order
hero → testimonials → services → stats → process → cta

## Signature Moves
1. **Prismatic-border cards** → services section (`.card-prismatic` in archetype.css)
2. **Mist-fade sections** → section transitions (`.mist-fade-top`, `.mist-fade-bottom`)
3. **Lens-flare CTA** → CTA section (`.btn-lens-flare` in archetype.css)

## Key Paths
- Effects: `src/components/effects/` | Layouts: `src/components/layouts/`
- Palette TS: `src/lib/palette.ts` | Config: `src/config/site.ts`
- Archetype CSS: `src/styles/archetype.css` | Profile: `src/styles/profile.css`
