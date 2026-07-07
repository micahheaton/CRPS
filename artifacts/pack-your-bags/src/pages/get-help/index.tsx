import { Link } from "wouter";

export default function GetHelp() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl">
      <h1 className="text-5xl md:text-7xl font-serif mb-12">Get Help</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <Link href="/get-help/italy-pathway" className="group p-8 rounded-xl bg-deep-bg text-white overflow-hidden relative">
          <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/40 to-transparent" />
          <div className="relative z-10">
            <h3 className="font-serif text-3xl mb-4">The Italy Pathway</h3>
            <p className="text-white/70 mb-6">The vertical journey. From the first email to the flight home.</p>
            <span className="inline-block border-b-2 border-primary pb-1 font-medium">See the steps</span>
          </div>
        </Link>

        <Link href="/get-help/crisis" className="p-8 rounded-xl bg-destructive text-destructive-foreground">
          <h3 className="font-serif text-3xl mb-4">Crisis Resources</h3>
          <p className="text-white/80 mb-6">If you or someone you love is in immediate danger, start here.</p>
          <span className="inline-block border-b-2 border-white pb-1 font-medium">Get help now</span>
        </Link>
      </div>

      <div className="prose prose-lg dark:prose-invert max-w-none">
        <h2>Find Care</h2>
        <p>
          Finding a specialist who actually understands Complex Regional Pain Syndrome is harder than it should be. Most doctors will see one or two cases in their entire career.
        </p>
        
        <h3>Questions to ask a new specialist</h3>
        <ul>
          <li><strong>How many active CRPS patients do you treat?</strong> (You want a number higher than 5).</li>
          <li><strong>What is your protocol for perioperative CRPS prophylaxis?</strong> (If they don't know what this means, they don't understand the spread risk of incisions).</li>
          <li><strong>What is your goal for my treatment?</strong> (Listen for honesty. A good doctor will talk about pain reduction and function, not a guaranteed cure).</li>
        </ul>

        <h3>Insurance & Disability</h3>
        <p>
          Build the evidence file now, while you have the energy. You need performance reviews, dated records of accommodations requested, and every visit summary. Disability judges and clinic intake coordinators will ask you to prove everything.
        </p>
      </div>
    </div>
  );
}
