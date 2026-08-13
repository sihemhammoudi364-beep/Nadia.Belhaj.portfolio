# Assets manifest — Nadia Belhaj portfolio

Every placeholder in the build **already points at the exact filename below**.
Generate an image, save it with that name into `assets/`, refresh — done. No code
changes, ever.

Until a file exists, its slot renders as a flat colour block (the `<img>` removes
itself on 404), so the layout and motion are already locked and correct.

---

## Locked art direction — apply to EVERY prompt

Paste this block into every generation prompt. It is what makes 30 separate
images read as one portfolio instead of a stock-photo grab bag.

> **Style:** high-contrast editorial design photography and clean studio 3D
> product renders. Hard, direct, slightly overexposed light with crisp shadows —
> no soft dreamy haze, no bokeh, no lens flare. Matte paper, translucent glossy
> plastic, anodised metal. Flat solid-colour or clean seamless studio backdrop
> only, never a busy environment. Desaturated overall with exactly one hot
> saturated accent drawn from: hot orange #FE3C01, electric blue #0B1DFF, acid
> green #B4E600. Confident, playful-serious, slightly irreverent. Single subject,
> oversized in frame, generous margins. No text, no lettering, no logos, no
> watermarks — render any labelling as abstract blocked-out colour fields.

**Three sub-families** (each asset below says which one it is):

| Family | Use | Look |
|---|---|---|
| **P — Photo** | work, clients, collage | Documentary shot of a real design artefact, often held in hands or in a studio/space. Daylight, hard shadow. |
| **R — Render** | 3D props, service panels | Single object on a flat seamless sweep. Clean studio key + subtle rim. |
| **G — Graphic** | poster/print crops | Flat-on crop of a printed poster or packaging. Bold shapes, heavy colour blocking. |

**Icons/arrows are already inline SVG in the markup** — nothing to generate.

---

## 1. Hero collage — 5 tiles + 1 cut-out

Scattered around the headline "the noise ( ) before the sign\*l". These are the
first impression: they must look like real work, not decoration.

| # | File | Family | Format | Transparent | Ratio |
|---|---|---|---|---|---|
| 1 | `assets/collage-01.jpg` | P | JPG | no | 130:161 (portrait) |
| 2 | `assets/collage-02.jpg` | G | JPG | no | 157:115 (landscape) |
| 3 | `assets/collage-03.jpg` | G | JPG | no | 1:1 |
| 4 | `assets/collage-04.jpg` | R | JPG | no | 181:170 |
| 5 | `assets/collage-05.jpg` | P | JPG | no | 114:170 (portrait) |
| 6 | `assets/hero-object.png` | R | **PNG** | **yes** | 1:1 |

**`collage-01.jpg`** — *must show:* a person holding a framed poster up in front
of their face, proving the work is physical and made by someone.
> A seated person holding a large framed poster in front of their torso, the
> poster showing a bold white abstract shape on a deep electric blue #0B1DFF
> field. Casual denim, plain wall. Shot straight on, hard daylight, crisp
> shadow. [+ locked style block] Portrait 130:161, generous margins.

**`collage-02.jpg`** — *must show:* an interface fragment, signalling the digital
half of the practice.
> Extreme flat-on crop of a minimal software interface: a large hot orange
> #FE3C01 rounded corner-shape overlapping a soft off-white panel with a single
> small circular pale-pink avatar dot. Pure geometry, no readable text — labels
> as blurred abstract grey bars. [+ locked style block] Landscape 157:115.

**`collage-03.jpg`** — *must show:* a printed poster, signalling brand/print craft.
> Flat-on crop of a printed poster: heavy black ground, a hot orange #FE3C01
> banner block across the top, a centred photographic product cut-out of a small
> matte black electronic device. Bold blocky composition, no legible lettering —
> type rendered as solid abstract colour bars. [+ locked style block] Square 1:1.

**`collage-04.jpg`** — *must show:* a 3D render prop, signalling the CG pipeline.
> A single translucent glossy hot orange #FE3C01 keycap-like cube, floating and
> lit from above, on a flat light grey #E0E0E0 seamless sweep. Sharp specular
> highlights, crisp contact shadow. [+ locked style block] 181:170, object small
> and centred with lots of empty grey around it.

**`collage-05.jpg`** — *must show:* packaging in use, signalling brand systems.
> A hand holding a clear glass bottle of dark cold-brew coffee with a plain
> white paper label carrying a small hand-drawn blue doodle mark. White t-shirt,
> plain background. Hard daylight, crisp shadow. No readable text on the label.
> [+ locked style block] Portrait 114:170.

**`hero-object.png`** — *must show:* the object that sits inside the headline's
parentheses — the visual punchline of the hero.
> A single glossy ripe tomato-like object, ultra-clean studio render, strong
> specular highlight, shot dead-on. **Generate on a flat solid pure green
> (#00FF00) background, then remove the background** to get true transparency.
> [+ locked style block] Square 1:1, object fills ~85% of frame, centred.

---

## 2. Intro paragraph chips — 6 inline thumbnails

Tiny (≈2.3em × 1.28em) images sitting *inside* the running text. They are read at
thumbnail size, so each must be **one bold shape or colour**, legible at 60px
wide. Detail is wasted here.

| File | Family | Format | Transparent | Ratio |
|---|---|---|---|---|
| `assets/chip-01.jpg` | R | JPG | no | 16:9 |
| `assets/chip-02.jpg` | P | JPG | no | 16:9 |
| `assets/chip-03.jpg` | G | JPG | no | 16:9 |
| `assets/chip-04.jpg` | P | JPG | no | 16:9 |
| `assets/chip-05.jpg` | R | JPG | no | 16:9 |
| `assets/chip-06.jpg` | G | JPG | no | 16:9 |

Shared prompt tail for all six: *[+ locked style block] Landscape 16:9, ONE
dominant shape or colour filling most of the frame, must stay legible when
scaled down to 60 pixels wide, no fine detail.*

- **chip-01** — *"multidisciplinary designer":* macro crop of a hot orange
  #FE3C01 matte 3D sphere against off-white.
- **chip-02** — *"creative director":* dark night-time crop of an illuminated
  studio window, warm light spilling out, mostly black frame.
- **chip-03** — *"interactive work":* flat crop of an electric blue #0B1DFF
  printed page with one thick white diagonal stripe.
- **chip-04** — *"one coherent visual argument":* macro crop of sunlit rippling
  water, pale desaturated blue-grey, abstract.
- **chip-05** — *"End-to-End":* light grey #E0E0E0 seamless sweep with a small
  matte white 3D cylinder casting a hard shadow.
- **chip-06** — *"keeping teams aligned":* flat crop of a deep blue enamel mug
  handle against white, strong single curve.

---

## 3. Showreel

| File | Family | Format | Transparent | Ratio |
|---|---|---|---|---|
| `assets/showreel-poster.jpg` | R | JPG | no | 16:9 |
| `assets/showreel.mp4` | — | MP4 | — | 16:9 |

**`showreel-poster.jpg`** — *must show:* the still frame behind the acid-green
card and its "play" button; it must survive a large blue pill sitting dead centre.
> Acid green #B4E600 flat field with two large overlapping yellow circles
> outlined in heavy black, arranged symmetrically, centre of frame left visually
> quiet. Flat graphic poster look, no gradients. [+ locked style block]
> Landscape 16:9.

**`showreel.mp4`** — your actual showreel. Dropping it in makes the play button
functional; without it the button silently no-ops. 1920×1080, H.264, keep it
under ~15 MB for web.

---

## 4. Selected work — 4 case cards

The largest images on the page (≈706 × 425 desktop). These carry the most
credibility, so give them the most attention.

| File | Family | Format | Transparent | Ratio |
|---|---|---|---|---|
| `assets/work-01.jpg` | P | JPG | no | 5:3 |
| `assets/work-02.jpg` | P | JPG | no | 5:3 |
| `assets/work-03.jpg` | R | JPG | no | 5:3 |
| `assets/work-04.jpg` | P | JPG | no | 5:3 |

**`work-01.jpg` — Halcyon Field / Northwind Festival** *(carries a "Case Study"
badge top-left, so keep that corner visually calm)*
> Wide shot of a large outdoor festival wayfinding structure: tall angular
> acid-green #B4E600 panels standing in an open grass field under hard daylight,
> people small in frame for scale. Bold flat colour against natural landscape.
> No readable signage text — panels carry abstract solid colour bands.
> [+ locked style block] Landscape 5:3, top-left area kept uncluttered.

**`work-02.jpg` — Sonder Atlas / Meridian Museum**
> Dark museum gallery interior with a large glowing interactive touchscreen
> table, visitors silhouetted around it, cool light spilling onto black walls.
> Deep blacks, one warm highlight. No legible on-screen text — the display shows
> abstract luminous shapes. [+ locked style block] Landscape 5:3.

**`work-03.jpg` — Rewiring Voltra / Voltra Energy**
> Studio 3D render: glossy hot pink #FF6AD5 and electric blue #0B1DFF twisting
> cable forms coiling through empty space on a flat pale background, sharp
> specular highlights. Abstract, energetic, clean. [+ locked style block]
> Landscape 5:3.

**`work-04.jpg` — Kestrel Editions / Kestrel Press**
> Overhead flat-lay of a stack of hardback books and loose printed signatures on
> a dark charcoal surface, raking hard light from one side casting long shadows.
> Rich paper texture, near-monochrome with a single hot orange #FE3C01 bookmark
> ribbon. No readable titles. [+ locked style block] Landscape 5:3.

---

## 5. Services panel (orange section)

Three images swapped into the sticky left viewer as you scroll the three service
blocks, plus three tiny circular chips set inside the headlines.

| File | Family | Format | Transparent | Ratio |
|---|---|---|---|---|
| `assets/service-01.jpg` | P | JPG | no | 356:384 |
| `assets/service-02.jpg` | R | JPG | no | 356:384 |
| `assets/service-03.jpg` | P | JPG | no | 356:384 |
| `assets/svc-chip-01.png` | R | **PNG** | **yes** | 1:1 |
| `assets/svc-chip-02.png` | R | **PNG** | **yes** | 1:1 |
| `assets/svc-chip-03.png` | R | **PNG** | **yes** | 1:1 |

> ⚠️ These sit on a **hot orange #FF6200** field. Keep them dark or neutral —
> anything orange will dissolve into the background.

- **service-01** *(brand systems)* — overhead of a desk covered in printed brand
  guideline spreads and colour swatch chips, near-black surface, hard light.
- **service-02** *(motion craft)* — a 3D software viewport rendered abstractly:
  dark charcoal UI panels framing a single glossy blue #0B1DFF object, all
  interface labels as blurred grey bars, no readable text.
- **service-03** *(lead direction)* — a whiteboard wall covered in abstract
  diagram marks and sticky notes, one person gesturing, shot from behind, cool
  desaturated tones.

The three chips are ~40px circles — **one flat object each, no detail:**
`svc-chip-01` a glossy blue #0B1DFF disc; `svc-chip-02` a hot orange #FE3C01
sphere; `svc-chip-03` a matte black sphere. All: *generate on flat solid green
#00FF00, then remove the background.* Square 1:1.

---

## 6. Clients — 3D flythrough cards

Six cards that fly past the camera on the black section. They are seen briefly,
at an angle, often small — so each needs **one instantly-readable dominant
colour**, which is why the colours below are deliberately far apart.

| File | Family | Format | Transparent | Ratio | Dominant colour |
|---|---|---|---|---|---|
| `assets/client-01.jpg` | P | JPG | no | 16:10 | electric blue |
| `assets/client-02.jpg` | P | JPG | no | 16:10 | pale grey |
| `assets/client-03.jpg` | R | JPG | no | 16:10 | hot orange |
| `assets/client-04.jpg` | P | JPG | no | 16:10 | charcoal |
| `assets/client-05.jpg` | R | JPG | no | 16:10 | acid green |
| `assets/client-06.jpg` | P | JPG | no | 16:10 | warm brown |

Each carries a caption bar along the bottom, so **keep the lower ~18% of the
frame visually quiet.** Shared tail: *[+ locked style block] Landscape 16:10,
bottom 18% kept calm and uncluttered for a caption overlay.*

- **client-01** — Northwind Festival: crowd at an outdoor stage bathed in deep
  electric blue #0B1DFF light, silhouettes, hard rim light.
- **client-02** — Meridian Museum: bright airy museum atrium, pale grey stone and
  glass, high-key daylight, one small figure for scale.
- **client-03** — Voltra Energy: glossy hot orange #FE3C01 abstract 3D energy
  coil on a flat cream sweep.
- **client-04** — Kestrel Press: close-up of a charcoal printing press cylinder,
  raking light, near-monochrome, mechanical detail.
- **client-05** — Orbit Labs: acid green #B4E600 matte 3D laboratory form —
  stacked geometric modules — on a pale seamless sweep.
- **client-06** — Ashgrove Coffee: warm brown espresso pour into a white cup on a
  wooden counter, hard daylight, steam catching the light.

---

## Checklist

**Hero**
- [ ] collage-01.jpg
- [ ] collage-02.jpg
- [ ] collage-03.jpg
- [ ] collage-04.jpg
- [ ] collage-05.jpg
- [ ] hero-object.png *(transparent)*

**Intro chips**
- [ ] chip-01.jpg
- [ ] chip-02.jpg
- [ ] chip-03.jpg
- [ ] chip-04.jpg
- [ ] chip-05.jpg
- [ ] chip-06.jpg

**Showreel**
- [ ] showreel-poster.jpg
- [ ] showreel.mp4 *(your own reel)*

**Selected work**
- [ ] work-01.jpg
- [ ] work-02.jpg
- [ ] work-03.jpg
- [ ] work-04.jpg

**Services**
- [ ] service-01.jpg
- [ ] service-02.jpg
- [ ] service-03.jpg
- [ ] svc-chip-01.png *(transparent)*
- [ ] svc-chip-02.png *(transparent)*
- [ ] svc-chip-03.png *(transparent)*

**Clients**
- [ ] client-01.jpg
- [ ] client-02.jpg
- [ ] client-03.jpg
- [ ] client-04.jpg
- [ ] client-05.jpg
- [ ] client-06.jpg

**30 raster assets. 0 icons to generate** — all arrows and marks are already
inline SVG or live type.

---

## How to use

Generate each image in whatever tool you like — free Gemini on the web or in AI
Studio, or any other generator. The prompts are provider-agnostic: paste the
asset's prompt **plus the locked art-direction block** with no editing.

Review each result. Save it with the **exact name and path** listed above, drop
it into `assets/`, and refresh — no code changes needed.

**For the six transparent PNGs:** generate on a flat solid green (#00FF00)
background first, then run it through any background remover. No model outputs a
true alpha channel directly.

**Priority order if you're doing this in batches:** the 4 `work-*.jpg` first
(largest and most credibility-carrying), then the 5 hero `collage-*`, then
clients, then services, then the tiny chips last — those are 60px wide and matter
least.
