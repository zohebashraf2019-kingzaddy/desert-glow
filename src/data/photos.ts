import type { StaticImageData } from 'next/image';
import browCloseup from '@/images/brow-closeup.jpg';
import browsLashes from '@/images/brows-lashes.jpg';
import facialGlow from '@/images/facial-glow.jpg';
import facialProfile from '@/images/facial-profile.jpg';
import facialRest from '@/images/facial-rest.jpg';
import lashBrowGreen from '@/images/lash-brow-green.jpg';
import lashFreckles from '@/images/lash-freckles.jpg';
import lashGreen1 from '@/images/lash-green-1.jpg';
import lashGreen2 from '@/images/lash-green-2.jpg';
import lashPink from '@/images/lash-pink.jpg';
import lashPurple from '@/images/lash-purple.jpg';
import lashVolume from '@/images/lash-volume.jpg';
import lashWand from '@/images/lash-wand.jpg';
import lashWispy from '@/images/lash-wispy.jpg';
import ritualAfter from '@/images/ritual-after.jpg';

export type Photo = { src: StaticImageData; alt: string; type: 'Lashes' | 'Brows' | 'Skin' };
export const photos: Photo[] = [
  { src: browsLashes, type: 'Brows', alt: 'Shaped brows with long dark lashes and glowing skin' },
  { src: lashFreckles, type: 'Lashes', alt: 'Full curled lash extensions on a hazel eye with freckled skin' },
  { src: facialGlow, type: 'Skin', alt: 'Client resting with eyes closed and dewy skin after a facial' },
  { src: lashPurple, type: 'Lashes', alt: 'Lash extensions with a pop of purple at the outer corner' },
  { src: browCloseup, type: 'Brows', alt: 'Freshly shaped and tinted brow above closed lashes' },
  { src: lashGreen2, type: 'Lashes', alt: 'Separated, spiky lash extensions on a green eye' },
  { src: facialProfile, type: 'Skin', alt: 'Side profile showing smooth, bright skin' },
  { src: lashWand, type: 'Lashes', alt: 'Finished lash set beside a glittery lash wand' },
  { src: lashBrowGreen, type: 'Brows', alt: 'Brushed-up brow with fluffy lashes on a green eye' },
  { src: lashVolume, type: 'Lashes', alt: 'Dense, dark lash set on a brown eye' },
  { src: facialRest, type: 'Skin', alt: 'Client relaxing on a pink towel with glowing cheeks' },
  { src: lashPink, type: 'Lashes', alt: 'Fluffy lash extensions with a pink accent' },
  { src: lashGreen1, type: 'Lashes', alt: 'Curled lashes on a green eye, seen close up' },
  { src: ritualAfter, type: 'Skin', alt: 'Radiant skin after The Glow Ritual signature facial' },
  { src: lashWispy, type: 'Lashes', alt: 'Lash extensions in progress, with the eye closed' },
];
