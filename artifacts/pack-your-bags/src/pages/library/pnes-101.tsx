import { ListenButton } from "@/components/ListenButton";

export default function Pnes101() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-3xl">
      <h1 className="text-4xl md:text-6xl font-serif mb-6">PNES 101</h1>
      <ListenButton />
      
      <article className="prose prose-lg dark:prose-invert mt-6">
        <p className="lead text-xl">
          Psychogenic Non-Epileptic Seizures (PNES) are real seizures with a different mechanism.
        </p>

        <h2>What PNES Is</h2>
        <p>
          PNES events are real seizures in every way that matters: real convulsions, real loss of control, real ER trips. What distinguishes them is the mechanism. They are not caused by the electrical misfires of epilepsy; the EEG shows no epileptic activity. They are the nervous system buckling under trauma. 
        </p>
        <p>
          For a CRPS patient, fifteen years of unending severe pain is exactly the sustained neurological trauma that produces them.
        </p>

        <h2>What "Psychogenic" Does Not Mean</h2>
        <p>
          Psychogenic does not mean imaginary, and it does not mean performed. Machines do not monitor imagination. If anyone in scrubs or in your family implies otherwise, show them the telemetry.
        </p>

        <h2>Building a Protocol</h2>
        <p>
          If you love someone having these events, build a protocol and put it on paper:
        </p>
        <ul>
          <li>What a typical event looks like and how long it usually runs.</li>
          <li>When it becomes an ER trip (breathing distress, injury, duration beyond her known pattern).</li>
          <li>Which medications they are on.</li>
          <li>Which hospital has their records.</li>
          <li>What the children should do.</li>
        </ul>
        <p>Rehearse it calmly in daylight, so that the worst minutes have a script.</p>
      </article>
    </div>
  );
}
