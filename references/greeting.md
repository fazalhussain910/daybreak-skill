# The "Hello" greeting screen

A full-screen overlay that writes "Hello" in several languages while the 3D loads, with a small, light-hearted line underneath, then lifts away like a curtain. It hides loading time and sets the tone. Ask the person which languages and lines they want; default to their audience's languages.

## When it shows

Only on a fresh arrival at the top: not with reduced motion, not when the URL has a `#hash`, not on a reload further down the page. Any click, wheel, touch or key skips it. It never waits longer than ~4.2 s for the 3D.

```html
<!-- in <head>, inside the boot script: -->
if (location.hash.length < 2 && !(nav && nav.type !== 'navigate' && savedScrollY > 200)) c.add('hello')

<!-- first thing in <body> -->
<div class="greet" aria-hidden="true" translate="no"><p class="greet__w"><span style="--first:0.8s">Hello</span></p><p class="greet__s">Waking up the penguin…</p><i></i></div>
<script>
(function (root) {
  if (!root.classList.contains('hello')) return
  var box = document.querySelector('.greet'), word = box.firstChild, small = box.children[1]
  var words = ['Hello', 'سلام', 'नमस्ते', 'সালাম', 'Hola', 'Bonjour', '你好', 'Welcome']
  var rtl = { 1: true }                       // indexes of right-to-left words
  var lines = { 2: 'Polishing the glass…', 5: 'Dimming the lights…', 7: 'Make yourself at home.' }
  var i = 0, start = Date.now(), timer, skip = ['pointerdown', 'wheel', 'touchmove', 'keydown']
  function next() {
    if (++i < words.length) {
      var s = document.createElement('span')
      s.textContent = words[i]
      if (rtl[i]) s.className = 'rtl'
      word.replaceChildren(s)
      if (lines[i]) small.textContent = lines[i]
      timer = setTimeout(next, i === words.length - 1 ? 800 : 380)
    } else if (root.classList.contains('gl-on') || !root.classList.contains('motion') || Date.now() - start > 4200) leave()
    else timer = setTimeout(next, 80)          // the 3D is nearly there
  }
  function leave() {
    clearTimeout(timer)
    skip.forEach(function (e) { removeEventListener(e, leave) })
    root.classList.replace('hello', 'bye')     // keep a class, so the hero text does not jump
    setTimeout(function () { box.remove() }, 1000)
  }
  skip.forEach(function (e) { addEventListener(e, leave, { passive: true }) })
  timer = setTimeout(next, 900)
})(document.documentElement)
</script>
```

The small lines should be gentle jokes about the product (Hybra used "Waking up the penguin…" for a Linux OS). Write them for this product; keep them short and true-ish.

## CSS

```css
.greet { display: none; }
.hello .greet, .bye .greet { position: fixed; inset: 0 0 auto; height: 100lvh; z-index: 100; display: grid; place-content: center; justify-items: center; gap: 1.1rem;
  background: radial-gradient(60% 50% at 50% 48%, #171c48, var(--night)) var(--night); text-align: center; }
.greet::after { content: ""; position: absolute; inset: calc(100% - 1px) -10% auto; height: 22vh; border-radius: 0 0 50% 50%; background: var(--night); transform-origin: top; }
.greet__w { font-weight: 700; font-size: clamp(4.2rem, 13vw, 14rem); line-height: 1.5; letter-spacing: -0.045em; }
.greet__w span { display: block; padding-inline: 0.12em; background: linear-gradient(100deg, <4 brand stops>); -webkit-background-clip: text; background-clip: text; color: transparent;
  -webkit-mask: linear-gradient(90deg, #000 40%, #0000 60%) 100% 0 / 260% 100%; mask: linear-gradient(90deg, #000 40%, #0000 60%) 100% 0 / 260% 100%; animation: write 0.26s ease-out both; }
.greet__w .rtl { letter-spacing: 0; animation-name: write-rtl; -webkit-mask-image: linear-gradient(270deg, #000 40%, #0000 60%); mask-image: linear-gradient(270deg, #000 40%, #0000 60%); }
.greet__s { color: var(--mute-n); font-size: clamp(1rem, 1.3vw, 1.5rem); min-height: 1.5em; }
.greet i { width: 8.5rem; height: 3px; border-radius: 3px; background: #ffffff1a; overflow: clip; }
.greet i::before { content: ""; display: block; width: 50%; height: 100%; background: linear-gradient(90deg, #0000, var(--cyan), #0000); animation: wait 1.2s linear infinite; will-change: transform; }
html.hello .greet__w span:first-child { animation-duration: var(--first, 0.26s); }
@keyframes write { from { mask-position: 100% 0; } to { mask-position: 0 0; } }      /* add -webkit- twins */
@keyframes write-rtl { from { mask-position: 0 0; } to { mask-position: 100% 0; } }
@keyframes wait { from { transform: translateX(-100%); } to { transform: translateX(200%); } }
.bye .greet { animation: lift 0.95s cubic-bezier(0.7, 0, 0.2, 1) both; pointer-events: none; }
.bye .greet::after { animation: flat 0.95s cubic-bezier(0.7, 0, 0.2, 1) both; }
.bye .greet > * { opacity: 0; transition: opacity 0.25s; }
@keyframes lift { to { transform: translateY(-125%); } }
@keyframes flat { from { transform: scaleY(0); } 45% { transform: none; } to { transform: scaleY(0.2); } }
.hello .ln > span, .hello .hero__cta { animation-play-state: paused !important; }
.bye .ln > span, .bye .hero__cta { animation-delay: 0.4s !important; }
```

Notes:
- The loading bar moves with `transform` only. A bar that changes `width` or a shimmer on the text repaints every frame and cost Hybra ~1 s of mobile Total Blocking Time (Lighthouse 75 instead of 97).
- Scripts like Arabic, Bengali and Devanagari need `letter-spacing: 0`-ish and the system font; check each word at phone and desktop width with a screenshot (freeze the sequence by clearing timeouts when the word appears).
- The screen is `aria-hidden`: screen readers go straight to the page.
