export default function ItalyPathway() {
  const steps = [
    {
      title: "The Consultation",
      desc: "A free phone call with a coordinator in Vicenza. You describe the case, they tell you honestly if it's a fit."
    },
    {
      title: "The Records",
      desc: "Gathering your binder. Scans, visit summaries, the history of the disease. They review it before you book."
    },
    {
      title: "The Funding",
      desc: "Treatment is roughly $32,000, plus flights and lodging. See the Fundraising Playbook."
    },
    {
      title: "The Arrival",
      desc: "Landing at VCE or VRN. The clinic driver meets you. You are taken to an English-speaking hotel."
    },
    {
      title: "The Infusions",
      desc: "Four days. Four infusions of Neridronate + Clodronate, supervised by the rheumatologist."
    },
    {
      title: "The Work",
      desc: "Daily physiotherapy to rebuild function. Health and nutrition coaching."
    },
    {
      title: "The Follow-up",
      desc: "Returning home, with a 6-month monitoring plan."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-24 max-w-3xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-serif mb-6">The Italy Pathway</h1>
        <p className="text-xl text-foreground/70">The steps to Vicenza.</p>
      </div>

      <div className="relative border-l-2 border-primary ml-4 md:ml-8 space-y-12 pb-12">
        {steps.map((step, i) => (
          <div key={i} className="relative pl-8 md:pl-12">
            <div className="absolute w-6 h-6 rounded-full bg-background border-4 border-primary -left-[13px] top-1" />
            <h3 className="text-2xl font-serif mb-3">{step.title}</h3>
            <p className="text-lg text-foreground/80">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
