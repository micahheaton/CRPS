import { Link } from "wouter";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-col justify-center bg-background px-4 md:px-8 py-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-5">
          {/* Subtle noise/texture would go here */}
        </div>
        
        <div className="container max-w-5xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
                <path d="M20 7H4C2.89543 7 2 7.89543 2 9V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19V9C22 7.89543 21.1046 7 20 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 21V5C16 4.46957 15.7893 3.96086 15.4142 3.58579C15.0391 3.21071 14.5304 3 14 3H10C9.46957 3 8.96086 3.21071 8.58579 3.58579C8.21071 3.96086 8 4.46957 8 5V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-foreground leading-[1.1] tracking-tight">
              A way through.
            </h1>
            
            <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed max-w-lg">
              The definitive resource for Complex Regional Pain Syndrome. Real research, real pathways, and the story of one family fifteen years into the fight.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/start-here" className="inline-flex items-center justify-center h-14 px-8 rounded-md bg-primary text-primary-foreground font-medium transition-transform hover:scale-[1.02] active:scale-[0.98]">
                Start Here
              </Link>
              <Link href="/library/research" className="inline-flex items-center justify-center h-14 px-8 rounded-md border border-border bg-background hover:bg-secondary/50 font-medium transition-colors">
                The Library
              </Link>
            </div>
          </div>
          
          <div className="relative aspect-[3/4] md:aspect-[4/5] bg-secondary rounded-lg overflow-hidden flex items-end p-8">
            <div className="absolute inset-0 bg-gradient-to-t from-deep-bg/80 via-transparent to-transparent z-10" />
            
            <div className="relative z-20 text-white space-y-4">
              <p className="font-serif text-3xl md:text-4xl text-white/90 leading-tight">
                "It started with Diego Gonzalez picking us up at the airport."
              </p>
              <p className="text-sm font-medium tracking-wide uppercase text-white/70">
                Trustpilot reviewer, 2025
              </p>
              <a
                href="https://www.trustpilot.com/review/crps-treatment.com"
                target="_blank"
                rel="noreferrer"
                className="inline-block text-sm text-white/70 underline underline-offset-4 hover:text-white"
              >
                Read on Trustpilot
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* The Climbing Line Divider */}
      <div className="w-full h-32 relative flex items-center justify-center bg-background overflow-hidden">
        <svg className="w-full h-full text-primary" preserveAspectRatio="none" viewBox="0 0 1000 100" fill="none">
          <path d="M0,80 Q250,80 500,50 T1000,20" stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" className="animate-[dash_3s_ease-out_forwards]" strokeDasharray="1000" strokeDashoffset="0" />
        </svg>
      </div>

      {/* The Two Rooms */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-5xl space-y-24">
          <div className="text-center space-y-6 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-serif">Two rooms, one house.</h2>
            <p className="text-lg text-foreground/70">
              We built what we needed at 2am. Half is the fireside - the honest story of how we lived this. The other half is the library - the research, translated.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link href="/story" className="group block relative h-[400px] rounded-xl bg-deep-bg p-8 flex flex-col justify-end overflow-hidden">
              <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/40 to-transparent" />
              <div className="relative z-10 space-y-4">
                <h3 className="text-3xl font-serif text-white">The Story</h3>
                <p className="text-white/70">15 years of CRPS, the decline, the treatment in Italy, and the proof.</p>
                <div className="w-8 h-[2px] bg-primary group-hover:w-16 transition-all duration-300" />
              </div>
            </Link>
            
            <Link href="/library/research" className="group block relative h-[400px] rounded-xl bg-secondary p-8 flex flex-col justify-end overflow-hidden border border-border">
              <div className="relative z-10 space-y-4">
                <h3 className="text-3xl font-serif text-foreground">The Library</h3>
                <p className="text-foreground/70">Medical studies translated for humans, treatment pathways, and toolkits.</p>
                <div className="w-8 h-[2px] bg-primary group-hover:w-16 transition-all duration-300" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* The Three Doors */}
      <section className="py-24 bg-deep-bg text-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-4xl md:text-5xl font-serif mb-16 text-center">Where do you fit?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/start-here" className="bg-white/5 border border-white/10 p-8 rounded-lg hover:bg-white/10 transition-colors space-y-4">
              <h3 className="font-serif text-2xl text-primary">Patient</h3>
              <p className="text-white/70 text-sm">You are in pain. Start with the quiet path.</p>
            </Link>
            <Link href="/toolkits" className="bg-white/5 border border-white/10 p-8 rounded-lg hover:bg-white/10 transition-colors space-y-4">
              <h3 className="font-serif text-2xl text-primary">Caregiver</h3>
              <p className="text-white/70 text-sm">You are running the household. Start with the playbooks.</p>
            </Link>
            <Link href="/story/chart" className="bg-white/5 border border-white/10 p-8 rounded-lg hover:bg-white/10 transition-colors space-y-4">
              <h3 className="font-serif text-2xl text-primary">Skeptic</h3>
              <p className="text-white/70 text-sm">You want receipts. Start with the data.</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
