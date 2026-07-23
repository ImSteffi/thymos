# Thymos — Brand Site Design Concepts

> Three distinct directions for the Thymos company website.
> Pick one to build in full. All three share the same brief, so the
> foundation (Next.js structure, content model, theme tokens) is reusable
> regardless of the concept you choose.

---

## The brief (shared by all concepts)

| Field | Decision |
| --- | --- |
| **Brand name** | Thymos (no logo yet) |
| **What we sell** | Programming solutions: web, desktop & mobile apps |
| **Audience** | Individuals, agencies (as a subcontractor), SMBs, larger companies |
| **Personality** | Warm & human — trustworthy, close, calm |
| **Language** | English (international) |
| **Palette family** | Warm earth tones (terracotta, sand, charcoal) |
| **Primary CTA** | Book a free consultation call |
| **Hero** | Abstract Three.js background (subtle, never fights the content) |
| **Must-have sections** | Services, Pricing |
| **Stack** | Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 · React Three Fiber |

### The name as a strategic asset
*Thymos* (θυμός) is the ancient Greek word for spiritedness — the seat of
drive, courage and heartfelt will. It's the part of a person that *cares* and
*acts*. That is a rare gift for a technical brand: it lets us be **warm and
human without being unserious**. Every concept below leans on this: software
built with spirit, by a person who cares — not a faceless agency.

### Design principles (apply to all three)
1. **Content first, 3D second.** The Three.js layer is atmosphere, not the
   message. It must degrade gracefully (reduced-motion + mobile fallback).
2. **One clear action per screen.** Everything funnels to *Book a call*.
3. **Warmth = light, texture, and roundness** — not just color. Soft shadows,
   generous line-height, rounded-but-not-bubbly radii.
4. **Speak like a human.** First person ("I build…"), plain words, no jargon.
5. **Performance is a feature.** Ship little JS; keep the hero at 60fps.

---

## Concept 1 — "Warm Horizon"

**Positioning:** *The calm, editorial studio.* Feels like a well-designed
essay. Best if you want to read as thoughtful, premium and low-pressure — the
opposite of a pushy agency.

### Layout & structure
- **Light, airy, single-column editorial** with a wide reading measure.
- Large left-aligned hero headline, lots of whitespace, a thin sticky top nav
  that fades in on scroll.
- Sections stack vertically with generous vertical rhythm; each section is
  introduced by a small kicker label ("01 — Services").
- Pricing shown as **three calm cards** with a highlighted middle tier.

### Palette
| Role | Hex | Use |
| --- | --- | --- |
| Background | `#FAF6F0` (warm paper) | page base |
| Surface | `#FFFFFF` | cards |
| Ink | `#2A2724` (warm charcoal) | text |
| Primary | `#C4623E` (terracotta) | CTA, links, accents |
| Secondary | `#D8A24A` (amber sand) | highlights, dividers |
| Muted | `#8C8279` | secondary text |

### Typography
- **Display:** a refined serif (e.g. *Fraunces* or *Instrument Serif*) for
  headlines — instantly warm and editorial.
- **Body/UI:** the existing *Geist Sans* for clarity.
- Big type scale, tight tracking on display, relaxed line-height on body.

### Three.js hero
- A **soft particle field forming a slow sunrise "horizon"** — a wide band of
  warm points that drift and gently rise, like heat over sand.
- Rendered behind the headline at low opacity; blends into the paper
  background. Mouse parallax is barely-there (a few px).
- **Fallback:** a static CSS radial gradient in the same warm band.

### Motion
- Subtle fade-and-rise on scroll (opacity + 12px translate), staggered.
- Links have an animated underline that draws in from the left.

### Tone of voice
> "I design and build software that feels considered — for the web, the
> desktop, and the phone in your pocket. Let's talk about yours."

**Pros:** timeless, high-trust, fast, easy to maintain.
**Watch-outs:** can feel *too* quiet if content is thin — copy has to carry it.

---

## Concept 2 — "Terra Craft"

**Positioning:** *The hands-on maker.* Tactile, friendly, a little playful —
software as craft. Best if you want to feel approachable to individuals and
small businesses while still looking sharp to bigger clients.

### Layout & structure
- **Structured grid** you can *see*: hairline column lines, index numbers,
  a modular "workbench" feel.
- Asymmetric hero: headline on the left, the 3D object anchored bottom-right.
- Services shown as a **bento grid** (web / desktop / mobile as differently
  sized tiles) — visually communicates "three surfaces, one craft".
- Pricing as a comparison the reader can scan quickly; honest, no dark
  patterns.

### Palette
| Role | Hex | Use |
| --- | --- | --- |
| Background | `#F3EBE1` (clay linen) | page base |
| Surface | `#FBF6EF` | tiles |
| Ink | `#37302A` | text |
| Primary | `#B5532E` (burnt terracotta) | CTA, active states |
| Secondary | `#6E7B5B` (olive/sage) | tags, success, balance |
| Accent | `#E0B15C` (ochre) | highlights |

### Typography
- **Display:** a characterful grotesk (e.g. *Space Grotesk* or *Clash*) —
  friendly, modern, a touch of personality.
- **Body/UI:** Geist Sans; **Geist Mono** for labels, tags and index numbers
  (adds the "maker/engineer" texture).

### Three.js hero
- A **displaced organic blob / rounded form** with a soft clay-like matte
  material and a subtle noise displacement so it slowly "breathes".
- Reacts gently to the mouse (rotation + light follows cursor). Feels like a
  small object sitting on the workbench.
- **Fallback:** a static rendered image / CSS blob shape.

### Motion
- Tiles lift slightly and cast a warmer shadow on hover.
- Numbers/labels do a tiny mono "type-in" reveal.

### Tone of voice
> "Three surfaces — web, desktop, mobile. One craftsperson. I build the whole
> thing, carefully, and I explain every decision."

**Pros:** memorable, personality-forward, great for showing range of services.
**Watch-outs:** grid + texture needs discipline or it gets busy; more design
tokens to manage.

---

## Concept 3 — "The Ember"

**Positioning:** *The premium, cinematic specialist.* Warm-dark, glowing,
confident. Best if you want to punch above your weight and appeal to larger
companies / agencies who expect a high-end feel — while the *warmth* keeps it
human rather than cold-corporate.

### Layout & structure
- **Warm-dark canvas** (deep charcoal, not black) with glowing terracotta
  light. Full-bleed hero, content in a centered column that emerges from the
  dark.
- Big cinematic hero headline; the 3D layer is the emotional centerpiece here
  (still behind text, still readable).
- Services as **glowing horizontal rows** that light up on hover.
- Pricing as premium cards with a soft ember glow on the recommended tier.

### Palette
| Role | Hex | Use |
| --- | --- | --- |
| Background | `#1A1613` (warm charcoal) | page base |
| Surface | `#241E1A` | cards |
| Ink | `#F2E9DE` (warm off-white) | text |
| Primary | `#E0623A` (ember terracotta) | CTA, glow |
| Secondary | `#F0A94A` (amber) | highlights |
| Muted | `#9A8E80` | secondary text |

### Typography
- **Display:** a high-contrast modern sans or a tight serif with big weight
  jumps for a cinematic feel.
- **Body/UI:** Geist Sans, slightly higher line-height for readability on dark.
- Careful contrast: warm off-white on charcoal (not pure white on black).

### Three.js hero
- **Drifting embers / warm particles** rising through the dark, with a soft
  bloom/glow. Depth via fog so particles fade into the background.
- Optional very-subtle displaced dark surface catching the ember light.
- **Fallback:** static dark gradient with a couple of CSS-glow blobs.

### Motion
- Slow, cinematic fades. CTA has a soft pulsing glow.
- Rows "ignite" (glow sweeps across) on hover.

### Tone of voice
> "Serious software, built with heart. From a single idea to a shipped product
> on web, desktop and mobile."

**Pros:** highest wow-factor, differentiates strongly, premium perception.
**Watch-outs:** dark + glow is the hardest to keep *warm* and accessible;
bloom/particles cost the most performance — needs careful tuning.

---

## Concept 4 — "Marigold"

**Positioning:** *The bright, energetic optimist.* Warm cream base with a punchy
amber. Rounded, friendly, confident. Best for feeling approachable and modern —
great with individuals and SMBs who want energy, not corporate stiffness.

- **Base** `#FFF8EC` cream · **Surface** `#FFFFFF` · **Ink** `#2B241A`
- **Primary** `#E8890C` (amber) · **Secondary** `#F2C14E` · **Border** `#F0E4CC`
- **Display** Space Grotesk · **Radius** large (1.5rem, playful roundness)
- **Vibe:** open, sunny, big rounded cards, plenty of light.

## Concept 5 — "Slate"

**Positioning:** *The refined technical specialist.* Cool slate dark warmed by a
copper accent — the most "engineer" of the five without going cold. Best when
credibility with larger/technical clients matters most.

- **Base** `#1C1E22` slate · **Surface** `#24272C` · **Ink** `#E9E6E1`
- **Primary** `#C77B4E` (copper) · **Secondary** `#B7A98F` · **Border** `#33373D`
- **Display** Geist Sans · **Radius** tight (0.375rem, precise/techy)
- **Vibe:** calm, dense, precise; copper adds just enough warmth.

## Live design switcher

All five concepts are **implemented as switchable themes** on the site. A fixed
button row at the bottom of the viewport lets visitors flip between designs
instantly — the whole page (colors, display font, corner radius) re-themes via a
single `data-theme` attribute. See `lib/themes.ts` + `app/globals.css`.

## Side-by-side

| | 1 · Warm Horizon | 2 · Terra Craft | 3 · The Ember |
| --- | --- | --- | --- |
| Mood | Calm, editorial | Tactile, playful | Cinematic, premium |
| Base | Light paper | Light clay + grid | Warm dark |
| Best for | Trust, thoughtfulness | Range + personality | Wow, larger clients |
| Display font | Serif (Fraunces) | Grotesk (Space Grotesk) | High-contrast sans/serif |
| 3D hero | Sunrise particle horizon | Breathing clay blob | Rising embers + glow |
| Risk | Can feel too quiet | Can get busy | Hardest to keep warm/fast |
| Build effort | Low | Medium | Medium–High |

## Recommendation
For a **first personal company site** that must feel warm/human *and* credible
to clients from individuals to enterprises, **Concept 1 (Warm Horizon)** is the
safest high-quality choice: fastest to build well, ages gracefully, and lets
your words + work do the talking. Choose **Concept 3 (The Ember)** if standing
out and a premium first impression matter more than simplicity. Choose
**Concept 2 (Terra Craft)** if personality and clearly showing your 3 service
surfaces is the priority.

## What's already scaffolded
See `README.md`. The repo now has a design-agnostic base (theme tokens, content
model in `lib/site.ts`, and layout primitives) so we can build the chosen
concept quickly without rework.
