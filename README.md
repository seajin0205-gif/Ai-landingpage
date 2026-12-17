# Nexus AI

A landing page for an AI workspace where chat, image generation, and team automation stay in one place.

<img src="docs/hero.png" alt="Nexus AI hero, with the workspace headline and a live product demo" width="1200">

<img src="docs/workspace.png" alt="Nexus AI workspace preview, with chat, image output, and an automation step" width="1200">

## Features

- React and TypeScript UI/UX implementation of the Korean and English marketing site
- Interactive interfaces for the language switch, product sandbox, and workspace demo
- Responsive design from the hero through features, pricing, and the case study
- SVG/Charts and in-page demo panels, built as visual-to-code sections of the live layout

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The Korean site is at `/`, and the English site is at `/en`.

## Pages

| | Korean | English |
| --- | --- | --- |
| Website | `/` | `/en` |
| Case study | `/portfolio` | `/en/portfolio` |

The site reads copy from `messages/ko.ts` and `messages/en.ts`. The case studies are static pages.

## Project structure

```
app/            Next.js routes for /, /en, /portfolio, and /en/portfolio
messages/       Korean and English copy
components/     landing, sections, effects, layout, motion, and ui
portfolio/      Korean case study
portfolio/en/   English case study
```
