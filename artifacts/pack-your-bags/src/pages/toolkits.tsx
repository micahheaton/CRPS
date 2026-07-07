import { Link } from "wouter";

export default function Toolkits() {
  const toolkits = [
    {
      id: "fundraising",
      title: "Fundraising Playbook",
      desc: "Treatment in Italy costs ~$32,000 plus travel. How to raise it without losing your dignity."
    },
    {
      id: "caregiver",
      title: "Caregiver Corner",
      desc: "The night librarian shifts. How to manage the household when the disease takes everything."
    },
    {
      id: "travel",
      title: "Travel Checklist",
      desc: "Flying internationally with a wheelchair, seizures, and nerve medications. What you need at TSA and customs."
    },
    {
      id: "skeptic",
      title: "Skeptic's Page",
      desc: "A printable brief for the relative or rheumatologist who asks if you've tried ibuprofen."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-24 max-w-5xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-serif mb-6">Toolkits</h1>
        <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
          Playbooks built from the hard lessons we learned along the way.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {toolkits.map((t) => (
          <div key={t.id} className="group p-8 rounded-xl border border-border bg-background hover:bg-secondary/20 transition-colors flex flex-col h-full">
            <h2 className="text-2xl font-serif mb-4 group-hover:text-primary transition-colors">{t.title}</h2>
            <p className="text-foreground/80 mb-8 flex-1">{t.desc}</p>
            <div className="pt-4 border-t border-border">
              <span className="text-sm font-bold uppercase tracking-wider text-foreground/50">Coming Soon</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
