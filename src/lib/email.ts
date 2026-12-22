import { business } from '@/data/business';

/** Emails the studio through Resend. Returns false when email isn't set up yet or the send fails. */
export async function emailStudio(m: { subject: string; text: string; replyTo: string }): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.BOOKING_FROM_EMAIL;
  if (!key || !from) return false;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({ from, to: [process.env.BOOKING_TO_EMAIL || business.email], reply_to: m.replyTo, subject: m.subject.replace(/[\r\n]+/g, ' '), text: m.text }),
    });
    if (!res.ok) throw new Error(`Resend answered ${res.status}`);
    return true;
  } catch (e) {
    console.error('Studio email failed:', e);
    return false;
  }
}
