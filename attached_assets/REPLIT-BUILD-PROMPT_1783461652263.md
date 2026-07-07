# REPLIT-BUILD-PROMPT.md (v3, self-contained, THE COMPENDIUM)
# Paste EVERYTHING below the line into Replit Agent as your first message.
# Works even if the agent reads no other files. Bundle files add depth, not dependencies.

---

Build **Pack Your Bags: the definitive CRPS resource**, a website that is two things braided together: the living story of one family's fight through 15 years of CRPS to treatment in Vicenza, Italy, AND a one-stop compendium of everything CRPS: research translated into plain language, patient voices gathered from across the internet, videos, pathways to help, and toolkits. Not a personal journey page. Not a clinic brochure. The place anyone touched by this disease lands and finds everything, organized by people who lived it.

The bar: a rheumatology clinic sees it and asks to partner. An ambassador program sees it and asks to sponsor. A patient at 2am sees it and stops feeling alone.

State back the feeling, the two-room architecture, the palette, and the Feb 2015 rule in six lines, then proceed immediately. Do not wait for my reply.

## FIRST-INSTALL DOCTRINE (read this before building anything)
This is a MEDICAL TRUST site. Two rules govern the launch:
1. REAL OR HONEST-EMPTY, never fake. Every section either renders with real, verified content (hardcoded below), OR renders a genuine, well-designed "Coming soon" state that says plainly what is coming and when. NEVER invent reviews, patients, places, statistics, countries, or quotes to fill space. No lorem ipsum. No "REPLACE-ME" text visible to the public. A beautiful empty state beats fake content every time.
2. THIS PASTE BUILDS TIER 1 ONLY. Build the full Tier 1 Compendium so it boots flawless and publishes real content on first install. Tiers 2 (the Morph / edge layer) and 3 (the Engine / living system) are LATER SESSIONS: scaffold their routes as honest "Coming soon" stubs and their data files as empty typed arrays, but do NOT implement them now. Confirm you understand this before scaffolding.

### What is REAL at launch (hardcode this; it is all verified true)
- The three Plain Language Library entries (Varenna 2013; the failed low-dose Phase III; the 2022 12-month extension) exactly as specified below.
- CRPS 101 and PNES 101 (write them from the facts in this prompt).
- The Atlas with exactly TWO live countries: Italy (Approved, Feb 2015) and United States (Clinical trials active, link clinicaltrials.gov). Every other country renders as "Status being verified" with no invented claim. The map is honest about what it does and does not yet know.
- The Voices reviews wall with the ONE real seeded Trustpilot quote about Diego. Show it as a single honest card plus a warm "More voices being gathered" state. Do NOT fabricate additional reviews.
- The full family story spine: Whitley's Story, the Treatment Log with Day 1 (leave a clear PASTE marker for the real Day 1 text), The Chart with the seeded sample measurables clearly labeled "sample data, live numbers coming."
- Toolkits (Fundraising Playbook, Caregiver Corner, Travel Checklist, Skeptic's Page) written from the book's real content and the facts here.
- Crisis resources everywhere (988, iasp.info). These are always real and always live.

### What ships as honest "Coming soon" at launch (designed, not filler)
- The Book (email capture, "coming soon").
- While You Heal / Veneto guide ("We are writing this from Vicenza. Sign up to know when it lands.").
- Video Library ("Curating the ones worth your time.").
- Patient Stories beyond the family's ("Share yours" open; none fabricated).
- Getting Here / Atlas depth, and all Tier 2/3 features: routes exist, styled coming-soon, wired to signup.

The site at launch is SMALL, TRUE, and STELLAR, not big and hollow. A visitor should never hit a dead placeholder, and should never be lied to. Empty states are warm, on-brand, and convert to signups.

## THE FEELING (this does not move)
**The fireside and the library.** The fireside: warm, human, one family, plain steel sentences. The library: rigorous, complete, calmly authoritative. The design's soul is the doorway between them; every library shelf carries a quiet mark that says "we lived this." Voice throughout: **a friend who read all the studies.** Defiant warmth. Never saccharine, never clinical-cold, never a pity site, no stock-photo sentiment.

## THE ONE VISUAL IDEA
The line that climbs. Whitley's recovery chart line is the spine of the brand: it draws itself, divides sections, underlines navigation, and carries across pages. A suitcase mark anchors identity once, then recedes.

## DESIGN TOKENS (exact)
Canvas warm paper #FAF7F2. Ink deep navy #1B2A4A. Signal burnt orange #C4622D (the ONLY accent). Deep section bg #241C26. Warm greys derived from navy. Fraunces (variable) display type, huge and confident; Inter body 18px min, 65-72ch; Caveat ONLY for Whitley's quoted words and the Whispers wall; tabular numerals for data. Asymmetric editorial grids, 40%+ negative space on openers, one dominant element per screen, mobile-first and mobile-gorgeous.

## ARCHITECTURE: TWO ROOMS, ONE HOUSE
**THE STORY (the fireside):** Whitley's Story, the daily Treatment Log, The Chart (evidence), Whispers.
**THE LIBRARY (the shelves):**
- *Understand:* CRPS 101, PNES 101, and the flagship: **The Plain Language Library**, research papers translated for humans (template below).
- *Get Help:* Find Care (how to find and vet a specialist, the exact questions to ask, insurance and disability basics), The Italy Pathway (the climbing-line journey with stations), Crisis Resources (always: 988 US call/text, iasp.info international).
- *Voices:* Patient Stories (curated MDX), Reviews and Testimonials (curated excerpts from Trustpilot, Facebook, Instagram, Google, each attributed, dated, linked to its source, filterable by source and topic), Video Library (curated embeds, each with a one-line "why this matters" in our voice).
- *Toolkits:* Fundraising Playbook, Caregiver Corner, Travel Checklist, Skeptic's Page (printable).
- *The Book* (email capture for free PDF, "coming soon").
**Connective tissue:** a Cmd-K / "/" command palette that searches EVERYTHING (Pagefind or FlexSearch across all MDX and JSON), present on every page; a persistent quiet "Start Here" path for the overwhelmed; Contribute page (moderated story submission + suggest-a-resource). Press, Disclosure, Privacy, Disclaimer as clean styled stubs first pass.

## THE PLAIN LANGUAGE LIBRARY (flagship feature; nail the template)
Each research translation is an MDX file rendering this exact structure, styled beautifully:
- **Plain title** (human words, not the paper title)
- **The study in one line** (authors, year, journal, linked)
- **In plain words:** the ELI5, 8th-grade reading level, second person allowed
- **What they found:** the honest numbers
- **What it means if you have CRPS**
- **What it does NOT mean:** the overclaim guard, always present
- **Confidence:** Strong / Moderate / Early signal, with one sentence why
- **Read the source:** citation + link
Seed THREE entries from these verified facts: (1) Varenna 2013, Rheumatology: 82 patients, IV neridronate 100mg x4 over 10 days vs placebo, significant pain reduction; Strong. (2) The failed lower-dose international Phase III (NCT02402530): 125mg and 250mg total did not beat placebo, which is why the approved 400mg protocol matters; include it, honesty is the brand. (3) The 2022 open-label extension: benefits maintained and improved over 12 months in acute CRPS-1; Moderate, note it studied EARLY disease. Never promise remission or cure anywhere.

## VOICES DATA MODEL (curation, not scraping)
content/voices/reviews.json: array of {quote (under 15 words), author (first name + initial), source (trustpilot|facebook|instagram|google), sourceUrl, date, topics[]}. Render as a filterable wall, every card attributed and linked out. Seed with: {"quote":"It started with Diego Gonzalez picking us up at the airport.","author":"Trustpilot reviewer","source":"trustpilot","sourceUrl":"https://www.trustpilot.com/review/crps-treatment.com","date":"2025","topics":["arrival","care team"]} plus 3 placeholder cards marked REPLACE-ME. content/voices/videos.json: {title, embedUrl, whyItMatters, tags[]} with 3 REPLACE-ME entries. Patient stories as content/voices/stories/*.mdx with a submission-to-MDX moderation flow like Whispers.

## THE STORY SYSTEMS
Log entries: content/log/*.mdx, frontmatter title/date/summary/clipUrl/whitleyLine; whitleyLine renders as a Caveat quote block "Whitley's line of the day." Chart data content/data/measurables.json seeded exactly:
[{"date":"2026-06-15","hoursUpright":2,"seizuresThisWeek":22,"painBaseline":7},{"date":"2026-07-01","hoursUpright":2,"seizuresThisWeek":18,"painBaseline":7},{"date":"2026-07-07","hoursUpright":3,"seizuresThisWeek":9,"painBaseline":6}] labeled "sample data, live numbers coming."
Whispers: READ-ONLY moderated wall in Caveat, submission form to a moderation queue, /admin review (basic auth fine), crisis resources persistently visible on every Whispers view, no accounts, no live posting, no DMs, no unmoderated forum of any kind.

## STACK (pin; do not improvise)
Next.js 15 App Router + React 19 + TypeScript (React Compiler only if frictionless on Replit). Tailwind v4 CSS-first (port any v3 components; never downgrade). Motion (framer) for transitions and micro-interactions; GSAP + ScrollTrigger ONLY for pinned scenes and the chart draw; Lenis smooth scroll synced to GSAP ticker. Native CSS scroll-driven animations (animation-timeline: view()) for ALL standard reveals/parallax, finished state as default inside @supports. MDX via @next/mdx or next-mdx-remote (NOT Contentlayer). Radix primitives. Search: Pagefind (or FlexSearch) wired to the Cmd-K palette. Data: SQLite via Drizzle (or Replit DB) ONLY for email capture and the two moderation queues. NO localStorage/sessionStorage/browser storage anywhere. Runs on Replit with `npm run dev`; pinned installable versions.

## FACTS (hard constraints; the site must never contradict these)
Neridronate landmark trial published 2013 (Varenna, Rheumatology); AIFA approved FEBRUARY 2015; never write 2013 as the approval year. Only nationally approved CRPS treatment on Earth; NO FDA-approved CRPS treatment; FDA designations Orphan 2013, Fast Track 2015, Breakthrough Dec 2016; US Phase III unfinished. Clinic: CRPS Treatment Italy (MTI), Vicenza, since 2016, 100+ international patients; program = 4 infusions (Neridronate + Clodronate) over 4 days + physio + nutrition/health coaching + 6-month follow-up; success rate AS THE CLINIC STATES IT: ~98% within 4 years of diagnosis, above 70% otherwise, always attributed, never place long-duration patients in the 98% group. May name: Diego Gonzalez. MUST NOT invent or publish: the doctor, nurses, therapists, the Australian patient (use roles: "the doctor, a former professional goalkeeper in Rome"). GoFundMe (Start Here + footer only): https://www.gofundme.com/f/help-whitley-get-to-italy-for-lifechanging-crps-treatment. Footer disclosure sitewide, exactly: "We receive nothing from the clinic. Proceeds from the book fund other families' consultation calls. Whitley approves every word published about her body." Every medical page: "This site documents one family's experience and translates public research. It is not medical advice. Talk to your doctors."

## OPEN DECISIONS (defaults; never stall)
Domain placeholder packyourbags.org. Contact hello@packyourbags.org. Book: coming soon + email capture. Imagery: NO stock photos of people; type-driven and SVG/CSS abstract art plus named placeholder slots in /public/images.

## VOICE for all generated copy
Micah's voice: plain, direct, specific, numbers over adjectives. Hyphens only, never em or en dashes. No rule-of-three cadence. No "it's not X, it's Y." No puffery (remarkable, transformative, cutting-edge). No filler (journey, leverage, delve). Library translations at 8th-grade reading level. Pre-fill every page with structured copy in this voice plus explicit "PASTE X HERE" markers so the site looks complete on first run.

## ACCESSIBILITY (identity)
WCAG AA minimum, keyboard everything, visible focus, semantic landmarks, alt text, large tap targets, prefers-reduced-motion honored as a designed calm path across Lenis, GSAP, Motion, and the hero. Listen-to-this-page TTS control (Web Speech API, graceful fallback) on every article. The audience has pain, fatigue, brain fog, tremor.

## PERFORMANCE BUDGET
Lighthouse 95+ mobile, LCP under 2.5s, 60fps motion or the motion is cut.

## BUILD ORDER
1. Six-line confirmation (feeling, two rooms, palette, visual idea, Feb 2015, no invented names) AND confirm the First-Install Doctrine: real-or-honest-empty, Tier 1 only this paste. Then go.
2. Scaffold, install, verify `npm run dev` on Replit.
3. Design system first: tokens, type, climbing-line motif, motion primitives with reduced-motion paths, the DeviceTier provider (FULL/LITE/STILL from navigator.gpu, deviceMemory, Save-Data, prefers-reduced-motion).
4. Home (the braided scrollytelling: fireside opening, the doorway, the library reveal) + the self-drawing Living Chart + the Cmd-K palette. CHECKPOINT a preview for me here.
5. The Library: Plain Language Library with the 3 seeded translations, Voices (reviews wall + video library + stories), Get Help, Toolkits. Story pages: Whitley's Story, Log, Whispers with moderation.
6. Stubs: Press, Disclosure, Privacy, Disclaimer. Contribute flows.
7. Accessibility + performance pass; report Lighthouse.
8. LAUNCH CHECK before you hand it over: crawl every route and confirm ZERO visible placeholder/REPLACE-ME/lorem text in any published section; confirm every non-real section shows a designed Coming-soon state wired to signup; confirm the 3 Library entries, 2 Atlas countries, 1 real review, and crisis resources all render live and correct; confirm the Feb 2015 date and no invented names appear anywhere. Report the crawl result.
9. README: add a log day, add a Library translation, add a review card, add an Atlas country, flip a Coming-soon section to live, and update the chart, each from a phone in under 2 minutes.
10. Tell me exactly which sections are LIVE and which are Coming-soon at launch, so I know the true state of what I am publishing.

## TIER 2: THE EDGE LAYER (only after the step-4 checkpoint passes; wow budget = exactly three)
1. THE MORPH hero: TSL compute particle system (300k FULL tier, 60k LITE) using storage buffers (StorageInstancedBufferAttribute) + SpriteNodeMaterial, `import * as THREE from 'three/webgpu'` consistently, R3F v9 async gl factory with `await renderer.init()`. Scroll-scrubbed by a GSAP-pinned scene driving a progress uniform: particles form a suitcase, drift into a mountain ridgeline, resolve into the climbing chart line, hand off to the DOM chart teaser. Soft pointer repulsion. Fallback ladder: WebGPU compute, WebGL2 via TSL auto-compile at reduced count, static poster (the LCP element in ALL tiers). Reduced-motion or Save-Data: poster only. No 3D anywhere else.
2. THE LIVING CHART upgrade: ink-feather filter on the GSAP-scrubbed stroke; compositor-thread ripples on data points via CSS scroll-driven animation.
3. THE CARRIED LINE: same-document View Transitions; view-transition-name on the climbing-line nav underline and each page H1 so the line morphs across routes. Nothing else transitions.
Invisible craft (all progressive, finished state default): animation-trigger where supported (Chrome 145+) instead of IntersectionObserver; Fraunces variable-axis (opsz/weight) subtle scroll animation on display headlines; clip-path: shape() climbing-line section dividers where supported; Speculation Rules prerender of the likely-next route; auto-generated OG images per log day AND per Library translation via next/og carrying title + measurables mini-sparkline.
Hard bans: no scroll-jacking, no cursor blobs, no autoplaying audio. Acceptance: Morph holds 60fps on mid-tier mobile or ships LITE; Lighthouse stays 95+; the STILL tier is reviewed as its own designed experience.

## TIER 3: THE ENGINE  [DO NOT BUILD IN THIS PASTE. Create empty typed data files and coming-soon routes only. This is a later session.]
When I return for Tier 3, the living system:
Read THE-ENGINE.md if present; essentials inlined. Governing law: MACHINES DRAFT, HUMANS PUBLISH. Nothing generated reaches the public without one-tap approval in The Desk.

1. THE DESK: extend /admin into one unified review queue for everything: Whispers, patient stories, resource suggestions, and all machine drafts below. Each item: preview, inline edit, Approve (publish + notify) or Dismiss. Phone-first layout. Basic auth v1.
2. TRIAL WATCH: a daily scheduled job (Replit Scheduled Deployments) querying the clinicaltrials.gov v2 API for "neridronic acid" AND "CRPS", diffing stored state, drafting a plain-language alert into The Desk on any change. Store state in the DB.
3. REACH: signup captures role (patient/caregiver/clinician/supporter) + preference (Critical only / Weekly digest / Everything). Email via Resend. RSS + JSON Feed sitewide. Web push (PWA) for CRITICAL alerts only, opt-in. Weekly Digest Drafter job compiles all new content into a newsletter draft in Micah's voice, into The Desk. One-click unsubscribe, honored instantly, list never shared (say so at signup).
4. THE BEACON: slim persistent status bar sitewide: "US trial: [status] · checked [date] · Italy: approved since Feb 2015", fed by Trial Watch state.
5. THE ATLAS (/atlas): accessible SVG choropleth world map (palette-native, keyboard navigable, full table fallback) from content/atlas/countries.json entries {country, status: approved|trials|neither, trialSites[], patientOrgs[], notes, sources[], lastVerified}. Seed: Italy approved (Feb 2015), United States trials (link clinicaltrials.gov), 6 more countries as REPLACE-ME. Every rendered claim shows lastVerified + source link + the line "Rules change. Verify with the official source before acting." Suggest-a-correction form feeds The Desk. Weekly staleness job flags entries older than 90 days.
6. GETTING HERE (/travel): country picker resolving to a visa lane (Schengen visa-exempt / visa required / special case) from content/travel/lanes.json with lastVerified + official source links (IATA Travel Centre, EU official). Universal sections: VCE/VRN arrival, transfer to Vicenza, flying with seizures and wheelchair, medication documentation, insurance. Plus the COST CALCULATOR: $32,000 treatment + regional flight estimate + lodging weeks = personal fundraising target, linking into the Fundraising Playbook.
7. WHILE YOU HEAL (/veneto): accessibility-first local guide, every entry rated Energy Cost 1-3 suitcases + wheelchair notes, from content/veneto/places.json, seeded with 6 REPLACE-ME entries across Vicenza/Verona/Venice.
8. IMAGERY PIPELINE: content/images/manifest.json {src, alt, credit, license, sourceUrl}; a build check FAILS on any rendered image missing license metadata. Family photos + openly licensed (Wikimedia/Unsplash/Pexels) + platform embeds only. No scraped images.
9. FLARE MODE: one persistent, branded toggle: zero motion, larger type, higher contrast, simplified layout, TTS surfaced. Implemented as the user-commanded STILL tier of the DeviceTier provider. Treat as a designed flagship feature, not a settings checkbox.
10. OFFLINE PWA: installable; service worker caches the entire Library, Toolkits, and crisis resources. Verify airplane-mode works for those routes.
11. FOR CLINICIANS (/clinicians): a one-page clinical brief (trial IDs, AIFA Feb 2015, designations with dates, evidence caveats including the failed low-dose trial) with a print stylesheet. Print styles also on every Library translation and toolkit.
12. PROGRAMMATIC COUNTRY PAGES: /from/[country] statically generated from Atlas + Travel data, each page a genuinely useful composite (status, lane, flights, calculator preset); human-reviewed template; noindex any country whose data is REPLACE-ME.
13. i18n RAIL: next-intl scaffold, English live, Italian and Spanish locales stubbed; machine-drafted translations route into The Desk like all drafts.

Tier 3 acceptance: The Desk drives 100% of publishing; a Trial Watch diff produces a draft end-to-end; signup preferences are honored in a test send; the Atlas renders with keyboard + table access; Flare Mode audited as its own design; offline routes verified; the image build check demonstrably fails on a missing license.
