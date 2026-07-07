export default function StoryLog() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-3xl">
      <h1 className="text-4xl md:text-6xl font-serif mb-12">Treatment Log</h1>

      <p className="text-lg text-foreground/70 mb-16 max-w-xl">
        Daily entries from Vicenza, written as they happen. Plain notes, real
        numbers, no polish.
      </p>

      <div className="space-y-16">
        <article className="border-l-2 border-primary pl-8 relative">
          <div className="absolute w-4 h-4 rounded-full bg-primary -left-[9px] top-1" />
          <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-2">
            Day 1
          </h2>
          <h3 className="text-2xl font-serif mb-4">Arrival in Vicenza</h3>

          <div className="border-2 border-dashed border-primary/50 bg-secondary/50 p-6 rounded-lg space-y-4">
            <p className="text-primary font-bold text-sm uppercase tracking-widest">
              [ PASTE REAL DAY 1 TEXT HERE ]
            </p>
            <p className="text-foreground/70">
              This entry is waiting for the real Day 1 note from Vicenza. It
              will be posted the day it is written, not before.
            </p>
            <p className="text-primary/70 text-sm uppercase tracking-widest">
              [ PASTE WHITLEY'S LINE OF THE DAY HERE - IT RENDERS IN HER
              HANDWRITING FACE ]
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
