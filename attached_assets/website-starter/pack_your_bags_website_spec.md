# Pack Your Bags: Website Specification v2.0

A patient-and-caregiver-built resource for people with CRPS considering Neridronate treatment in Italy, and for the people who love them. Built by Micah Heaton during Whitley's treatment in Vicenza, July 2026.

v2.0 integrates the Next Family Framework upgrades. Companion documents: crps_ebook_spec.md, crps_treatment_log_framework.md, next_family_framework.md.

---

## 1. Name and Positioning

**Working name:** Pack Your Bags
**Origin:** An Australian patient, interviewed about her recovery at the Vicenza clinic, said that for anyone skeptical or nervous about coming, she would fly to them and pack their bags herself. One year after hearing that interview, Whitley Heaton was in treatment. This site packs the bags for the next patient.

**The atom (every page collapses to this):** The only approved CRPS treatment on Earth is in Italy, and here is exactly how one family got there.

**The test (every feature passes or is cut):** Does this help the next family get there faster?

**What this site is not:** Not a medical authority. Not clinic marketing. Not a fundraiser first. Every medical page carries a plain-language disclaimer and points medical questions to the clinic and the reader's own doctors.

## 2. Audience and Sharers

Readers, in priority order:

1. **The 2am patient.** CRPS, exhausted, out of options, on a phone in bed, possibly mid-flare and unable to read long text. Needs hope with receipts and a next action smaller than "read everything."
2. **The caregiver.** The Micah. How to help, travel, fund, and keep the family running.
3. **The skeptical family member.** Deciding whether Italy is real or a scam. Needs evidence, costs, names.
4. **The newly diagnosed.** Needs CRPS 101 and PNES 101 in plain language.

Each reader type is also a sharer type, and each gets a purpose-built forwardable:

- Patients share hope → the Start Here page
- Caregivers share recognition → the Skeptic's Page and the energy-triage explainer
- Donors share ownership → the Thank You milestone page and daily clips
- Clinicians and advocates share utility → the consultation-questions sheet and the Press page

## 3. Information Architecture / Sitemap

```
/                       Home: the one-year story, the chart teaser, three doors,
                          one primary button: "Start here: the 15-minute version"
/start-here             The 15-minute path: Neridronate in 4 sentences, Whitley's
                          chart, one Day 1 clip, three next actions (watch, read
                          Day 1, book the free consult)
/whitleys-story         The full arc: 2011 fall to Vicenza
/treatment-log          Daily log index
/treatment-log/day-N    Individual entries: clip at top, body, Whitley's Line of
                          the Day, "what we learned," prev/next
/the-chart              Whitley's measurables: hours upright per day, seizures
                          per week, pain baseline. Before / during / after.
                          Updated weekly. Screenshot-ready dimensions.
/the-italy-pathway      Step-by-step core asset:
                          1. Is Neridronate right to explore (AIFA vs FDA status)
                          2. First contact and the free consultation
                          3. Medical records and eligibility
                          4. Costs, honestly ($32k program, $8k travel in our
                             case; what varies)
                          5. Fundraising (links to playbook)
                          6. Traveling disabled: flights, seizure protocol,
                             wheelchair logistics
                          7. The treatment week, hour by hour
                          8. The 6-month follow-up
/crps-101               Plain-language CRPS explainer
/pnes-101               PNES explainer
/fundraising-playbook   The complete playbook: ~200 donations, goal laddering,
                          the LinkedIn sequence, scam-prevention for resharers
/caregiver-corner       Seizure response, ER prep, energy triage, employer
                          flexibility, the marriage under load
/skeptics-page          The printable letter to the family member who thinks
                          Italy is a scam. "Send this to yours."
/thank-you              Donor milestone page: aggregate impact in numbers
                          ("Your 200 donations bought 4 infusions, 8 flights,
                          6 months of follow-up"). Updated at milestones.
/your-story             V2: template-driven, moderated submission form so future
                          Vicenza families add their own logs. Spec the form now,
                          ship after treatment.
/press                  The policy framing, pitchable: FDA gave this drug
                          breakthrough designation; Americans fly to Italy to
                          get it; here is a family that did, with receipts.
                          Photo assets, the chart, contact line.
/resources              Vetted directory, under 15 links, plus "how to spot the
                          fake WhatsApp groups"
/the-book               Ebook landing: free PDF for email, Amazon link when live
/disclosure             Three sentences: we receive nothing from the clinic;
                          book proceeds fund other families' consult calls;
                          Whitley approves every word about her body.
                          Footer-linked sitewide.
/contact                Email capture + "I am a shoulder for you"
```

## 4. Page-Level Content Requirements

**Home.** Hero: "One year ago, a stranger said she would fly to us and pack our bags. We finally let her." One primary button to /start-here. Chart teaser (mini version, links to /the-chart). Three audience door cards. Latest 3 log entries. Email capture. No carousel, no feature wall.

**Start Here.** The most-shared page on the site, designed for a patient forwarding to a patient. Under 1,500 words total. Ends with three buttons: watch Day 1, read Day 1, book the free consult (clinic link).

**Treatment Log entries.** Template: captioned 30-60 second clip at top (phone-shot is fine; captioned is mandatory), body from the LinkedIn series, a styled quote block for Whitley's Line of the Day in her own words, one-line "what we learned today," prev/next nav.

**The Chart.** One chart, three series (hours upright, seizures/week, pain baseline), rendered at screenshot-friendly dimensions with the site URL quietly in the corner. Plain-language method note: who records the numbers and how. This page is the project's evidence engine and its most likely press artifact.

**Skeptic's Page.** Web + print stylesheet + PDF download. Written to be sent BY a caregiver TO a doubter. Two pages maximum.

**Thank You.** Donor-facing. Aggregate numbers only, never individual amounts. Updated at Day 7, Day 14, Day 28, and 6-month follow-up.

**Press.** One page: the story in three paragraphs (regulatory angle first), downloadable photos with captions and credits, the chart, one quote each from Micah and (with consent) the care manager, contact email. No PR-speak.

**Disclosure.** Exactly three sentences, stated plainly. Trust is engineered by saying the quiet parts out loud.

**Every medical page** carries the disclaimer strip: "This site documents one family's experience. It is not medical advice. Talk to your doctors and contact the clinic directly for current information."

## 5. Design Direction

- A well-made personal site, not a hospital and not a startup. Warm, quiet, generous white space.
- Type: Lora for narrative, Inter for UI. Body 18px minimum, 65-75ch line length.
- Color: warm off-white (#FAF7F2), deep navy text (#1B2A4A), burnt orange accent (#C4622D) reserved for links, buttons, door cards, and the chart's "during treatment" series.
- Photography over illustration: real Vicenza photos (with clinic permission), the family, the boys' drawings if they send any.
- Dread and competence alternate on every page: a checklist near a confession, a cost table near a 2am fear. Audit any page that is all one or the other.
- Accessibility as audience, not compliance: WCAG AA, keyboard nav, visible focus, reduced-motion respect, alt text enforced, dyslexia-friendly measure, and a listen button (TTS) on every article page because flare days make reading impossible.
- Mobile-first. The 2am patient is on a phone.

## 6. Technical Spec (Replit + Fable 5 build)

- **Stack:** Next.js 14+ (App Router), static-first, Tailwind, MDX content in /content. Log entries as /content/log/day-NN.mdx with frontmatter (title, date, summary, clipUrl, whitleyLine).
- **The Chart:** data as a single JSON file (/content/data/measurables.json) rendered with a lightweight chart lib; updating the chart = editing one JSON array from a phone.
- **Listen buttons:** Web Speech API TTS component on article layouts; graceful fallback message where unsupported.
- **Email capture:** simple endpoint to SQLite (email, role, timestamp) or Buttondown embed.
- **Your Story form (v2):** fields mirror the log template; submissions land in a moderation table; nothing publishes without approval.
- **SEO:** per-page meta, auto-generated OG images (title over brand background), sitemap.xml, JSON-LD (Article on log entries, FAQPage on 101s, Dataset on the chart page). Target queries: "Neridronate Italy cost," "CRPS treatment Italy experience," "traveling with PNES seizures," "CRPS GoFundMe example."
- **Analytics:** Plausible. No ad trackers ever.
- **Performance:** Lighthouse 95+ mobile. Clips lazy-loaded, poster frames required.
- **Legal:** /disclaimer, /disclosure, privacy policy for the list.

## 7. Content Pipeline

Daily during treatment: voice memo → transcript → LinkedIn post via the Treatment Log Framework → same MDX file into /content/log/ → 30-60s captioned clip attached → Whitley's Line of the Day added → measurables JSON updated. The site is the archive; LinkedIn is distribution.

## 8. Launch Sequence

1. Ship v1 with: Home, Start Here, Whitley's Story, Days 1-3, The Chart, CRPS 101, Skeptic's Page, Disclosure, Resources, Contact.
2. Announce in a log entry: "we built the thing we could not find."
3. Add Pathway sections weekly; update the chart weekly; clip every day.
4. **Day 28 is the detonation date:** final log entry + clip, book launch, site v2 (Your Story form live, Press page live, Thank You milestone update), and the press pitch all fire the same week. The calendar's attention peak is a one-time asset.
5. Ask the clinic to link from their testimonials page. Ask the Australian patient to share. Close the circle.

---

## 9. One-Shot Build Prompt (paste into Fable 5 on Replit)

> Build a complete, production-ready Next.js 14 (App Router) website called "Pack Your Bags", a personal resource site built by a caregiver documenting his wife's CRPS treatment in Vicenza, Italy, to help future patients find the same path.
>
> Stack: Next.js static generation, Tailwind CSS, MDX content in /content. Log entries live in /content/log/day-NN.mdx with frontmatter fields: title, date, summary, clipUrl, whitleyLine. Chart data lives in /content/data/measurables.json (array of {date, hoursUpright, seizuresThisWeek, painBaseline}) rendered as one responsive chart on /the-chart at screenshot-friendly dimensions with the site URL in the corner. Email capture endpoint stores to SQLite (email, role, timestamp). Include sitemap.xml, per-page metadata, auto-generated OpenGraph images, JSON-LD (Article on log pages, FAQPage on the 101 pages, Dataset on the chart page).
>
> Pages: Home, Start Here, Whitley's Story, Treatment Log index + dynamic day pages, The Chart, The Italy Pathway (8 anchored sections), CRPS 101, PNES 101, Fundraising Playbook, Caregiver Corner, Skeptic's Page (with print stylesheet and PDF download link), Thank You (donor milestones), Press, Resources, The Book, Your Story (form UI present but gated behind a "coming soon" flag), Disclosure, Privacy, Disclaimer, Contact.
>
> Log entry template: captioned video embed at top (lazy-loaded, poster required), article body, a distinctly styled quote block labeled "Whitley's line of the day" rendering the whitleyLine frontmatter, a one-line "What we learned today," prev/next navigation.
>
> Design: warm off-white background (#FAF7F2), deep navy text (#1B2A4A), burnt orange accent (#C4622D) reserved for links, buttons, three audience door-cards on Home (Patient / Caregiver / Skeptic), and the "during treatment" chart series. Lora for article body, Inter for UI. Body text 18px minimum, max line length 72ch. Mobile-first. WCAG AA: semantic landmarks, keyboard navigation, visible focus states, prefers-reduced-motion respected, alt text enforced. Every article layout includes a "Listen to this page" button using the Web Speech API with a graceful fallback.
>
> Home hero copy: "One year ago, a stranger said she would fly to us and pack our bags. We finally let her." Subline: "A family's guide to CRPS treatment in Italy, written while living it." One primary button: "Start here: the 15-minute version."
>
> Every medically themed page includes a quiet disclaimer strip: "This site documents one family's experience. It is not medical advice. Talk to your doctors and contact the clinic directly for current information." The footer links /disclosure on every page, and the /disclosure page contains exactly three sentences: "We receive nothing from the clinic. Proceeds from the book fund other families' consultation calls. Whitley approves every word published about her body."
>
> Populate all pages with structured placeholder sections and instructive filler that says exactly what to paste where (e.g., "PASTE DAY 1 LOG ENTRY HERE"). Create /content/log/day-01.mdx as a working example with all frontmatter fields. Include a README explaining how to add a new log day and update the chart JSON from a phone in under 2 minutes.
>
> Writing style for all copy you generate: plain and direct, hyphens only (no em dashes), no rule-of-three rhetorical cadence, no "it's not X, it's Y" constructions, no puffery (world-class, cutting-edge, transformative), no filler (journey, leverage, delve). Short sentences. Facts over adjectives.

---

*Spec v2.0, July 2026. Owner: Micah Heaton. Governed by the Next Family Framework: does this help the next family get there faster?*
