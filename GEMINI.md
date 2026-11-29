# Project Conventions — Ayat Learning Center

## Brand, Visual & Assets
- Keep the Dominant Red Riso palette (`#C8282B` crimson, `#7E1418` deep maroon, `#FAF3E8` warm paper, `#FFFBF4` cream, `#F2B63D` gold) with friendly editorial motion and ZERO emojis anywhere in UI or code.
- Keep ALL static badges, `RisoSticker` tags, cards, and headings strictly level (`0deg`, never use static `-rotate-*` / `rotate-*` tilt utilities across the site).
- Keep brand logos transparent and backdrop-adaptive (`logo-alc-dark.png` on dark maroon/crimson, `logo-alc-light.png` on light paper/cream). Keep `/karya-lain` covers full-bleed (`object-cover`) with zero white borders and remove unused flyer/infographic blocks.

## Copywriting & Desktop/Mobile Layout
- Follow a curiosity-first funnel on `/`: keep prices out of the Navbar, Hero, marquee, differentiators, benefits, video, showcase, and pre-pricing sticky bar; reveal prices only from `#opsi-pembelian` and `CheckoutDrawer`.
- Use compact single-column left-aligned section headers; never float subtext at the top-right beside a section title. Keep Navbar CTA free of subtitle labels and Hero 3D book free of caption text/flip pills while keeping direct cover click-to-flip active.
- On mobile (`< lg`), use progressive interaction (segmented benefit/package tabs, horizontal snap filters, 2-column `/karya-lain` grid, unified frosted scrolled navbar, thumb-zone sticky bar, `>= 44px` interactive targets, and non-overlapping `SocialProofToast`) while keeping multi-column grids intact on desktop (`lg+`).

## Product Scope
- Focus flagship funnels strictly on **Buku Tahfizh Metode Ayat — Juz 30** until further notice; `/karya-lain` lists individual titles (`Buku Saja`) without training bundles.
