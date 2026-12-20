---
name: night-day-site
description: 'Build a cinematic, scroll-told product landing page in the "night & day" style of the Hybra OS website: a dark hero with a real-time 3D glass object (Three.js), a multilingual "Hello" loading screen, pinned scroll scenes, a sunrise into a light "day" section with a bento grid of small live demos, an interactive demo, a sunset back to night and a calm download or call-to-action section, at 60fps with Lighthouse 90+. It starts by interviewing the person for their name, product, features, colours, logo and links, and never invents content. Use this whenever someone wants a premium, Apple-style or award-site-style landing page, a launch page for an app, OS, game, tool, SaaS, portfolio or product, "a website like the Hybra OS site", a scroll-story or 3D hero page, or a dark/light cinematic one-pager, even if they do not name the style. Not for dashboards, admin panels, multi-page content sites, blogs or shops.'
---

# Night & Day product site

A one-page story in three acts. **Night**: a glowing 3D object and one bold line. **Day**: the page turns into daylight and shows what the product does, with small live demos. **Night again**: a quiet ending where the visitor acts (download, sign up, buy, contact).

The original is the Hybra OS website (hybraos.vercel.app). Reuse its *system*, never its product's words, logo, name or claims.

## Step 1: interview first, build later

The page is only as good as the facts in it, and only the person knows them. So before writing any code, ask for the content. Ask in the person's own language and in plain words (many users are not developers). Send the questions in **two or three short rounds**, not one wall: the essentials first, then the details their answers make relevant. Offer a sensible default for anything optional, so "you choose" is always a valid answer.

Use `references/questions.md`: it lists every question, which ones are required, and what each answer changes on the page.

Rules for the interview:
- **Never fill a gap with an invention.** No made-up features, numbers, users, ratings, testimonials, prices, versions, dates, company logos or quotes. If something is missing, ask; if they don't know, leave that part of the page out. In a draft a visible placeholder like `[price]` is fine; a guess is not.
- **Credit only the name they give** as maker or owner. Never add yourself, an AI, a company or a framework as author.
- **Their words win.** Keep their product name, spelling and promise as given; you may suggest a sharper line, but say it is a suggestion.
- If they already gave some answers (in the message, a file, a README, an old site), read those first and ask only what is still missing.
- **Ask little, propose the rest.** A message should hold at most about 5 questions. Ask only what you cannot build without (it changes what the page says or where its button goes). For everything else, put your proposed default in the playback instead of asking ("I'll use the GitHub releases page for the button, skip the FAQ, and add the Hello screen in English, Urdu and Arabic: OK?"). Someone who gave a full brief should get one short round, or straight the playback.
- Say the no-invention rule once, in one friendly line, so they know why you ask; don't lecture.
- A product that is not out yet gets a "coming soon" or waitlist action only if they confirm it, with their link or form.
- When the answers are in, play back a short summary (name, promise, sections you'll build, colours, main action) and get a "yes" before building.

## Step 2: plan the story

Map their content onto the acts in `references/story.md`. Cut sections that have no real content; never pad. Tell them which sections you'll build and which you dropped, and why.

## Step 3: look

Pick tokens from `references/design.md`: two accent colours from their brand, a night and a day background, one variable font. Don't copy Hybra's indigo and cyan unless they want it.

## Step 4: build

Vite + vanilla JS, GSAP (ScrollTrigger, SplitText), Lenis, Three.js. File layout, the boot sequence and the no-JS fallback: `references/architecture.md`. Copy the helpers in `assets/src/` (`yield.js`, `stage/util.js`, `stage/bloom.js`) instead of rewriting them.

Build in this order, checking each layer: plain HTML + CSS that already looks finished without JavaScript → motion (`references/motion.md`) → 3D (`references/three.md`) → greeting screen if they want it (`references/greeting.md`).

## Step 5: check, then show

Run `references/checks.md`: screenshots at phone to 4K sizes, fps while scrolling, Lighthouse, keyboard use, reduced motion, no-JS. Look at the screenshots yourself. Then show the person screenshots and a local link, list anything still marked as a placeholder, and ask before publishing anywhere.

## What makes this style work

- **One idea per screen.** Huge type, lots of empty space, one object in focus. Paragraphs belong in the day act.
- **Motion carries meaning.** The 3D object travels from the hero into later scenes; the sunrise is the switch from "what it is" to "what it does".
- **Everything works without it.** No JavaScript, reduced motion, a slow phone or a lost WebGL context: the page is still complete and good-looking, with still images where the 3D would be.
- **Fast is part of the look.** Stutter ruins a cinematic page faster than any colour. Budget: 60fps on a laptop with built-in graphics, Lighthouse 90+ on mobile, layout shift 0.

## Hard-won lessons (from the Hybra OS build)

- Anything that repaints every frame during load (a shimmer, a canvas spinner) can push mobile Total Blocking Time over 1 s. Animate only `transform` and `opacity`.
- Load Three.js after the page is usable. On phones, wait for the first touch or scroll and show a still image until then.
- Compile every shader and upload every texture *before* the first frame (`renderer.compileAsync`), or the first scroll stutters.
- Release the layout below the hero in small steps (`boot` class + `breathe()`), so no single task blocks input.
- A frame-rate dip might be the computer, not the page: compare before/after three times before blaming a change.
- Lighthouse contrast "failures" captured mid-fade are not real; check the settled state.
- Pin scenes with `position: sticky` inside tall sections, not ScrollTrigger `pin`, so the layout survives without scripts.
- Download facts (version, size, hash) that change per release: keep them in `data-fact` spans so they can be updated in one place, or fetched (see `architecture.md`).
