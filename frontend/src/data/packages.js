/* ─── Single source of truth for all WYNx registration packages ─── */

export const PHYSICAL_PACKAGES = [
  {
    id: 'standard-speaker',
    mode: 'physical',
    badge: '',
    name: 'WYNx Physical Speaker Registration',
    price: 899,
    features: [
      'Physical Speaker Registration',
      'Abstract Talk Publication in Peercite International Journal of Women Leadership & Mental Health',
      'On-site networking access',
      'Certificate of presentation',
    ],
  },
  {
    id: 'deal-a-1night',
    mode: 'physical',
    badge: 'POPULAR',
    name: 'WYNx Award-Winning Talk + 1 Night accommodation',
    price: 999,
    features: [
      'WYNx Award-Winning Talk',
      'Media Coverage Live Interview',
      '1 Night Hotel accommodation at venue',
      'Abstract Talk Publication in Peercite International Journal of Women Leadership & Mental Health',
      'Certificate of keynote presentation',
    ],
  },
  {
    id: 'deal-b-3nights',
    mode: 'physical',
    badge: 'BEST VALUE',
    name: 'Physical Keynote Speaker Registration + 2 Nights accommodation',
    price: 1099,
    features: [
      'Physical Keynote Speaker Registration',
      'Media Coverage Live Interview',
      '2 Nights Hotel Accommodation at venue',
      'Abstract Talk Publication in Peercite International Journal of Women Leadership & Mental Health',
      'Conference materials and full certification',
    ],
  },
  {
    id: 'delegate-pass',
    mode: 'physical',
    badge: '',
    name: 'Tour Trip (Photography Shoot)',
    price: 499,
    features: [
      'WYNx Tour Trip access',
      'On-site event photographer',
      'Professional photo shoot',
      'Digital photo delivery',
    ],
  },
  {
    id: 'attendee-registration',
    mode: 'physical',
    badge: '',
    name: 'Attendee Registration',
    price: 399,
    features: [
      'Attendee pass for all physical keynotes and panels',
      'Full networking access and conference handbook',
      'Lunch and refreshments included',
    ],
  },
];

export const VIRTUAL_PACKAGES = [
  {
    id: 'virtual-speaker',
    mode: 'virtual',
    badge: '',
    name: 'Virtual Speaker Registration',
    price: 399,
    features: [
      'WYNx Virtual Online Speaker Registration',
      'Abstract Talk Publication in Peercite International Journal of Women Leadership & Mental Health',
    ],
  },
  {
    id: 'virtual-keynote',
    mode: 'virtual',
    badge: '',
    name: 'Keynote Virtual Award Winning Talk Registration',
    price: 499,
    features: [
      'Award-Winning Keynote Virtual Talk',
      'Magazine Cover Story',
      'Abstract Talk Publication in Peercite International Journal of Women Leadership & Mental Health',
    ],
  },
  {
    id: 'virtual-attendee',
    mode: 'virtual',
    badge: '',
    name: 'Virtual Attendee Registration',
    price: 299,
    features: [
      'Virtual attendee pass for all online keynotes and panels',
      'Interactive Q&A and digital networking access',
      'Digital conference handbook and participation certificate',
    ],
  },
];

export const ALL_PACKAGES = [...PHYSICAL_PACKAGES, ...VIRTUAL_PACKAGES];

export const ACCOMPANYING_PERSON_PRICE = 399;
export const EXTRA_NIGHT_PRICE = 199;
