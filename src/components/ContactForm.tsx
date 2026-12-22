'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { business as b } from '@/data/business';
import { questionErrors, questionText, topics, type Question } from '@/lib/contact';

const blank: Question = { name: '', email: '', phone: '', topic: topics[0], message: '' };

export function ContactForm() {
  const [q, setQ] = useState(blank);
  const [tried, setTried] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState<'sent' | 'manual' | null>(null);
  const result = useRef<HTMLHeadingElement>(null);
  const trap = useRef<HTMLInputElement>(null);
  const errors = tried ? questionErrors(q) : {};
  const set = (k: keyof Question, v: string) => setQ({ ...q, [k]: v });
  useEffect(() => { if (done) result.current?.focus(); }, [done]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setTried(true);
    const bad = Object.keys(questionErrors(q))[0];
    if (bad) { document.getElementById(`q-${bad}`)?.focus(); return; }
    if (sending) return;
    setSending(true); setError('');
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...q, website: trap.current?.value ?? '' }) });
      const data = await res.json();
      if (res.ok) setDone(data.status); else setError(data.error || 'Your question was not sent. Try again.');
    } catch {
      setError(`Your question was not sent because the connection dropped. Try again, or call or text ${b.phone}.`);
    } finally { setSending(false); }
  }

  if (done) {
    const body = encodeURIComponent(questionText(q));
    return (
      <div className="answer">
        <h2 ref={result} tabIndex={-1}>{done === 'sent' ? 'Your question is on its way' : 'One last step: send it to Susana'}</h2>
        <p>{done === 'sent' ? `Susana will reply to ${q.email.trim()}.` : 'Your message is written and ready. Send it by text or email so Susana receives it.'}</p>
        {done === 'manual' && (
          <div className="actions">
            <a className="btn glow" href={`sms:${b.phoneHref}?&body=${body}`}>Send by text</a>
            <a className="btn" href={`mailto:${b.email}?subject=${encodeURIComponent('Website question')}&body=${body}`}>Send by email</a>
          </div>
        )}
        <p className="receipt">{questionText(q)}</p>
        <button className="btn ghost" onClick={() => { setDone(null); setTried(false); setQ({ ...q, message: '' }); }}>Ask another question</button>
      </div>
    );
  }

  const field = (k: 'name' | 'email' | 'phone', label: string, type: string, auto: string, optional = false) => (
    <div className="field">
      <label htmlFor={`q-${k}`}>{label}{optional && <span> Optional</span>}</label>
      <input id={`q-${k}`} name={k} type={type} autoComplete={auto} maxLength={120} value={q[k]} onChange={(e) => set(k, e.target.value)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `q-${k}-e` : undefined} />
      {errors[k] && <p id={`q-${k}-e`} className="err">{errors[k]}</p>}
    </div>
  );
  return (
    <form className="details" onSubmit={submit} noValidate>
      <h2>Ask Susana a question</h2>
      {error && <p className="alert" role="alert">{error}</p>}
      {field('name', 'Name', 'text', 'name')}
      <div className="two">{field('email', 'Email', 'email', 'email')}{field('phone', 'Phone', 'tel', 'tel', true)}</div>
      <div className="field">
        <label htmlFor="q-topic">What is it about?</label>
        <select id="q-topic" name="topic" value={q.topic} onChange={(e) => set('topic', e.target.value)}>{topics.map((t) => <option key={t}>{t}</option>)}</select>
      </div>
      <div className="field">
        <label htmlFor="q-message">Your question</label>
        <textarea id="q-message" name="message" rows={6} maxLength={2000} value={q.message} onChange={(e) => set('message', e.target.value)} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'q-message-e' : undefined} />
        {errors.message && <p id="q-message-e" className="err">{errors.message}</p>}
      </div>
      <input ref={trap} name="website" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn glow big" disabled={sending}>{sending ? 'Sending question' : 'Send question'}</button>
    </form>
  );
}
