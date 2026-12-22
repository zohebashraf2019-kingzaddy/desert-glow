// Contact form rules shared by the browser and the server.
export const topics = ['Services and prices', 'Which service is right for me', 'An appointment I have', 'Aftercare', 'Something else'];
export type Question = { name: string; email: string; phone: string; topic: string; message: string };

export function questionErrors(q: Question) {
  const e: Partial<Record<keyof Question, string>> = {};
  if (q.name.trim().length < 2) e.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(q.email.trim())) e.email = 'Enter an email address, like name@example.com.';
  if (q.phone.trim() && q.phone.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '').length !== 10) e.phone = 'Enter a 10-digit phone number, or leave this blank.';
  if (q.message.trim().length < 5) e.message = 'Write your question so Susana can answer it.';
  return e;
}
export const questionText = (q: Question) =>
  [`Question about: ${q.topic}`, '', q.message.trim(), '', `Name: ${q.name.trim()}`, `Email: ${q.email.trim()}`, ...(q.phone.trim() ? [`Phone: ${q.phone.trim()}`] : [])].join('\n');
