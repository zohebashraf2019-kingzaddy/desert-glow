import type { Metadata } from 'next';
import { Suspense } from 'react';
import { BookingPortal } from '@/components/BookingPortal';
export const metadata: Metadata = { title: 'Book an appointment', description: 'Choose your facial, lash or brow services and request an appointment time with Susana at Desert Glow Esthetics in Reno, Nevada.', alternates: { canonical: '/book' } };
export default function Page() {
  return <Suspense><BookingPortal /></Suspense>;
}
