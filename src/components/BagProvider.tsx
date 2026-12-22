'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { addItem, lines, removeItem, totals, type Item } from '@/lib/booking';
import { serviceById } from '@/data/services';

type Bag = {
  items: Item[];
  ready: boolean;
  notice: string;
  total: { price: number; minutes: number };
  add: (item: Item) => void;
  remove: (id: string) => void;
  clear: () => void;
  hush: () => void;
};
const Ctx = createContext<Bag | null>(null);
const KEY = 'desert-glow-services';

export function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || '[]') as Item[];
      if (Array.isArray(saved)) setItems(lines(saved).map((l) => ({ id: l.service.id, option: l.option.id })));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {}
  }, [items, ready]);

  const say = useCallback((text: string) => {
    setNotice(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNotice(''), 5000);
  }, []);

  const hush = useCallback(() => setNotice(''), []);

  const value = useMemo<Bag>(() => ({
    items, ready, notice, total: totals(items),
    add(item) {
      const r = addItem(items, item);
      setItems(r.items);
      const name = serviceById(item.id)?.name;
      say(r.removed.length ? `Added ${name}. It replaces ${r.removed.join(' and ')}, which can't be booked in the same visit.` : `Added ${name}.`);
    },
    remove(id) {
      const next = removeItem(items, id);
      setItems(next);
      const extra = next.length < items.length - 1 ? ' The dermaplane add-on needs a facial, so it was removed too.' : '';
      say(`Removed ${serviceById(id)?.name}.${extra}`);
    },
    clear() { setItems([]); },
    hush,
  }), [items, ready, notice, say, hush]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export function useBag() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useBag needs BagProvider');
  return c;
}
