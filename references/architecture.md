# Architecture

```
index.html        all words and links; complete without JavaScript
src/main.js       boot: releases the layout in steps, then UI, then motion
src/ui.js         nav state, menu dialog, copy buttons, live demos on/off, keycaps
src/motion.js     Lenis + GSAP scroll scenes (loaded only with motion)
src/terminal.js   the interactive demo (example: assets/src/terminal-example.js)
src/yield.js      breathe(): let the browser draw between steps   (assets/src)
src/stage/        Three.js, loaded last: index.js (one renderer, every scene),
                  glass.js, kit.js (studio + dust), bloom.js, util.js   (assets/src/stage)
src/style.css     tokens at the top, then one block per section
public/           fonts, icons, og.jpg, img/*.webp stills of the 3D for phones and no-JS
tools/            asset rendering and checks (see checks.md)
vercel.json       framework: vite, long cache for /assets and /fonts, security headers
```

`npm create vite@latest` (vanilla), then `npm i gsap lenis three` and `npm i -D puppeteer-core sharp` for the tools. GSAP's SplitText and ScrollTrigger ship in the free `gsap` package.

## Boot sequence (why the page never blocks)

1. An inline script in `<head>` adds classes to `<html>` before anything renders:
   - `boot` hides everything below the hero, so the first layout is cheap.
   - `motion` unless `prefers-reduced-motion: reduce`. All scroll-scene CSS (tall sections, sticky pins, fixed canvas) is scoped to `.motion`, so without it the page is a normal document.
   - `hello` for the greeting (see `greeting.md`).
   - `window.plain()` removes all three; it runs on script error (`<script type="module" onerror="plain()">`) and after an 8 s safety timeout.
2. `main.js` adds `.ready` to the hidden blocks two at a time with `await breathe()` between, then removes `boot` and clears the timeout.
3. `initUI()`, then restore the scroll place on reload (store `scrollY` on `pagehide`; `history.scrollRestoration = 'manual'`).
4. With motion: `import('./motion.js')` builds the scenes one per `breathe()`, then starts the 3D stage on idle (computers) or on the first touch/scroll (phones).

## No-JS and reduced motion

- Every pinned section has an `html:not(.motion)` rule: normal height, `position: relative`, and a CSS gradient doing the job of the animation (dawn: night → accent → day gradient).
- Still images (`.static-only`) of the 3D object and product scenes, rendered once from the live 3D with the tools, sit where the canvas would be. When `gl-on` is set they fade out.
- `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition-duration: 0.01ms !important; } }`, and set every demo to its most telling still frame.

## SEO and sharing

Title, description, canonical, Open Graph (1200×630 `og.jpg` rendered from the page), Twitter card, icons (ico 48, svg, png 96/192/512, apple-touch 180), web manifest, JSON-LD (`WebSite`, `Organization` with `logo`, `Person` for the maker, and e.g. `SoftwareApplication` with only true facts).

Absolute URLs need the real address at build time. A tiny Vite plugin replaces `%SITE%` in `index.html` with `process.env.SITE_URL` or `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`, drops tags marked `data-needs-site` when there is no address (local builds), and emits `sitemap.xml` and `robots.txt`. Changing the domain therefore needs a redeploy.

## Facts that change per release

Wrap them: `<span data-fact="version">v1.0</span>`, `data-fact="size"`, `data-fact="date"`, plus `id`s on the hash and links. Then a release is one search, or a small serverless function (`api/release.js` on Vercel) can work out the live values and `src/release.js` fills them in, keeping the HTML values as the fallback. Never let a fetched value replace a fact unless it is proven to belong to the file actually behind the link.
