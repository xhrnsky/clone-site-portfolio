# Logo carousel — brief

Source: https://rauno.me/craft/logo-carousel, element `main > div > div.c-lesPJm`.
Local: `src/components/logo-carousel/` (`LogoCarousel`), used at the end of the About page's Info column
(`/html/body/div[2]/main/section[2]/div[2]`) with the partner logos in `public/sites/hrnsky/images/partners/`.

## Layout
- Band: 320px tall, `#f8f8f8` (`$gray2` = hsl(0 0% 97.3%)), 16px side padding, content centred. On the
  source it bleeds to the full viewport width (`bleed` prop); on About it fills its column.
- Stage: one grid cell, max-width 720px; both rows stacked in it.
- Row: 4 slots, `justify-content: space-between`. Slots are 136px squares plus 4px from the inline-SVG
  baseline (136×140); the artwork is centred, so it sits 2px down. Below ~576px the slots shrink evenly
  (375px viewport: 85.75×89.75).

## Motion (from `raw/source-excerpt.txt`, confirmed by sampling computed styles)
- State `index`; first swap 500ms after mount, then every 2000ms from mount.
- On each swap both rows remount: row `index` leaves, row `index + 1` enters. First render is static
  (`initial={false}`): only the next row is visible.
- Leaving slot i: y 0 → -40px, blur 0 → 5px, opacity 1 → 0, delay i × 110ms.
- Entering slot i: y 40px → 0, blur 5px → 0, opacity 0 → 1, delay i × 140ms.
- y + blur: spring stiffness 80, damping 25, mass 0.2 (ζ = 3.125, overdamped, ~1.6s).
- Opacity: 300ms linear via WAAPI, starting ~33ms after the spring.
- The source keys both rows with the same key, so old rows pile up in its DOM; the clone keys them
  separately (2 rows in the DOM at any time).

## Verification (Chromium, timers frozen in the settled state)
- 1440×900, same logos: band pixel-identical to the source (mean diff 0.0).
- 375×812: same geometry; ≤0.35px anti-aliasing difference (inline SVG on the source vs `<img>`).
- Transition sampled per frame: y within ~0.1px of the source curve, opacity aligned after the 33ms lag.
- Screenshots: `docs/design-references/logo-carousel/`.

## Partner logos
White artwork on transparent 150×150 squares, so About renders them with `brightness-0` (black, like the
source) and a 12.5% inset to match the source's ~102px artwork inside each 136px slot. Nine logos fill
four slots by wrapping round the list (9 rows; consecutive rows never repeat a logo).
