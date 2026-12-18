# Vahagn & Company CPA

Homepage hero for Vahagn & Company CPA, built from the Figma frame **"Vahagn CPA V1"**.

**Stack:** React 19 + Vite. Plain CSS, no animation libraries.

## Run locally

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # production build → dist/
```

## Structure

```
src/
  App.jsx
  styles.css                 design tokens, layout, keyframes, responsive rules
  components/
    Header.jsx               logo, nav with sliding gold pill, call button, mobile menu
    Hero.jsx                 skyline background, headline, CTA
    Orbits.jsx               the 3 rotating orbit rings + glowing lights
    ServicePill.jsx          floating service tags
  hooks/
    usePointerParallax.js    mouse-driven parallax via CSS vars --px / --py
public/
  logo.png
  sacramento-skyline.jpg
```

## Animation

- **Orbits:** rings draw in on load, then slowly rotate (alternating directions, 90s / 130s / 170s), carrying glowing lights that pulse and a comet trail.
- **Service pills:** pop in, float, and their status dots pulse.
- **Headline:** words rise in one by one; the subtext and CTA fade up after.
- **Background:** the skyline fades in, then runs a slow Ken Burns zoom.
- **Parallax:** the background, orbits, and pills drift with the mouse at different depths (only on fine pointers).
- **CTA:** a shine sweeps across it periodically, and it lifts on hover.
- **Nav:** a gold pill slides to whichever item you hover.
- All motion is turned off for users who set `prefers-reduced-motion`.

To tweak orbit speed or direction, edit the `ORBITS` array in `Orbits.jsx`.
