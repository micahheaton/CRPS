export default function StartHere() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-3xl">
      <h1 className="text-4xl md:text-6xl font-serif mb-8">Start Here.</h1>
      <div className="prose prose-lg dark:prose-invert">
        <p className="lead text-xl text-foreground/80 mb-8">
          If you are overwhelmed, in pain, or just found this site at 2am, this page is for you.
        </p>
        <p>Take a deep breath.</p>
        <p>This disease is loud, but you do not have to figure it all out tonight.</p>
        <div className="bg-secondary p-8 rounded-lg my-12 border border-border">
          <h2 className="text-2xl font-serif mt-0">The immediate steps</h2>
          <ul className="space-y-4 mt-6">
            <li><strong>Breathe.</strong> You are not alone.</li>
            <li><strong>Read <a href="/library/crps-101" className="text-primary hover:underline font-medium">CRPS 101</a></strong> to understand exactly what is happening in the nervous system.</li>
            <li><strong>Visit <a href="/story" className="text-primary hover:underline font-medium">Whitley's Story</a></strong> to see what is possible.</li>
          </ul>
        </div>
        <div className="bg-primary/5 border border-primary/30 p-8 rounded-lg my-12">
          <h2 className="text-2xl font-serif mt-0">Help Whitley get to Italy</h2>
          <p>
            Whitley's treatment in Vicenza is funded by people like you. Every
            dollar goes to the treatment, travel, and lodging.
          </p>
          <a
            href="https://www.gofundme.com/f/help-whitley-get-to-italy-for-lifechanging-crps-treatment"
            target="_blank"
            rel="noreferrer"
            className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium no-underline hover:bg-primary/90 transition-colors"
          >
            Give on GoFundMe
          </a>
        </div>
      </div>
    </div>
  );
}
