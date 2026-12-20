# Yash Chitte | Portfolio

A two-sided personal site: a clean **Professional** side and a loud **After hours** side with a playable DJ booth and a strength lab.

- Professional: `/#/`
- After hours: `/#/fun`

## What is on it

**Professional**
- Experience, projects, skills and education, with a category filter on projects
- A small interactive demo of idempotent writes (send a record, replay it, watch the duplicate get skipped)
- Count-up metrics, scroll-spy navigation, copy-to-clipboard contact

**After hours**
- A DJ booth built with the Web Audio API: two generative decks, crossfader, per-deck filters, jog-wheel scratching and 8 pads (keys `1`-`8`, `Q` and `P` for the decks). Sound only starts after you press the power button.
- A photo of my Pioneer DDJ-FLX4 setup with tappable hotspots
- A barbell plate loader, a 10 second rep-tapping game, and a 150 day LeetCode streak grid
- Hype meter, sparkle cursor and a disco mode

## Tech

Vite, React, TypeScript, Tailwind CSS, shadcn/ui, framer-motion, lucide-react, react-router-dom (HashRouter).
Fonts are bundled with Fontsource, so nothing is loaded from Google at runtime.

## Run it

```sh
npm install
npm run dev        # http://localhost:8080 (or the port Vite prints)
npm run build      # production build in dist/
npm run preview    # serve the build locally
```

## Edit the content

| What | Where |
| --- | --- |
| Experience, projects, skills, education | `src/data/content.ts` |
| Email, links, Instagram, DJ gear, genres, lift PRs | `src/data/personal.ts` |
| DJ audio engine | `src/lib/djEngine.ts` |
| Professional page | `src/pages/Professional.tsx`, `src/components/pro/` |
| After hours page | `src/pages/Fun.tsx`, `src/components/fun/` |

`genres` and `prs` in `personal.ts` are empty on purpose. Add real values and those sections appear.

## Deploy

It is a static site, so any static host works.

- Vercel or Netlify: build command `npm run build`, output directory `dist`
- GitHub Pages: build with `npx vite build --base ./` and publish `dist/`

Routing uses the URL hash, so no rewrite rules are needed.

## Contact

[LinkedIn](https://www.linkedin.com/in/yash-chitte/) · [GitHub](https://github.com/Yash-2982) · yashchitte29@gmail.com
