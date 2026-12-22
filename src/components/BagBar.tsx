'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useBag } from './BagProvider';
import { duration, money } from '@/lib/booking';

/** Bar at the bottom of the screen: a Book button on phones, plus the chosen services on every size. */
export function BagBar() {
  const { items, total, notice, ready } = useBag();
  const booking = usePathname().startsWith('/book');
  const n = items.length;
  // On phones the plain Book button waits until the one at the top of the page has scrolled away.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 600);
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  return (
    <>
      <p className={`notice ${notice ? 'show' : ''} ${booking ? 'low' : ''}`} role="status">{notice}</p>
      {!booking && ready && (
        <div className={`bagbar ${n ? 'full' : scrolled ? '' : 'away'}`}>
          {n > 0 && (
            <p><strong>{n} {n === 1 ? 'service' : 'services'}</strong><span>{money(total.price)}, {duration(total.minutes)}</span></p>
          )}
          <Link className="btn glow" href={n ? '/book#time' : '/book'}>{n ? 'Choose a time' : 'Book an appointment'}</Link>
        </div>
      )}
    </>
  );
}
