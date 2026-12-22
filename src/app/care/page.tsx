import type { Metadata } from 'next';
import { Visit } from '@/components/Visit';
import { business as b } from '@/data/business';
import { aftercare, before, policies } from '@/data/care';
export const metadata: Metadata = { title: 'Care and policies', description: 'How to prepare for your facial, lash or brow appointment at Desert Glow Esthetics, how to care for your results, and our appointment policies.', alternates: { canonical: '/care' } };
export default function Page() {
  return (
    <>
      <div className="wrap page-head"><h1>Care and policies</h1><p>What to do before your visit, how to look after your results, and how appointments work.</p>
        <nav className="jump" aria-label="On this page"><a href="#before">Before your visit</a><a href="#aftercare">Aftercare</a><a href="#policies">Policies</a></nav></div>
      <section className="wrap care" id="before"><h2>Before your visit</h2><ul className="ticks">{before.map((t) => <li key={t}>{t}</li>)}</ul></section>
      <section className="wrap care" id="aftercare"><h2>Aftercare</h2>
        <div>
          <p>Follow the care instructions for your treatment to help protect your results. Your esthetician can provide personalized instructions if needed.</p>
          {aftercare.map(([title, tips], i) => (
            <details key={title} open={i === 0}><summary>{title}</summary><ul className="ticks">{tips.map((t) => <li key={t}>{t}</li>)}</ul></details>
          ))}
        </div>
      </section>
      <section className="wrap care" id="policies"><h2>Appointment policies</h2><dl>{policies.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></section>
      <p className="wrap care-note">Questions about your treatment or aftercare? Call or text <a href={`tel:${b.phoneHref}`}>{b.phone}</a> or email <a href={`mailto:${b.email}`}>{b.email}</a>.</p>
      <Visit />
    </>
  );
}
