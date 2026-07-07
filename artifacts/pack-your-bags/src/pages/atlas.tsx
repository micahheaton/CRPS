export default function Atlas() {
  const countries = [
    {
      country: "Italy",
      status: "Approved",
      date: "Approved February 2015",
      notes: "The only country with a nationally approved treatment protocol (neridronate) for CRPS.",
      source: "AIFA (Italian Medicines Agency)",
      link: "https://www.aifa.gov.it"
    },
    {
      country: "United States",
      status: "Clinical trials active",
      date: "Ongoing",
      notes: "No FDA-approved CRPS treatment. Neridronic acid is currently in Phase III trials.",
      source: "clinicaltrials.gov",
      link: "https://clinicaltrials.gov/search?term=neridronic%20acid%20CRPS"
    },
    { country: "United Kingdom", status: "Status being verified" },
    { country: "Canada", status: "Status being verified" },
    { country: "Australia", status: "Status being verified" },
    { country: "Germany", status: "Status being verified" },
    { country: "France", status: "Status being verified" },
    { country: "Spain", status: "Status being verified" }
  ];

  return (
    <div className="container mx-auto px-4 py-24 max-w-5xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-serif mb-6">Atlas</h1>
        <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
          The global map of CRPS treatment. We only publish what we can verify.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {countries.map((c, i) => (
          <div key={i} className={`p-6 rounded-lg border ${c.status === 'Approved' ? 'border-primary bg-primary/5' : c.status === 'Clinical trials active' ? 'border-border bg-secondary/50' : 'border-dashed border-border bg-transparent'}`}>
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-serif">{c.country}</h2>
              <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded ${c.status === 'Approved' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
                {c.status}
              </span>
            </div>
            
            {c.notes && <p className="text-foreground/80 mb-4">{c.notes}</p>}
            
            {(c.source || c.date) && (
              <div className="text-sm text-foreground/60 border-t border-border/50 pt-4 mt-auto">
                {c.date && <span className="mr-4">{c.date}</span>}
                {c.link ? (
                  <a href={c.link} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                    Source: {c.source}
                  </a>
                ) : (
                  <span>Source: {c.source}</span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="mt-12 p-6 bg-secondary/30 rounded-lg text-sm text-foreground/70 text-center">
        <p>Rules change. Verify with the official source before acting.</p>
      </div>
    </div>
  );
}
