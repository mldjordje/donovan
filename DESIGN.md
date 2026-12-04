# DESIGN.md — Donovan Aesthetics (Dr Marija Knežević · Novi Beograd)

## 1. Real Brand DNA (Harvested from `@dr.marija.donovan` & Studio Assets)
- **Founder:** Dr Marija Knežević, *Akademski spec. dr med. iz oblasti dermatopatologije*, edukator estetske i anti-aging medicine (*Vector Medical Srbija*), predavač na nacionalnim i međunarodnim kongresima, `1.000+` izvedenih intervencija, **Novi Beograd**.
- **Official Brand Mark:** `donovan-logo-dark.png` / `donovan-logo-light.png` (extracted directly from client's `logo.jpeg` — `2021 DONOVAN aesthetics`).
- **Authentic Brand Palette:**
  - `--silk-studio`: `#EAE2D8` (Warm porcelain backdrop sampled from Dr Marija's studio portraits so her real portraits blend seamlessly)
  - `--silk-blush`: `#F5EFEA` (Warm pale blush-cream from her Instagram Story Highlight covers)
  - `--velvet-mauve`: `#331824` (Deep velvety plum-rose from her signature Instagram Reel covers)
  - `--velvet-plum`: `#4B2436` (Secondary plum-burgundy tone)
  - `--ink-espresso`: `#1C1216` (Primary warm plum-charcoal editorial ink)
  - `--ink-taupe`: `#5E4E54` (Body prose ink — high contrast on silk surfaces)
  - `--accent-rose`: `#8B435B` (Muted dusty berry-rose accent)
  - `--accent-champagne`: `#E6C8D2` (Warm champagne-rose stage rim highlight)

## 2. Studio Lighting & Optical System
- **Sunlit Atelier Venetian Light Rig (`StudioLightCanvas` · `daylight`):** 2D low-res optical canvas rendering warm Novi Beograd morning window key-light, three diagonal Venetian linen sunbeams, and subtle pointer-reactive bounce light across `#EAE2D8` without noisy shaders or CSS `blur-3xl` blobs. Pauses offscreen via `IntersectionObserver` and renders a calm static light frame under `prefers-reduced-motion: reduce`.
- **Velvet Lecture Stage Spotlight (`StudioLightCanvas` · `velvet`):** Directional warm rose-champagne stage spotlight illuminating the `#331824` clinical anatomy & Vector Medical education theatre.
- **Architectural Fresnel Rim-Light & Specular Sweep (`.studio-arch-lit` / `.velvet-arch-lit` / `.specular-sheen`):** `1px` inset optical highlight + forced-colors-safe transparent border + diagonal warm ivory sheen sweep on hover (`@media (hover: hover)`).

## 3. Motion Choreography & Engineering Standards
- **Easing & Timing Tokens:** `--ease-out-ui: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-out-editorial: cubic-bezier(0.16, 1, 0.3, 1)`, `--ease-in-exit: cubic-bezier(0.55, 0, 1, 0.45)`. Asymmetric enter/exit durations (`enter > exit`), crisp `scale(0.97)` tactile press feedback, magnetic `[data-magnetic]` pointer pull on primary CTAs, and zero `scale(0)` or `max-height` layout animations.
- **Scroll-Film Chapters:**
  1. **Illuminated Velvet Arch Preloader:** Draws a champagne-rose progress filament, dispatches `donovan:curtain-open`, and parts via a sculpted arch `clip-path`.
  2. **Sunlit Couture Hero:** Masked split-line `h1` reveal, portrait arch aperture + specular sweep, 3D pointer-depth separation, and multi-plane scroll parallax.
  3. **Expanding Cinema Portal:** Scroll-pinned sculpted arch opening to `100vw × 100svh` with photographic exposure bloom (`brightness(0.86) → brightness(1.02)`) and sunlight sweep.
  4. **Horizontal Editorial Lookbook (`400vw`):** Pinned runway with multi-plane counter-parallax, giant Roman numeral drift, and an interactive bottom Chapter Light-Rail (`I–IV`) driven by `gsap.quickSetter`.
  5. **3D Kinetic Treatment Index & Velvet Education Theatre:** `perspective(900px)` velocity-tilted preview arch with blur-bridged image crossfades, illuminated row hairlines, grid-row mobile accordions, and stage-lit clinical documentary arches.
  6. **Novi Beograd Concierge:** Sliding velvet pill tab switcher, animated focus light filaments on `16px`-safe mobile inputs, and polite ARIA status announcements.
