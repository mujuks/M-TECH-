import { useState, type FormEvent } from 'react';
import { Loader2, MailCheck } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

type Status = 'idle' | 'loading' | 'unconfigured' | 'error';

/**
 * Newsletter signup for the footer.
 *
 * While `siteConfig.newsletterEndpoint` is empty the form never claims a
 * subscription happened — it shows an honest "not connected yet" message.
 * Paste a Formspree URL into `siteConfig.newsletterEndpoint` to switch on
 * real submissions without touching this component.
 */
export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || status === 'loading') return;

    if (!siteConfig.newsletterEndpoint) {
      setStatus('unconfigured');
      return;
    }

    setStatus('loading');
    try {
      const res = await fetch(siteConfig.newsletterEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email, form: 'newsletter' }),
      });
      if (!res.ok) throw new Error('request failed');
      setSubmitted(true);
      setEmail('');
      setStatus('idle');
    } catch {
      setStatus('error');
    }
  };

  if (submitted) {
    return (
      <p
        role="status"
        className="flex items-start gap-2.5 rounded-xl border border-electric/40 bg-electric/10 px-4 py-3.5 text-sm text-ice/90"
      >
        <MailCheck size={17} className="mt-0.5 shrink-0 text-electric-soft" aria-hidden />
        You&apos;re on the list — we&apos;ll send our latest articles your way.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex overflow-hidden rounded-full border border-white/20 bg-white/8 focus-within:border-electric/70 focus-within:ring-2 focus-within:ring-electric/30">
        <input
          id="newsletter-email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== 'idle') setStatus('idle');
          }}
          aria-describedby="newsletter-note"
          className="min-h-[48px] w-full min-w-0 bg-transparent px-5 text-sm text-white placeholder:text-ice/45 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="inline-flex min-h-[48px] shrink-0 items-center gap-2 bg-electric px-5 text-sm font-semibold text-white transition-colors hover:bg-electric-soft disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === 'loading' ? (
            <Loader2 size={16} className="animate-spin" aria-hidden />
          ) : (
            'Subscribe'
          )}
        </button>
      </div>

      <p
        id="newsletter-note"
        role={status === 'idle' ? undefined : 'status'}
        className="mt-2.5 text-xs leading-relaxed text-ice/55"
      >
        {status === 'unconfigured' ? (
          <span className="text-amber">
            Newsletter isn&apos;t connected yet — WhatsApp us to join the list instead.
          </span>
        ) : status === 'error' ? (
          <span className="text-amber">
            Something went wrong. Please try again or contact us directly.
          </span>
        ) : (
          'Weekly articles and updates. Unsubscribe any time.'
        )}
      </p>
    </form>
  );
}
