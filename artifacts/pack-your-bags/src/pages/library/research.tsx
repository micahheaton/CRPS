import { Link } from "wouter";

const TRANSLATIONS = [
  {
    id: "varenna-2013",
    title: "The Neridronate Landmark Trial",
    citation: "Varenna et al., 2013, Rheumatology",
    url: "https://academic.oup.com/rheumatology/article/52/3/534/1776077",
    eli5: "Researchers gave IV neridronate to 82 patients over 10 days. It significantly reduced pain compared to a placebo.",
    numbers: "82 patients total. The treatment group saw significant, lasting pain reduction.",
    means: "This is the foundational evidence that four infusions of 100mg IV neridronate can drastically reduce CRPS pain.",
    doesNotMean: "It does not mean a guaranteed cure, and it was primarily studied in acute/early-stage patients.",
    confidence: "Strong",
    confidenceReason: "This was the randomized controlled trial that led to Italy's AIFA approving the treatment."
  },
  {
    id: "failed-phase-3",
    title: "The Failed Low-Dose Phase III Trial",
    citation: "NCT02402530",
    url: "https://clinicaltrials.gov/study/NCT02402530",
    eli5: "An international trial tried using lower doses of neridronate (125mg and 250mg total) instead of the Italian protocol (400mg). It failed to beat a placebo.",
    numbers: "125mg and 250mg total dose tested. No significant difference from placebo.",
    means: "The dose matters. The approved Italian protocol uses 400mg total. Lower doses do not seem to work.",
    doesNotMean: "It does not mean neridronate itself fails - it means you cannot cut the dose in half and expect the same result.",
    confidence: "Strong",
    confidenceReason: "A large, multi-center trial that definitively showed lower doses are ineffective."
  },
  {
    id: "extension-2022",
    title: "The 12-Month Extension",
    citation: "2022 Open-Label Extension",
    url: "#",
    eli5: "Researchers followed up with early-stage CRPS patients for a year after treatment to see if the benefits lasted.",
    numbers: "Benefits maintained and improved over 12 months in acute CRPS-1.",
    means: "For early-stage patients, the relief from the treatment can be durable.",
    doesNotMean: "It does not mean late-stage patients will see the exact same 12-month trajectory, as this studied early disease.",
    confidence: "Moderate",
    confidenceReason: "It was an open-label extension, not a blinded trial, and focused on acute CRPS."
  }
];

export default function Research() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl">
      <div className="mb-16 text-center">
        <h1 className="text-4xl md:text-6xl font-serif mb-6">The Plain Language Library</h1>
        <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
          Medical studies translated for humans. At an 8th-grade reading level. 
          No jargon, no fluff, just the honest numbers.
        </p>
      </div>

      <div className="space-y-12">
        {TRANSLATIONS.map((t) => (
          <article key={t.id} className="bg-secondary/30 p-8 rounded-xl border border-border">
            <h2 className="text-2xl font-serif mb-2">{t.title}</h2>
            <p className="text-sm font-medium text-primary mb-8">
              <a href={t.url} target="_blank" rel="noreferrer" className="hover:underline">
                The study in one line: {t.citation}
              </a>
            </p>

            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider mb-2">In plain words</h3>
                <p className="text-foreground/90">{t.eli5}</p>
              </div>
              
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider mb-2">What they found</h3>
                <p className="font-mono text-sm bg-background p-3 rounded border border-border">{t.numbers}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider mb-2 text-primary">What it means if you have CRPS</h3>
                  <p className="text-foreground/90">{t.means}</p>
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider mb-2 text-destructive">What it does NOT mean</h3>
                  <p className="text-foreground/90">{t.doesNotMean}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between">
                <div>
                  <span className="text-xs uppercase font-bold text-foreground/60 mr-2">Confidence:</span>
                  <span className="font-medium">{t.confidence}</span>
                  <span className="text-sm text-foreground/70 ml-2">- {t.confidenceReason}</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
