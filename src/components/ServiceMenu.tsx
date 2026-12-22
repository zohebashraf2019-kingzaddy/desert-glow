'use client';
import { useEffect, useState } from 'react';
import { categories, services, type CategoryId } from '@/data/services';
import { ServiceRow } from './ServiceRow';

const FIRST = 4;
type Tab = CategoryId | 'all' | 'popular';

/** Service list with category tabs. Shows four services, then the rest on request. */
export function ServiceMenu({ start = 'popular' }: { start?: 'popular' | 'all' }) {
  const [tab, setTab] = useState<Tab>(start);
  const [all, setAll] = useState(false);
  useEffect(() => {
    const reset = () => { setTab(start); setAll(false); };
    addEventListener('desert-glow:home', reset);
    return () => removeEventListener('desert-glow:home', reset);
  }, [start]);
  const tabs: { id: Tab; name: string }[] = [start === 'popular' ? { id: 'popular', name: 'Popular' } : { id: 'all', name: 'All services' }, ...categories];
  // "Popular" opens with the four on her Square home page, then continues into everything else.
  const list = tab === 'all' ? services
    : tab === 'popular' ? [...services.filter((s) => s.featured), ...services.filter((s) => !s.featured)]
    : services.filter((s) => s.category === tab);
  const shown = all ? list : list.slice(0, FIRST);
  const rest = list.length - shown.length;
  return (
    <div className="menu">
      <div className="tabs" role="group" aria-label="Filter services">
        {tabs.map((t) => (
          <button key={t.id} aria-pressed={tab === t.id} onClick={() => { setTab(t.id); setAll(false); }}>{t.name}</button>
        ))}
      </div>
      <ul className="rows" id="service-list">{shown.map((s) => <ServiceRow key={s.id} service={s} />)}</ul>
      {(rest > 0 || all) && list.length > FIRST && (
        <button className="btn ghost wide" aria-expanded={all} aria-controls="service-list" onClick={() => setAll(!all)}>
          {all ? 'Show fewer services' : `Show the other ${rest} services`}
        </button>
      )}
    </div>
  );
}
