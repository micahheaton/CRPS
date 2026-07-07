# EDGE-LAYER.md : The Bleeding-Edge Addendum (verified July 2026)

This layer sits on top of DESIGN-DIRECTION.md. It answers one question: with the 2026 web platform fully weaponized, what does "the most amazing thing ever" actually look like for THIS site, without breaking the audience it serves. The doctrine stays: a wow budget of THREE signature moments, everything else invisible craft. Sites that gesture everywhere impress no one. Sites with three perfect moments get screenshotted by ambassador programs.

---

## 1. Is Three.js the right call? (the honest state of the art)

Yes, and 2026 is the specific year that became true without caveats:

- **WebGPU is Baseline** across all major browsers (~85-95% reach). WebGL is now officially the legacy fallback tier.
- **Three.js r184** ships TSL (Three Shading Language) as a stable, first-class shading API: you write shader logic in JavaScript node graphs and it compiles to WGSL for WebGPU and GLSL for WebGL2 automatically. One source, two backends, fallback for free.
- **Compute shaders in Three.js now drive 1,000,000+ particle systems** (the old WebGL ceiling was ~50k). r184 also killed the per-frame allocation problem (previously 240k-500k garbage objects/sec at 1,000 meshes).
- React Three Fiber v9 supports it via the async gl factory: `gl={async (canvas) => { const r = new WebGPURenderer({canvas}); await r.init(); return r; }}`. Import consistency rule: `import * as THREE from 'three/webgpu'` everywhere, never mixed with plain 'three'.

Alternatives, honestly weighed: Babylon.js 8 is excellent and equally WebGPU-native but heavier for a content site; native WebGPU is for >500MB datasets and bespoke engines; Rive/Lottie are for authored vector motion, not generative. For a story-driven site with one generative centerpiece, **Three.js + TSL compute is the correct bleeding edge**, not just the popular one.

## 2. The three frontier pillars this site stands on

**Pillar A: TSL compute particles (the visible wow).** GPU-computed particle systems that morph between forms. This is the Awwwards-tier technique of the moment, and it happens to be NARRATIVELY PERFECT for us (see The Morph, below).

**Pillar B: Native CSS scroll-driven animations (the invisible wow).** `animation-timeline: view()` runs scroll-linked animation on the browser's COMPOSITOR THREAD: reveals stay butter-smooth even when the main thread is busy. ~83-85% support (Safari yes; Firefox behind a flag but a named Interop 2026 priority), and the failure mode is "no animation," never "broken page." The golden rule: author the finished state as the default, layer motion inside `@supports (animation-timeline: view())`. Chrome 145 adds `animation-trigger` for scroll-TRIGGERED (fire-once) effects, replacing IntersectionObserver declaratively; use where present.

Division of labor: native CSS timelines for ALL standard reveals and parallax; GSAP + ScrollTrigger reserved ONLY for the pinned, orchestrated Home scrollytelling scenes and the chart draw (complex choreography is still GSAP's turf). This is the insider move: most agencies still burn the main thread on scroll listeners; we use the platform.

**Pillar C: View Transitions (the connective wow).** Same-document View Transitions are Baseline (2025); cross-document is an Interop 2026 focus. Give the climbing-line motif and the page title a `view-transition-name` so the LINE ITSELF appears to carry across route changes: the brand literally travels with you through the site. Use Next.js App Router integration; degrade to instant navigation gracefully.

## 3. The Morph (signature moment #1, the ambassador-bait)

The Home hero is a TSL compute particle system of 300,000-500,000 particles (scale by device tier) in the paper/orange/navy palette that SCROLL-SCRUBS through the story's shapes:

1. Particles assemble as **a suitcase** (the promise)
2. Drift and re-form into **a mountain ridgeline** (Rainier to the Alps: the distance crossed)
3. Resolve into **the climbing chart line** (the evidence)
4. Settle, hand off seamlessly to the real SVG chart teaser in the DOM

Pointer proximity applies a soft repulsion field (subtle, never gimmicky). Implementation is the documented TSL GPGPU pattern: positions/velocities in storage buffers (`StorageInstancedBufferAttribute`), a compute pass eases each particle toward its target shape sampled from three SDF/point-cloud targets, `SpriteNodeMaterial` with additive blending for the glow, scroll progress as a uniform scrubbed by the pinned GSAP scene.

Fallback ladder, non-negotiable: WebGPU compute (full count) → WebGL2 via TSL auto-compile (reduced count ~60k) → static poster of the final chart frame (instant, and the LCP element regardless). Headline and CTA live in DOM at all times. prefers-reduced-motion or Save-Data: poster only, full stop.

## 4. Signature moments #2 and #3

**#2 The Living Chart.** The self-drawing SVG chart stays SVG (shareable, crisp, accessible), upgraded two ways: the stroke draw is GSAP-scrubbed with an ink-feather filter so it reads as drawn by hand with a fountain pen, and each real data point lands with a compositor-thread ripple (CSS scroll-driven). One annotated callout. Site URL in the corner. This is the object people screenshot.

**#3 The Carried Line.** View Transitions: the climbing-line nav underline and the page's H1 morph continuously across every route change. Small, relentless, unforgettable. No other element transitions; restraint makes the one that does feel intentional.

## 5. Invisible craft (the parts experts notice)

- **Kinetic variable type:** Fraunces is a variable font; animate its optical-size and weight axes subtly on scroll for display headlines (CSS scroll-driven, compositor-friendly, zero images). Caveat on the Whispers wall gets a barely-perceptible weight "breathing." Type that is alive without moving position.
- **clip-path: shape()** (Interop 2026) draws the climbing-line section dividers in pure CSS: crisp at any DPI, no SVG soup.
- **Speculation Rules API:** declaratively prerender the likely-next page (Start Here from Home, Day N+1 from Day N). Navigation feels instantaneous in Chromium; harmless elsewhere.
- **Generated OG cards:** every log day gets an auto-generated Open Graph image (satori / next/og) with the title, the day number, and a live mini-sparkline of the measurables. Every share on every platform is a designed artifact carrying the chart. This is backend edge with daily compounding payoff.
- **Device-tier provider:** one client provider reads `navigator.gpu`, `deviceMemory`, Save-Data, and prefers-reduced-motion, and declares a tier (FULL / LITE / STILL) the whole app consumes. Tiering decided once, honored everywhere.

## 6. What we deliberately do NOT do

No WebGPU scattered beyond the hero. No scroll-jacking (Lenis smooths, never hijacks). No cursor-following blobs. No 3D product-viewer clichés. No autoplaying audio. No motion that a person mid-flare cannot switch off with one OS setting. The STILL tier is a designed experience, not a punishment: this site's soul must survive with zero motion, because part of its audience lives there.

## 7. Acceptance bar for the edge layer

The Morph holds 60fps on a mid-tier 2024 Android in FULL tier or it ships in LITE. Lighthouse stays 95+ mobile with the hero poster as LCP. Reduced-motion path reviewed as its own design. If any edge feature fights these numbers, the feature loses. Restraint is the flex.
