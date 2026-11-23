import { Quote, Star } from 'lucide-react';
import type { Testimonial } from '../data/testimonials';
import { Reveal } from './Reveal';

type TestimonialCardProps = {
  testimonial: Testimonial;
  index: number;
};

function Stars({ rating, name }: { rating: number; name: string }) {
  return (
    <div
      className="flex items-center gap-0.5"
      role="img"
      aria-label={`${rating} out of 5 stars from ${name}`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={15}
          aria-hidden
          className={i < rating ? 'fill-amber text-amber' : 'text-navy/20'}
        />
      ))}
    </div>
  );
}

export function TestimonialCard({ testimonial, index }: TestimonialCardProps) {
  const initials = testimonial.name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('');

  return (
    <Reveal delay={index * 0.08} className="h-full snap-start">
      <figure className="flex h-full flex-col rounded-[24px] border border-navy/10 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-electric/40 hover:shadow-card-hover">
        <div className="flex items-center justify-between gap-4">
          <Stars rating={testimonial.rating} name={testimonial.name} />
          <Quote size={22} aria-hidden className="shrink-0 text-electric/40" />
        </div>

        <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-navy/80">
          “{testimonial.quote}”
        </blockquote>

        <figcaption className="mt-6 flex items-center gap-3.5 border-t border-navy/10 pt-5">
          <span
            aria-hidden
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ice font-display text-sm font-extrabold text-action"
          >
            {initials}
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-sm font-extrabold text-navy">
              {testimonial.name}
            </span>
            <span className="block truncate text-xs text-muted">{testimonial.role}</span>
          </span>
          <span className="ml-auto hidden shrink-0 rounded-full bg-ice px-3 py-1.5 text-[11px] font-semibold text-action sm:block">
            {testimonial.service}
          </span>
        </figcaption>
      </figure>
    </Reveal>
  );
}
