'use client';
import { useState } from 'react';
import type { Service } from '@/data/services';
import { blocked, duration, money } from '@/lib/booking';
import { useBag } from './BagProvider';

export function ServiceRow({ service: s }: { service: Service }) {
  const { items, add, remove } = useBag();
  const chosen = items.find((i) => i.id === s.id);
  const [pick, setPick] = useState(s.options[0].id);
  const option = s.options.find((o) => o.id === (chosen?.option ?? pick))!;
  const why = blocked(s.id, items);
  return (
    <li className={`row ${chosen ? 'chosen' : ''}`} data-service={s.id}>
      <div className="row-text">
        <h3>{s.name}</h3>
        {s.description && <p>{s.description}</p>}
        {s.options.length > 1 && (
          <fieldset className="options">
            <legend className="sr">{s.name} options</legend>
            {s.options.map((o) => (
              <label key={o.id}>
                <input type="radio" name={`opt-${s.id}`} value={o.id} checked={option.id === o.id}
                  onChange={() => { setPick(o.id); if (chosen) add({ id: s.id, option: o.id }); }} />
                <span>{o.label}, {duration(o.minutes)}, {money(o.price)}</span>
              </label>
            ))}
          </fieldset>
        )}
      </div>
      <div className="row-buy">
        <p><strong>{money(option.price)}</strong><span>{duration(option.minutes)}</span></p>
        {chosen
          ? <button className="btn ghost" onClick={() => remove(s.id)}>Remove<span className="sr"> {s.name}</span></button>
          : <button className="btn" disabled={!!why} onClick={() => add({ id: s.id, option: option.id })}>Add<span className="sr"> {s.name}</span></button>}
        {why && !chosen && <small>{why}</small>}
      </div>
    </li>
  );
}
