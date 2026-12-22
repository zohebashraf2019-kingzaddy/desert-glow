# Desert Glow Esthetics

Website and booking portal for Desert Glow Esthetics (Susana Angel, Reno NV). Next.js, ready for Vercel. Built by Nexora Digital.

## Run it

```
npm install
npm run dev
```

## Put it on Vercel

Import this repository in Vercel and deploy. No settings are needed for the first deploy.

## Turn on booking and contact emails

Until this is done, the booking portal and contact form ask the client to send the message to Susana by text or email. To have the site email it automatically:

1. Create an account at resend.com and verify the website's domain.
2. In Vercel, open Settings, then Environment Variables, and add the values listed in `.env.example`.
3. Redeploy, then send one test booking and one test question.

A booking is a request that Susana confirms. The site does not read her Square calendar, so it can't tell which times are already taken.

## Where to change things

| What | File |
| --- | --- |
| Services, prices, times | `src/data/services.ts` |
| Phone, address, links, hours, days off, booking rules | `src/data/business.ts` |
| Policies and aftercare | `src/data/care.ts` |
| About Susana (draft, needs her approval) | `src/app/about/page.tsx` |
| Gallery photos | `src/data/photos.ts` |
| Colors and layout | `src/app/globals.css` |
| Booking endpoint (connect a database or admin here) | `src/app/api/book/route.ts` |
