import type { Metadata, Viewport } from 'next';
import '@fontsource/rakkas/latin-400.css';
import '@fontsource/barlow/latin-400.css';
import '@fontsource/barlow/latin-500.css';
import '@fontsource/barlow/latin-600.css';
import './globals.css';
import { BagBar } from '@/components/BagBar';
import { BagProvider } from '@/components/BagProvider';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { business as b, siteUrl } from '@/data/business';

const description = 'Personalized facials, lash extensions, lash lifts, brow lamination and waxing in Reno, Nevada with licensed esthetician Susana Angel. See prices and book your appointment.';
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Desert Glow Esthetics | Lash extensions and facials in Reno, NV', template: '%s | Desert Glow Esthetics, Reno NV' },
  description,
  openGraph: { type: 'website', siteName: b.name, title: 'Desert Glow Esthetics', description, images: [{ url: '/share.jpg', width: 1200, height: 630, alt: 'Desert Glow Esthetics, beauty and skincare in Reno' }] },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#F9DCC8' };

const schema = {
  '@context': 'https://schema.org', '@type': 'BeautySalon', name: b.name, url: siteUrl, image: `${siteUrl}/share.jpg`, telephone: b.phoneHref, email: b.email, priceRange: '$12-$155',
  founder: { '@type': 'Person', name: b.owner, jobTitle: 'Licensed Esthetician' },
  address: { '@type': 'PostalAddress', streetAddress: b.street, addressLocality: 'Reno', addressRegion: 'NV', postalCode: '89502', addressCountry: 'US' },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday'], opens: '10:00', closes: '19:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Friday', opens: '10:00', closes: '18:30' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '15:00' },
  ],
  sameAs: [b.instagram, b.tiktok, b.facebook],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <BagProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <BagBar />
        </BagProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </body>
    </html>
  );
}
