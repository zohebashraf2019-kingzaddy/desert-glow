import { detailErrors, longDate, requestText, slots, totals, validItems, type Booking } from '@/lib/booking';
import { emailStudio } from '@/lib/email';

// Checks the request again on the server, then emails it to the studio.
// A database and the admin portal can be connected here later.
export async function POST(req: Request) {
  let body: Booking & { website?: string };
  try {
    const raw = await req.text();
    if (raw.length > 8000) return Response.json({ error: 'That request is too long. Shorten your notes and try again.' }, { status: 413 });
    body = JSON.parse(raw);
  } catch {
    return Response.json({ error: 'The booking details could not be read. Refresh the page and try again.' }, { status: 400 });
  }
  const d = body?.details;
  const wellFormed =
    Array.isArray(body?.items) && body.items.every((i) => typeof i?.id === 'string' && typeof i?.option === 'string') &&
    typeof body.date === 'string' && typeof body.time === 'number' && d && typeof d === 'object' &&
    [d.name, d.phone, d.email, d.visit, d.notes].every((v) => typeof v === 'string');
  if (!wellFormed || !validItems(body.items)) return Response.json({ error: 'Choose your services again and resend the request.' }, { status: 400 });
  if (Object.keys(detailErrors(d)).length) return Response.json({ error: 'Check your contact details and try again.' }, { status: 400 });
  if (!slots(body.date, totals(body.items).minutes).includes(body.time))
    return Response.json({ error: 'That time is no longer available. Choose another time.', step: 'time' }, { status: 409 });

  const ref = `DG-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;
  if (body.website) return Response.json({ status: 'sent', ref }); // filled only by bots

  const sent = await emailStudio({
    subject: `Appointment request: ${d.name.trim().slice(0, 80)}, ${longDate(body.date)}`,
    text: requestText(body, ref),
    replyTo: d.email.trim(),
  });
  return Response.json({ status: sent ? 'sent' : 'manual', ref });
}
