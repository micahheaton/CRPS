export default function Crisis() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-3xl text-center">
      <div className="inline-flex items-center justify-center p-6 bg-destructive/10 rounded-full mb-8">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-destructive">
          <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      
      <h1 className="text-4xl md:text-6xl font-serif mb-8 text-destructive">Crisis Resources</h1>
      
      <p className="text-2xl mb-12">
        If you are in immediate danger, or the pain is making you consider ending your life, help is available right now.
      </p>

      <div className="space-y-6">
        <div className="bg-secondary p-8 rounded-xl border border-border">
          <h2 className="text-xl font-bold uppercase tracking-wider mb-2">United States</h2>
          <p className="text-4xl font-mono font-bold mb-4 text-primary">988</p>
          <p className="text-foreground/80">Call or text 988 to reach the Suicide & Crisis Lifeline.</p>
        </div>

        <div className="bg-secondary p-8 rounded-xl border border-border">
          <h2 className="text-xl font-bold uppercase tracking-wider mb-2">International</h2>
          <p className="text-2xl font-bold mb-4 text-primary">
            <a href="https://iasp.info" target="_blank" rel="noreferrer" className="hover:underline">iasp.info</a>
          </p>
          <p className="text-foreground/80">Find a crisis center in your country through the International Association for Suicide Prevention.</p>
        </div>
      </div>
    </div>
  );
}
