import Image from 'next/image';
import Link from 'next/link';
import { Gallery } from '@/components/Gallery';
import { Hills } from '@/components/Hills';
import { OpenStatus } from '@/components/Hours';
import { Loop } from '@/components/Loop';
import { Reels } from '@/components/Reels';
import { ServiceMenu } from '@/components/ServiceMenu';
import { Visit } from '@/components/Visit';
import { business as b } from '@/data/business';
import portrait from '@/images/susana-tools.jpg';
import before from '@/images/ritual-before.jpg';
import after from '@/images/ritual-after.jpg';
import sorella from '@/images/sorella.jpg';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>Come unwind. Leave glowing.</h1>
          <p>Customized facials, lash extensions and brows in Reno, by licensed esthetician Susana Angel.</p>
          <div className="actions">
            <Link className="btn glow" href="/book">Book an appointment</Link>
            <Link className="btn ghost" href="/services">See services and prices</Link>
          </div>
        </div>
        <Loop name="hero" className="sun" label="A client relaxing with glowing skin during a facial" />
        <Hills />
      </section>

      <section className="facts" aria-label="At a glance">
        <p><strong><OpenStatus /></strong>Tuesday to Saturday, by appointment</p>
        <p><strong>300 S Wells Ave, Suite 8</strong><a href={b.directions} target="_blank" rel="noopener">Get directions</a></p>
        <p><strong>5.0 on Google</strong><a href={b.google} target="_blank" rel="noopener">Read the 8 reviews</a></p>
      </section>

      <section className="wrap section" id="services">
        <div className="head">
          <h2>Pick your glow</h2>
          <p>Add one service or a few, then choose a time that suits you.</p>
        </div>
        <ServiceMenu />
      </section>

      <section className="ritual">
        <div className="wrap ritual-grid">
          <div>
            <h2>The Glow Ritual</h2>
            <p>Susana&rsquo;s signature facial is built around your skin on the day, and it always includes hydration. These two photos are the same client, before and after.</p>
            <p className="price">$80 for 60 minutes, or $100 for 90 minutes</p>
            <Link className="btn" href="/book?add=glow-ritual">Book The Glow Ritual</Link>
          </div>
          <div className="pair">
            <figure><Image src={before} alt="Client before The Glow Ritual facial" sizes="(max-width: 800px) 45vw, 300px" /><figcaption>Before</figcaption></figure>
            <figure><Image src={after} alt="The same client after the facial, with visibly dewy skin" sizes="(max-width: 800px) 45vw, 300px" /><figcaption>After</figcaption></figure>
          </div>
        </div>
      </section>

      <section className="uv">
        <div className="wrap uv-grid">
          <Loop name="uv-loop" label="Lash extensions being placed one by one and set with a small light" />
          <div>
            <h2>Have you heard of UV lash extensions?</h2>
            <p>Each extension is placed by hand, then a small light sets the adhesive on the spot. That&rsquo;s the bright circle you see in the video.</p>
            <p>Choose a wispy Angel Set, a textured Wet Set or a full Volume Set, and bring a reference photo of the look you love.</p>
            <Link className="btn glow" href="/services#lashes">See lash sets</Link>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="head">
          <h2>Fresh from the studio</h2>
          <Link href="/gallery">See the full gallery</Link>
        </div>
        <Gallery limit={6} />
      </section>

      <section className="meet">
        <div className="wrap meet-grid">
          <div className="disc"><Image src={portrait} alt="Susana Angel smiling and holding her facial brush and tools" sizes="(max-width: 800px) 80vw, 460px" /></div>
          <div>
            <h2>Hi, I&rsquo;m Susana</h2>
            <p>I&rsquo;m a licensed esthetician here in Reno, and I specialize in lashes and facials.</p>
            <p>Whether you&rsquo;re here for a relaxing facial or a lash boost, I create a calming, personalized experience to help you feel confident and cared for.</p>
            <Link className="btn" href="/about">More about Susana</Link>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="head"><h2>See it in action</h2><p>Follow along on <a href={b.instagram} target="_blank" rel="noopener">Instagram</a> and <a href={b.tiktok} target="_blank" rel="noopener">TikTok</a>.</p></div>
        <Reels />
      </section>

      <section className="wrap sorella">
        <Image src={sorella} alt="Five Sorella Apothecary Tinted Lip Hydrators in shades from soft pink to berry" sizes="(max-width: 800px) 90vw, 380px" />
        <div>
          <h2>A little color to take home</h2>
          <p>Susana works with Sorella Apothecary skincare. Ask her about the Tinted Lip Hydrators at your next appointment.</p>
        </div>
      </section>

      <Visit />
    </>
  );
}
