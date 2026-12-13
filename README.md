# KrisCreates portfolio

[kriscreates.co.uk](https://kriscreates.co.uk): React 19 and Vite, prerendered at build time and
deployed on Vercel. No WebGL, no 3D, about 80 KB of gzipped script.

The first screen is a bento board with the whole story on it: the headline, the CompKit site
designer, CompKit's live version (read from its own licence server), availability, the two
Google Play apps staged as phone mockups, a working slot machine, RetroReboot and ClippD.
Below it, every product takes the full width in its own colour, with the full write-up,
highlights, stack and screenshots folded into a "How it's built" panel.

Every word is in the markup and prerendered, so it reads with JavaScript off and is crawlable
by anything that asks.

## The products it shows

| Project | What it is | Runtime |
| --- | --- | --- |
| [CompKit](https://compkit.kriscreates.co.uk) | Competition platform: site designer, game designer, hosting, Game Engine, licence server | PHP 8 · JavaScript · HTML5 canvas |
| [Truck It Lets Park](https://play.google.com/store/apps/details?id=uk.hgvparking.app) | Lorry parking map, over 4,500 stops built from OpenStreetMap | React Native · Expo · MapLibre · Python |
| [Pokellectr](https://play.google.com/store/apps/details?id=com.sailscards.trg) | Card scanning, grading and eBay listing | React Native · ML Kit OCR |
| ClippD | Long video in, captioned vertical clips out, published automatically | Python · FastAPI · ffmpeg |
| RetroReboot | Games console for family tablets (private beta) | Kotlin · JNI |

## Layout

```
src/
  data.js                 every string on the site: profile, projects, how I work, links
  App.jsx                 the bento, the product sections, stack and contact
  main.jsx                mounts the app; Vercel Web Analytics and click counts
  entry-server.jsx        build-time SSR entry (prerender only, never shipped)
  styles.css              tokens and all styling
  components/
    SlotMachine.jsx       three reels of product icons; always lands the jackpot
    PlayPhone.jsx         a Google Play app staged as a lit phone mockup, with the badge
public/
  shots/                  screenshots (RetroReboot and ClippD ones have names blurred)
  logos/                  product icons and the CompKit family logos
  badges/                 the official Google Play badge
scripts/
  prerender.mjs           renders <App /> to static markup into dist/index.html
vercel.json               rewrites /api/compkit-release to the licence server
```

## Things worth knowing

- **The live CompKit version** comes from `https://compkit.kriscreates.co.uk/api/release.php?info`,
  which sends no CORS headers. The page asks `/api/compkit-release` on its own origin instead:
  a rewrite in `vercel.json` in production, a Vite proxy locally (dev and preview). The value
  in `data.js` is what the prerender ships if the fetch fails.
- **Analytics** is Vercel Web Analytics: cookieless, no banner needed. It is switched off on
  localhost. Any element with `data-track="name"` is counted on click, and its other `data-*`
  attributes go along as properties. "How it's built" opens are counted per product. Custom
  events only show in the dashboard on a Vercel plan that includes them; page views work on all.
- **Tile images never size the grid.** Bento screenshots are absolutely positioned inside their
  tiles, so a tall screenshot can't stretch a row and crop the phone tiles next to it.
- **The build targets Chrome 87** for school Chromebooks stuck on old versions, so anything
  using `color-mix()` has a plain fallback declared first.
- The prerender **fails the build** if the markup contains no CompKit link, so the one inbound
  link CompKit relies on can't silently disappear.

## Restoring the old 3D site

The 3D city version is kept as tag `backup-3d-city-2026-12-13` and branch
`backup/3d-city-2026-12` (commit `a758f1c`). Vercel also keeps that deployment, so the
quickest rollback is "Promote to Production" on it in the Vercel dashboard.

## Commands

```bash
npm install
npm run dev      # http://localhost:5188
npm run build
npm run preview  # serves dist with the release proxy
npm run lint
```

---

Built and maintained by KrisCreates · [kriscreates.co.uk](https://kriscreates.co.uk) ·
hello@kriscreates.co.uk
