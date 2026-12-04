/**
 * Blog posts — homepage "Latest news" teaser and the /blog routes read
 * from this file only. Add a new object to `posts` and it appears on both.
 *
 * SAMPLE POSTS — every entry ships with `demo: true`, which renders a
 * visible notice on the site. Flip `demo` to `false` (or remove it) once
 * the copy is real and approved.
 */
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date string, e.g. "2026-11-12". */
  date: string;
  author: string;
  tag: string;
  /** Rough read time shown on cards, e.g. "5 min read". */
  readingTime: string;
  /** Body paragraphs, rendered in order on the post page. */
  content: string[];
  /** True while the post is placeholder copy — drives the demo notice. */
  demo?: boolean;
};

export const posts: Post[] = [
  {
    slug: 'why-your-business-needs-a-professional-website',
    title: 'Why your business needs a professional website',
    excerpt:
      'A website is often the first impression a customer has of your business. Here is why a professional site still matters for Kenyan SMEs.',
    date: '2026-11-12',
    author: 'M-TECH Team',
    tag: 'Web',
    readingTime: '5 min read',
    demo: true,
    content: [
      'A website is often the first place a customer checks before they call, visit, or buy. When that first impression is slow, outdated, or hard to use on a phone, many people simply move on to the next option.',
      'A professional website does three things well: it explains what you offer, it builds trust with clear contact details and proof of work, and it gives you a place to send traffic from social media, search, and word of mouth.',
      'For small businesses, "professional" does not mean complicated. It means fast pages, readable text, mobile-friendly layouts, and a clear call to action on every important page.',
      'If your current site takes more than a few seconds to load, or you are still sending customers a PDF price list by chat, it may be time for a refresh. Start with the pages that earn you money: home, services, and contact.',
    ],
  },
  {
    slug: 'social-media-design-tips-that-convert',
    title: 'Social media design tips that actually convert',
    excerpt:
      'Pretty posts are not enough. These practical design tips help your graphics stop the scroll and drive real action.',
    date: '2026-10-28',
    author: 'M-TECH Team',
    tag: 'Design',
    readingTime: '4 min read',
    demo: true,
    content: [
      'The goal of a social media graphic is not to win a design award — it is to stop the scroll and earn the next action: a click, a share, a message, or a visit.',
      'Start with one message per post. If a viewer has to read three sentences to understand the offer, you have already lost them. Put the benefit first, the detail second.',
      'Keep your brand consistent: the same logo position, colours, and font style across every post. Consistency is what makes an unfamiliar business look established.',
      'Always include a clear call to action — "Send us a message", "Book today", "Learn more". And make sure the text is large enough to read on a phone without zooming.',
    ],
  },
  {
    slug: 'how-to-choose-the-right-digital-partner',
    title: 'How to choose the right digital partner',
    excerpt:
      'Portfolio, process, pricing, and post-launch support — the four questions to ask before hiring any digital agency.',
    date: '2026-10-05',
    author: 'M-TECH Team',
    tag: 'Business',
    readingTime: '6 min read',
    demo: true,
    content: [
      'Choosing a digital partner is one of the highest-leverage decisions a growing business makes. The right team saves you months; the wrong one costs you money twice.',
      'First, look at the portfolio — not just pretty pictures, but projects similar to what you need, ideally with live links you can open on your phone.',
      'Second, ask about process. A clear path from research to design, build, and delivery tells you how surprises will be handled when they appear.',
      'Third, be wary of vague pricing. A serious partner can explain what is included, what is not, and what happens when the scope changes.',
      'Fourth, ask what happens after launch. Support, small fixes, and training are where many relationships quietly fail. Make sure they are part of the conversation from day one.',
    ],
  },
];

export const postsDemoNote =
  'Sample articles for layout. Published posts will replace these.';
