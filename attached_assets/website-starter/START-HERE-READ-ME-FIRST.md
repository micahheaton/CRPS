# Start Here : Pack Your Bags Website Kit

GOAL: build THE COMPENDIUM. Not a personal journey page: the definitive one-stop CRPS
resource (research translated to plain language, patient voices from across the internet,
videos, pathways to help, toolkits) braided with our family's living story. The feeling is
set: THE FIRESIDE AND THE LIBRARY, in the voice of a friend who read all the studies.
REPLIT-BUILD-PROMPT.md is now v3 and carries the whole thing, self-contained.

## Read in this order
1. DESIGN-DIRECTION.md        : THE TASTE. The feeling (defiant warmth), the one visual
   idea (the climbing chart line over the road traveled), palette, type, motion system,
   the single WebGPU hero moment, and the responsible design for the "Whispers" board.
   This is what makes it 401-level instead of 101. Read it first.
2. REPLIT-BUILD-PROMPT.md     : PASTE THIS INTO REPLIT. The engineered build instruction,
   with the verified 2026 stack (Next.js 15, React 19, Tailwind v4, Motion + GSAP + Lenis,
   Three.js WebGPU for one hero moment) and the full build order.
3. pack_your_bags_website_spec.md : the sitemap and per-page content.
4. RESEARCH.md                : the sourced facts the site MUST match. AIFA date =
   February 2015 (not 2013). Honest success-rate framing. The site and the book share
   this one source of truth; a skeptic who reads both will catch any contradiction.
5. ANSWER-KEY.md              : confirmed clinic details (Diego Gonzalez, Vicenza address,
   program structure) with CONFIRMED/LIKELY/STOP flags. Never publish a STOP name.
6. WEBSITE-FACTS.md           : the few decisions only you make (domain, GoFundMe link,
   contact email). Fill it in.

## How to run it
Open Replit, start a project, and paste the contents of REPLIT-BUILD-PROMPT.md as your
first message to the Replit agent, with this whole folder available to it. It will read
the design brief and facts, confirm the feeling back to you, ask only what blocks it,
then build. Expect one or two round-trips on `npm install` errors; paste any error back
and it fixes package.json. That is normal.

## Two things worth knowing
- The WebGPU hero is ONE moment, behind a static poster, with automatic WebGL2/static
  fallback and full reduced-motion respect. Restraint is the signal of craft, not more 3D.
- "Whispers" (the anonymous board for CRPS sufferers, including the hardest topics) ships
  in v1 as a READ-ONLY, MODERATED wall with crisis resources always one tap away. An open
  unmoderated ideation forum is a real safety hazard and is a later phase with real
  moderation behind it. The brief explains why and how to grow into it safely.

## The one rule across the whole project
The book and the site are one thing with one set of facts. RESEARCH.md is the shared
source of truth. Keep them honest with each other.
