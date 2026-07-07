import { ReactNode } from "react";
import { Link } from "wouter";
import { CommandMenu } from "@/components/CommandMenu";

export function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground font-sans selection:bg-primary/20">
      <CommandMenu />
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="font-serif text-xl font-bold tracking-tight text-foreground hover:text-primary transition-colors">
            Pack Your Bags.
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/80">
            <Link href="/story" className="hover:text-primary transition-colors">The Story</Link>
            <Link href="/library/research" className="hover:text-primary transition-colors">The Library</Link>
            <Link href="/get-help" className="hover:text-primary transition-colors">Get Help</Link>
            <Link href="/atlas" className="hover:text-primary transition-colors">Atlas</Link>
            <Link href="/start-here" className="text-primary hover:text-primary/80 transition-colors">Start Here</Link>
          </nav>
        </div>
        <div className="w-full h-[2px] bg-border overflow-hidden">
          <div className="h-full bg-primary w-1/3 animate-[pulse_3s_ease-in-out_infinite]" />
        </div>
      </header>
      
      <main className="flex-1 flex flex-col">
        {children}
      </main>
      
      <footer className="bg-deep-bg text-deep-fg py-12 md:py-16 mt-auto">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2 space-y-4">
              <h3 className="font-serif text-2xl font-bold">Pack Your Bags</h3>
              <p className="text-deep-fg/70 max-w-sm text-sm leading-relaxed">
                The definitive CRPS resource. We lived this so you don't have to navigate it alone.
              </p>
              <a
                href="https://www.gofundme.com/f/help-whitley-get-to-italy-for-lifechanging-crps-treatment"
                target="_blank"
                rel="noreferrer"
                className="inline-block text-sm text-primary hover:underline font-medium"
              >
                Help Whitley get to Italy - GoFundMe
              </a>
              <div className="pt-4 p-4 bg-white/5 rounded-lg border border-white/10 max-w-sm">
                <p className="text-sm font-bold text-white mb-2">Crisis Resources</p>
                <p className="text-xs text-white/70 mb-1">US: Call or text <a href="tel:988" className="text-primary hover:underline">988</a></p>
                <p className="text-xs text-white/70">International: <a href="https://iasp.info" target="_blank" rel="noreferrer" className="text-primary hover:underline">iasp.info</a></p>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-wider text-white/50">Navigation</h4>
              <nav className="flex flex-col gap-2 text-sm text-white/70">
                <Link href="/story" className="hover:text-white transition-colors">The Story</Link>
                <Link href="/library/research" className="hover:text-white transition-colors">The Library</Link>
                <Link href="/whispers" className="hover:text-white transition-colors">Whispers</Link>
                <Link href="/atlas" className="hover:text-white transition-colors">Atlas</Link>
                <Link href="/contribute" className="hover:text-white transition-colors">Contribute</Link>
              </nav>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-wider text-white/50">Legal</h4>
              <nav className="flex flex-col gap-2 text-sm text-white/70">
                <Link href="/disclosure" className="hover:text-white transition-colors">Disclosure</Link>
                <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
                <Link href="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link>
                <Link href="/press" className="hover:text-white transition-colors">Press</Link>
              </nav>
            </div>
          </div>
          
          <div className="mt-16 pt-8 border-t border-white/10 text-xs text-white/40 space-y-4">
            <p>
              We receive nothing from the clinic. Proceeds from the book fund other families' consultation calls. Whitley approves every word published about her body.
            </p>
            <p>
              This site documents one family's experience and translates public research. It is not medical advice. Talk to your doctors.
            </p>
            <p className="mt-4">
              &copy; {new Date().getFullYear()} Pack Your Bags. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
