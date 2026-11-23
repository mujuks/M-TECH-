import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { testimonials, testimonialsDemoNote } from '../data/testimonials';
import { SectionHeading } from '../components/SectionHeading';
import { TestimonialCard } from '../components/TestimonialCard';
import { Reveal } from '../components/Reveal';

/** Horizontal, swipeable track of client feedback — one card on mobile, three on desktop. */
export function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateEdges = () => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  };

  useEffect(() => {
    updateEdges();
    window.addEventListener('resize', updateEdges);
    return () => window.removeEventListener('resize', updateEdges);
  }, []);

  const scrollByCard = (direction: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.querySelector<HTMLElement>(':scope > *');
    if (!el || !card) return;
    el.scrollBy({
      left: direction * (card.offsetWidth + 24),
      behavior: reduce ? 'auto' : 'smooth',
    });
  };

  return (
    <section aria-labelledby="testimonials-heading" className="bg-ice py-20 sm:py-24">
      <div className="container-site">
        <SectionHeading
          id="testimonials-heading"
          eyebrow="Testimonials"
          title="What our clients say"
          highlight="clients say"
          subtitle="Feedback from the businesses and learners we work with across Kenya."
        />

        <Reveal>
          <div className="mt-10 flex items-center justify-between gap-4">
            <p className="text-xs font-medium italic text-muted">{testimonialsDemoNote}</p>

            <div className="flex shrink-0 gap-2 print:hidden">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={atStart}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 bg-white text-navy transition-all duration-300 hover:border-electric hover:text-action disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-navy/15 disabled:hover:text-navy"
              >
                <ChevronLeft size={20} aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={atEnd}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 bg-white text-navy transition-all duration-300 hover:border-electric hover:text-action disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-navy/15 disabled:hover:text-navy"
              >
                <ChevronRight size={20} aria-hidden />
              </button>
            </div>
          </div>
        </Reveal>

        <div
          ref={trackRef}
          onScroll={updateEdges}
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
        >
          {testimonials.map((testimonial, i) => (
            <div
              key={testimonial.id}
              className="min-w-[85%] shrink-0 snap-start sm:min-w-[48%] lg:min-w-0 lg:basis-[calc((100%-3rem)/3)]"
            >
              <TestimonialCard testimonial={testimonial} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
