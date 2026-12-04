/**
 * Animated stat counters (homepage band + about page).
 *
 * PLACEHOLDER VALUES — the bracketed numbers are intentionally fake so no
 * invented figure is ever published as fact. Replace `value` with the real
 * figure as a plain number (e.g. `120`) once the owner confirms it; the
 * counter animates only when `value` is numeric.
 */
export type Stat = {
  id: string;
  /** Numeric value to count up to, or a placeholder string like "[00]+". */
  value: number | string;
  /** Suffix rendered after the number (e.g. "+", "%"). */
  suffix?: string;
  label: string;
};

export const stats: Stat[] = [
  { id: 'projects', value: '[00]+', label: 'Projects Completed' },
  { id: 'clients', value: '[00]+', label: 'Happy Clients' },
  { id: 'industries', value: '[00]+', label: 'Industries Served' },
  { id: 'support', value: '[00]', label: 'Client Support Rating', suffix: '/5' },
];

export const statsDemoNote =
  'Sample figures. Confirmed business numbers will replace these.';
