import { Link } from "wouter";
import { ListenButton } from "@/components/ListenButton";

export default function Story() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl">
      <div className="mb-6">
        <h1 className="text-5xl md:text-7xl font-serif mb-6">Whitley's Story</h1>
        <ListenButton />
        <div className="h-1 w-24 bg-primary mb-8 mt-6"></div>
      </div>
      
      <article className="prose prose-lg dark:prose-invert max-w-none">
        <p className="text-2xl text-foreground/80 font-serif leading-relaxed mb-12">
          Fifteen years of Complex Regional Pain Syndrome. A decline that took her to the floor of a movie theater. And the path that brought her back.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-16 not-prose">
          <Link href="/story/log" className="p-6 border border-border rounded-lg bg-secondary/30 hover:bg-secondary/80 transition-colors">
            <h3 className="font-serif text-xl mb-2 text-primary">Treatment Log</h3>
            <p className="text-sm text-foreground/70">The daily record from Vicenza.</p>
          </Link>
          <Link href="/story/chart" className="p-6 border border-border rounded-lg bg-secondary/30 hover:bg-secondary/80 transition-colors">
            <h3 className="font-serif text-xl mb-2 text-primary">The Chart</h3>
            <p className="text-sm text-foreground/70">The objective evidence of recovery.</p>
          </Link>
        </div>

        <h2>The Fall</h2>
        <p>
          The dog was a Boxer, young and strong, and it did not mean anything by it.
        </p>
        <p>
          Whitley was at her mother's place, taking the dog out on a leash the way she had a hundred times. She had the loop of the leash threaded around her hand and wrist, a binding hold, the kind you use on a dog that pulls. They were on the second-story balcony. I was across the lawn.
        </p>
        <p>
          The dog lunged.
        </p>
        <p>
          The force of it took her over the railing. I watched my wife fall one full story and crumple onto the cement patio below. I ran. The dog, still tethered to her wrist, landed with her and walked away without a scratch.
        </p>
        <p>
          That was 2011. We had grown up together. I had known her since we were kids, and I had never seen her body do what it did on that patio, which was nothing. She could not move her right side.
        </p>
        <p className="mt-8 pt-8 border-t border-border">
          <span className="text-primary font-bold text-sm uppercase tracking-wider">[ PASTE REMAINDER FROM MANUSCRIPT CHAPTERS 1-5 HERE ]</span>
        </p>
      </article>
    </div>
  );
}
