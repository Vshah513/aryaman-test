# RenovaTerra — DESIGN SYSTEM LOCK (Phase 0 output)

Paste the block below into the Master Context Block's
`[DESIGN SYSTEM — LOCKED AFTER PHASE 0]` slot for all later phases. These values
override the starting tokens.

---

## ▦ DESIGN SYSTEM LOCK

**Stack:** Next.js 16 (App Router, Turbopack) · React 19.2 · TypeScript · Tailwind
CSS v4 (CSS-first `@theme` in `src/app/globals.css`) · Radix UI primitives
(`radix-ui` unified pkg) · `clsx` + `tailwind-merge` (`cn()` in `src/lib/utils.ts`).
Tokens are Tailwind utilities — use the utility, not raw hex.

### Color (final, post-AA)
| Token | Hex | Utility | Use |
|---|---|---|---|
| Ink | `#0A0E17` | `bg-ink` / `text-ink` | dark anchor / dark sections |
| Ink Raised | `#131A28` | `bg-ink-raised` | raised surfaces on dark |
| Signal Red | `#E5342A` | `bg-red` / `text-red` | accent, the dot, **large** text only |
| Red Deep | `#C42A22` | `bg-red-deep` / `text-red-deep` | **button fills**, small red-on-light |
| Paper | `#F6F4F0` | `bg-paper` | warm off-white page bg |
| White | `#FFFFFF` | `bg-white` | cards on paper |
| Steel Dark | `#2B3854` | `border-steel-dark` | hairlines on ink |
| Steel | `#D9DCE3` | `border-steel` | hairlines on paper |
| Steel Strong | `#C2C8D4` | `border-steel-strong` | input borders |
| Text ink-primary | `#141925` | `text-ink-primary` | body on paper (14:1 ✓) |
| Text ink-secondary | `#5A6473` | `text-ink-secondary` | secondary on paper (5.5:1 ✓) |
| Text ink-muted | `#8A92A1` | `text-ink-muted` | **decorative / large only** (2.9:1) |
| Text paper-primary | `#F6F4F0` | `text-paper-primary` | primary on ink (16.9:1 ✓) |
| Text paper-secondary | `#AEB6C4` | `text-paper-secondary` | secondary on ink (9.1:1 ✓) |

**AA rules that bind every page:** primary buttons = **red-deep** fill + white
(5.7:1 ✓); bright **red** (#E5342A) on white is 4.3:1 → use for **large/bold or the
dot only**, never small body text; small red text on paper must be **red-deep**
(5.0:1 ✓); **ink-muted** is non-essential/large text only. Logo red→blue gradient
is special-use (the mark) — kill all other gradients.

### Type
- Display: **Space Grotesk** 500/600/700 → `font-display`
- Body: **Inter** 400/500/600 → `font-sans` (default on `<body>`)
- Mono: **Space Mono** 400/700 → `font-mono` (and the `.label` utility)
- Fluid sizes (clamp): `text-display` 40→88 · `text-h1` 32→56 · `text-h2` 26→40 ·
  `text-h3` 20→28 · `text-body-l` 18→20 · `text-body` 16→17 · `text-label` 13.
- `.label` = mono, uppercase, 0.12em tracking — for indices/coordinate markers.
- **Always left-aligned. Never justify.**

### Layout / spacing / radius
- 4px base scale (Tailwind default). `section-y` utility = fluid 64→160 vertical.
- `Container` = max-width 1440, gutters 20px mobile / 32→48 desktop.
- `Grid` = 4-col mobile / 12-col desktop.
- Radius: `rounded-sm` 4px (inputs/buttons) · `rounded-md` 6px (cards) · `rounded-none`
  for large surfaces. Prefer 1px hairline borders over shadows.

### Motion
- Easing `cubic-bezier(0.22,1,0.36,1)`; durations 180/320/640ms.
- Effects: scroll fade-and-rise (`Reveal`), count-up (`Stat`), header shrink, hover
  lifts. **All gated on `prefers-reduced-motion` globally** (base layer + per-component).

### Components (import from `@/components/...`)
`ui/`: **Button** (primary/secondary/ghost · sm/md/lg · `withArrow`), **Card**
(`interactive`), **SectionHeader** (`index`/`label`/`title`/`tone`), **Container**,
**Grid**, **Tag**, **Stat** (count-up), **Reveal** (`delay`), **BlueprintTexture**
(`variant`/`withMarkers`), **DuotoneImage** + **DuotoneDefs** (`grade`:
neutral|signature). `ui/form/`: **Field**, **Input**, **Textarea**, **Select**
(Radix), **FileUpload**. `layout/`: **Header**, **MobileNav** (Radix Dialog),
**MobileActionBar** (Enquire·Call·WhatsApp), **Footer**, **Logo** (`tone`).

### Conventions
- `tone="ink"` = dark text (on paper) · `tone="paper"` = light text (on ink).
- Every page opens with a **dark hero band** (header is transparent-over-hero →
  solid on scroll).
- Site content (nav, contact, registrations, services) lives in `src/lib/site.ts`.
- Imagery: every photo runs through `DuotoneImage`. No raw stock, no collages.

### Open items flagged for the client (do not silently resolve)
- Canonical EPC vertical list — 6 (live site) vs 8 (footer implies Civil & Industrial,
  Oil & Gas). `site.ts` lists 8 pending confirmation.
- Logo: inline placeholder mark + `/public/logo-*.svg` placeholders — swap for the real
  asset and **pin the exact logo red** (currently #E5342A).
- LinkedIn URL in `site.ts` is a placeholder.
- Duotone demo art is placeholder SVG; real photography lands in later phases.

## ▦ END DESIGN SYSTEM LOCK
