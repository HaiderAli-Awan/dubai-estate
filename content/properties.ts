import type { Property, Testimonial } from '@/lib/types';

// ──────────────────────────────────────────────────────────────
// Local content store.
// This is the ONLY file you replace/remove when migrating to a CMS.
// Replace these exports with fetch calls inside a new adapter in
// lib/cms.ts — the rest of the app never imports this file directly.
// ──────────────────────────────────────────────────────────────

const U = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const agents = {
  layla: {
    name: 'Layla Al Hashimi',
    title: 'Senior Sales Director',
    phone: '+971 4 555 0192',
    email: 'layla@marasi-estates.ae',
    image: U('1573496359142-b8d87734a5a2', 400),
  },
  omar: {
    name: 'Omar Khaled',
    title: 'Leasing Consultant',
    phone: '+971 4 555 0177',
    email: 'omar@marasi-estates.ae',
    image: U('1507003211169-0a1dd7228f2d', 400),
  },
  sara: {
    name: 'Sara Mansour',
    title: 'Investment Partner',
    phone: '+971 4 555 0143',
    email: 'sara@marasi-estates.ae',
    image: U('1494790108377-be9c29b29330', 400),
  },
} as const;

export const properties: Property[] = [
  {
    slug: 'palm-jumeirah-signature-villa',
    title: 'Signature Beachfront Villa',
    location: 'Palm Jumeirah',
    city: 'Dubai',
    purpose: 'sale',
    type: 'villa',
    price: 28500000,
    bedrooms: 5,
    bathrooms: 6,
    area: 7200,
    excerpt:
      'A frond-tip villa with private beach access, infinity pool and uninterrupted Arabian Gulf views.',
    description: [
      'Positioned on the prestigious frond tip of Palm Jumeirah, this signature residence pairs an architect-led interior with a private stretch of white-sand beach.',
      'Floor-to-ceiling glazing dissolves the boundary between the double-height living space and the horizon pool, while a rooftop majlis captures the Dubai Marina skyline at dusk.',
      'Fully smart-home enabled with concealed climate control, a private cinema, and staff quarters with independent access.',
    ],
    features: [
      'Private beach access',
      'Infinity pool',
      'Smart-home system',
      'Private cinema',
      'Rooftop majlis',
      '4-car garage',
    ],
    images: [U('1613490493576-7fde63acd811'), U('1512917774080-9991f1c4c750'), U('1600596542815-ffad4c1539a9')],
    featured: true,
    publishedAt: '2025-05-02',
    agent: agents.layla,
  },
  {
    slug: 'downtown-burj-vista-apartment',
    title: 'Burj Vista Sky Residence',
    location: 'Downtown Dubai',
    city: 'Dubai',
    purpose: 'sale',
    type: 'apartment',
    price: 6200000,
    bedrooms: 3,
    bathrooms: 4,
    area: 2100,
    excerpt:
      'High-floor apartment framing the Burj Khalifa and Dubai Fountain through a wall of glass.',
    description: [
      'A corner residence on a coveted high floor, oriented to capture both the Burj Khalifa and the choreographed Dubai Fountain.',
      'The open kitchen is finished in book-matched stone and Gaggenau appliances, opening onto a wide entertaining terrace.',
      'Residents enjoy direct podium access to Dubai Mall and a five-star concierge.',
    ],
    features: [
      'Burj Khalifa view',
      'Italian kitchen',
      'Floor-to-ceiling glass',
      'Concierge service',
      'Temperature-controlled pool',
    ],
    images: [U('1545324418-cc1a3fa10c00'), U('1502672260266-1c1ef2d93688'), U('1560448204-e02f11c3d0e2')],
    featured: true,
    publishedAt: '2025-04-18',
    agent: agents.layla,
  },
  {
    slug: 'emirates-hills-mansion-rent',
    title: 'Emirates Hills Garden Mansion',
    location: 'Emirates Hills',
    city: 'Dubai',
    purpose: 'rent',
    type: 'villa',
    price: 1850000,
    priceUnit: '/ year',
    bedrooms: 6,
    bathrooms: 7,
    area: 12000,
    excerpt:
      'A landscaped mansion overlooking the Montgomerie golf course, available fully furnished.',
    description: [
      'Set behind private gates in the Beverly Hills of Dubai, this mansion overlooks manicured fairways and a private lake.',
      'Interiors balance classical proportions with contemporary comfort: a grand entrance gallery, formal and family living rooms, and a chef’s kitchen.',
      'Leased fully furnished with landscaping and pool maintenance included.',
    ],
    features: [
      'Golf course frontage',
      'Fully furnished',
      'Landscaped gardens',
      'Maid & driver quarters',
      'Private gym',
    ],
    images: [U('1600585154340-be6161a56a0c'), U('1600607687939-ce8a6c25118c'), U('1600566753086-00f18fb6b3ea')],
    featured: true,
    publishedAt: '2025-05-10',
    agent: agents.omar,
  },
  {
    slug: 'dubai-marina-loft-rent',
    title: 'Marina Promenade Loft',
    location: 'Dubai Marina',
    city: 'Dubai',
    purpose: 'rent',
    type: 'apartment',
    price: 220000,
    priceUnit: '/ year',
    bedrooms: 2,
    bathrooms: 2,
    area: 1350,
    excerpt:
      'A bright duplex loft steps from the Marina Walk, cafés and the tram.',
    description: [
      'A double-height loft on the Marina Promenade, walking distance to the beach, the tram and the best of the Marina’s dining.',
      'The mezzanine principal suite overlooks the living space below, with a private balcony facing the yachts.',
      'Ideal for professionals seeking a walkable, connected lifestyle.',
    ],
    features: ['Marina view', 'Duplex layout', 'Balcony', 'Shared pool & gym', 'Covered parking'],
    images: [U('1502005229762-cf1b2da7c5d6'), U('1493809842364-78817add7ffb'), U('1484154218962-a197022b5858')],
    publishedAt: '2025-03-29',
    agent: agents.omar,
  },
  {
    slug: 'jumeirah-family-home-sale',
    title: 'Jumeirah Coastal Family Home',
    location: 'Jumeirah 1',
    city: 'Dubai',
    purpose: 'sale',
    type: 'home',
    price: 9800000,
    bedrooms: 4,
    bathrooms: 5,
    area: 5400,
    excerpt:
      'A renovated low-rise family home moments from the beach and international schools.',
    description: [
      'A characterful Jumeirah home, fully renovated, on a generous corner plot lined with mature palms.',
      'A flexible ground floor flows to a shaded terrace and pool, while the upper level holds four en-suite bedrooms.',
      'Walking distance to the beach, Box Park and several leading schools.',
    ],
    features: ['Corner plot', 'Private pool', 'Renovated', 'Close to schools', 'Mature garden'],
    images: [U('1568605114967-8130f3a36994'), U('1576941089067-2de3c901e126'), U('1600210492493-0946911123ea')],
    featured: true,
    publishedAt: '2025-04-05',
    agent: agents.sara,
  },
  {
    slug: 'business-bay-partnership-tower',
    title: 'Business Bay Co-Investment Floor',
    location: 'Business Bay',
    city: 'Dubai',
    purpose: 'partnership',
    type: 'apartment',
    price: 14500000,
    bedrooms: 0,
    bathrooms: 0,
    area: 9800,
    excerpt:
      'A full residential floor offered as a fractional co-investment opportunity with managed yield.',
    description: [
      'An entire serviced-residence floor in a landmark Business Bay tower, structured for fractional co-investment.',
      'Partners share in a professionally managed short-stay rental pool with transparent, audited quarterly distributions.',
      'A turn-key way to gain exposure to Dubai’s hospitality-grade rental market without operational burden.',
    ],
    features: [
      'Fractional ownership',
      'Managed rental pool',
      'Audited distributions',
      'Canal views',
      'Hotel-grade amenities',
    ],
    images: [U('1486406146926-c627a92ad1ab'), U('1497366216548-37526070297c'), U('1431576901776-e539bd916ba2')],
    featured: false,
    publishedAt: '2025-05-15',
    agent: agents.sara,
  },
  {
    slug: 'arabian-ranches-villa-sale',
    title: 'Arabian Ranches II Family Villa',
    location: 'Arabian Ranches',
    city: 'Dubai',
    purpose: 'sale',
    type: 'villa',
    price: 7300000,
    bedrooms: 4,
    bathrooms: 4,
    area: 4100,
    excerpt:
      'A community villa backing onto landscaped parkland, ideal for growing families.',
    description: [
      'A bright, contemporary villa in a sought-after Arabian Ranches II cluster, backing directly onto a green corridor.',
      'Open-plan living spills onto a private garden with a pool, and the community offers pools, schools and a retail plaza.',
      'A practical, low-maintenance family home with excellent resale fundamentals.',
    ],
    features: ['Park backing', 'Private pool', 'Family community', 'Maid room', 'Two-car garage'],
    images: [U('1583608205776-bfd35f0d9f83'), U('1564013799919-ab600027ffc6'), U('1605276374104-dee2a0ed3cd6')],
    publishedAt: '2025-02-21',
    agent: agents.layla,
  },
  {
    slug: 'jvc-starter-apartment-rent',
    title: 'JVC Smart Studio Plus',
    location: 'Jumeirah Village Circle',
    city: 'Dubai',
    purpose: 'rent',
    type: 'apartment',
    price: 78000,
    priceUnit: '/ year',
    bedrooms: 1,
    bathrooms: 1,
    area: 720,
    excerpt:
      'An efficient, smart-enabled one-bedroom — a strong first move into Dubai living.',
    description: [
      'A well-planned one-bedroom in a modern JVC building, with smart lighting and climate control included.',
      'Floor-to-ceiling windows, a fitted European kitchen and a generous balcony make the most of the footprint.',
      'Excellent value with quick access to Al Khail Road and the new metro corridor.',
    ],
    features: ['Smart-enabled', 'Balcony', 'Fitted kitchen', 'Pool & gym', 'Allocated parking'],
    images: [U('1502672023488-70e25813eb80'), U('1522708323590-d24dbb6b0267'), U('1556912173-3bb406ef7e77')],
    publishedAt: '2025-03-12',
    agent: agents.omar,
  },
  {
    slug: 'dubai-hills-mansion-partnership',
    title: 'Dubai Hills Development Stake',
    location: 'Dubai Hills Estate',
    city: 'Dubai',
    purpose: 'partnership',
    type: 'villa',
    price: 22000000,
    bedrooms: 0,
    bathrooms: 0,
    area: 15000,
    excerpt:
      'A development-stage partnership on two adjoining plots with a planned twin-villa scheme.',
    description: [
      'Two adjoining plots in Dubai Hills Estate offered as an equity partnership for a planned twin-villa development.',
      'Marasi Estates manages design, contractor selection and sales, with partners sharing development profit on exit.',
      'Architectural concepts and a feasibility model are available to qualified partners under NDA.',
    ],
    features: [
      'Equity partnership',
      'Managed development',
      'Twin-villa scheme',
      'Feasibility model',
      'Profit-share on exit',
    ],
    images: [U('1600047509807-ba8f99d2cdde'), U('1600573472550-8090b5e0745e'), U('1600566752355-35792bedcfea')],
    publishedAt: '2025-05-20',
    agent: agents.sara,
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      'Marasi handled our Palm Jumeirah purchase end to end. The discretion and market insight were unmatched.',
    name: 'A. Renaud',
    role: 'Private buyer, France',
  },
  {
    quote:
      'The co-investment structure was transparent and the quarterly distributions arrived exactly as modelled.',
    name: 'H. Al Suwaidi',
    role: 'Investment partner, UAE',
  },
  {
    quote:
      'They leased our Emirates Hills mansion within two weeks at full asking. Genuinely the best agency we have used.',
    name: 'M. Petrov',
    role: 'Landlord, Dubai',
  },
];
