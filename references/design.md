# Design tokens

Put these in `:root` and swap the values for the brand. Names stay the same so every recipe in this skill works.

```css
:root {
  --night: #07080d;    /* near-black with a hint of blue; also the WebGL clear colour */
  --night-2: #10121c;  /* cards on night */
  --day: #f4f3ef;      /* warm off-white, never pure white */
  --ink: #14151c;      /* text on day */
  --indigo: #5c6cf0;   /* accent 1: buttons, glows, selection */
  --indigo-d: #4353d6; /* accent 1 darkened until it passes 4.5:1 on --day (links, focus on day) */
  --cyan: #3dd6f5;     /* accent 2: highlights, focus ring on night, the loading bar */
  --mute-n: #a0a5b8;   /* quiet text on night, ≥ 4.5:1 */
  --mute-d: #5a5d69;   /* quiet text on day, ≥ 4.5:1 */
  --line-n: #ffffff1f; --line-d: #14151c1f;
  --pad: clamp(1.25rem, 5vw, 5rem);  --max: 97.5rem;  --gap: clamp(7rem, 15vw, 15rem);
  --out: cubic-bezier(0.22, 1, 0.36, 1);
  --spring: linear(0, 0.009, 0.035 2.1%, 0.141, 0.281 6.7%, 0.723 12.9%, 0.938 16.7%, 1.017, 1.077, 1.121, 1.149 24.3%, 1.159, 1.163, 1.161, 1.154 29.9%, 1.129 32.8%, 1.051 39.6%, 1.017 43.1%, 0.991, 0.977 51%, 0.974 53.8%, 0.975 57.1%, 0.997 69.8%, 1.003 76.9%, 1);
  --font: "Inter Tight", "Inter Tight Fallback", system-ui, "Segoe UI", sans-serif;
}
```

Picking from a brand: accent 1 = their main colour; accent 2 = a lighter, cooler or complementary one; a 3 to 4 stop gradient between them (plus one neighbour hue each side) colours the 3D object, the greeting word and the pill buttons. Check every text pair for 4.5:1 (3:1 for text over 24px).

## Type

- One variable sans with tight letter-spacing at large sizes (Inter Tight, Geist, Manrope, Satoshi). Self-host the latin `woff2`, `font-display: swap`, preload it, and add a metric-matched fallback so the swap does not shift the layout:
  ```css
  @font-face { font-family: "Inter Tight Fallback"; src: local("Arial"); size-adjust: 98%; ascent-override: 99%; descent-override: 25%; line-gap-override: 0%; }
  ```
- Headings 700, `line-height: 1`, `letter-spacing: -0.035em` to `-0.055em` (tighter as they grow), `text-wrap: balance`. Body 17px / 1.5, `text-wrap: pretty`.
- Sizes: hero `min(9.3vw, 19.5vh, 17rem)`; day titles `clamp(2.8rem, 7.4vw, 9rem)` with `max-width: 13ch`; marquee and dusk word `clamp(4.5rem, 19vw, 28rem)` to `34rem`. Scale `html { font-size }` up at 2300px and 3200px so 4K screens are not empty.

## Surfaces

- Night cards: `#10121ce6`, radius 30px, a 1px inset line, accent glow `0 40px 160px -30px <accent>8c` on the one main card only.
- Day tiles: white on `--day`, radius `clamp(24px, 2.4vw, 40px)`, no shadow; the demo fills the top, text sits at the bottom.
- Buttons: pill (radius 99px), min 46px high, gradient fill (accent 1 → accent 2) with dark text, or a 1.5px line. A fill that slides up from below on hover; `scale: 0.97` on press; magnetic pull on fine pointers.
- A 3.5% film grain over everything (`position: fixed`, 160px tiled PNG of random grey) keeps the big gradients from banding.
- Focus ring: 3px accent 2 on night, darkened accent 1 on day, offset 4px.

## Things this style avoids

Emoji as icons (use one inline SVG sprite), stock photos, drop shadows on day tiles, more than two accents, centred body paragraphs longer than two lines, carousels, autoplaying video with sound.
