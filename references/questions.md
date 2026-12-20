# Interview questions

Ask in the person's language, in plain words. Skip anything they already answered. This is a menu, not a script: at most about 5 questions per message, the required ones first. Optional ones usually become proposals in the playback ("I'll use …, OK?") rather than questions.

How much to ask, by what they gave:
- **Almost nothing** ("make a site for my app X"): round 1 only. Rounds 2 and 3 come after.
- **Some** (name, what it is, a link): the missing round-1 items plus the most important round-2 ones.
- **A full brief**: only what blocks building (often 1 to 3 questions, sometimes none), then the playback with your defaults for the rest.

Details that count as answered: a GitHub repo given as "download from releases" means `…/releases/latest` (say so in the playback). A bare feature name is enough for a tile; ask how it works only when the one-line description would otherwise have to be guessed. Colour names without codes: pick shades and show them in the playback. "Like the Hybra OS site" means the full style including the Hello screen; confirm the greeting languages in the playback.

## Round 1: the essentials (required)

1. **Name.** What is the product called, exactly as it should be written? (Goes in the nav, title, footer, giant marquee.)
2. **What is it, in one sentence?** Who is it for? (Meta description, the day-act title.)
3. **The promise.** One or two short lines for the top of the page. If they have none, offer 2 to 3 options built only from their own words, and let them pick.
4. **The main action.** What should a visitor do: download, sign up, buy, book, contact, star on GitHub? The exact link or file. (The hero button and the whole last section.)
5. **Who made it?** The exact name to credit, plus their links (site, GitHub, social). Only this name appears as maker.

## Round 2: the content (required, but each item can be "none")

6. **Features.** 4 to 8 real things it does, each with a short note on how it works or which tool it uses. (Bento tiles. Fewer than 4 → smaller grid; never invent extra.)
7. **Facts.** Price (or free), version, size, platforms, requirements, release date, licence. Only what is true today. (Fine print, download card, requirements box.)
8. **Something to try.** Is there a command, shortcut, setting or before/after a visitor could play with? Real inputs and real outputs only. (The interactive section; skipped if none.)
9. **Questions people ask.** 3 to 6 real FAQs with answers. (FAQ; skipped if none.)
10. **After the action.** What happens next: install steps, first login, where to get help? (The "What next?" steps.)

## Round 3: the look (optional: offer defaults)

11. **Colours.** Brand colours, or a mood ("calm", "bold", "playful"). Default: two accents that suit the mood on near-black night `#07080D` and warm off-white day `#F4F3EF`.
12. **Logo or 3D object.** An SVG/PNG logo, or an idea for one. Default: a glass ribbon in their accent colours, shaped from their initial. Ask if a 3D version of their logo is wanted.
13. **Pictures.** Real screenshots, product photos or a wallpaper? Without them, the demos are drawn with CSS (no fake screenshots of features that don't exist).
14. **Greeting screen.** Want the "Hello" loading screen? Which languages and which small lines? Default: Hello, plus 4 to 6 greetings from their audience's languages, ending in "Welcome".
15. **Language of the site.** Default: English, even if the conversation is in another language.
16. **Where will it live?** Vercel (default, free), Netlify, GitHub Pages, their own host; a domain? Do they have accounts? (Only matters at the end; you never publish without their go-ahead.)

## After the answers

Play back, in a few lines: name, promise, main action, the sections you'll build (and the ones you'll drop for lack of content), colours, greeting yes/no. Ask: "Shall I build it like this?" Build only after a yes.
