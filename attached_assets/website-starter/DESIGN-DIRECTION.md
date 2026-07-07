# DESIGN-DIRECTION.md : Creative Brief for Pack Your Bags

This is the taste. Replit executes faithfully, so the design intelligence has to live here. Read this before writing a line of code. The goal is a site a Microsoft ambassador program looks at and says "we need to support this person." Not a nonprofit template. Not AI oatmeal. A 401-level creative-arts-meets-web-design object that happens to also be honest, fast, and accessible.

Benchmark to beat: https://crps-treatment.com/ is the incumbent. It is functional and forgettable. We beat it on clarity, emotion, modernity, and craft in every frame.

---

## 1. The Feeling (the north star)

**Defiant warmth.** Two temperatures held at once. The warmth is a family opening their home: soft light, human handwriting, a mother getting up for her boys. The defiance is a fight being won: a chart line climbing, plain steel sentences, receipts laid on the table for any skeptic. Never saccharine, never a pity site. The visitor should feel they walked into something serious and alive, run by someone who builds things that work.

Tone rule: understated confidence. Let facts and one strong image carry emotion. No exclamation points doing the work. No stock-photo sentiment.

## 2. The One Visual Idea (everything serves this)

**The line that climbs, over the road that was traveled.** Two motifs, one spine:

- **The suitcase and the departure** anchor the identity (Pack Your Bags). It appears once, big, at the top of the world, then recedes to a quiet mark.
- **Whitley's chart line** is the recurring hero: an ascending stroke that literally draws itself as you scroll, reused as a divider, a section marker, a navigation underline, and the centerpiece of the evidence page. The site's through-line IS her recovery line. When in doubt, the ascending stroke is the brand.

Optional geographic grace note, used sparingly: the Buckley-to-Vicenza journey rendered as a thin topographic contour or a single drawn arc across a map. She lives at the base of Mt. Rainier; she climbed a bigger mountain. Use once, do not overplay.

## 3. Color

Anchored on Micah's orange, warmed and made intentional.

- Canvas: warm off-white `#FAF7F2` (paper, not sterile white)
- Ink: deep navy `#1B2A4A` (calm authority, primary text)
- Signal: burnt orange `#C4622D` (the accent, the climbing line, the one CTA color)
- Optional deepen: a near-black plum `#241C26` for footers/immersive sections to make the orange glow
- Support neutrals: warm greys derived from the navy, never pure #000 or #999 grey

Discipline: one accent. Orange means "this matters, act here." If everything is orange, nothing is. 90% of the page is paper and ink; orange is the 10% that directs.

## 4. Type

Editorial contrast, magazine-grade.

- Display: a high-contrast serif with real personality for headlines (candidates: Fraunces variable, or a similar modern serif with optical sizing). Big. Confident. Set some headlines at magazine scale (clamp up to ~7-9vw).
- Body: a clean, warm sans for reading (Inter, or similar), 18px minimum, 65-72ch measure.
- Accent: a genuine handwriting/script face used RARELY, only for Whitley's own words and the "Whispers" wall, so her voice is visually distinct from Micah's narration.
- Numbers: a tabular/mono treatment for the chart figures so the data feels like data.

Scale contrast is a design tool: pair very large display with small captions. Whitespace is not empty, it is the frame.

## 5. Motion (this is where 401 beats 101)

Modern motion, tasteful, meaningful. Motion should feel authored, never decorative jitter.

- **Smooth scroll** via Lenis for that premium, weighted feel.
- **Scroll-triggered reveals** via GSAP + ScrollTrigger: text blur-in, staggered line reveals, the chart stroke drawing itself as it enters the viewport (SVG path draw). This is the signature moment; nail it.
- **Framer Motion** (now "Motion") for React component transitions, page transitions, and micro-interactions (button hover lift, card tilt, nav underline that is a mini version of the climbing line).
- **Respect prefers-reduced-motion absolutely.** Everything degrades to calm fades. This audience includes people reading through brain fog and pain; motion sickness is real. Reduced-motion is a first-class path, not an afterthought.

Performance rule: 60fps or cut it. Janky motion reads as amateur and undoes the whole effect.

## 6. The Optional Hero Moment (WebGPU, done right)

You asked about the bleeding edge, so here is the honest, current read (verified 2026):

- **WebGPU is now Baseline** across Chrome, Edge, Safari (iOS 26/macOS Tahoe), and Firefox as of January 2026, ~85% global support. It is production-ready.
- **Three.js r171+ ships a zero-config WebGPURenderer** with automatic WebGL2 fallback (`import { WebGPURenderer } from 'three/webgpu'`). r184 (March 2026) fixed per-frame allocation for smoother rendering. React Three Fiber supports it via an async gl factory.

Recommendation, and this is the mature call: **use it for exactly ONE hero moment, not the whole site.** A single, quiet, gorgeous generative element at the top of the home page: a field of soft particles that coalesce into the climbing line, or a slow flowing gradient mesh in the paper/orange palette, GPU-driven, that settles into stillness. It loads behind a static poster image so the page is instant and meaningful even before (or without) the canvas. Everyone gets the story; capable devices get the extra shimmer.

Hard rules for the hero:
- Progressive enhancement: static poster first, canvas enhances. Never blank-screen while WebGPU boots.
- Automatic WebGL2 fallback (Three.js gives this free); Canvas2D/static as final fallback.
- Kills itself on prefers-reduced-motion and on low-power/battery-saver.
- Never blocks Largest Contentful Paint. The headline and CTA render immediately in DOM, not in the canvas.
- If it cannot hit 60fps on a mid device, it does not ship. A perfect static hero beats a stuttering fancy one.

Do NOT scatter 3D everywhere. One moment of wow, then get out of the way of the story. Restraint is the 401-level signal.

## 7. Layout & Composition

- Asymmetric, editorial grids. Break the center axis. Let images bleed to one edge and text hold the other.
- Generous negative space (40%+ on hero and section openers).
- One dominant element per screen. Do not compete.
- Scroll as narrative: the home page is a scrollytelling descent through the story (arrival, the disease, the turn, the evidence, the ask, the invitation), each section a distinct "act" with its own composition.
- Mobile-first and mobile-gorgeous. Most 2am patients are on a phone in bed. The phone version is not a shrink; it is its own considered layout.

## 8. Signature Components (the things people screenshot)

1. **The Self-Drawing Chart** (evidence page + home teaser): Whitley's real numbers (hours upright, seizures/week, pain baseline) as an SVG line that draws itself on scroll, with one annotated callout on the key inflection. This is the most shareable object on the site. Make it beautiful and honest.
2. **The Three Doors** (home): Patient / Caregiver / Skeptic as three tactile cards with hover depth, each a different entry into the story. The Skeptic door is a design flex: it leads to receipts.
3. **Whispers** (see safety section below): a wall of moderated, anonymized one-line messages from CRPS sufferers, set in the handwriting face, drifting in gently. Read-only in v1. Beautiful, human, safe.
4. **The Pathway** as a vertical journey: the climbing line becomes a scroll-spine with the treatment steps as stations along it.
5. **Listen buttons** on every article (TTS), styled as a small, elegant control, on-mission for a low-capacity audience.

## 9. Whispers : the anonymous board, handled responsibly (READ THIS)

The vision is peer connection and open talk about the hardest parts, including ideation. That vision is right and it is also the single highest-risk feature on the internet to build. The mature path, non-negotiable for v1:

- **v1 is a READ-ONLY moderated wall.** Visitors submit a short message through a form. Nothing publishes until Micah (or a trusted moderator) approves it. No live posting. No accounts. No DMs.
- **Every screen with Whispers carries crisis resources**, persistently and beautifully integrated, not bolted on: 988 (US, call/text), iasp.info (international). If ideation is present in the community, the lifeline is always one tap away on the same view.
- **No unmoderated, real-time, anonymous ideation forum. Not in v1.** The combination of anonymity + a vulnerable rare-disease population + suicide content is a genuine safety and liability hazard, and it is exactly what scammers and predators target (you already saw the WhatsApp scam around the fundraiser).
- **Peer-to-peer contact is a later phase** with real moderation infrastructure, reporting tools, and likely a human community manager behind it. Design v1 so it can grow into that, but ship the safe version first.
- Framing on the page is honest and warm: "A wall of voices. Moderated with care, so this stays a safe place. If you are in crisis, you are not alone: [988] [international]."

This is not a limitation on the vision. It is how the vision survives contact with reality without hurting the people it is for.

## 10. Accessibility as identity, not compliance

- WCAG AA minimum; aim beyond. This audience has pain, fatigue, brain fog, tremor, mobility limits.
- Full keyboard nav, visible focus, semantic landmarks, alt text everywhere.
- prefers-reduced-motion fully honored, as a designed path.
- Listen (TTS) on articles. High-contrast, large-tap-target controls. Dyslexia-friendly measure.
- Never trap meaning in motion or color alone.

## 11. What "not AI slop" means here, concretely

- No centered-everything single-column stack of equal-weight cards.
- No generic gradient-purple SaaS hero.
- No three identical feature boxes with icons.
- No lorem-ipsum vibe; every word is Micah's voice (hyphens only, no em dashes, no rule-of-three, no puffery, no filler).
- No stock photos of sad people or generic doctors. Real family imagery, real Vicenza, or restrained abstract/type-driven art.
- Evidence of a human hand: an asymmetry, a hand-drawn mark, a considered transition, a detail that a template could never generate.

---

## The stack that executes this (verified current, 2026)

- **Next.js 15 (App Router) + React 19 + TypeScript.** React Compiler on. SSG/SSR for speed and SEO.
- **Tailwind CSS v4** for the design system (tokens for the palette/type above).
- **Motion (Framer Motion), GSAP + ScrollTrigger, and Lenis** for the motion layer.
- **Three.js r184+ via `three/webgpu` (WebGPURenderer, auto WebGL2 fallback), optionally React Three Fiber** for the single hero moment only.
- **MDX** for all content (log entries, 101s, pathway) so Micah edits from a phone.
- **Component libraries as accelerant, not crutch:** Radix UI primitives for accessible behavior; pull specific animated pieces from React Bits / Aceternity where they fit, restyled to the palette so nothing looks off-the-shelf.
- **No localStorage/sessionStorage.** In-memory + MDX + a light DB only for email capture and Whispers moderation queue.
- Deploy target: Replit (dev + preview), portable to Vercel.

Performance budget: Lighthouse 95+ mobile, LCP under 2.5s, 60fps motion or it is cut.
