# Implementation Plan — CrystalEdge Exterior Cleaning

## Phase 4 — Structure

### Task 4.1: Header
- **File:** `src/components/Header.tsx`
- **Layout:** Fixed top bar with logo-left, nav-centre, CTA-right. Mobile: hamburger + slide-in drawer from right. Semi-transparent glass-panel background on scroll.
- **Animation:** None on load. Glass backdrop blur appears after 50px scroll.
- **Anti-pattern:** Do NOT use a chunky opaque header. Must feel light and crystalline.
- **Responsive:** Desktop: full nav links. Tablet: hamburger. Mobile: hamburger + stacked CTA.
- **Acceptance:** Logo left-aligned. Nav links: Home, Services, About, Contact. CTA button: "Get a Free Quote" with btn-profile class. Mobile menu works with smooth transition. Glass effect visible on scroll.

### Task 4.2: Footer
- **File:** `src/components/Footer.tsx`
- **Layout:** 4-column grid (brand, quick links, services, contact). Bottom bar with privacy/terms links. Diamond divider-profile separating footer from content.
- **Animation:** None (intentional stillness).
- **Anti-pattern:** Do NOT use a minimal single-line footer. Multi-column with real content.
- **Responsive:** Desktop: 4 columns. Tablet: 2x2 grid. Mobile: single column stacked.
- **Acceptance:** All nav links present. Privacy + Terms linked. Phone and email clickable. Service area mentioned. Copyright with current year.

### Task 4.3: Reveal + StaggerGroup
- **Files:** `src/components/Reveal.tsx`, `src/components/StaggerGroup.tsx`
- **Layout:** Utility wrappers (no visual layout).
- **Animation:** Reveal: fade-up, slide-left, slide-right, scale-up, blur-sharpen, rotate-in, clip-reveal. StaggerGroup: configurable delay per child. All respect useReducedMotion.
- **Anti-pattern:** Do NOT hard-code a single animation. Must support direction prop.
- **Responsive:** N/A — wrapper components.
- **Acceptance:** Both components accept children. Reveal has direction, delay, duration props. StaggerGroup has staggerDelay prop. useReducedMotion skips all animation.

---

## Phase 5 — Homepage

### Task 5.1: HeroSection
- **File:** `src/components/home/HeroSection.tsx`
- **Layout:** Full-viewport section with dark gradient background (surface-1 base with radial primary glow at 0.15 opacity). Centred glass-panel containing: headline, subtitle, two CTA buttons (primary + ghost). Subtle frost-grain overlay on background. 3-5 floating translucent circles (CSS, very slow drift, 20s+ loop).
- **Animation:** `scale-up+parallax` — glass panel scales from 0.95 to 1.0 on load. Background gradient shifts slightly on scroll (parallax).
- **Anti-pattern:** Do NOT centre plain text over a stock photo. The glass panel IS the hero — the gradient background is atmospheric, not image-based.
- **Responsive:** Desktop: glass panel max-w-3xl centred with generous padding. Tablet: panel fills more width (max-w-xl). Mobile: full-width panel, reduced padding, floating circles hidden.
- **Acceptance:** Glass panel visible with frosted blur. Headline: "Pristine Results. Every Surface. Every Time." Primary CTA: "Get Your Free Quote" (btn-profile btn-lens-flare). Ghost CTA: "See Our Work" (btn-profile-ghost). Frost grain visible. Floating circles drift on desktop only. Section uses section-spacious + section-bg-deep.

### Task 5.2: TestimonialsSection
- **File:** `src/components/home/TestimonialsSection.tsx`
- **Layout:** Left-aligned heading "What Our Clients Say" with badge-label above it. Below: 3 testimonial cards in a stacked asymmetric layout — first card full-width, second and third side by side below. Cards use card-featured with 5-star ratings (Lucide Star icons), quote text, client name and location.
- **Animation:** `rotate-in+cascade` — each card rotates in (-3° to 0°) with cascade stagger.
- **Anti-pattern:** Do NOT use a carousel. Do NOT centre the heading. Do NOT use identical card sizes — vary the layout.
- **Responsive:** Desktop: 1 full-width + 2 side-by-side. Tablet: all stacked full-width. Mobile: stacked, reduced padding.
- **Acceptance:** 3 testimonials with realistic Peterborough-area quotes. Star ratings visible (Lucide Star, text-accent). Client names and locations. Heading left-aligned. Section uses section-standard + section-bg-texture.

### Task 5.3: ServicesSection
- **File:** `src/components/home/ServicesSection.tsx`
- **Layout:** Centred heading with badge-label. Below: 5 service cards in SectionOffsetGrid layout (alternating offset positions). Each card uses card-prismatic class with Lucide icon, service name (type-card), and 2-line description. Link to full services page on each.
- **Animation:** `slide-alternate` — odd cards slide from left, even from right.
- **Anti-pattern:** Do NOT use a symmetrical 3-column grid. The offset grid creates visual interest. Do NOT use emoji for icons.
- **Responsive:** Desktop: offset grid (2 rows, alternating 3/2). Tablet: 2-column grid. Mobile: single column stacked.
- **Acceptance:** 5 services: Pressure Washing, Soft Washing, Deck & Fence, Roof Cleaning, Commercial. Each with Lucide icon (Droplets, SprayCanIcon, Fence, Home, Building). Prismatic borders visible and intensify on hover. Section uses section-standard + section-bg-gradient.

### Task 5.4: StatsSection
- **File:** `src/components/home/StatsSection.tsx`
- **Layout:** SectionStatsBar layout — horizontal bar with 4 stats in a row. Each stat: large number (type-hero-sub), label below (type-small). Divider-profile between stats. Compact vertical padding.
- **Animation:** `blur-sharpen+counter+pop` — numbers blur-sharpen into view, count up to final value, then pop (slight scale overshoot 1.05).
- **Anti-pattern:** Do NOT make this a tall section. Stats bar should be compact and punchy — section-compact density.
- **Responsive:** Desktop: 4 in a row. Tablet: 2x2 grid. Mobile: 2x2 grid with smaller type.
- **Acceptance:** 4 stats: "8+" years, "2,500+" properties, "180+" 5-star reviews, "100%" satisfaction. Numbers count up when scrolled into view. Accent colour on numbers. Section uses section-compact + section-bg-frost.

### Task 5.5: ProcessSection
- **File:** `src/components/home/ProcessSection.tsx`
- **Layout:** Left-aligned heading. Below: 4 steps in SectionZigzag layout — alternating image-left/text-right, then image-right/text-left. Each step has a number badge (badge-label), step name (type-card), description (type-body), and placeholder image.
- **Animation:** `fade-up+wave` — steps fade up with sinusoidal delay across the 4 items.
- **Anti-pattern:** Do NOT use a numbered list or a horizontal timeline. Zigzag layout creates visual movement and breaks monotony after the compact stats bar.
- **Responsive:** Desktop: zigzag (image + text alternating sides). Tablet: stacked (image on top, text below). Mobile: same as tablet, tighter padding.
- **Acceptance:** 4 steps: Inspect, Protect, Clean, Reveal. Each with a descriptive paragraph and Unsplash placeholder. Step numbers in badge-label style. Section uses section-standard + section-bg-gradient.

### Task 5.6: CTASection
- **File:** `src/components/home/CTASection.tsx`
- **Layout:** Centred layout inside glass-panel with frost-grain overlay. Headline (type-section), supporting paragraph (type-body-lg), and single CTA button (btn-profile btn-lens-flare). Generous whitespace — section-spacious.
- **Animation:** `none` (intentional stillness — let the words land after animated sections above).
- **Anti-pattern:** Do NOT add extra elements, cards, or images. CTA should be minimal and focused — headline + paragraph + button.
- **Responsive:** Desktop: max-w-2xl centred within glass panel. Tablet: max-w-lg. Mobile: full-width, reduced padding.
- **Acceptance:** Headline: "Ready for a Cleaner Property?" Paragraph with brief pitch. CTA: "Get Your Free Quote" with lens-flare effect. Glass panel visible. Section uses section-spacious + section-bg-deep.

### Task 5.7: Homepage Assembly
- **File:** `src/app/page.tsx`
- **Layout:** Wire all sections in order: HeroSection → TestimonialsSection → ServicesSection → StatsSection → ProcessSection → CTASection.
- **Animation:** N/A — individual sections handle their own animations.
- **Anti-pattern:** Do NOT add spacing between sections — mist-fade transitions handle visual separation.
- **Responsive:** N/A — sections handle their own responsive behaviour.
- **Acceptance:** All 6 sections render in correct order. Page scrolls smoothly. No layout breaks between sections.

---

## Phase 6 — Inner Pages

### Task 6.1: Services Page (Category Tabs)
- **File:** `src/app/services/page.tsx`
- **Layout variant:** E — Category Tabs. Two tabs: "Residential" and "Commercial". Each tab reveals a grid of service cards. Below tabs: FAQ accordion with 8 questions. Page hero: compact header with heading + breadcrumb.
- **Animation:** Tab switch: fade transition. Cards: fade-up+cascade within each tab. FAQ: accordion expand/collapse.
- **Anti-pattern:** Do NOT show all services in one flat list. Tabs create meaningful grouping and reduce cognitive load.
- **Responsive:** Desktop: tab bar + 3-column card grid. Tablet: tab bar + 2-column. Mobile: tab bar (full-width buttons) + single column.
- **Acceptance:** 2 tabs with 3 residential and 2 commercial services. Each service card: icon, title, description, "Learn More" link. 8 FAQ items. Page metadata set.

### Task 6.2: About Page (Magazine Layout)
- **File:** `src/app/about/page.tsx`
- **Layout variant:** D — Magazine. Large feature image at top (Unsplash placeholder), pull quote in accent colour, multi-column body text with drop cap on first paragraph. Values grid below (3 values in card-standard). Marcus Webb's name appears here (and only here).
- **Animation:** Feature image: clip-reveal. Body: fade-up. Values: scale-up+cascade.
- **Anti-pattern:** Do NOT use a basic text-left/image-right split. Magazine layout is editorial and premium.
- **Responsive:** Desktop: 2-column text with feature image spanning full width. Tablet: single column with pull quote. Mobile: single column, no drop cap.
- **Acceptance:** Marcus Webb named as owner. Company story since 2018. 3 values with icons. Peterborough/Kawarthas local details. Canadian English. Page metadata set.

### Task 6.3: Contact Page (Map Hero + Form Below)
- **File:** `src/app/contact/page.tsx` + `src/app/api/contact/route.ts`
- **Layout variant:** B — Map Hero + Form Below. Full-width Google Maps embed at top (iframe). Below: 2-column layout — form on left (name, email, phone, service type dropdown, property type, message), contact info cards on right (phone, email, location, hours).
- **Animation:** Map: none. Form: fade-up. Contact cards: slide-right+cascade.
- **Anti-pattern:** Do NOT hide the map. It must be prominent at the top — this is a local service.
- **Responsive:** Desktop: map full-width + 2-column form/info below. Tablet: map + stacked form and info. Mobile: smaller map + single column.
- **Acceptance:** Google Maps embed visible. Form with all 6 fields. Submit sends to API route (Resend). Contact cards with phone (clickable), email (clickable), address, hours. Canadian English. Page metadata set.

---

## Phase 7 — SEO & Legal

### Task 7.1: SEO Files
- **Files:** `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/opengraph-image.tsx`, `public/llms.txt`
- **Layout:** N/A — functional files.
- **Animation:** N/A.
- **Anti-pattern:** OG image must use hex colours from palette.ts (NOT oklch — Satori limitation).
- **Responsive:** OG image: 1200x630 fixed.
- **Acceptance:** robots.ts allows all crawlers + sitemap URL. sitemap.ts lists all pages with priorities. OG image renders business name + tagline in palette colours. llms.txt describes the business.

### Task 7.2: Legal Pages
- **Files:** `src/app/privacy/page.tsx`, `src/app/terms/page.tsx`
- **Layout:** Single column, max-w-3xl centred. Simple prose with section headings.
- **Animation:** None.
- **Anti-pattern:** Do NOT over-style. Clean, readable legal text.
- **Responsive:** Single column at all breakpoints — just adjust padding.
- **Acceptance:** Privacy: PIPEDA-compliant, mentions CrystalEdge Exterior Cleaning by name. Terms: basic service terms. Both linked from footer. Canadian English.

---

## Anti-Sameness Self-Review

- [x] **Layout count:** 1 centred section (hero glass panel) + 1 centred (CTA) = 2 ≤ 2 maximum
- [x] **Grid count:** 1 offset grid (services) + 0 standard grids = 1 ≤ 2 maximum
- [x] **Asymmetry present:** Testimonials (stacked asymmetric), Process (zigzag)
- [x] **Animation variety:** 6 different entrance types — scale-up, rotate-in, slide-alternate, blur-sharpen, fade-up, none
- [x] **Intentional stillness:** CTA has animation: none
- [x] **Spacing variety:** section-spacious (hero, CTA), section-standard (testimonials, services, process), section-compact (stats)
- [x] **No repeat dividers:** Mist-fade transitions throughout — intentionally uniform fog effect (on-brand for glacier)
- [x] **Signature moves assigned:** prismatic-border → services, mist-fade → all transitions, lens-flare → CTA button

## Prompt Tier Breakdown
- Tier 1 (≤250): Header, Footer, Reveal (3 tasks)
- Tier 2 (≤500): Hero, Testimonials, Services, Stats, Process, CTA, Services Page, About Page, Contact Page, SEO, Legal (11 tasks)
- Tier 3 (≤650): None needed
