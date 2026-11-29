# Static export for shared hosting — design

## Goal
`npm run build` keeps producing the standalone Node build and additionally writes a
fully working static copy of the site to `static-site/`, ready to upload to the
document root of an Apache host (e.g. `https://hrnsky.com/`).

## Build flow
- `build`: `npm run build:static && next build` (the export reuses `.next/` as its
  build dir, so it must run before the standalone build)
- `build:static`: `node scripts/build-static.mjs`
  1. runs `next build` with `STATIC_EXPORT=1` (Next 16 writes the export to `distDir`)
  2. moves `.next-static/` to `static-site/` and drops `.gitkeep` placeholders
  3. writes `.htaccess`
  4. verifies the output and fails the build on errors

`next.config.ts` switches on `STATIC_EXPORT`:
`output: "export"`, `distDir: ".next-static"`, `trailingSlash: true`,
`images.unoptimized: true`; otherwise `output: "standalone"` as before.

## Output
```
static-site/
  index.html            Work index (homepage)
  work/index.html       meta-refresh + JS redirect to / (old /work links)
  work/{tadpole,composer,opalcamera}/index.html, about/index.html
  404.html, robots.txt, sitemap.xml
  _next/static/…        hashed, minified JS/CSS
  sites/…               images, fonts, video
  .htaccess
```

## Apache (`.htaccess`, all rules in `<IfModule>`)
- 301 `/work/` → `/` (the Work index is the homepage); `ErrorDocument 404 /404.html`
- gzip (`mod_deflate`) for text assets
- caching: `/_next/static` and fonts 1 year immutable; media 30 days;
  HTML and RSC `.txt` payloads `no-cache`
- `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`
- HTTPS redirect provided but commented out

## Code changes
- The Work index is served at `/`; `src/app/work/page.tsx` redirects old `/work` links
  with a static redirect page (meta refresh, canonical, `location.replace`), since the
  server `redirect()` is unsupported in export.
- `src/app/robots.ts`, `src/app/sitemap.ts` (`force-static`, base `https://hrnsky.com`).
- `.gitignore`: `static-site/`, `.next-static/`.

## Client transitions
`usePathname()` reports `/about` while the exported URL is `/about/`; the transition
listener compares paths without trailing slashes.

## Verification
- Script: required files exist; every local `href`/`src` in the HTML resolves to a
  file; no `localhost` URLs.
- Manual: serve `static-site/` with a static server; check all pages on desktop and
  mobile, page transitions, hovers, mobile menu, 404, and the `/` redirect;
  `npm run check`.

## Out of scope
jQuery or a vanilla rewrite (not needed); contact form (the site has none; it uses
`mailto:`).
