# BUILD-GOAL.md : What This Chat Must Produce

## The deliverable
A zipped, ready-to-run Next.js project I can extract and drop straight into Replit.
Not advice. Not a spec restatement. Actual files that install and run.

Success = I unzip it into a Replit workspace, Replit runs `npm install` then
`npm run dev`, and the Pack Your Bags site loads with all pages, styling, and
placeholder content in place.

## What the produced project must contain
Build the full structure from pack_your_bags_website_spec.md, including:
- package.json (Next.js 14 App Router, Tailwind, MDX, and only dependencies that
  actually install cleanly on Replit; pin versions)
- next.config, tailwind.config, tsconfig/jsconfig, postcss config
- app/ directory with every page from the spec sitemap (Home, Start Here,
  Whitley's Story, Treatment Log index + [slug] dynamic route, The Chart,
  The Italy Pathway, CRPS 101, PNES 101, Fundraising Playbook, Caregiver Corner,
  Skeptic's Page, Thank You, Press, Resources, The Book, Your Story [gated
  "coming soon"], Disclosure, Privacy, Disclaimer, Contact)
- components/ (layout, nav, footer with sitewide Disclosure link, the disclaimer
  strip, the "Listen to this page" TTS button, the audience door-cards, the chart)
- content/ with MDX: log/day-01.mdx as a working example with frontmatter
  (title, date, summary, clipUrl, whitleyLine), plus data/measurables.json
- Design tokens exactly as specified: off-white #FAF7F2, navy #1B2A4A, burnt
  orange #C4622D, Lora for body, Inter for UI, 18px min, mobile-first, WCAG AA
- A .replit and replit.nix (or the current Replit config) so it runs on Replit
  without manual setup
- README.md with two-minute "how to add a log day and update the chart" instructions
- Every page pre-filled with structured placeholder copy that says exactly what to
  paste where (e.g., "PASTE DAY 1 LOG ENTRY HERE"), so the site is complete-looking
  on first run and I fill real content later

## Hard rules (same as the book)
- All facts on the site must match RESEARCH.md and ANSWER-KEY.md. AIFA date is
  FEBRUARY 2015. Success rate framed honestly (clinic says ~98% within 4 years of
  diagnosis, >70% otherwise). Never publish a STOP-flagged name.
- Writing style in all generated copy: hyphens only, no em dashes, no rule-of-three
  cadence, no "it's not X, it's Y", no puffery, no filler (journey, leverage, delve).
- NO localStorage/sessionStorage. NO browser storage APIs.

## Build order for the chat
1. Read all bundle files. Confirm the facts match RESEARCH.md.
2. Ask me only the open items in WEBSITE-FACTS.md that block the build (domain can
   be a placeholder; do not stall on it).
3. Generate the full project into a folder, writing real files.
4. Verify it is internally consistent (imports resolve, routes match the sitemap,
   package.json deps are real and installable).
5. Zip it and give me the download, plus a 5-line "drop into Replit" instruction.
6. THEN offer refinements (a specific page's content, the build prompt for Fable 5
   as a fallback, etc.).

## Fallback path
If I would rather have Fable 5 build it inside Replit instead of receiving a
pre-built zip, the ready-to-paste one-shot prompt is at the bottom of
pack_your_bags_website_spec.md. Offer both; let me choose.
