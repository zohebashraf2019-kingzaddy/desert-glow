import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { Hours, OpenStatus } from '@/components/Hours';
import { Visit } from '@/components/Visit';
import { business as b } from '@/data/business';
export const metadata: Metadata = { title: 'Contact and hours', description: 'Ask Desert Glow Esthetics a question, or visit 300 S Wells Ave, Suite 8, Room 8 in Reno, Nevada. See hours, get directions, call, text or email.', alternates: { canonical: '/contact' } };
export default function Page() {
  return (
    <>
      <div className="wrap page-head"><h1>Contact us</h1><p><OpenStatus />. Appointments are required.</p></div>
      <section className="wrap contact">
        <div className="contact-form" id="question"><ContactForm /></div>
        <div className="contact-info">
          <div>
            <h2>Get in touch</h2>
            <div className="actions">
              <a className="btn ghost" href={`sms:${b.phoneHref}`}>Text</a>
              <a className="btn ghost" href={`tel:${b.phoneHref}`}>Call</a>
              <a className="btn ghost" href={`mailto:${b.email}`}>Email</a>
            </div>
            <p>{b.phone}<br />{b.email}</p>
            <p><a href={b.instagram} target="_blank" rel="noopener">Instagram</a>, <a href={b.tiktok} target="_blank" rel="noopener">TikTok</a> and <a href={b.facebook} target="_blank" rel="noopener">Facebook</a></p>
          </div>
          <div><h2>Hours</h2><Hours /></div>
          <div>
            <h2>Find the studio</h2>
            <address>{b.street}<br />{b.city}</address>
            <p>The studio is inside a shared beauty suite building. Look for Suite 8, then Room 8.</p>
            <p><a href={b.directions} target="_blank" rel="noopener">Get directions</a></p>
          </div>
        </div>
        <iframe title="Map showing 300 S Wells Ave in Reno" src={b.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
      <Visit />
    </>
  );
}
