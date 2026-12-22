'use client';
import { useEffect, useState } from 'react';
import { bookingRules, hours } from '@/data/business';
import { addDays, clock, renoNow, weekday } from '@/lib/booking';

const names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const useNow = () => {
  const [now, set] = useState<{ date: string; minutes: number } | null>(null);
  useEffect(() => {
    set(renoNow());
    const t = setInterval(() => set(renoNow()), 60000);
    return () => clearInterval(t);
  }, []);
  return now;
};

export function Hours() {
  const now = useNow();
  const today = now ? weekday(now.date) : -1;
  return (
    <table className="hours"><tbody>
      {[1, 2, 3, 4, 5, 6, 0].map((d) => {
        const h = hours[d];
        return <tr key={d} className={d === today ? 'today' : ''}><th scope="row">{names[d]}</th><td>{h ? `${clock(h[0])} to ${clock(h[1])}` : 'Closed'}</td></tr>;
      })}
    </tbody></table>
  );
}

const openOn = (date: string) => (bookingRules.closedDates.includes(date) ? null : hours[weekday(date)]);

export function OpenStatus() {
  const now = useNow();
  if (!now) return <>Tuesday to Saturday, by appointment</>;
  const h = openOn(now.date);
  if (h && now.minutes >= h[0] && now.minutes < h[1]) return <>Open today until {clock(h[1])}</>;
  if (h && now.minutes < h[0]) return <>Opens today at {clock(h[0])}</>;
  for (let i = 1; i < 14; i++) {
    const date = addDays(now.date, i), next = openOn(date);
    if (next) return <>Closed now, opens {i === 1 ? 'tomorrow' : names[weekday(date)]} at {clock(next[0])}</>;
  }
  return <>By appointment</>;
}
