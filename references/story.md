# The story, section by section

Heights are for the motion version (`html.motion`). Without motion every section has ordinary height and every pinned scene shows its final state.

| # | Section | Act | Motion height | What it does |
|---|---|---|---|---|
| 0 | Greeting (optional) | - | fixed overlay | "Hello" in several languages while the 3D loads. `greeting.md` |
| 1 | Hero | night | 440vh, sticky `.pin` | 3D object, the two-line promise, main button + secondary link, one fine-print line of facts. On scroll: text lifts away, the object shrinks aside, a product scene (laptop, phone, card) rises with a caption. |
| 2 | Merge | night | 400vh | A short claim, then 3 to 4 cards fly in and merge into one. Only when the product really combines things. |
| 3 | Dawn | night → day | 230vh | A sun rises behind a giant marquee of the product name; the background fades to day. No content. |
| 4 | Features | day | auto | Title + bento grid (12 columns) of the real features. Each tile: a small CSS-only live demo on top, title and one sentence below. Demos run only while on screen; one pause button for all. |
| 5 | Interactive | day | auto | Something to *do*: a terminal that types real commands, keycaps that press on hover, a slider, a before/after. Only outputs the product really gives. |
| 6 | Dusk | day → night | 210vh | One giant phrase ("Your turn.") scales up while daylight fades out. |
| 7 | Action | night | auto | The 3D object returns. Title, status badge, one main card with the big button, other options, details or verification, "What next?" steps, requirements, FAQ. |
| 8 | Footer | night | auto | Maker credit, links, a huge product name sliding up. |

Plus: a fixed nav (logo left; 3 to 4 links and a pill button right; ink-coloured during the day act), a full-screen menu `<dialog>` on small screens, skip links, and a small fixed action pill after the hero on phones.

## Writing

- Hero: two short lines, under 10 words in total. A contrast or a promise.
- Feature titles: 2 to 4 words, a benefit. Body: one sentence with concrete nouns and real tool names.
- Buttons say what happens ("Download X", "Copy", "Copied ✓").
- Fine print carries the hard facts: price, version, size.
- No "revolutionary", "seamless", "next-gen", no exclamation marks.

## Adapting

- Not a download: section 7 becomes pricing, sign-up, contact or "get the app"; keep the single main card.
- Few features: 4 tiles in a 2×2 grid; drop section 2 and maybe 5.
- Portfolio: hero = name + role, features = selected work tiles, action = contact.
- Light brand: start in day, dip into night in the middle; the transitions are symmetric.
