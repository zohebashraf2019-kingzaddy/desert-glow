import type { Metadata } from 'next';
import { Hours, OpenStatus } from '@/components/Hours';
import { Visit } from '@/components/Visit';
import { business as b } from '@/data/business';
export const metadata: Metadata = { title: 'Contact and hours', description: 'Desert Glow Esthetics is at 300 S Wells Ave, Suite 8, Room 8 in Reno, Nevada. See hours, get directions, call, text or email.', alternates: { canonical: '/contact' } };
export default function Page() {
  return (
    <>
      <div className="wrap page-head"><h1>Contact and hours</h1><p><OpenStatus />. Appointments are required.</p></div>
      <section className="wrap contact">
        <div>
          <h2>Get in touch</h2>
          <div className="actions stack">
            <a className="btn" href={`sms:${b.phoneHref}`}>Text {b.phone}</a>
            <a className="btn ghost" href={`tel:${b.phoneHref}`}>Call {b.phone}</a>
            <a className="btn ghost" href={`mailto:${b.email}`}>Email the studio</a>
          </div>
          <p>{b.email}</p>
          <p><a href={b.instagram} target="_blank" rel="noopener">Instagram</a>, <a href={b.tiktok} target="_blank" rel="noopener">TikTok</a> and <a href={b.facebook} target="_blank" rel="noopener">Facebook</a></p>
        </div>
        <div><h2>Hours</h2><Hours /></div>
        <div>
          <h2>Find the studio</h2>
          <address>{b.street}<br />{b.city}</address>
          <p>The studio is inside a shared beauty suite building. Look for Suite 8, then Room 8.</p>
          <a className="btn ghost" href={b.directions} target="_blank" rel="noopener">Get directions</a>
        </div>
        <iframe title="Map showing 300 S Wells Ave in Reno" src={b.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
      <Visit />
    </>
  );
}
