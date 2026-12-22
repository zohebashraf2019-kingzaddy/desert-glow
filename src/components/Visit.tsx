import Link from 'next/link';
import { Hills } from './Hills';

export function Visit() {
  return (
    <section className="cta">
      <div className="cta-sun" aria-hidden="true" />
      <div className="cta-copy">
        <h2>Your glow starts here</h2>
        <p>Susana is welcoming new clients. Choose your services and send your request in a couple of minutes.</p>
        <div className="actions">
          <Link className="btn glow" href="/book">Book an appointment</Link>
          <Link className="btn ghost" href="/contact#question">Ask a question</Link>
        </div>
      </div>
      <Hills front="var(--dusk)" />
    </section>
  );
}
