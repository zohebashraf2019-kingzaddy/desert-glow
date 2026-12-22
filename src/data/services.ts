// The full service menu. Prices and times match the Square booking site (checked December 22, 2026).
export type CategoryId = 'bundles' | 'facials' | 'lashes' | 'fills' | 'lifts' | 'brows' | 'waxing' | 'addons';
export type Option = { id: string; label: string; price: number; minutes: number };
export type Service = {
  id: string;
  name: string;
  category: CategoryId;
  description?: string;
  options: Option[];
  /** Two services that share a group can't be in the same appointment. */
  groups?: string[];
  featured?: boolean;
};

const one = (price: number, minutes: number): Option[] => [{ id: 'standard', label: '', price, minutes }];
const facial: Option[] = [
  { id: 'regular', label: 'Regular', price: 80, minutes: 60 },
  { id: 'advanced', label: 'Advanced', price: 100, minutes: 90 },
];

export const categories: { id: CategoryId; name: string }[] = [
  { id: 'bundles', name: 'Holiday bundles' },
  { id: 'facials', name: 'Facials' },
  { id: 'lashes', name: 'Lash sets' },
  { id: 'fills', name: 'Lash fills' },
  { id: 'lifts', name: 'Lash lifts' },
  { id: 'brows', name: 'Brows' },
  { id: 'waxing', name: 'Waxing' },
  { id: 'addons', name: 'Add-ons' },
];

export const services: Service[] = [
  { id: 'glow-bundle', name: 'The Glow Bundle', category: 'bundles', groups: ['facial', 'derma'], options: one(90, 90),
    description: 'A 90-minute customized facial with a dermaplane, for a fresh, smooth, radiant complexion.' },
  { id: 'lash-brow-bundle', name: 'The Lash & Brow Bundle', category: 'bundles', groups: ['lash', 'brow'], options: one(120, 90),
    description: 'A lash lift and brow lamination together. The low-maintenance beauty routine.' },

  { id: 'glow-ritual', name: 'The Glow Ritual signature facial', category: 'facials', groups: ['facial'], options: facial,
    description: 'Fully customized to what your skin needs, with hydration always guaranteed. Restores balance and brings out your natural glow.' },
  { id: 'bare-sands', name: 'Bare Sands Glow dermaplane', category: 'facials', groups: ['facial', 'derma'], options: facial, featured: true,
    description: 'A gentle dermaplane that removes peach fuzz and dull surface skin while delivering deep hydration.' },
  { id: 'desert-refinement', name: 'Desert Refinement microdermabrasion', category: 'facials', groups: ['facial'], options: facial,
    description: 'Non-invasive exfoliation that lifts away dead skin cells to improve texture, tone and radiance.' },
  { id: 'desert-refresh', name: 'Desert Refresh express facial', category: 'facials', groups: ['facial'], options: one(70, 45),
    description: 'For all skin types, first-time facial clients, teens, and anyone who wants healthy skin without the time of a full facial.' },

  { id: 'angel-set', name: 'Angel Set', category: 'lashes', groups: ['lash'], options: one(115, 120), featured: true,
    description: 'A soft, lightweight classic set with a delicate, wispy finish. Natural fullness and subtle definition.' },
  { id: 'wet-set', name: 'Wet Set', category: 'lashes', groups: ['lash'], options: one(145, 150), featured: true,
    description: 'Sleek and textured, with defined spikes that look like freshly coated mascara. Bold but lightweight.' },
  { id: 'volume-set', name: 'Volume Set', category: 'lashes', groups: ['lash'], options: one(155, 150), featured: true,
    description: 'Fuller and fluffier. Lightweight handmade fans on each natural lash add depth and density for a glamorous look.' },

  { id: 'angel-fill-2', name: '2 Week Angel Fill', category: 'fills', groups: ['lash'], options: one(55, 60) },
  { id: 'angel-fill-3', name: '3 Week Angel Fill', category: 'fills', groups: ['lash'], options: one(70, 75) },
  { id: 'wet-fill-2', name: '2 Week Wet Set Fill', category: 'fills', groups: ['lash'], options: one(65, 90) },
  { id: 'wet-fill-3', name: '3 Week Wet Set Fill', category: 'fills', groups: ['lash'], options: one(80, 105) },
  { id: 'volume-fill-2', name: '2 Week Volume Fill', category: 'fills', groups: ['lash'], options: one(70, 90) },
  { id: 'volume-fill-3', name: '3 Week Volume Fill', category: 'fills', groups: ['lash'], options: one(85, 105) },
  { id: 'mini-fill', name: 'Mini Fill', category: 'fills', groups: ['lash'], options: one(45, 45), description: 'A touch-up between full fills.' },
  { id: 'lash-removal', name: 'Lash Removal', category: 'fills', options: one(30, 30) },

  { id: 'lash-lift', name: 'Lash Lift', category: 'lifts', groups: ['lash'], options: one(60, 60),
    description: 'Curls your own lashes and holds the curl. Lasts about 6 to 8 weeks.' },
  { id: 'lash-lift-tint', name: 'Lash Lift + Tint', category: 'lifts', groups: ['lash', 'lash-tint'], options: one(75, 60) },
  { id: 'lash-tint', name: 'Lash Tint', category: 'lifts', groups: ['lash-tint'], options: one(15, 10),
    description: 'Darkens natural lashes for a bolder look. Pairs with a Lash Lift.' },

  { id: 'signature-brows', name: 'Signature Brows lamination', category: 'brows', groups: ['brow', 'brow-color'],
    options: [ { id: 'tint', label: 'With tint', price: 75, minutes: 60 }, { id: 'stain', label: 'With stain', price: 85, minutes: 75 } ],
    description: 'The full brow package: lamination, brow mapping, waxing and color, designed around your natural features.' },
  { id: 'brow-wax-tint', name: 'Brow Wax + Sculpting + Tint', category: 'brows', groups: ['brow', 'brow-color'],
    options: [ { id: 'tint', label: 'With tint', price: 35, minutes: 45 }, { id: 'stain', label: 'With stain', price: 45, minutes: 60 } ],
    description: 'Brow wax with professional brow mapping, then color, for balanced and sculpted brows.' },
  { id: 'brow-wax', name: 'Brow Wax + Sculpting', category: 'brows', groups: ['brow'], options: one(25, 60),
    description: 'Brow wax with professional brow mapping for balanced, sculpted brows.' },
  { id: 'brow-tint', name: 'Brow Tint', category: 'brows', groups: ['brow-color'],
    options: [ { id: 'tint', label: 'Tint', price: 15, minutes: 15 }, { id: 'stain', label: 'Stain', price: 20, minutes: 30 } ] },

  { id: 'lip-wax', name: 'Lip Wax', category: 'waxing', options: one(12, 15) },
  { id: 'chin-wax', name: 'Chin Wax', category: 'waxing', options: one(12, 15) },

  { id: 'dermaplane', name: 'Dermaplane add-on', category: 'addons', options: one(20, 15), description: 'Only available with a facial.' },
  { id: 'eye-treatment', name: 'Eye Treatment', category: 'addons', options: one(15, 15) },
];

export const serviceById = (id: string) => services.find((s) => s.id === id);
