import { ListenButton } from "@/components/ListenButton";

export default function Crps101() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-3xl">
      <h1 className="text-4xl md:text-6xl font-serif mb-6">CRPS 101</h1>
      <ListenButton />
      
      <article className="prose prose-lg dark:prose-invert mt-6">
        <p className="lead text-xl">
          Complex Regional Pain Syndrome is the nervous system's alarm broken in the on position.
        </p>

        <h2>The Mechanism</h2>
        <p>
          After an injury, nerves at the site begin sending constant, amplified distress signals with no new damage behind them. The sympathetic nervous system gets locked into a state of alarm it cannot switch off. Pain signals that should read as a 2 arrive as a 9. A bedsheet reads as a burn. Cold air reads as a blade. The medical term for this is allodynia - pain from things that should not hurt at all.
        </p>

        <h2>The Severity</h2>
        <p>
          The McGill Pain Index ranks CRPS higher than childbirth. Higher than amputation of a finger without anesthesia. Higher than cancer pain. It is often referred to as the suicide disease.
        </p>

        <h2>The Spread</h2>
        <p>
          CRPS does not stay where it starts. Any new damage - a cut, a sprain, a surgical incision - can become a new anchor point. The disease roots at the site of the new injury and radiates outward, colonizing the nervous system. Every wound is a doorway.
        </p>

        <h2>The Reality of Treatment</h2>
        <p>
          There is no cure for CRPS. There is no FDA-approved treatment for CRPS in the United States. When a US doctor treats CRPS, they are borrowing tools approved for other conditions and hoping.
        </p>
      </article>
    </div>
  );
}
