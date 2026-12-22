import type { Metadata } from 'next';
import { Gallery } from '@/components/Gallery';
import { Reels } from '@/components/Reels';
import { Visit } from '@/components/Visit';
export const metadata: Metadata = { title: 'Gallery', description: 'Lash extensions, brows and facials by Susana Angel at Desert Glow Esthetics in Reno, Nevada.', alternates: { canonical: '/gallery' } };
export default function Page() {
  return (
    <>
      <div className="wrap page-head"><h1>Gallery</h1><p>Lashes, brows and skin by Susana. Find a look you like and bring it to your appointment.</p></div>
      <div className="wrap"><Gallery /></div>
      <section className="wrap section"><div className="head"><h2>See it in action</h2></div><Reels /></section>
      <Visit />
    </>
  );
}
