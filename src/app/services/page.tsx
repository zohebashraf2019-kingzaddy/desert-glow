import type { Metadata } from 'next';
import { ServiceSections } from '@/components/ServiceSections';
import { Visit } from '@/components/Visit';

export const metadata: Metadata = {
  title: 'Services and prices',
  description: 'Facials, eyelash extensions, lash lifts, brow lamination and waxing at Desert Glow Esthetics in Reno, Nevada. See every service with its price and time, and book online.',
  alternates: { canonical: '/services' },
};
export default function Services() {
  return (
    <>
      <div className="wrap page-head"><h1>Services and prices</h1><p>Every service with its price and time. Add what you&rsquo;d like, then choose a time.</p></div>
      <ServiceSections />
      <Visit />
    </>
  );
}
