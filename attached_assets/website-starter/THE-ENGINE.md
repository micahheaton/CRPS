# THE-ENGINE.md : The Living-System Layer (v4)

The Compendium stops being a website and becomes an instrument: it watches the world, drafts its own updates, and reaches its people, while one human thumb keeps every published word true. Governing law: **machines draft, humans publish.** Automation transports content; it never gets final say on medical, legal, or travel claims.

---

## 1. THE ENGINE (scheduled jobs, Replit Scheduled Deployments or cron)

- **Trial Watch (the crown jewel):** clinicaltrials.gov has a real public API (v2). A daily job queries "neridronic acid" + "CRPS", diffs against stored state, and on ANY change (status, phase, enrollment, new trial, results posted) drafts an alert in plain language into The Desk. The single question every American CRPS family asks ("is the US trial done yet?") gets answered by a robot that never sleeps, verified by a human who lived it.
- **Digest Drafter (weekly):** collects everything new since last send (log days, Library translations, Atlas changes, approved Whispers, new Voices) and drafts the newsletter in Micah's voice. Into The Desk.
- **Atlas Staleness Sentinel (weekly):** any Atlas country not verified in 90 days gets flagged in The Desk with its official source link ready for a 60-second re-check.
- **Milestone Drafter:** date-triggered drafts (Day 100, the 6-month follow-up, campaign anniversaries) into The Desk.
- **OG Regenerator:** rebuilds share cards when measurables.json or titles change.

## 2. THE DESK (/admin, one queue to rule them all)

Every machine output and every human submission lands in one review interface: alert drafts, digest drafts, milestone drafts, Whispers, patient stories, resource suggestions, Atlas updates. Each item: preview, edit, one-tap Approve (publishes + notifies) or Dismiss. Basic auth v1. Designed for a phone in a hotel room in Vicenza. Nothing on this site publishes any other way.

## 3. REACH (how updates find people)

- **Signup with intent:** email capture asks two things only: role (patient / caregiver / clinician / supporter) and what to receive: Critical alerts only, Weekly digest, or Everything. Stored with the email; honored absolutely.
- **Channels:** email via Resend (or Buttondown); RSS + JSON Feed for everything; **web push** (PWA) for Critical alerts only, opt-in, never marketing.
- **Alert levels:** CRITICAL (trial status change, a regulatory approval anywhere, safety notices) vs DIGEST (everything else). Critical alerts are rare by design; that is what makes them credible.
- **The Beacon:** a slim, quiet site-wide status bar: "US trial: [status] · checked [date] · Italy: approved since Feb 2015." The site wears its liveness on its sleeve.

## 4. THE ATLAS (the world heatmap, done responsibly)

A gorgeous choropleth (SVG/visx, palette-native, keyboard accessible, with a full table equivalent for screen readers) answering per country: treatment access status (Approved / Clinical trials active / Neither), known trial sites, patient-org links, and disability-context notes. Data model: content/atlas/countries.json, every entry carrying status, sources[] (official links), lastVerified date, and notes. Rendered claims always show "last verified" and link out. Community can suggest corrections (into The Desk). This is a navigation instrument with receipts, NOT auto-generated legal advice; the standing line: "Rules change. Verify with the official source linked before acting."

## 5. GETTING HERE (visa + travel, from anywhere to Vicenza)

Interactive planner: pick your country, get your lane: (a) visa-exempt for Schengen short stays, (b) Schengen visa required (with the official application link), (c) special cases, each with lastVerified + official source (IATA Travel Centre, EU/Schengen official pages). Plus the universal layer regardless of origin: flying into Venice VCE or Verona VRN, ground transfer to Vicenza, flying with seizures and a wheelchair (the book's Appendix B content), medication documentation across borders, travel insurance for medical trips, and a **Cost Calculator**: treatment $32,000 + flight estimate by region + lodging weeks = a personal fundraising target that links straight into the Fundraising Playbook. Receipts as a product feature.

## 6. WHILE YOU HEAL (the Veneto, accessibility-first)

The guide that exists nowhere: Vicenza, Verona, Venice, and Padua for treatment families, every entry rated with an **Energy Cost (1-3 suitcases)** and wheelchair-access notes, sorted for infusion-week reality: things to do from a bench, golden-hour spots five minutes from the clinic, gluten-free and anti-inflammatory friendly eating, rest-day itineraries, caregiver hour-off ideas. Seeded from the family's real weeks there; grows via curated submissions.

## 7. IMAGERY (pictures of everything, legally)

Hard rule: every image carries license metadata or it does not render. Sources: (1) the family's own photos, (2) Wikimedia Commons and openly licensed collections (Unsplash/Pexels) with attribution fields stored per image, (3) platform embeds (Instagram/YouTube) which are always licit as embeds. content/images/manifest.json: {src, alt, credit, license, sourceUrl}. A build check fails on any image missing license data. No hotlinking scraped images, ever; one DMCA letter costs more than the shortcut saves.

## 8. PUSHED PAST THE LIMIT (the additions you did not ask for)

- **Flare Mode:** one persistent toggle: zero motion, larger type, higher contrast, simplified layout, TTS surfaced. The STILL tier, user-commanded. Named, branded, press-worthy, and the most on-mission feature the site could have.
- **Offline PWA:** the entire Library, Toolkits, and crisis resources cached and installable. Hospital basements and transatlantic flights have no signal; this site works there anyway.
- **For Clinicians:** a one-page clinical brief (citations, trial IDs, AIFA reference, the honest evidence caveats) with a print stylesheet. The page a patient hands their rheumatologist. Changes conversations in exam rooms.
- **Print mode everywhere:** every Library translation and toolkit prints beautifully. Doctors read paper.
- **Programmatic country pages:** /from/[country] generated from Atlas + Travel data ("CRPS treatment from Canada: your path to Italy"), each genuinely useful (lane, flights, costs, status), human-reviewed template. An SEO moat 200 pages wide that also happens to be true.
- **Multi-language rail:** next-intl scaffold, English first, Italian second (the clinic partnership writes itself), Spanish third. Machine-drafted translations land in The Desk like everything else.
- **The Annual Report:** every year, the Engine drafts "The State of CRPS" from the year's Atlas changes, trial movements, and Library additions. The Compendium becomes citable.

## 9. WHAT STAYS FORBIDDEN

No autonomous publishing of medical, legal, or travel claims. No scraped imagery. No unmoderated community spaces. No selling or sharing the email list, ever, stated on the signup. No dark patterns; unsubscribe is one click and honored instantly. The Engine serves the fireside; the moment automation dilutes trust, the automation loses.
