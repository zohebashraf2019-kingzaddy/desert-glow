import Link from 'next/link';
import { business as b } from '@/data/business';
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
          <a className="btn ghost" href={`sms:${b.phoneHref}`}>Text a question</a>
        </div>
      </div>
      <Hills front="var(--dusk)" />
    </section>
  );
}
