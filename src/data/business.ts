// Business details in one place. Change them here and every page updates.
export const business = {
  name: 'Desert Glow Esthetics',
  owner: 'Susana Angel',
  phone: '(530) 307-2791',
  phoneHref: '+15303072791',
  email: 'desertglow.esthetics@gmail.com',
  street: '300 S Wells Ave, Suite 8, Room 8',
  city: 'Reno, NV 89502',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=300+S+Wells+Ave+Ste+8+Rm+8+Reno+NV+89502',
  mapEmbed: 'https://www.google.com/maps?q=300+S+Wells+Ave+Ste+8,+Reno,+NV+89502&z=15&output=embed',
  google: 'https://www.google.com/search?kgmid=/g/11xrlhmtg9',
  square: 'https://desertglow-esthetics.square.site/s/appointments',
  instagram: 'https://www.instagram.com/desertglow_esthetics/',
  tiktok: 'https://www.tiktok.com/@desertglow_esthetics',
  facebook: 'https://www.facebook.com/profile.php?id=61572370087142',
  linktree: 'https://linktr.ee/desertglow_esthetics',
  stardust: 'https://www.instagram.com/stardustreno/',
};

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

// Minutes after midnight, Reno time. Index 0 is Sunday. null means closed.
export const hours: (null | [number, number])[] = [
  null,
  null,
  [600, 1140],
  [600, 1140],
  [600, 1140],
  [600, 1110],
  [540, 900],
];

export const bookingRules = {
  slotEvery: 30, // minutes between offered start times
  minNotice: 120, // minutes of notice needed for a same-day request
  daysAhead: 60, // how far ahead clients can book
  closedDates: ['2026-12-25', '2027-01-01'], // extra days off, YYYY-MM-DD
};
