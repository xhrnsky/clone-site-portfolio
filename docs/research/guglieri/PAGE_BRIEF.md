# guglieri.com — page brief

Source: Framer site (published Nov 14 2026). No Lenis/smooth scroll, no videos. Evidence: `raw/*.json` (DOM extraction at 1440), `asset-map.json`, screenshots in `docs/design-references/guglieri/`.

## Route map
| Source | Local | Files |
|---|---|---|
| https://guglieri.com/work | `/work` | `src/app/work/page.tsx`, `components/sites/guglieri/work-index.tsx` |
| https://guglieri.com/work/tadpole | `/work/tadpole` | `src/app/work/[slug]/page.tsx` + `case-study.tsx` |
| https://guglieri.com/work/composer | `/work/composer` | same |
| https://guglieri.com/work/opalcamera | `/work/opalcamera` | same |
| https://guglieri.com/about | `/about` | `src/app/about/page.tsx`, `about-page.tsx` |
| `/` (template homepage) | redirects to `/work` (source `/` is NEW, out of scope) |

Out-of-scope links stay on source: `/` (NEW), `/feed`, `/talks`, `/press`, `/downloads`, Localfonts.

## Breakpoints (Framer)
- Desktop ≥1200, Tablet 810–1199, Phone <810. Page gutter 16px, 4px gap between media tiles. Right column starts at 50% (`x=720` at 1440).

## Typography — single variable font "Raveo Variable" (`font-weight:1000` face, axes set via `font-variation-settings`), feature settings `"blwf","cv03","cv04","cv09","cv11"`. Clock digits: Inter Display 22/26, ls -1.76px.
| Role | Desktop | Tablet | Phone |
|---|---|---|---|
| Header name/lede | 22/26 opsz30 wght450 ls-.44 | 20/26 ls-.4 | name 16/22.4 opsz22 wght400; rest 20/26 |
| Nav | 14/22.4 opsz14 wght550 ls-.28 (#cfcfcf, active/hover #111) | same | hidden → floating menu |
| Display (hero, page titles, "Case studies") | 64/68 opsz32 wght800 ls-2.56 | 48/52 ls-1.92 | 40/44 ls-1.6 |
| Section h2 ("Personal projects") | 40/48 wght800 ls-.8 | 32/38.4 ls-.64 | 22/26.4 ls-.44 |
| Intro paragraphs | 28/36.4 opsz32 wght400 ls-.56 #111 | 20/26 ls-.4 | 20/26 |
| Credits | 14/22.4 wght450 #868686 (opal: 16/22.4) | 14 | 12/19.2 |
| Card title / subtitle | 12/14.4 opsz14 wght700 #111 / opsz26 wght500 #868686 | 10/12 | 10/12 |
| Contact | 32/38.4 wght400 (email 30% alpha), socials opsz25 wght800 | 28/33.6 | 24/28.8 |
| Next footer | "Next —" 64/64 wght400 20% alpha, label 64/68 wght800 | 48/52 | 40/48 |
| About entry company / role / body | 18/25.2 opsz14 wght600 / 12 wght500 / 18/25.2 opsz22 wght400 #868686 |

## Shared chrome
- Header: padding 16 16 0, 140px tall, 1px bottom border rgba(0,0,0,.1)? (light line). Left: name (#111) + "Local time — HH:MM San Francisco, CA." (#cfcfcf, live SF clock). Right col: lede #cfcfcf.
- Nav: sticky top 0, z 2, white bg, 60px tall, padding 14 16 14 8, links padding 8 (text at x=16), gap 0 between 48px items… text color transition to #111 on hover.
- Phone: nav replaced by fixed 56px round button (#ededed, bottom 16, centered) with 16×17 house glyph; tap opens fullscreen black overlay with Feed/About/Work/Talks/Press (48/68 wght800 white, centered) + Twitter/LinkedIn/Instagram (22/26.4 #575757). Overlay content springs from x+30, scale .99, opacity .85→1 (~250ms).
- Contact block: two columns, padding ~200px top; socials hover → 30% opacity.
- Next footer: 551px tall black box, overflow hidden, full-bleed cover image scaled 1.02, hover → scale 1. Text top-left at 24,~40. Theme dark (white label) or light (#111 label, 30% "Next —").

## /work
Hero heading (right col, top 220): words grey #d1d3d6 vs black: "I design and **lead teams** designing software and experiences from **idea** to **final_final** **product.**". "idea" covered by fluffy orange image (187×132, Fezn3…webp) centered on the word. "final_final" in yellow pill #ffdb00, radius 100, padding 0 32 (visual inset −8px).
Sections: "Case studies" (display size), 3 cards (cols 3/2/1), "Personal projects" 6 cards (6/4/2), "Recent work" 16 cards (6/4/2). Cards: #f0f0f0, radius 16, square image clipped, hover image scale 1.051 spring ~200ms; caption padding 12px 8px.

## Case study
Title (display) right col + year right-aligned (#ccc 22px). Hero full-width image radius 16 (composer: 0). Intro paragraphs right col; credits beneath (gap ~40). Sections: label (title bold, subtitle grey) then rows of 1/2/4 images with fixed aspect, gap 4, radius 16, 36px between sections. Phone: all tiles 1 column.

## /about
Hero heading: "Claudio is a **designer,** lecturer, and director, based in [Golden Gate svg] **San Francisco,** California." Two hero photos (2 cols, 702×723; phone shows only the portrait). "Info" label left (32px) + 4 bio paragraphs right (28/36.4). Divider. "Work Experience" sticky label (top 64) + entries: 68px icon, year pill (#f0f0f0 radius 20, 12px bold), company/role, grey body, optional "Selected projects" (30% alpha) with 3-col cards (227px). Entries separated by 1px rgba(0,0,0,.1) lines, padding-bottom 32. "The early beginnings." block then client logo wall (7 cols of 97×41 SVGs, row gap 24, opacity .7). Footer Next → Work, light theme.

## Motion (measured on the source, implemented in `motion.tsx`, `appear.tsx`, `guglieri.css`)
| Interaction | Source behaviour | Clone |
|---|---|---|
| Page transition | `document.startViewTransition`; `::view-transition-new(root)` wipes in left→right via gradient mask driven by `--view-transition-wipe-offset` 0→1, 0.4s `cubic-bezier(.27,0,.51,1)`; old root held 0.2s | `TransitionLink` (`onNavigate`) starts the view transition, resolved by `RouteTransitionListener` after commit; same CSS |
| Hero load (/work, /about) | Framer appear: per-word opacity 0→1, spring 400/30/1, delays 0.1–0.9s (idea image & pill 0.1s, Golden Gate 0.25s); case studies have none | `Appear`/`AppearWords` + `linear()` spring |
| Work/About cards | Magnetic image: scale 1 + 0.06·f, translate 0.25·(dx,dy)·f, f = (1 − d/120)² from tile centre; image layer opacity 0.9 while hovered; spring | `MagnetTile` (`CARD_MAGNET`) |
| About case-study cards | "CASE STUDY" pill top/right 10px, 9px wght700 #666, bg black/5, radius 30, shown instantly on hover | `badge` prop |
| Nav items | Magnetic (r 57, +2%, pull 0.14), tint rgba(17,17,17,.03), radius 8, colour → #111 instantly | `MagnetLabel` (`NAV_MAGNET`) |
| Header | Hovering anywhere in the header fades the lede #cfcfcf → #111 (~250ms) | `group-hover/header` |
| Socials | colour → 30% alpha (~250ms) | `hover:` + transition |
| Next footer | Image rests at 102%, hover settles to 100% (~500ms) and dims to opacity .6 | `.gg-next-img` |
| Scroll | Native scroll, no smooth-scroll lib, no scroll-linked or in-view animations; only sticky nav / labels | unchanged |
| Not interactive on source | case-study tiles, year pills, logos, phone menu button | — |

## Source quirks reproduced (measured, not guessed)
- Case-study tiles use per-breakpoint crops (`raw/case_media_responsive.txt` → `tabletRatio`/`phoneRatio`).
- Phone: Tadpole reserves 48px above the header, Composer/Opal C1 reserve 96px. The two-column "Homepage / Launch Day | Teaser" label is hidden on phone.
- Composer's borderless hero sits 8px under the title (32px elsewhere). Opal C1 intro paragraphs have 20px spacing; its last tile ends 15px above the contact block (79px elsewhere).
- /work tablet: "Personal projects" heading overlaps the last case card's caption row (−63px).
- About: Huge/Fantasy card rows are ~6px tighter (`compact`); tablet card tiles aren't square per entry (`raw/about_tablet_cards.txt`).

## Verification (local vs source, `scripts/compare-guglieri.js`)
- Page heights within 0.1% at 1440 and 1000 for /work and all case studies; text anchors within ±10px.
- 390px: /work ±5px, Composer ±3px; Tadpole +30px, Opal C1 −68px at the contact block.
- Remaining gap: /about at 1000px drifts to −112px by the contact block (entry/card spacing at tablet not fully characterised); /about at 390px +25px.
