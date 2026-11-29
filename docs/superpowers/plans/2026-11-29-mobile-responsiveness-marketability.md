# Mobile Responsiveness & Marketability Finishing Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the Ayat Learning Center website into a highly dynamic, thumb-friendly, and high-converting mobile storefront (`360px`–`430px` phones & `768px` tablets) while preserving the approved Red Riso desktop layout (`1440×900`) and strict brand rules.

**Architecture:** Reduce mobile vertical scroll fatigue (`14,054px` on `/`, `10,749px` on `/karya-lain`, `9,764px` on `/penulis`) through responsive layout choreography and progressive disclosure (`< lg` only): compacting Hero above-the-fold with a visible clickable book cover, adding mobile segmented tabs & horizontal snap carousels for long feature/pricing walls, adding a smart scrolled frosted Navbar + thumb-zone `MobileStickyBar`, and upgrading `/karya-lain` to a 2-column mobile bookstore grid alongside a bottom-sheet-ergonomic `CheckoutDrawer`. All code follows `@super-code` discipline (surgical edits, zero bloat, zero desktop regressions).

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/postcss`), Framer Motion, `@phosphor-icons/react`.

## Global Constraints

- Brand: **Ayat Learning Center — Metode Ayat (Juz 30 only)**, palette crimson (`#C8282B`), deep maroon (`#7E1418`), gold (`#F2B63D`), warm paper (`#FAF3E8`), cream (`#FFFBF4`), ink (`#1E1415`).
- Zero emojis anywhere in UI or code (`@phosphor-icons/react` only).
- Zero tilted/rotated static badges, stickers, or UI cards (`RisoSticker` has no `tilt` prop; zero `-rotate-*` / `rotate-*` decorative tilts).
- Curiosity-first funnel on `/`: keep all price figures out of the Navbar, Hero, marquee, differentiator, benefits, video, showcase, and pre-pricing sticky bar; reveal prices only in `#opsi-pembelian` and `CheckoutDrawer`.
- Keep all Hero/Navbar decluttering intact: zero subtitle text beside Navbar CTA, zero caption/flip button below Hero book, single-column left-aligned section headers.
- Desktop multi-column grids (`lg+`) remain intact visually at `1440×900`.
- Minimum `44px` tap target height (`min-h-[44px]`) for primary navigation, category filter pills, checkout actions, and stepper controls on mobile.
- PowerShell chaining on Windows: use `npm run lint; if ($?) { npm run build }`.

## Review Focus

1. **Horizontal Overflow Guard on Swipeable Containers:** Horizontal snap lists (Hero pills, 3-pillar cards, `/karya-lain` category bar) must never widen `document.documentElement.scrollWidth` past `375px` or `390px` (apply `overflow-x-clip` on sections/containers and `.no-scrollbar`).
2. **Hero Above-the-Fold Fit (`375×812` & `390×844`):** Headline, compact clickable Juz 30 cover, both Hero CTAs, author link, and ISBN pill must remain unclipped at `y = 0` without vertical crowding or breaking single-line Navbar layout.
3. **Overlay Collision Between `MobileStickyBar`, `SocialProofToast`, and `#opsi-pembelian`:** `MobileStickyBar` must hide at `y = 0`, when `CheckoutDrawer` opens, and when `#opsi-pembelian` / `#bab-gratis` checkout areas are visible; `SocialProofToast` on mobile (`< 640px`) must wait/anchor cleanly above `MobileStickyBar` (`bottom-[76px]`) so it never covers the Hero author/ISBN bar or sticky CTA.
4. **Navbar Contrast & Bleed Guard When Scrolled on `/`:** When `scrollY > 24`, mobile header gaps between left/center/right pills must use a unified light or dark frosted strip (`backdrop-blur-md`) matching `isLightBehind` so scrolled text never bleeds between pills.
5. **Ergonomic Input & Hydration Consistency in `CheckoutDrawer` & Dynamic Accordions/Tabs:** Inputs maintain `text-base sm:text-sm` (`16px` mobile font prevents iOS Safari zoom), stepper/tier buttons stay easily tappable (`>= 40px–44px`), and mobile tabs/accordions keep initial server/client markup hydration-clean without layout flash.

---

### Task 1: CSS Utilities & Unified Scrolled Mobile Navbar

**Files:**
- Modify: `src/app/globals.css:140-227`
- Modify: `src/components/Navbar.tsx:18-225`

**Interfaces:**
- Add `.no-scrollbar` utility class in `src/app/globals.css`.
- Update `Navbar()` in `src/components/Navbar.tsx` to track `isScrolled` alongside `isLightBehind`.

- [ ] **Step 1: Add `.no-scrollbar` utility in `src/app/globals.css`**
  Append `.no-scrollbar` (`scrollbar-width: none; -ms-overflow-style: none;` + `::-webkit-scrollbar { display: none; }`) for horizontal snap bars on mobile without ugly OS scrollbars.

- [ ] **Step 2: Add frosted scroll backdrop & `min-h-[44px]` mobile touch targets in `src/components/Navbar.tsx`**
  - Track `const [isScrolled, setIsScrolled] = useState(false);` updated inside `checkBackdropTone()` via `setIsScrolled(window.scrollY > 24)`.
  - On mobile/tablet (`< lg`), when `isScrolled` is true, apply a unified full-width frosted strip on `<header>` (`border-b backdrop-blur-md shadow-sm`, using `bg-paper/92 border-ink/10` when `isLightBehind` else `bg-red-deep/92 border-cream/15`) and uniform header height `py-2.5 sm:py-3 lg:bg-transparent lg:backdrop-blur-none lg:border-b-0 lg:shadow-none` so desktop keeps its floating look while mobile stops background text bleed between pills.
  - Enlarge mobile menu trigger button (`h-[44px] lg:h-[36px]`) and right `"Pesan"` CTA (`h-[44px] sm:h-[38px] lg:h-[34px]`) plus center logo link `min-h-[44px] lg:min-h-0` to pass `>= 44px` mobile touch target audits while keeping single-line `375px` fit (`gap-1.5 px-2.5`).

---

### Task 2: Mobile Above-the-Fold Hero Book Showcase & Compact Rhythm

**Files:**
- Modify: `src/components/HomeBookClient.tsx:100-270`

**Interfaces:**
- Preserve Hero desktop (`lg:grid-cols-12`) visual untouched (`1440×900`).
- Add responsive `< lg` compact clickable Juz 30 book visual above the fold (`y <= 812px`).

- [ ] **Step 1: Eliminate Hero badge line wrap & tighten mobile Hero vertical padding**
  - On `<Hero>` badge (`RisoSticker`): use `text-[9.5px] sm:text-[11px] tracking-[0.07em] sm:tracking-[0.12em] px-2.5 sm:px-3.5` so `"METODE TAHFIZH TERARAH · AYAT LEARNING CENTER"` fits cleanly on 1 line at `390px` and `375px`.
  - Use `pt-[4.75rem] pb-8 sm:pt-24 sm:pb-14 lg:min-h-[88dvh] lg:pt-28 lg:pb-16` and fluid `H1` (`text-[1.9rem] xs:text-[2.15rem] sm:text-5xl lg:text-[4.15rem]`).

- [ ] **Step 2: Surface the Juz 30 Hardcover visual above the fold on mobile (`lg:hidden`)**
  - Add component state `const [mobileHeroFlipped, setMobileHeroFlipped] = useState(false);` cleanly toggled on cover tap.
  - Immediately below `H1` on mobile (`lg:hidden`), pair a crisp clickable mini hardcover card (`w-[92px] aspect-[5/7] shrink-0 rounded-lg border border-cream/40 overflow-hidden shadow-[0_14px_28px_-8px_rgba(0,0,0,0.5)]` toggling between `book.frontImage` and `book.backImage` on tap with `aria-label` and zero caption/pill button underneath) beside the concise hook copy inside a `flex items-center gap-3.5` row (`lg:hidden`), keeping the standard paragraph paragraph visible cleanly as `<p className="hidden lg:block ...">` on desktop so no copy is duplicated in layout flow!
  - Make audience chips compact single/horizontal wrap (`text-[10.5px] px-2.5 py-1 sm:text-[11px] sm:px-3`) and enlarge the `"Karya Ust. Imat Ruhimat, M.M."` link touch box (`min-h-[44px] py-1`) while hiding the tall redundant bottom `<lg:col-span-5>` `InteractiveBook3D` only on `< md` (`hidden md:flex lg:col-span-5`) so Hero mobile finishes cleanly ~`640px` above the fold!

---

### Task 3: Interactive Benefits Tabs & Horizontal Pillar Swipe (`#kenapa-berbeda`, `#manfaat-metode-ayat`, `#video-penjelasan`)

**Files:**
- Modify: `src/components/HomeBookClient.tsx:275-660`

**Interfaces:**
- Add `const [activeBenefitRole, setActiveBenefitRole] = useState(BENEFIT_GROUPS[0].id);` in `HomeBookClient`.

- [ ] **Step 1: Compact mobile spacing across `#kenapa-berbeda` & `#manfaat-metode-ayat` & `#video-penjelasan` & `#buku-utama`**
  - Update section paddings to `py-9 sm:py-16 lg:py-20` and compact mobile comparison card padding (`p-3.5 sm:p-4`).
  - On `#video-penjelasan` (`Lihat Etalase Buku Juz 30` anchor), set `min-h-[44px]` touch target.

- [ ] **Step 2: Convert `BOOK_ADVANTAGES` (3 pillars) into horizontal swipe cards on mobile**
  - Container: `mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 -mx-4 px-4 no-scrollbar md:mx-0 md:px-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:pb-0`.
  - Cards: `min-w-[82%] sm:min-w-[58%] md:min-w-0 snap-start rounded-2xl border border-ink/15 bg-cream p-4 sm:p-5 ...`.
  - Include a subtle `md:hidden font-mono text-[10px] uppercase tracking-[0.14em] text-crimson mt-3 flex items-center gap-1` swipe hint (`Geser untuk melihat 3 pilar ->`).

- [ ] **Step 3: Replace 3 stacked Benefit Groups on `< lg` with Interactive Role Tabs**
  - Desktop (`hidden lg:grid lg:grid-cols-3 lg:gap-4`) renders all 3 `BENEFIT_GROUPS` simultaneously as today.
  - Mobile/Tablet (`lg:hidden`): render a 3-button segmented tab bar (`role="tablist"`, `Guru`, `Siswa`, `Lembaga`, `min-h-[44px]` per tab) updating `activeBenefitRole`, and render the selected `BenefitGroup` card cleanly below with `AnimatePresence` / smooth opacity transition. This cuts `~1,000px` of repetitive vertical scroll on phones while letting visitors focus directly on their role!

---

### Task 4: Mobile Package Switcher Tabs & Expandable Curriculum (`#opsi-pembelian`)

**Files:**
- Modify: `src/components/HomeBookClient.tsx:738-910`

**Interfaces:**
- Add `const [selectedMobileTier, setSelectedMobileTier] = useState(TRAINING_TIERS[1].id);` (`training-online` recommended default) and `const [showCurriculum, setShowCurriculum] = useState(false);`.

- [ ] **Step 1: Interactive 3-Price Segmented Tier Selector on `< lg` while preserving desktop grid (`lg:grid`)**
  - Desktop (`hidden lg:grid lg:grid-cols-3 lg:gap-5`) stays identical.
  - Mobile/Tablet (`lg:hidden`): render a 3-option segmented selector (`grid grid-cols-3 gap-1.5 rounded-2xl border border-cream/20 bg-cream/10 p-1.5`) showing each tier's short label + price (`Buku Saja` / `Rp 60rb`, `+ Online` / `Rp 120rb`, `+ Offline` / `Rp 150rb`) with a `"Favorit"` tag on `training-online` and `min-h-[54px]` tap zone. Directly beneath, render a reusable `TierCard` helper block for the selected tier cleanly with full perks & `MagneticButton` CTA (avoiding duplicate JSX via a local subcomponent or shared map render).

- [ ] **Step 2: Progressive Accordion for `Materi Pembekalan Guru & Pembimbing` on mobile**
  - On `md+`, keep all 6 curriculum items expanded as a 2/3-column grid.
  - On `< md`, add a `min-h-[44px]` toggle button showing `"Lihat 6 Materi Pembekalan Guru & Pembimbing"` with chevron/count, expanding the 6-item list smoothly on tap (`md:block` always visible on tablet/desktop).

---

### Task 5: Thumb-Zone `MobileStickyBar` & Non-Colliding `SocialProofToast`

**Files:**
- Create: `src/components/MobileStickyBar.tsx`
- Modify: `src/components/SocialProofToast.tsx:10-88`
- Modify: `src/components/SiteShell.tsx:1-20`

**Interfaces:**
- `MobileStickyBar()` (`lg:hidden`): observes `scrollY > 520` (`/` or `scrollY > 200` on subpages), hides when `isOpen` (`useCheckout()`) or `#opsi-pembelian` / `footer` intersects viewport (`IntersectionObserver`), displays curiosity-safe label (`Metode Ayat · Juz 30`, zero price leaked) + quick jump icon button (`PlayCircle` to `/#video-penjelasan` on `/`) + `Pesan Sekarang` primary gold pill (`min-h-[44px]`).
- Update `SocialProofToast()`: listen for scroll/sticky visibility state (or keep simple responsive bottom offset: on `< sm`, render at `bottom-[76px]` when `scrollY > 120` and hide while `scrollY <= 120` so Hero `y = 0` stays completely unobstructed; on `sm+`, retain `sm:bottom-4 sm:right-5 sm:max-w-[335px]`). Keep close `X` touch area `h-8 w-8`.

- [ ] **Step 1: Create `src/components/MobileStickyBar.tsx`**
  Keep under 90 lines, safe-area inset aware (`pb-[max(0.625rem,env(safe-area-inset-bottom))]`), using `openCheckout` for flagship Juz 30 bundle.

- [ ] **Step 2: Update `src/components/SocialProofToast.tsx` & wire `<MobileStickyBar />` into `src/components/SiteShell.tsx`**
  - Update `SocialProofToast.tsx` with clean scroll-threshold awareness on mobile `< 640px` (`window.matchMedia("(max-width: 639px)")`) so at Hero `y = 0` on phones it never covers `"Karya Ust. Imat Ruhimat, M.M."` or ISBN pill, and when scrolling it sits cleanly at `bottom-[76px]` above `MobileStickyBar`.

---

### Task 6: Mobile Catalog Bookstore Grid (`/karya-lain`), Author Accordion (`/penulis`), Lead & Contact Polish

**Files:**
- Modify: `src/components/OtherBooksPageClient.tsx:55-245`
- Modify: `src/components/AuthorPageClient.tsx:240-445`
- Modify: `src/components/LeadMagnetSection.tsx:35-105`
- Modify: `src/components/ContactPageClient.tsx:245-290`

- [ ] **Step 1: Upgrade `/karya-lain` mobile category tabs & 2-column bookstore grid**
  - Category tabs (`role="tablist"`): horizontal swipeable row on `< sm` (`flex-nowrap overflow-x-auto snap-x gap-2 -mx-4 px-4 pb-1 no-scrollbar sm:mx-0 sm:px-0 sm:flex-wrap`), each tab `min-h-[44px] shrink-0 whitespace-nowrap`.
  - Book grid: `grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4` with compact card spacing on `< sm` (`p-3 sm:p-5`), clamped 2-line title (`text-sm sm:text-xl line-clamp-2`), compact touch-friendly `"Balik"` (`min-h-[34px]`), and full-width `"Pesan Buku"` button (`min-h-[44px]`).

- [ ] **Step 2: Compact `/penulis` mobile secondary sections & touch targets**
  - Tighten section padding (`py-10 sm:py-20 lg:py-24`).
  - Wrap `Riwayat Pendidikan Formal` and `Fokus Pengabdian` items in collapsible `< md` disclosure buttons (`min-h-[44px]`, expanded by default on `md+`) and ensure `"Beli Buku Saja"` / `"Pesan / Training"` buttons in Bibliography use `min-h-[44px]`.

- [ ] **Step 3: Polish `LeadMagnetSection.tsx` & `ContactPageClient.tsx` mobile spacing/touch targets**
  - Tighten `LeadMagnetSection.tsx` container (`p-5 sm:p-10 lg:p-14`, `py-10 sm:py-20`) and guarantee button height `>= 44px`.
  - Ensure `/kontak` topic selector pills use `min-h-[44px]` (or crisp `py-2.5 px-3.5`) for comfortable thumb tapping.

---

### Task 7: `CheckoutDrawer` Mobile Bottom-Sheet Ergonomics & End-to-End Verification

**Files:**
- Modify: `src/components/CheckoutDrawer.tsx:155-395`

- [ ] **Step 1: Upgrade `CheckoutDrawer` mobile ergonomics (`CheckoutDrawer.tsx`)**
  - Align drawer wrapper cleanly (`items-end sm:items-stretch justify-end`) with responsive sheet styling (`max-h-[92dvh] rounded-t-3xl border-t-2 border-ink sm:max-h-none sm:h-[100dvh] sm:rounded-none sm:border-t-0 sm:border-l-2`).
  - Make 3-option tier selector render cleanly side-by-side (`grid-cols-3 gap-1.5 sm:gap-2`) with compact typography (`p-2.5 sm:p-3`) so all 3 package options + prices fit compactly on mobile without hiding customer name inputs below fold.
  - Enlarge quantity `-` / `+` buttons to `h-10 w-10` (`40px`) and add comfortable touch padding inside the stepper pill.

- [ ] **Step 2: Run full lint + production build**
  Run: `npm run lint; if ($?) { npm run build }`
  Expected: Exit code `0`, ESLint clean, TypeScript clean, `7/7` static routes built.

- [ ] **Step 3: Restart production server on port `3005` and run comprehensive Mobile + Desktop Browser QA**
  - Restart `npx next start -p 3005`.
  - Verify via live browser (`375×812`, `390×844`, and `1440×900`):
    1. `0` horizontal overflow (`scrollWidth <= innerWidth`) across all 4 routes and drawers.
    2. Mobile `390×844` Hero above-the-fold fits H1, clickable book cover, both CTAs, author link, and ISBN pill cleanly at `y = 0` with ZERO `SocialProofToast` obstruction.
    3. Scrolled Mobile Navbar displays unified frosted background with zero text bleed between pills.
    4. All primary buttons/tabs/links meet `>= 44px` height; `#manfaat-metode-ayat` & `#opsi-pembelian` mobile tabs toggle dynamically; `MobileStickyBar` hides cleanly when `#opsi-pembelian` or `CheckoutDrawer` is active and shows no premature price.
    5. Desktop `1440×900` preserves 3-column tiers, 3-column benefits, stacked 1-col headers, straight `RisoSticker` badges, and `0` console/image/HTTP `>= 400` errors.
