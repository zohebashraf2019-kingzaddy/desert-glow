import Link from 'next/link';
import { business as b } from '@/data/business';
import { nav } from '@/data/nav';
import { Hours } from './Hours';

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-light.svg" alt="Desert Glow Esthetics, beauty and skincare" width={230} height={165} loading="lazy" />
        <div>
          <h2>Visit</h2>
          <address>{b.street}<br />{b.city}</address>
          <a href={b.directions} target="_blank" rel="noopener">Get directions</a>
          <a href={`tel:${b.phoneHref}`}>{b.phone}</a>
          <a href={`mailto:${b.email}`}>{b.email}</a>
        </div>
        <div><h2>Hours</h2><Hours /></div>
        <div>
          <h2>Explore</h2>
          {nav.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}
          <a href={b.instagram} target="_blank" rel="noopener">Instagram</a>
          <a href={b.tiktok} target="_blank" rel="noopener">TikTok</a>
          <a href={b.facebook} target="_blank" rel="noopener">Facebook</a>
        </div>
      </div>
      <p className="wrap fine">© {new Date().getFullYear()} {b.name}. Website by <a href="https://www.nexoradigital.live" target="_blank" rel="noopener">Nexora Digital</a>.</p>
    </footer>
  );
}
