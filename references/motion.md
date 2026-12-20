# Motion recipes (GSAP + Lenis)

```js
gsap.registerPlugin(ScrollTrigger, SplitText)
ScrollTrigger.config({ ignoreMobileResize: true })
```

Build each recipe below as one function and `await breathe()` between them, so setting up motion never blocks input.

## Smooth scroll that stays honest

```js
const lenis = new Lenis({ autoRaf: false, lerp: 0.11 })
lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add((t) => lenis.raf(t * 1000))
gsap.ticker.lagSmoothing(0)
```
Intercept `a[href^="#"]` clicks: `lenis.scrollTo(target, { duration: Math.min(2.4, 1 + distanceInScreens * 0.08), easing: t => 1 - (1 - t) ** 4 })`, then move focus to the target (`tabindex=-1`, `focus({ preventScroll: true })`) and `history.pushState`. Stop Lenis while the menu dialog is open.

## Pinned scenes

Markup: `<section class="hero"><div class="pin">…</div></section>`. CSS under `.motion`: section `height: 440vh`, `.pin { position: sticky; top: 0; height: 100svh; overflow: clip }`. One scrubbed timeline per section:

```js
gsap.timeline({ defaults: { ease: 'power2.in' }, scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=75%', scrub: 0.5 } })
  .to('.hero__cta', { y: -50, autoAlpha: 0, duration: 0.5 }, 0)
  .to('.hero h1', { y: '-42vh', duration: 1 }, 0)
  .to('.hero h1', { autoAlpha: 0, duration: 0.55 }, 0.4)
```
Text that should appear mid-scene: `fromTo` with `scrollTrigger: { start: '62% bottom', end: '76% bottom', scrub: 0.5 }`. The 3D side reads the same section's progress itself (see `three.md`), so CSS and WebGL never drift apart.

Hero headline on load: each line in `.ln > span` (`clip-path` on `.ln`), CSS keyframe `rise` from `translateY(70%) rotate(1.5deg)`, 1.1s `--out`, second line +0.09s, CTA fades in at 0.35s. Paused while the greeting shows, delayed 0.4s when it leaves.

## Night to day and back

A fixed `.daylight` layer (`background: var(--day)`, `opacity: 0`, z-index above the canvas, below `main`) does the switch; the sections themselves stay transparent.

```js
// dawn (230vh section, sticky pin, a huge radial-gradient .sun starting below the screen)
gsap.timeline({ defaults: { ease: 'sine.inOut' }, scrollTrigger: { trigger: '.dawn', start: 'top 60%', end: 'bottom bottom', scrub: true } })
  .fromTo('.sun', { yPercent: 0 }, { yPercent: -72, duration: 1 }, 0)
  .fromTo('.sun', { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0)
  .fromTo('.daylight', { opacity: 0 }, { opacity: 1, duration: 0.42, immediateRender: false }, 0.5)
  .to('.dawn', { color: '#14151C', duration: 0.1 }, 0.47)
  .to('.sun', { opacity: 0, duration: 0.3 }, 0.82)
// dusk: the reverse, plus the giant word scaling 0.86 → 1.04
ScrollTrigger.create({ trigger: '.dawn', start: 'center 40%', endTrigger: '.dusk', end: 'center 60%',
  onToggle: (s) => { root.classList.toggle('is-day', s.isActive); themeMeta.content = s.isActive ? DAY : NIGHT } })
```
`.is-day` turns the nav ink-coloured and swaps the focus ring.

## Marquee that answers the scroll wheel

Four copies of the name in a `max-content` flex track. On the GSAP ticker, only while its section is on screen: move by a base speed (`0.055 * innerWidth` per second), add a boost that follows `lenis.velocity` (smoothed 0.08 per frame), flip direction with the scroll direction, wrap with `gsap.utils.wrap(-width, 0, x)`, write `translate3d`. Base speed 0 when animations are paused.

## Reveals

- Big titles: `SplitText.create(h, { type: 'lines', mask: 'lines', autoSplit: true, onSplit: self => gsap.from(self.lines, { yPercent: 115, rotate: 2, duration: 1.2, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 86%', once: true } }) })` after `document.fonts.ready`, one title per `breathe()`, then `ScrollTrigger.refresh()`. Give the mask `padding-bottom: 0.24em; margin-bottom: -0.24em` so descenders are not cut.
- Groups: `ScrollTrigger.batch(sel, { start: 'top 92%', once: true, onEnter: els => gsap.to(els, { y: 0, opacity: 1, duration: 1.1, stagger: 0.08, ease: 'expo.out', clearProps: 'transform,opacity' }) })` after `gsap.set(sel, { y: 70, opacity: 0 })`.
- Keycap deck tilts in: `rotateX 42 → 7` scrubbed, `perspective: 1500px` on the parent.
- Footer word slides up `yPercent: 55 → 0` scrubbed.

## Magnetic buttons (fine pointers only)

`gsap.quickTo(el, 'x'|'y', { duration: 0.9, ease: 'elastic.out(1,0.45)' })` for the button (pull 0.3) and its label (half that), measured on `pointerenter`, reset on `pointerleave`. Big main buttons get a weaker pull (0.12).

## Live demos in tiles

CSS keyframe animations only, `animation-play-state: paused` by default and `running` under `.tile.live` (set by an IntersectionObserver at 0.2). One "Pause animations" button toggles `html.still`, which also stops the marquee, the terminal and the 3D idle spin, and fires a `still` event. Ideas that worked: a dock bouncing an icon, a RAM tank filling to a goal line, a file dropping into a window, a game library scrolling, a progress bar that updates and a mini desktop swapping.

## Interactive demo

A command list (buttons) and a fake terminal (`aria-hidden`, since the buttons carry the meaning). Typing at 38 to 88 ms a character, outputs 130 ms apart, the next command 2.3 s later, only while on screen; any click cancels the running one (`run` counter). With reduced motion, a click prints instantly and nothing auto-plays. Outputs must match the real product.
