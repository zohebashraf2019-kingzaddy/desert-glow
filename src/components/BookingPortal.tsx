'use client';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { bookingRules, business as b } from '@/data/business';
import { serviceById } from '@/data/services';
import { addDays, clock, detailErrors, duration, lineName, lines, longDate, money, renoNow, requestText, slots, totals, weekday, type Booking, type Details } from '@/lib/booking';
import { useBag } from './BagProvider';
import { ServiceMenu } from './ServiceMenu';

const steps = [
  { id: 'services', name: 'Services' },
  { id: 'time', name: 'Date and time' },
  { id: 'details', name: 'Your details' },
  { id: 'checkout', name: 'Checkout' },
] as const;
type Step = (typeof steps)[number]['id'];
const blank: Details = { name: '', phone: '', email: '', visit: 'first', notes: '', agree: false };

export function BookingPortal() {
  const { items, ready, total, add, remove, clear, hush } = useBag();
  const wanted = useSearchParams().get('add');
  const [step, setStep] = useState<Step>('services');
  const [date, setDate] = useState('');
  const [time, setTime] = useState<number | null>(null);
  const [details, setDetails] = useState<Details>(blank);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState<{ status: 'sent' | 'manual'; ref: string; booking: Booking } | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const added = useRef(false);

  // The step lives in the address (#time, #details) so the browser's back button works.
  useEffect(() => {
    const read = () => {
      const id = location.hash.slice(1) || 'services';
      if (steps.some((s) => s.id === id)) { setStep(id as Step); setError(''); }
    };
    read();
    addEventListener('hashchange', read);
    return () => removeEventListener('hashchange', read);
  }, []);
  const go = useCallback((id: Step) => { moved.current = true; hush(); location.hash = id; }, [hush]);

  useEffect(() => {
    if (!ready || !wanted || added.current) return;
    added.current = true;
    const s = serviceById(wanted);
    if (s && !items.some((i) => i.id === s.id)) add({ id: s.id, option: s.options[0].id });
    history.replaceState(history.state, '', `/book${location.hash}`);
  }, [ready, wanted, items, add]);

  const timeOk = time !== null && !!date && slots(date, total.minutes).includes(time);
  const detailsOk = !Object.keys(detailErrors(details)).length;
  const reach = !items.length ? 0 : !timeOk ? 1 : !detailsOk ? 2 : 3;
  const index = Math.min(steps.findIndex((s) => s.id === step), reach);
  const current = steps[index].id;

  // Removing or changing services can make the chosen time too short.
  useEffect(() => { if (ready && time !== null && !timeOk) setTime(null); }, [ready, time, timeOk]);
  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    scrollTo({ top: 0 });
  }, [current, done]);

  async function send() {
    if (sending || time === null) return;
    setSending(true); setError('');
    const booking: Booking = { items, date, time, details };
    try {
      const trap = (document.getElementById('website') as HTMLInputElement | null)?.value ?? '';
      const res = await fetch('/api/book', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...booking, website: trap }) });
      const data = await res.json();
      if (!res.ok) { if (data.step === 'time') { setTime(null); go('time'); } setError(data.error || 'The request was not sent. Try again.'); return; }
      moved.current = true;
      setDone({ status: data.status, ref: data.ref, booking });
      clear(); setDate(''); setTime(null);
      history.replaceState(history.state, '', '/book');
    } catch {
      setError(`The request was not sent because the connection dropped. Try again, or call or text ${b.phone}.`);
    } finally { setSending(false); }
  }

  if (!ready) return <div className="wrap page-head"><h1>Book an appointment</h1><p>Loading your services.</p></div>;
  if (done) return <Finished status={done.status} code={done.ref} booking={done.booking} heading={heading} again={() => { setDone(null); setStep('services'); setDetails({ ...details, notes: '', agree: false }); }} />;

  return (
    <div className="wrap booking">
      <div className="booking-main">
        <h1 ref={heading} tabIndex={-1}>{['Choose your services', 'Choose a date and time', 'Your details', 'Check and send'][index]}</h1>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.id} className={i < index ? 'done' : ''}>
              <button disabled={i > reach} aria-current={i === index ? 'step' : undefined} onClick={() => go(s.id)}>{s.name}</button>
            </li>
          ))}
        </ol>
        {error && <p className="alert" role="alert">{error}</p>}

        {current === 'services' && <ServiceMenu start="all" />}
        {current === 'time' && <TimeStep minutes={total.minutes} date={date} time={time} setDate={(d) => { setDate(d); setTime(null); }} setTime={setTime} next={() => go('details')} />}
        {current === 'details' && <DetailsStep value={details} save={setDetails} next={() => go('checkout')} />}
        {current === 'checkout' && (
          <div className="checkout">
            <dl>
              <div><dt>When</dt><dd>{longDate(date)}, {clock(time!)} to {clock(time! + total.minutes)}</dd><button className="link" onClick={() => go('time')}>Change<span className="sr"> date and time</span></button></div>
              <div><dt>Services</dt><dd><ul>{lines(items).map((l) => <li key={l.service.id}><span>{lineName(l)}</span><span>{money(l.option.price)}</span></li>)}<li className="sum"><span>Total</span><span>{money(total.price)}</span></li></ul></dd><button className="link" onClick={() => go('services')}>Change<span className="sr"> services</span></button></div>
              <div><dt>You</dt><dd>{details.name}<br />{details.phone}<br />{details.email}{details.notes && <><br />{details.notes}</>}</dd><button className="link" onClick={() => go('details')}>Change<span className="sr"> your details</span></button></div>
              <div><dt>Payment</dt><dd>Pay at the studio. No card is needed on this website.</dd></div>
              <div><dt>If plans change</dt><dd>Give at least 24 hours&rsquo; notice. Same-day cancellations and no-shows are charged 50% of the service price.</dd></div>
            </dl>
            <input id="website" name="website" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button className="btn glow big" onClick={send} disabled={sending}>{sending ? 'Sending request' : 'Request appointment'}</button>
            <p className="small">This is a request. Your time is booked once Susana confirms it.</p>
          </div>
        )}
      </div>

      <aside className="summary" aria-label="Your appointment">
        <Sunrise at={index} />
        <div className="summary-body">
          <h2>Your appointment</h2>
          {items.length ? (
            <ul>{lines(items).map((l) => (
              <li key={l.service.id}><span>{lineName(l)}<small>{duration(l.option.minutes)}</small></span><span>{money(l.option.price)}<button className="link" onClick={() => remove(l.service.id)}>Remove<span className="sr"> {l.service.name}</span></button></span></li>
            ))}</ul>
          ) : <p>Add a service to start.</p>}
          {timeOk && <p className="when">{longDate(date)}<br />{clock(time!)} to {clock(time! + total.minutes)}</p>}
          {items.length > 0 && <p className="sum"><span>Total, {duration(total.minutes)}</span><strong>{money(total.price)}</strong></p>}
          {current === 'services' && <button className="btn glow wide" disabled={!items.length} onClick={() => go('time')}>Choose a time</button>}
          <p className="small">Prefer to see live openings? <a href={b.square} target="_blank" rel="noopener">Book on Square</a></p>
        </div>
      </aside>
    </div>
  );
}

/** The logo's sun climbs over the hills as the booking moves along. */
function Sunrise({ at }: { at: number }) {
  return (
    <svg className="sunrise" viewBox="0 0 400 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F3C1A6" /><stop offset="1" stopColor="#FFE3C2" /></linearGradient>
        <radialGradient id="halo"><stop offset="0" stopColor="#FFF3DC" /><stop offset=".45" stopColor="#FFC98A" stopOpacity=".75" /><stop offset="1" stopColor="#FFC98A" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="400" height="170" fill="url(#sky)" />
      <g className="sunrise-sun" style={{ transform: `translateY(${[128, 98, 72, 50][at]}px)` }}><circle cx="205" cy="0" r="105" fill="url(#halo)" /><circle cx="205" cy="0" r="36" fill="#F08A6B" /></g>
      <path fill="#A65D63" d="M0 122C40 116 62 92 92 90C140 88 170 122 214 120C268 116 300 82 340 86C366 88 384 102 400 110V171H0Z" />
      <path fill="none" stroke="#F3C6A5" strokeWidth="1.6" d="M0 122C40 116 62 92 92 90C140 88 170 122 214 120C268 116 300 82 340 86C366 88 384 102 400 110M92 90C84 108 112 108 128 122C138 132 128 140 122 148M340 86C346 104 318 108 304 118C296 126 312 132 322 140" />
      <path fill="#7A3540" d="M0 146C70 128 130 134 200 146C270 158 330 142 400 134V171H0Z" />
    </svg>
  );
}

function TimeStep({ minutes, date, time, setDate, setTime, next }: { minutes: number; date: string; time: number | null; setDate: (d: string) => void; setTime: (t: number) => void; next: () => void }) {
  const today = renoNow().date;
  const last = addDays(today, bookingRules.daysAhead);
  const [month, setMonth] = useState((date || today).slice(0, 7));
  const first = `${month}-01`;
  const count = new Date(Date.UTC(+month.slice(0, 4), +month.slice(5), 0)).getUTCDate();
  const shift = (n: number) => setMonth(new Date(Date.UTC(+month.slice(0, 4), +month.slice(5) - 1 + n, 1)).toISOString().slice(0, 7));
  const title = new Date(`${first}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const open = date ? slots(date, minutes) : [];
  const parts = [['Morning', open.filter((t) => t < 720)], ['Afternoon', open.filter((t) => t >= 720 && t < 1020)], ['Evening', open.filter((t) => t >= 1020)]] as const;
  return (
    <div className="when-grid">
      <div className="calendar">
        <div className="cal-head">
          <button onClick={() => shift(-1)} disabled={month <= today.slice(0, 7)} aria-label="Previous month">&lsaquo;</button>
          <h2 aria-live="polite">{title}</h2>
          <button onClick={() => shift(1)} disabled={month >= last.slice(0, 7)} aria-label="Next month">&rsaquo;</button>
        </div>
        <div className="cal-grid" role="group" aria-label={title}>
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => <span key={d} aria-hidden="true">{d}</span>)}
          {Array.from({ length: count }, (_, i) => {
            const day = addDays(first, i);
            const free = slots(day, minutes).length > 0;
            return (
              <button key={day} style={i ? undefined : { gridColumnStart: weekday(first) + 1 }} disabled={!free} aria-pressed={day === date}
                aria-label={`${longDate(day)}${free ? '' : ', not available'}`} onClick={() => setDate(day)}>{i + 1}</button>
            );
          })}
        </div>
        <p className="small">The studio is open Tuesday to Saturday. Times are Reno time.</p>
      </div>
      <div className="times" aria-live="polite">
        {date && open.length ? (
          <>
            <h2>{longDate(date)}</h2>
            {parts.map(([name, list]) => list.length > 0 && (
              <div key={name}><h3>{name}</h3><div className="slots">{list.map((t) => <button key={t} aria-pressed={t === time} onClick={() => setTime(t)}>{clock(t)}</button>)}</div></div>
            ))}
            <button className="btn glow wide" disabled={time === null} onClick={next}>Continue to your details</button>
          </>
        ) : (
          <p>{slots(date, minutes).length === 0 && minutes > 540 ? 'These services are longer than one day at the studio. Remove a service to see times.' : `Choose a day to see start times with room for ${duration(minutes)}.`}</p>
        )}
      </div>
    </div>
  );
}

function DetailsStep({ value, save, next }: { value: Details; save: (d: Details) => void; next: () => void }) {
  const [tried, setTried] = useState(false);
  const errors = tried ? detailErrors(value) : {};
  const set = (k: keyof Details, v: string | boolean) => save({ ...value, [k]: v });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    const bad = Object.keys(detailErrors(value))[0];
    if (bad) document.getElementById(bad)?.focus(); else next();
  };
  const field = (k: 'name' | 'phone' | 'email', label: string, type: string, auto: string) => (
    <div className="field">
      <label htmlFor={k}>{label}</label>
      <input id={k} name={k} type={type} autoComplete={auto} maxLength={120} value={value[k]} onChange={(e) => set(k, e.target.value)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-e` : undefined} />
      {errors[k] && <p id={`${k}-e`} className="err">{errors[k]}</p>}
    </div>
  );
  return (
    <form className="details" onSubmit={submit} noValidate>
      {field('name', 'Full name', 'text', 'name')}
      <div className="two">{field('phone', 'Mobile phone', 'tel', 'tel')}{field('email', 'Email', 'email', 'email')}</div>
      <fieldset className="options"><legend>Have you visited Susana before?</legend>
        {[['first', 'This is my first visit'], ['returning', 'Yes, I’m a returning client']].map(([v, l]) => (
          <label key={v}><input type="radio" name="visit" checked={value.visit === v} onChange={() => set('visit', v)} /><span>{l}</span></label>
        ))}
      </fieldset>
      <div className="field">
        <label htmlFor="notes">Anything Susana should know? <span>Optional</span></label>
        <textarea id="notes" rows={4} maxLength={1000} value={value.notes} onChange={(e) => set('notes', e.target.value)} aria-describedby="notes-h" />
        <p id="notes-h" className="small">Allergies, sensitive skin, or the lash look you have in mind.</p>
      </div>
      <div className="field">
        <label className="check"><input id="agree" type="checkbox" checked={value.agree} onChange={(e) => set('agree', e.target.checked)} aria-invalid={!!errors.agree} aria-describedby={errors.agree ? 'agree-e' : undefined} />
          <span>I agree to the <Link href="/care#policies" target="_blank">appointment policies</Link>, including 24 hours&rsquo; notice to cancel or reschedule.</span></label>
        {errors.agree && <p id="agree-e" className="err">{errors.agree}</p>}
      </div>
      <button className="btn glow big">Continue to checkout</button>
    </form>
  );
}

function Finished({ status, code, booking, heading, again }: { status: 'sent' | 'manual'; code: string; booking: Booking; heading: React.RefObject<HTMLHeadingElement | null>; again: () => void }) {
  const [copied, setCopied] = useState('');
  const text = requestText(booking, code);
  const body = encodeURIComponent(text);
  const sent = status === 'sent';
  const t = totals(booking.items);
  return (
    <div className="wrap finished">
      <Sunrise at={3} />
      <h1 ref={heading} tabIndex={-1}>{sent ? 'Your request is on its way' : 'One last step: send it to Susana'}</h1>
      <p className="lead">{sent
        ? `Susana will check her schedule and contact you to confirm. Your reference is ${code}.`
        : 'Your request is written and ready. Send it by text or email so Susana receives it and can confirm your time.'}</p>
      {!sent && (
        <div className="actions">
          <a className="btn glow" href={`sms:${b.phoneHref}?&body=${body}`}>Send by text</a>
          <a className="btn" href={`mailto:${b.email}?subject=${encodeURIComponent(`Appointment request ${code}`)}&body=${body}`}>Send by email</a>
          <button className="btn ghost" onClick={() => navigator.clipboard.writeText(text).then(() => setCopied('Copied'), () => setCopied('Select the text below to copy it'))}>{copied || 'Copy the request'}</button>
        </div>
      )}
      <pre className="receipt">{text}</pre>
      <p>{t.minutes >= 60 ? 'Plan for' : 'This takes about'} {duration(t.minutes)}. <Link href="/care#before">See how to prepare for your visit</Link>.</p>
      <div className="actions"><button className="btn ghost" onClick={again}>Book another appointment</button><Link className="btn ghost" href="/">Back to the home page</Link></div>
    </div>
  );
}
