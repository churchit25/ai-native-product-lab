import Link from "next/link";

export default function ProjectCoverPage() {
  return (
    <main className="cover-shell">
      <section className="cover-hero" aria-labelledby="project-title">
        <div className="cover-kicker">
          <span className="cover-mark" aria-hidden="true">
            SP
          </span>
          <span>Product Lab prototype</span>
        </div>
        <div className="cover-copy">
          <p className="eyebrow">Household financial tradeoffs</p>
          <h1 id="project-title">See what changes when priorities compete.</h1>
          <p className="cover-lede">
            A fictional scenario for exploring how emergency savings, debt, and
            a near-term goal affect one another when the monthly total stays
            fixed.
          </p>
        </div>
        <Link className="launch-link" href="/prototype">
          Launch prototype <span aria-hidden="true">↗</span>
        </Link>
      </section>

      <section className="cover-facts" aria-label="Prototype orientation">
        <article>
          <p className="fact-label">Problem under examination</p>
          <p>
            Generic rules rarely make the consequences of competing priorities
            concrete enough to compare.
          </p>
        </article>
        <article>
          <p className="fact-label">What this prototype does</p>
          <p>
            Lets someone build two bounded paths and compare modeled tradeoffs
            on equal terms.
          </p>
        </article>
        <article>
          <p className="fact-label">Research boundary</p>
          <p>
            All values are fictional. The experience is educational and does not
            provide a recommendation or personalized advice.
          </p>
        </article>
      </section>
    </main>
  );
}
