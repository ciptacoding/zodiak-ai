# Zodiak AI ✦

A cosmic little web app: enter your birth date, discover your Western zodiac
sign, and get a daily horoscope reading. **No servers, no API keys, no tracking**
— every reading is generated locally from a deterministic, rule-based engine.

## How it works

- **Sign detection** ([`src/zodiac.ts`](src/zodiac.ts)) maps a birth date to one of
  the 12 tropical zodiac signs, including the Capricorn year-wrap boundary.
- **Readings** ([`src/horoscope.ts`](src/horoscope.ts)) are produced by a seeded
  PRNG (Mulberry32) keyed on `sign + date`. The same sign on the same day always
  gets the same reading — it changes once per day, on its own, with zero network
  calls.
- **UI** ([`src/App.tsx`](src/App.tsx)) is a single React component with a
  starfield background, sign card, and a reading card (love / career / wellness,
  a cosmic-energy meter, mood, lucky number, lucky color).

Your birth date never leaves the browser.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # type-checks, then outputs static files to dist/
npm run preview  # serve the production build locally
```

The `dist/` folder is fully static — deploy it to any static host
(GitHub Pages, Netlify, Cloudflare Pages, an S3 bucket, etc.).

## Tech

Vite · React · TypeScript — no runtime dependencies beyond React.
