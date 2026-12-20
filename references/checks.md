# Checks before calling it done

Run them on the production build (`npm run build && npm run preview`, port 5181 by default; the scripts read `URL` from the environment). They need Chrome and `puppeteer-core` (`CHROME=<path to chrome>` if it is not in the default place).

| What | How | Pass |
|---|---|---|
| Looks right everywhere | `node scripts/shots.mjs <outDir> <width> <height> <label> 0 1 2.5 4 …` (scroll stops in screens or `#selectors`) at 360×780, 768×1024, 1440×900, 1920×1080, 3840×2160. Also with `REDUCED=1` and `NOJS=1`, and once with `HELLO=1` for the greeting. **Open and look at every image.** | Nothing cut off, overlapping or empty; still images where 3D would be; text readable on both night and day. |
| Smooth | `node scripts/fps.mjs 1440 900` (also `DPR=2` and a 4K size) | ≥ 55 fps average per section, few frames over 34 ms. Re-run 3 times before trusting a dip. |
| Lighthouse | `sh scripts/lh.sh <outDir>` | Mobile and desktop: Performance ≥ 90, Accessibility, Best Practices, SEO 100; CLS 0; TBT < 200 ms. |
| Behaviour | Write a small Puppeteer script for this page (see below). | All pass, no console errors. |
| Keyboard | Tab through: skip links appear, every control has a visible focus ring, the menu traps focus and Escape returns it, FAQ opens with Enter. | |
| No sideways scroll | `scrollWidth <= innerWidth` at 360, 768, 1024, 1920, 3840. | |
| Facts | Search the built HTML for every number, version, price and name; each must come from the person. Grep for leftover placeholders like `[`. | |

## Behaviour script checklist

Hybra's `tools/check.mjs` (24 checks) tested: the greeting shows first and leaves by itself; the 3D starts (`gl-on`); nav links land exactly on their section; the main button is fully visible and changes its label when clicked (prevent the real download); copy buttons put the exact text on the clipboard and say "Copied ✓"; the menu opens, Escape closes it and focus returns; FAQ opens by keyboard; the terminal runs a clicked command; keycaps move on hover; reload keeps your place; banned words never appear; no sideways scroll at five widths; fetched facts update every slot and a failed fetch keeps the built-in ones. Write the equivalent for this page.

## Before publishing

Show the person screenshots and a local link, list any placeholders left, and ask before deploying or pushing anywhere. After deploying, run the behaviour script and the link checks against the live address, and check every outbound link returns 200.
