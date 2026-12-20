# Daybreak

*A night & day website skill (`night-day-site`)*

A skill for AI coding assistants that builds cinematic, scroll-told product websites in the style of the [Hybra OS website](https://hybraos.vercel.app): a dark hero with a real-time 3D glass object, a multilingual "Hello" loading screen, a sunrise into a light section of live feature demos, a sunset, and a calm download or call-to-action section. Built for 60fps and Lighthouse 90+.

Before it writes any code, it asks for your product's name, promise, features, links, colours and logo, and it never invents numbers, reviews or features.

## Install

Copy the `night-day-site` folder into your skills folder, for example `~/.claude/skills/night-day-site`, or upload `night-day-site.skill` from the [releases](../../releases) where your assistant manages skills.

## Use

Ask for it in your own words, for example "make a website for my app, like the Hybra OS site", and answer its questions.

## What's inside

| Path | What |
|---|---|
| `SKILL.md` | The workflow: interview, story, look, build, check |
| `references/` | Questions, section-by-section story, design tokens, architecture, motion, 3D, greeting screen, checks |
| `assets/src/` | Reusable code: glass shader, studio reflections, bloom, helpers, an example terminal |
| `scripts/` | Screenshots at many sizes, fps while scrolling, Lighthouse |

Made by Fazal Hussain · [fazalhussain.online](https://fazalhussain.online)
