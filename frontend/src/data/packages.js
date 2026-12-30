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
      'Access to all conference sessions',
      'Coffee breaks during the conference',
      'Handbook & Conference Kit',
      'Lunch during the conference',
      'Certificate of Participation',
      'Excellent networking opportunities',
      'B2B networking opportunities',
      'Profile promotion on our website and social media platforms, including YouTube',
    ],
  },
  {
    id: 'exhibitor',
    mode: 'physical',
    badge: '',
    name: 'Exhibitor Registration',
    price: 1899,
    features: [
      'Standard presentation slot + Exhibitor Booth space',
      'Logo and company profile featured on conference media',
      '2 representative passes included',
      'Access to sponsor VIP networking sessions',
      "Inclusion of your company's Flyer/Logo in the conference bags",
      'Exclusive online promotion on all our social Networking Sites for one year',
      'Brand briefing at the opening and closing ceremonies',
      'Exhibition Booth of approximately 3*3 Sq.m',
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
    name: 'Virtual Delegate',
    price: 299,
    features: [
      'Access to all conference sessions',
      'Certificate of Participation',
      'Excellent networking opportunities',
      'B2B networking opportunities',
      'Profile promotion on our website and social media platforms, including YouTube',
    ],
  },
];

export const ALL_PACKAGES = [...PHYSICAL_PACKAGES, ...VIRTUAL_PACKAGES];

export const ACCOMPANYING_PERSON_PRICE = 399;
export const EXTRA_NIGHT_PRICE = 199;
