'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { nav } from '@/data/nav';
import { useBag } from './BagProvider';

export function Header() {
  const path = usePathname();
  const { items } = useBag();
  const [open, setOpen] = useState(false);
  const clicked = useRef(false);
  useEffect(() => {
    setOpen(false);
    // Pages opened from the header always start at the top.
    if (clicked.current) scrollTo({ top: 0, behavior: 'instant' });
    clicked.current = false;
  }, [path]);
  // On the home page the logo closes the menu, resets the service tabs and returns to the top.
  const goHome = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (path !== '/') { clicked.current = true; return; }
    e.preventDefault();
    setOpen(false);
    history.replaceState(history.state, '', '/');
    dispatchEvent(new Event('desert-glow:home'));
    scrollTo({ top: 0 });
  };
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [open]);
  return (
    <header className="header">
      <Link href="/" className="brand" aria-label="Desert Glow Esthetics home" onClick={goHome}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="" width={118} height={85} />
      </Link>
      <button className="menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="site-nav" className={open ? 'open' : ''} aria-label="Main">
        {nav.map(([href, label]) => (
          <Link key={href} href={href} aria-current={path === href ? 'page' : undefined} onClick={() => { setOpen(false); clicked.current = path !== href; }}>{label}</Link>
        ))}
      </nav>
      <Link href="/book" className="btn small">Book{items.length > 0 && <span className="count" aria-label={`, ${items.length} chosen`}>{items.length}</span>}</Link>
    </header>
  );
}
