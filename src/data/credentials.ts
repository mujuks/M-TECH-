import { ShieldCheck, Award, BadgeCheck, type LucideIcon } from 'lucide-react';

/**
 * Trust & standards badges (homepage credentials band).
 *
 * PLACEHOLDER STRUCTURE — descriptions are generic until the owner supplies
 * real certificates. Leave `certificateUrl` empty to render the action as a
 * disabled "coming soon" control (no dead links).
 */
export type Credential = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  /** Real certificate URL once available; empty string hides the live link. */
  certificateUrl: string;
};

export const credentials: Credential[] = [
  {
    id: 'data-protection',
    title: 'Data Protection Compliance',
    description:
      'Committed to secure and ethical handling of customer and business information.',
    icon: ShieldCheck,
    certificateUrl: '',
  },
  {
    id: 'quality-management',
    title: 'Quality Management',
    description:
      'Processes focused on consistent delivery, review, and customer satisfaction.',
    icon: Award,
    certificateUrl: '',
  },
  {
    id: 'professional-standards',
    title: 'Professional ICT Standards',
    description:
      'Delivery practices aligned with recognised ICT service and project standards.',
    icon: BadgeCheck,
    certificateUrl: '',
  },
];

export const credentialsDemoNote =
  'Trust badges are illustrative. Certificates can be linked once supplied.';
