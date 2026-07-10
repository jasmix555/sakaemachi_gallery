# 地域食品店デジタル体験 — Executive Pitch Prototype (Design Spec)

Date: 2026-07-07
Status: Approved (design authored by stakeholder, "implement the complete design")

## Goal

A single scrolling executive-presentation page proving we can build a premium,
reusable website system for Japanese local **food** businesses (specialty food
shops, local producers, gourmet stores, neighborhood food stores). Thesis line:
**「地域の味を、もっと近くに。」**

Management takeaways:
1. We can build premium websites for Japanese food businesses.
2. The system is reusable.
3. Each business can carry its own identity.
4. Modern sites increase trust and customer engagement.
5. Foundation later expands to bakeries, restaurants, other local businesses.

## Stack decision (resolved)

Brief text says "Tailwind CSS", but this project has **no Tailwind**. Existing
stack is React 19 + TypeScript + **SCSS modules** (BEM `&__`) + Framer Motion +
Swiper on Vite. The brief's own architecture section is entirely
`_tokens.scss` + `var(--…)` based. **Decision: SCSS modules + CSS custom
properties.** No new npm dependencies. Google Fonts added via `<link>` only.

## Theming engine (the point of the pitch)

`src/styles/_tokens.scss` — `:root` custom properties for color, type scale,
spacing, radius, shadow, layout rhythm. Every new SCSS module consumes
`var(--…)`. Rebranding = swapping variables. Theme-variant classes
(`.theme-traditional`, `.theme-gourmet`, `.theme-producer`) override a subset of
`--t-*` vars to re-skin the live template engine.

`src/data/businesses.ts` — config-driven single source of truth. A `foodStore`
config drives the site; three theme variants drive the engine switcher.

## Palette (pinned by brief)

- `--c-washi #f7f4ef` paper background / `--c-washi-deep #efe9df` panels
- `--c-sumi #1a1a1a` ink text / `--c-sumi-soft #4a453f` secondary
- `--c-indigo #243447` 藍 — trust / structural primary accent
- `--c-shu #b54a32` 朱 — vermillion — appetite / seasonal / CTA
- `--c-gold #a8905b` restrained premium accent (gourmet theme)
- hairline `rgba(26,26,26,0.14)`

Discipline: 藍 for structure/trust, 朱 for season/appetite/CTA. One bold move.

## Typography

- Display JP serif (mincho): **Shippori Mincho** — editorial, department-store.
- Body JP sans: **Zen Kaku Gothic New** — clean, warm.
- Latin kickers: Zen Kaku uppercase, wide letter-spacing.
- Fluid `clamp()` type scale in `:root`. JP body line-height 1.8.

## Signature element

**Vertical Japanese typography** (`writing-mode: vertical-rl`) for the hero
headline and recurring section eyebrows — authentic to premium Japanese
branding, not a generic SaaS default. Recurring thin vertical rule motif. The
climax signature moment is the **live theme-switching browser-frame** template
engine.

## Motion

Reuse existing Framer vocabulary only: `fadeUp`, `stagger`, `wipe-cover`,
`whileInView` (once). Calm, premium, trustworthy. Respect reduced-motion
(already in reset.css).

## Page structure

1. **Hero** — 「地域の味を、もっと近くに。」 vertical mincho headline, kicker
   `LOCAL FOOD BUSINESS EXPERIENCE`, supporting line, CTAs 商品を見る / 店舗について.
2. **Brand Story** — editorial magazine layout. 「商品には、生産者の想いがあります。」
   history, local connection, craftsmanship, ingredients, trust.
3. **Product Showcase** — signature / seasonal / recommended / gift. Cards:
   designed placeholder + name + desc + price placeholder + seasonal badge.
4. **Store Experience Features** — three animated icon groups: 集客 / 購入体験 / 関係づくり.
5. **Seasonal Campaign** — 春/夏/秋/冬 rhythm; website as ongoing platform.
6. **Before / After** — non-critical comparison: 従来型サイト → 来店につながる体験.
7. **Live Food Store Template Engine** — `BusinessTemplate` (Hero/About/
   Products/Gallery/Seasonal/Location/Contact/Footer) rendered inside a
   browser-frame preview with a theme switcher (Traditional / Gourmet /
   Producer). Switching updates colors, type, content, presentation. No routing.

## Placeholders

Only 6 generic images exist. Image slots render as **designed** placeholder
blocks: subtle paper texture + `商品写真` label + category caption. Never broken
images. Reusable `Placeholder` component.

## File map

- `index.html` — fonts, `lang="ja"`, title.
- `src/styles/_tokens.scss` (new, imported in `main.tsx`) — tokens + theme classes + body base.
- `src/data/businesses.ts` (new) — types + food-store config + 3 theme variants.
- `src/components/Placeholder/` (new) — designed image placeholder.
- `src/components/BusinessTemplate/` (new) — data-driven engine (sub-sections as internal components — one file, not eight; ponytail).
- `src/pages/Home/Sections/{Hero(rework),Story,Products,Features,Seasonal,BeforeAfter,TemplateEngine}/`.
- `src/components/Header/Header.tsx` — Japanese nav → new section IDs.
- `src/components/PageIntro/PageIntro.tsx` — brand mark, indigo panels.
- `src/pages/Home/Home.tsx` — compose new sections.
- Old `Concept` / `Gallery` sections left in place, unimported (not deleted — stakeholder's existing work).

## Out of scope

Routing, real photography, CMS/backend, real forms, bakery/restaurant variants
(explicitly "later"), i18n toggle (Japanese-primary is fixed).
