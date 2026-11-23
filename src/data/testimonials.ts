export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  /** Role or business the person represents. */
  role: string;
  /** M-TECH service the feedback relates to. */
  service: string;
  /** Rating out of 5 — rendered as stars on the card. */
  rating: number;
};

/**
 * SAMPLE testimonials only — used to demonstrate the layout.
 * Replace with real client feedback through this file (quote, name, role, service, rating).
 * Note shown on the site: "Sample testimonials. Real client reviews will replace these."
 */
export const testimonials: Testimonial[] = [
  {
    id: 'restaurant-website',
    quote:
      'M-TECH rebuilt our restaurant website in under two weeks. Orders from the site doubled in the first month and the team explained every step in plain language.',
    name: 'Achieng Odhiambo',
    role: 'Owner, Riverside Bites',
    service: 'Website Development',
    rating: 5,
  },
  {
    id: 'brand-identity',
    quote:
      'We needed a full brand refresh on a tight budget. The logo, colours and social templates all came out consistent and ready to use on day one.',
    name: 'Brian Kiprop',
    role: 'Founder, Kiprop Hardware',
    service: 'Branding',
    rating: 5,
  },
  {
    id: 'coding-class',
    quote:
      'I joined the coding class with zero experience. The sessions were practical, the trainers were patient, and I built my first portfolio site before the course ended.',
    name: 'Mercy Wanjiru',
    role: 'Student, Coding Class',
    service: 'Classes & Training',
    rating: 5,
  },
  {
    id: 'quote-to-pdf',
    quote:
      'Getting an instant quote and a proper PDF made budgeting painless. No back-and-forth emails — I had numbers I could take to my manager the same day.',
    name: 'Samuel Mutiso',
    role: 'Operations Lead, Apex Logistics',
    service: 'Instant Quote',
    rating: 4,
  },
  {
    id: 'social-campaign',
    quote:
      'Our promo posts finally look like they belong to one brand. Reach on the campaign went up and the adverts were delivered ahead of the launch date.',
    name: 'Faith Njeri',
    role: 'Marketing, Njeri Fashion',
    service: 'Business Promotions',
    rating: 5,
  },
  {
    id: 'support',
    quote:
      'What stood out was the support after launch. Small fixes and questions were answered quickly, which is rare and exactly what a small business needs.',
    name: 'Kevin Omondi',
    role: 'Director, Omondi Clinic',
    service: 'Reliable Support',
    rating: 5,
  },
];

export const testimonialsDemoNote =
  'Sample testimonials. Real client reviews will replace these.';
