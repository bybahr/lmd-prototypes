# Hero approaches: blueprint to product

Four takes on one idea for the homepage hero: **as you scroll, a technical drawing becomes the real, lit LED wall.** It tells Leyard Middle East's story in one move: designed and made in Saudi Arabia, delivered as a working product.

One thread per approach. **Current scope: the hero section only.** Ignore the rest of the page for now.

## Shared rules for all four

- **Style: minimal, no AI look** (see the design rules in `CLAUDE.md`). No background grids, no glows, no HUD/terminal details. The blueprint effect stays, but it comes from clean line drawing, layout and shape, not from texture or effects.

- **The drawing is code, not an image.** A video wall is a grid of cabinets, so draw it as SVG: cabinet grid, dimension lines, pixel-pitch callouts, a title block like an engineering sheet ("LEYARD ME / LED VIDEO WALL / P1.2 / 4.8 x 2.7 m / DWG 001"). Crisp at any size.
- **The "real" wall plays the client's video.** Put `/shared/leyardme/intro-video.mp4` inside the wall's screen area. No glow or texture overlays. That gets past the small source images.
- **Blueprint look:** deep navy `#112228` or teal `#104142` background, fine white lines, no background grid. A light paper-white sheet with navy lines is also fine. **Product look:** the real product, cleanly lit, Leyard red `#AF272F` for accents and the line or edge doing the reveal.
- **Mechanics:** the hero is pinned (sticky) for about 150–250% of the viewport height, and scroll progress (0 to 1) drives everything. Use GSAP ScrollTrigger or Motion `useScroll`, installed for the prototype. No WebGL needed.
- **Copy changes with progress.** Example: "Engineered in Riyadh" at 0, "Made in the Kingdom" at the midpoint, "Lit up for the world's biggest stages" at the end. CTA "Plan your video wall" and secondary "Explore products" show at the end. Copy is a draft; no invented stats.
- **Phone:** shorter pin, drawing simplified (fewer callouts), headline stacks above the visual.
- **Reduced motion:** with `prefers-reduced-motion`, show the finished product state with no pin.
- **Arabic:** keep headline text in a layer that can flip to RTL (the sweep direction can flip too).

## Real products only (applies to all four)

- The product in the hero must be a **real LMD product**, taken from the images in `public/shared/leyardme/` (see its README for which file is which product). Do not invent a product shape.
- The sketch or blueprint must trace that product's real form: its proportions, cabinet layout, bezels and back structure as seen in the photo. Look at the image before drawing.
- If you build a 3D or CSS-3D version, model it from one of those photos and name in a code comment which file it is based on.
- Good picks: Planar DirectLight Pro cabinets (`Planar-DirectLight-Pro-Series.webp`, shows front and back of the cabinet, ideal for an exploded view), Leyard MGP Complete (`product-mgp-complete.webp`, 108" to 217" all-in-one walls), Leyard TVF, M135, AT, UC Complete, Planar Clarity Matrix G3 (LCD wall), Complete wall solution.
- The source photos are 700 px wide on white backgrounds. For a large product view, use the photo cut out on a dark scene, the CSS/SVG wall built from the photo's proportions, or the intro video inside the wall.

---

## A. The Sweep (closest to the reference)

**The idea:** a curved red line sweeps across the screen. Behind it the blueprint, ahead of it the real wall.

**Scroll story**
1. 0%: full blueprint of a curved LED wall in a lobby. Clean lines, a few dimension lines, a small title block. Headline on the left.
2. 10–80%: a smooth S-curve line in Leyard red moves from left to right. Everything it has passed shows the real scene: lit wall playing the video, room lighting, reflections on the floor. Everything ahead stays line drawing. The curve gently changes shape as it moves, so it feels drawn by hand rather than a flat wipe.
3. 80–100%: line leaves the screen, the full product is visible, headline settles, CTAs appear. Small spec tags fade in on the wall ("P1.2 fine pitch", "Made in KSA").

**How:** two stacked layers the same size (drawing SVG and product scene). The product layer uses an SVG `clipPath` whose edge is a cubic Bézier path; scroll moves the path's control points. A second path with the same shape draws the thin red line on the edge.

**Why it works:** the most direct version of the reference. One gesture, easy to read, very presentable.
**Risk:** if the product layer is weak the reveal falls flat. The video inside the wall carries it.

**Slug:** `hero-sweep`

---

## B. Drawn, then lit

**The idea:** the blueprint draws itself line by line, then the wall turns on cabinet by cabinet.

**Scroll story**
1. 0–35%: empty navy sheet. Lines draw in: outer frame, then the cabinet grid, then dimension lines and callouts, then the title block (SVG stroke animation). Headline: "Every wall starts as a drawing."
2. 35–75%: cabinets light up one by one in a wave from the bottom left. Each lit cabinet shows its slice of the video, so the picture builds up like tiles. Unlit ones stay as outlines. A small counter in the title block counts cabinets ("48 / 48 cabinets"). Headline: "Built in Saudi Arabia."
3. 75–100%: the blueprint lines fade, camera pulls back slightly, and the wall sits in a calm, clean space. CTAs appear.

**How:** SVG `stroke-dasharray` / `stroke-dashoffset` driven by scroll for the drawing. Cabinets are a CSS grid of tiles, each showing the same video with an offset (or one video with a per-tile mask), with opacity and brightness driven by scroll and a delay per tile.

**Why it works:** says "made here, piece by piece" and shows what a modular LED wall is. Feels technical and premium.
**Risk:** many video tiles can be heavy; use one video with a mask grid on top instead of many video elements.

**Slug:** `hero-drawn`

---

## C. Exploded to installed

**The idea:** start close on a blueprint of a single LED cabinet in exploded view, then scroll to build it and pull back to a full wall in a real venue.

**Scroll story**
1. 0–30%: exploded engineering drawing of one cabinet: LED module, mask, frame, power and receiver card, each layer spread apart with labels and leader lines. Headline: "Engineered to the pixel."
2. 30–60%: the layers slide together into one cabinet; lines fill in and the module surface lights up red and white.
3. 60–100%: camera pulls back. The cabinet is copied into a grid that forms the full wall, which turns into the lit wall playing the video, installed in a venue scene (lobby, control room or stage). A curved path guides the pull-back so it feels like a camera move. CTAs appear.

**How:** layered SVG or divs with CSS 3D transforms (`perspective`, `translateZ`, `rotateX`) for the exploded view, then scale and repeat for the pull-back. All scroll-driven.

**Why it works:** the most "tech brand" of the three, closest to Apple and Planar product launches. Shows depth of engineering, not just the screen.
**Risk:** most work to make convincing; the exploded drawing needs care. Keep the layer count small (4–5).

**Slug:** `hero-assembly`

---

## D. The Curtain

**The idea:** hero text sits on the left; the product sketch fills the right. A single line runs across the bottom of the hero and acts as a curtain: as you scroll it rises, and below it the sketch is replaced by the real product.

**The line's shape:** starts at the left edge, runs flat to a bit past the middle of the screen (about 55–60%), rounds down in a smooth curve, then rounds again to run flat to the right edge. So it is a flat line with a soft step down in it, like a stretched S lying on its side. Thin, flat Leyard red.

**Scroll story**
1. 0%: layout shifted left: headline, short text and CTAs on the left; the initial sketch of the product (line drawing traced from the real product photo) on the right. The line sits near the bottom of the hero.
2. 0–90%: the whole line moves up. Above the line is the sketch; below it is the finished product (photo cut-out or 3D model of the same product, lit and in context). Because of the step in the line, the right side of the product is revealed slightly ahead of the left, which makes it feel shaped rather than a flat wipe. The sketch and product line up exactly, so it reads as the drawing turning into the product.
3. 90–100%: the line passes the top and fades; the product is fully visible; small spec tags appear (product name, pitch, "Made in KSA" where true).

**How:** sketch layer and product layer stacked at the same size. The product layer is clipped by an SVG `clipPath` (or CSS `clip-path: path()`) whose top edge is the stepped curve; scroll moves the path's y position. A matching stroke path draws the visible red line on the edge. Keep the step's shape constant; only its height changes. Headline column stays still the whole time.

**Why it works:** calm and editorial, with the text always readable on the left. The step in the line gives it a signature.
**Risk:** the sketch and product must line up closely or the effect breaks. Trace the sketch directly over the chosen product photo.

**Slug:** `hero-curtain`

---

## Kickoff messages

Paste one into a new thread (see `docs/THREAD-KICKOFF.md` for the full template).

```
New homepage prototype for LMD (Leyard Middle East).
Slug: hero-sweep
Direction: Approach A "The Sweep" in docs/HERO-APPROACHES.md. Build the hero first and get it really good, then the rest of the homepage.
Read docs/CLIENT-BRIEF.md, docs/HOMEPAGE-PLAN.md and docs/HERO-APPROACHES.md first.
```

```
New homepage prototype for LMD (Leyard Middle East).
Slug: hero-drawn
Direction: Approach B "Drawn, then lit" in docs/HERO-APPROACHES.md. Build the hero first and get it really good, then the rest of the homepage.
Read docs/CLIENT-BRIEF.md, docs/HOMEPAGE-PLAN.md and docs/HERO-APPROACHES.md first.
```

```
New homepage prototype for LMD (Leyard Middle East).
Slug: hero-assembly
Direction: Approach C "Exploded to installed" in docs/HERO-APPROACHES.md. Build the hero first and get it really good, then the rest of the homepage.
Read docs/CLIENT-BRIEF.md, docs/HOMEPAGE-PLAN.md and docs/HERO-APPROACHES.md first.
```

```
New homepage prototype for LMD (Leyard Middle East).
Slug: hero-curtain
Direction: Approach D "The Curtain" in docs/HERO-APPROACHES.md. Build the hero first and get it really good, then the rest of the homepage.
Read docs/CLIENT-BRIEF.md, docs/HOMEPAGE-PLAN.md and docs/HERO-APPROACHES.md first.
```
