/**
 * Partner / trusted-by marquee on the homepage.
 *
 * PLACEHOLDER CONTENT — these are neutral demo tiles, not real client
 * relationships. Replace `name` with approved partner/client names and
 * (optionally) point `logo` at an image in `public/partners/` once real
 * assets exist. Entries never render as external links.
 */
export type Partner = {
  id: string;
  name: string;
  /** Optional logo path, e.g. "/partners/acme.svg". Falls back to the name. */
  logo?: string;
};

export const partners: Partner[] = [
  { id: 'partner-01', name: 'Partner 01' },
  { id: 'partner-02', name: 'Partner 02' },
  { id: 'partner-03', name: 'Partner 03' },
  { id: 'partner-04', name: 'Partner 04' },
  { id: 'partner-05', name: 'Partner 05' },
  { id: 'partner-06', name: 'Partner 06' },
  { id: 'partner-07', name: 'Partner 07' },
  { id: 'partner-08', name: 'Partner 08' },
];

export const partnersDemoNote =
  'Sample partner tiles. Approved client and partner logos will replace these.';
