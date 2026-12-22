import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Reels } from '@/components/Reels';
import { Visit } from '@/components/Visit';
import { business as b } from '@/data/business';
import portrait from '@/images/susana-portrait.jpg';
import gloss from '@/images/susana-gloss.jpg';
export const metadata: Metadata = { title: 'About Susana Angel', description: 'Meet Susana Angel, a licensed esthetician in Reno, Nevada who specializes in lashes, facials and brows.', alternates: { canonical: '/about' } };

// DRAFT WORDING: written from Susana's Instagram, Facebook and Square profiles.
// Have Susana approve it before launch, then add her own story here.
export default function Page() {
  return (
    <>
      <section className="about wrap">
        <div className="disc big"><Image src={portrait} alt="Susana Angel in her studio, with desert prints on the wall" priority sizes="(max-width: 800px) 90vw, 520px" /></div>
        <div>
          <h1>Meet Susana Angel</h1>
          <p className="lead">Licensed esthetician in Reno, Nevada, specializing in lashes, facials and brows.</p>
          <p>I customize every facial, lash set and brow to the person in front of me. Whether you&rsquo;re here for a relaxing facial or a lash boost, I create a calming, personalized experience to help you feel confident and cared for.</p>
          <p>Come unwind, glow up, and feel like your best self.</p>
          <div className="actions"><Link className="btn glow" href="/book">Book with Susana</Link><a className="btn ghost" href={b.instagram} target="_blank" rel="noopener">Follow on Instagram</a></div>
        </div>
      </section>
      <section className="ritual">
        <div className="wrap about-more">
          <dl>
            <div><dt>Licensed in Nevada</dt><dd>More than two years of experience with skin, lashes and brows.</dd></div>
            <div><dt>Skincare she works with</dt><dd>Facials use Sorella Apothecary products, chosen for your skin.</dd></div>
            <div><dt>Find the studio</dt><dd>At <a href={b.stardust} target="_blank" rel="noopener">Stardust Reno</a>, {b.street}. New clients are welcome.</dd></div>
          </dl>
          <Image src={gloss} alt="Susana applying lip gloss in the studio mirror" sizes="(max-width: 800px) 90vw, 360px" />
          <Reels only="day-with-susana" />
        </div>
      </section>
      <Visit />
    </>
  );
}
