# Flicks_Focused

Portfolio and booking site for Supreet Sudharshana (Flicks_Focused): films, photography and business inquiries, in a white-and-gold kintsugi theme. React + Vite.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # outputs dist/
```

Deploys to GitHub Pages through `.github/workflows/deploy.yml` (Pages source must be set to "GitHub Actions").

## Components

- React Bits (open source, in `src/components/`): LineWaves, FlexCarousel, FluidGlass, FlowingMenu, Lanyard.
  FlowingMenu has a one-line patch so its animation loop restarts after a React StrictMode remount.
- React Bits Pro: BrowserWindow and VaporType need a license key. Put `REACTBITS_LICENSE_KEY=...` in `.env.local`
  (git-ignored), then run:

  ```bash
  npx shadcn@latest add @reactbits-starter/browser-window-tw @reactbits-starter/vapor-type-tw
  ```

  `src/components/ProSlots.jsx` picks them up automatically; until then look-alike stand-ins render.
- Kintsugi pieces (`src/components/Kintsugi/`): `crack.js` generates jagged, tapering fracture lines (seeded, so they are
  identical on every load); `ShardImage` breaks a photo along them, `Seam` and `Crack` draw standalone repairs.

## Content

All text, films and photo sets live in `src/data.js`. Photo sets come from `public/photos/work/manifest.json`
(each photo has a full-size `name.jpg` and a `name-sm.jpg` thumbnail, with camera metadata and GPS stripped).
Films are YouTube IDs; the player only loads when a visitor presses play.
