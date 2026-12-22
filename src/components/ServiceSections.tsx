'use client';
import Image, { type StaticImageData } from 'next/image';
import { useEffect, useState } from 'react';
import { categories, services, type CategoryId } from '@/data/services';
import facial from '@/images/facial-glow.jpg';
import lash from '@/images/lash-freckles.jpg';
import fill from '@/images/lash-wand.jpg';
import lift from '@/images/lash-green-1.jpg';
import brow from '@/images/brow-closeup.jpg';
import bundle from '@/images/facial-profile.jpg';
import { ServiceRow } from './ServiceRow';

const FIRST = 4;
const pics: Partial<Record<CategoryId, [StaticImageData, string]>> = {
  bundles: [bundle, 'Client with bright skin, lashes and shaped brows in profile'],
  facials: [facial, 'Client resting with dewy skin after a facial'],
  lashes: [lash, 'Full lash extensions on a hazel eye'],
  fills: [fill, 'Finished lash set beside a lash wand'],
  lifts: [lift, 'Curled lashes on a green eye'],
  brows: [brow, 'Freshly shaped and tinted brow'],
};
const notes: Partial<Record<CategoryId, string>> = {
  fills: 'Regular fills keep your set full. Pick the fill that matches your set and how long it has been.',
};

export function ServiceSections() {
  const [filter, setFilter] = useState<CategoryId | 'all'>('all');
  const [open, setOpen] = useState<string[]>([]);
  useEffect(() => {
    const read = () => {
      const id = location.hash.slice(1);
      if (categories.some((c) => c.id === id)) setFilter(id as CategoryId);
    };
    read();
    addEventListener('hashchange', read);
    return () => removeEventListener('hashchange', read);
  }, []);
  const choose = (id: CategoryId | 'all') => {
    setFilter(id);
    history.replaceState(history.state, '', id === 'all' ? location.pathname : `#${id}`);
  };
  return (
    <div className="wrap">
      <div className="tabs sticky" role="group" aria-label="Filter services">
        {[{ id: 'all' as const, name: 'All services' }, ...categories].map((c) => (
          <button key={c.id} aria-pressed={filter === c.id} onClick={() => choose(c.id)}>{c.name}</button>
        ))}
      </div>
      {categories.filter((c) => filter === 'all' || c.id === filter).map((c) => {
        const list = services.filter((s) => s.category === c.id);
        const isOpen = open.includes(c.id);
        const pic = pics[c.id];
        return (
          <section key={c.id} className={`category ${pic ? '' : 'plain'}`} aria-labelledby={`h-${c.id}`}>
            <div className="category-side">
              <h2 id={`h-${c.id}`}>{c.name}</h2>
              {notes[c.id] && <p>{notes[c.id]}</p>}
              {pic && <Image src={pic[0]} alt={pic[1]} sizes="(max-width: 900px) 90vw, 320px" />}
            </div>
            <div>
              <ul className="rows" id={`list-${c.id}`}>{list.slice(0, isOpen ? undefined : FIRST).map((s) => <ServiceRow key={s.id} service={s} />)}</ul>
              {list.length > FIRST && (
                <button className="btn ghost wide" aria-expanded={isOpen} aria-controls={`list-${c.id}`} onClick={() => setOpen(isOpen ? open.filter((x) => x !== c.id) : [...open, c.id])}>
                  {isOpen ? 'Show fewer' : `Show the other ${list.length - FIRST}`}
                </button>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
