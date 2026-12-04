/**
 * Featured success story shown above the testimonials carousel.
 *
 * SAMPLE CONTENT — replace with an approved client story before launch.
 * The demo note is rendered on the section so nothing reads as a real
 * endorsement until it is.
 */
export const successStory = {
  eyebrow: 'Success story',
  title: 'A restaurant website that started taking orders online',
  quote:
    'M-TECH rebuilt our restaurant website in under two weeks. Orders from the site doubled in the first month, and the team explained every step in plain language — from the first call to launch day.',
  name: 'Achieng Odhiambo',
  role: 'Owner, Riverside Bites',
  service: 'Website Development',
  metrics: [
    { id: 'timeline', value: '2 weeks', label: 'From brief to launch' },
    { id: 'orders', value: '2×', label: 'Online orders in month one' },
    { id: 'support', value: '24/7', label: 'Site taking orders' },
  ],
} as const;

export const successStoryDemoNote =
  'Sample success story. A real approved client case will replace this.';
