# Nadia Belhaj — designer portfolio

A scroll-driven one-page portfolio, rebuilt in the design language of
[yanxinzhang.com](https://yanxinzhang.com/): Swiss-brutalist, stark white/black
canvas, one hot orange accent, oversized geometric-sans headlines, hard-cut
full-bleed colour panels.

Plain HTML/CSS/JS — no build step. Open `index.html` through any static server.

```bash
python -m http.server 8099
# → http://localhost:8099
```

## Files

| File | What's in it |
|---|---|
| `index.html` | All markup, one page, eight sections |
| `styles.css` | Design tokens + every layout, incl. the phone breakpoints |
| `main.js` | Lenis smooth scroll + GSAP ScrollTrigger motion |
| `ASSETS.md` | **Image handoff** — 30 assets with copy-paste prompts |

## Making it yours

Everything identifying is placeholder content. To rebrand, search and replace:

- **`Nadia Belhaj`** → your name (also the `<title>` and the footer wordmark)
- **`nb*`** → your two-letter corner mark, in the top-left nav
- **`hello@nadiabelhaj.com`** → your email (appears twice: contact + footer)
- Project names, clients and service lists are all plain text in `index.html`

The design tokens all live in one `:root` block at the top of `styles.css` —
palette, type scale, spacing, radius, easing.

## Design tokens

| Token | Value |
|---|---|
| Accent | `#FE3C01` |
| Orange panel | `#FF6200` |
| Blue (accent on orange) | `#0B1DFF` |
| Acid green (showreel) | `#33FF00` |
| Surface / muted | `#E0E0E0` / `#ABABAB` |
| Display + body | Outfit 300–800 |
| Emphasis | EB Garamond 700 italic |
| Radius | 20px cards, 999px pills |

Both typefaces are free on Google Fonts, so nothing needed substituting.

## Motion

Lenis smooth scroll is driven by `gsap.ticker` so it stays in sync with every
ScrollTrigger. Section by section:

- **Hero** — staggered line reveal on load, tiles blur-scale in from random
  order, then drift apart on scroll-out
- **Intro** — word-by-word opacity scrub as the paragraph passes through
- **Showreel** — card scales up and un-rounds into place
- **Marquees** — infinite loop whose `timeScale` reacts to scroll velocity
- **Work rows** — clip-path reveal + inner image parallax
- **Services** — sticky viewer swaps its shot per service block
- **Clients** — pinned 3D flythrough: cards travel along the z-axis past the
  camera, fading in from depth and out as they pass
- **Contact / footer** — masked line rise

The four corner nav links sit on a fixed layer with `mix-blend-mode: difference`,
so they invert against whatever panel is behind them — black on white, blue on
orange, magenta on green.

### Reduced motion

With `prefers-reduced-motion: reduce`, Lenis is never constructed and no
ScrollTrigger is created. Everything renders visible and static, and the pinned
3D flythrough collapses into a plain responsive grid. Verified under emulation,
not just written.

## Images

None of the 30 images exist yet — each slot renders as a flat colour block and
the `<img>` removes itself on 404, so layout and motion are already final.

`ASSETS.md` lists every asset with its exact filename, format, aspect ratio and a
copy-paste generation prompt. Generate them anywhere, save them into `assets/`
under the listed names, refresh — no code changes needed.

Icons are inline SVG; there is nothing vector to generate.
