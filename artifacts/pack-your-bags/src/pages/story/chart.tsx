const measurables = [
  { date: "2026-06-15", label: "Jun 15", hoursUpright: 2, seizuresThisWeek: 22, painBaseline: 7 },
  { date: "2026-07-01", label: "Jul 1", hoursUpright: 2, seizuresThisWeek: 18, painBaseline: 7 },
  { date: "2026-07-07", label: "Jul 7", hoursUpright: 3, seizuresThisWeek: 9, painBaseline: 6 },
];

const W = 640;
const H = 280;
const PAD = { top: 24, right: 24, bottom: 36, left: 40 };

function buildPath(values: number[], max: number): string {
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  return values
    .map((v, i) => {
      const x = PAD.left + (i / (values.length - 1)) * innerW;
      const y = PAD.top + innerH - (v / max) * innerH;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

function pointAt(values: number[], max: number, i: number): { x: number; y: number } {
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  return {
    x: PAD.left + (i / (values.length - 1)) * innerW,
    y: PAD.top + innerH - (values[i] / max) * innerH,
  };
}

export default function StoryChart() {
  const seizures = measurables.map((m) => m.seizuresThisWeek);
  const hours = measurables.map((m) => m.hoursUpright);
  const pain = measurables.map((m) => m.painBaseline);
  const maxSeizures = 24;
  const maxHours = 12;
  const maxPain = 10;

  const callout = pointAt(seizures, maxSeizures, 2);

  return (
    <div className="container mx-auto px-4 py-24 max-w-5xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-serif mb-6">The Chart</h1>
        <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
          Three numbers, tracked over time. No adjectives, just the line.
        </p>
      </div>

      <div className="bg-white dark:bg-deep-bg p-8 md:p-16 rounded-xl shadow-sm border border-border">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-12 border-b border-border pb-4">
          <h2 className="text-xl font-bold uppercase tracking-wider">Measurables</h2>
          <span className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full font-medium">
            Sample data, live numbers coming
          </span>
        </div>

        <svg
          className="w-full h-auto"
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label="Line chart of sample measurables: seizures per week fell from 22 to 9, hours upright rose from 2 to 3, pain baseline eased from 7 to 6 between June 15 and July 7, 2026."
        >
          {[0.25, 0.5, 0.75, 1].map((f) => (
            <line
              key={f}
              x1={PAD.left}
              x2={W - PAD.right}
              y1={PAD.top + (H - PAD.top - PAD.bottom) * (1 - f)}
              y2={PAD.top + (H - PAD.top - PAD.bottom) * (1 - f)}
              stroke="currentColor"
              strokeOpacity="0.08"
            />
          ))}

          <path
            d={buildPath(seizures, maxSeizures)}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={100}
            strokeDasharray={100}
            className="motion-safe:animate-[draw-line_2s_ease-out_forwards] motion-reduce:[stroke-dashoffset:0]"
          />
          <path
            d={buildPath(hours, maxHours)}
            fill="none"
            stroke="hsl(var(--foreground))"
            strokeOpacity="0.55"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          <path
            d={buildPath(pain, maxPain)}
            fill="none"
            stroke="hsl(var(--foreground))"
            strokeOpacity="0.3"
            strokeWidth="2"
            strokeDasharray="2 4"
          />

          {measurables.map((m, i) => {
            const p = pointAt(seizures, maxSeizures, i);
            return <circle key={m.date} cx={p.x} cy={p.y} r="4" fill="hsl(var(--primary))" />;
          })}

          <g fontSize="12" fill="currentColor" opacity="0.6" style={{ fontVariantNumeric: "tabular-nums" }}>
            {measurables.map((m, i) => {
              const p = pointAt(seizures, maxSeizures, i);
              return (
                <text key={m.date} x={p.x} y={H - 12} textAnchor={i === 0 ? "start" : i === 2 ? "end" : "middle"}>
                  {m.label}
                </text>
              );
            })}
          </g>

          <g>
            <line
              x1={callout.x}
              y1={callout.y - 8}
              x2={callout.x - 24}
              y2={callout.y - 44}
              stroke="currentColor"
              strokeOpacity="0.4"
            />
            <text
              x={callout.x - 28}
              y={callout.y - 52}
              fontSize="13"
              fill="currentColor"
              textAnchor="end"
              className="font-medium"
            >
              Seizures: 22 a week down to 9
            </text>
          </g>
        </svg>

        <div className="flex flex-wrap gap-x-8 gap-y-2 mt-6 text-sm text-foreground/70">
          <span className="flex items-center gap-2">
            <span className="inline-block w-6 h-[3px] rounded bg-primary" /> Seizures / week
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-block w-6 border-t-2 border-dashed border-foreground/60" /> Hours upright
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-block w-6 border-t-2 border-dotted border-foreground/40" /> Pain baseline (0-10)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12" style={{ fontVariantNumeric: "tabular-nums" }}>
          <div className="p-6 bg-secondary rounded-lg border border-border text-center">
            <div className="text-4xl font-mono mb-2">22 to 9</div>
            <div className="text-sm text-foreground/70 uppercase tracking-widest font-bold">Seizures / week</div>
            <div className="text-xs text-foreground/50 mt-2">Jun 15 to Jul 7, sample data</div>
          </div>
          <div className="p-6 bg-secondary rounded-lg border border-border text-center">
            <div className="text-4xl font-mono mb-2">2 to 3</div>
            <div className="text-sm text-foreground/70 uppercase tracking-widest font-bold">Hours upright</div>
            <div className="text-xs text-foreground/50 mt-2">Jun 15 to Jul 7, sample data</div>
          </div>
          <div className="p-6 bg-secondary rounded-lg border border-border text-center">
            <div className="text-4xl font-mono mb-2">7 to 6</div>
            <div className="text-sm text-foreground/70 uppercase tracking-widest font-bold">Pain baseline</div>
            <div className="text-xs text-foreground/50 mt-2">Jun 15 to Jul 7, sample data</div>
          </div>
        </div>

        <p className="mt-12 text-sm text-foreground/60 max-w-xl">
          These are sample numbers to show how the chart will work. The live
          numbers start the day treatment starts. What gets measured: hours
          upright per day, seizures per week, and pain baseline on a 0-10
          scale.
        </p>
      </div>
    </div>
  );
}
