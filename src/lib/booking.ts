// Booking rules shared by the browser and the server.
import { bookingRules, hours } from '@/data/business';
import { serviceById, type Option, type Service } from '@/data/services';

export type Item = { id: string; option: string };
export type Line = { service: Service; option: Option };

export const money = (n: number) => `$${n}`;
export function duration(min: number) {
  const h = Math.floor(min / 60), m = min % 60;
  return [h ? `${h} hr` : '', m ? `${m} min` : ''].filter(Boolean).join(' ') || '0 min';
}
export function clock(min: number) {
  const h = Math.floor(min / 60), m = min % 60;
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

export function lines(items: Item[]): Line[] {
  return items.flatMap((i) => {
    const service = serviceById(i.id);
    const option = service?.options.find((o) => o.id === i.option);
    return service && option ? [{ service, option }] : [];
  });
}
export const lineName = (l: Line) => (l.option.label ? `${l.service.name} (${l.option.label.toLowerCase()})` : l.service.name);
export const totals = (items: Item[]) =>
  lines(items).reduce((t, l) => ({ price: t.price + l.option.price, minutes: t.minutes + l.option.minutes }), { price: 0, minutes: 0 });

const groupsOf = (i: Item) => serviceById(i.id)?.groups ?? [];

/** Why a service can't be added right now, or null if it can. */
export function blocked(id: string, items: Item[]): string | null {
  if (id !== 'dermaplane') return null;
  if (!items.some((i) => groupsOf(i).includes('facial'))) return 'Add a facial first';
  if (items.some((i) => groupsOf(i).includes('derma'))) return 'Already part of your facial';
  return null;
}
const tidy = (items: Item[]) => items.filter((i) => !blocked(i.id, items));

/** Adds a service. Anything it can't be combined with is swapped out and returned in `removed`. */
export function addItem(items: Item[], next: Item): { items: Item[]; removed: string[] } {
  if (blocked(next.id, items)) return { items, removed: [] };
  const groups = groupsOf(next);
  const kept = items.filter((i) => i.id !== next.id && !groupsOf(i).some((g) => groups.includes(g)));
  const result = tidy([...kept, next]);
  const removed = items.filter((i) => i.id !== next.id && !result.some((r) => r.id === i.id)).map((i) => serviceById(i.id)!.name);
  return { items: result, removed };
}
export const removeItem = (items: Item[], id: string) => tidy(items.filter((i) => i.id !== id));

/** True when every line exists and the combination is allowed. */
export function validItems(items: Item[]) {
  if (!items.length || lines(items).length !== items.length) return false;
  // Add-ons depend on their facial, so check them last.
  const sorted = [...items].sort((x, y) => Number(x.id === 'dermaplane') - Number(y.id === 'dermaplane'));
  return sorted.reduce<Item[]>((acc, i) => addItem(acc, i).items, []).length === items.length;
}

// Dates are plain YYYY-MM-DD strings in Reno time, so a client in another time zone sees the studio's hours.
export function renoNow(at = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(at).map((x) => [x.type, x.value]),
  );
  return { date: `${p.year}-${p.month}-${p.day}`, minutes: Number(p.hour) * 60 + Number(p.minute) };
}
const utc = (date: string) => new Date(`${date}T12:00:00Z`);
export const weekday = (date: string) => utc(date).getUTCDay();
export const addDays = (date: string, n: number) => new Date(utc(date).getTime() + n * 86400000).toISOString().slice(0, 10);
export const longDate = (date: string) =>
  utc(date).toLocaleDateString('en-US', { timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

export function slots(date: string, minutes: number, now = renoNow()): number[] {
  const open = /^\d{4}-\d{2}-\d{2}$/.test(date) && !isNaN(utc(date).getTime()) ? hours[weekday(date)] : null;
  if (!open || minutes <= 0 || bookingRules.closedDates.includes(date)) return [];
  if (date < now.date || date > addDays(now.date, bookingRules.daysAhead)) return [];
  const out: number[] = [];
  for (let t = open[0]; t + minutes <= open[1]; t += bookingRules.slotEvery)
    if (date > now.date || t >= now.minutes + bookingRules.minNotice) out.push(t);
  return out;
}

export type Details = { name: string; phone: string; email: string; visit: string; notes: string; agree: boolean };
export function detailErrors(d: Details) {
  const e: Partial<Record<keyof Details, string>> = {};
  if (d.name.trim().length < 2) e.name = 'Enter your first and last name.';
  const digits = d.phone.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
  if (digits.length !== 10) e.phone = 'Enter a 10-digit phone number, like (775) 555-0123.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) e.email = 'Enter an email address, like name@example.com.';
  if (!d.agree) e.agree = 'Agree to the appointment policies to continue.';
  return e;
}

export type Booking = { items: Item[]; date: string; time: number; details: Details };
export function requestText(b: Booking, ref: string) {
  const t = totals(b.items);
  return [
    `Appointment request ${ref}`,
    '',
    `${longDate(b.date)} at ${clock(b.time)} (${duration(t.minutes)})`,
    ...lines(b.items).map((l) => `- ${lineName(l)}, ${money(l.option.price)}`),
    `Total: ${money(t.price)}, to pay at the studio`,
    '',
    `Name: ${b.details.name.trim()}`,
    `Phone: ${b.details.phone.trim()}`,
    `Email: ${b.details.email.trim()}`,
    `First visit: ${b.details.visit === 'returning' ? 'No' : 'Yes'}`,
    ...(b.details.notes.trim() ? [`Notes: ${b.details.notes.trim()}`] : []),
  ].join('\n');
}
