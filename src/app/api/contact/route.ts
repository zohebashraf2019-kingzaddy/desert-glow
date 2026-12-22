import { questionErrors, questionText, topics, type Question } from '@/lib/contact';
import { emailStudio } from '@/lib/email';

export async function POST(req: Request) {
  let q: Question & { website?: string };
  try {
    const raw = await req.text();
    if (raw.length > 8000) return Response.json({ error: 'Your message is too long. Shorten it and try again.' }, { status: 413 });
    q = JSON.parse(raw);
  } catch {
    return Response.json({ error: 'The message could not be read. Refresh the page and try again.' }, { status: 400 });
  }
  if (!q || ![q.name, q.email, q.phone, q.topic, q.message].every((v) => typeof v === 'string') || !topics.includes(q.topic) || Object.keys(questionErrors(q)).length)
    return Response.json({ error: 'Check the form and try again.' }, { status: 400 });
  if (q.website) return Response.json({ status: 'sent' }); // filled only by bots
  const sent = await emailStudio({ subject: `Website question from ${q.name.trim().slice(0, 80)}`, text: questionText(q), replyTo: q.email.trim() });
  return Response.json({ status: sent ? 'sent' : 'manual' });
}
