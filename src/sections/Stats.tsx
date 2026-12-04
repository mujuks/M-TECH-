import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { stats, statsDemoNote, type Stat } from '../data/stats';
import { Reveal } from '../components/Reveal';

/** Parses the numeric prefix from a value like "120" or returns null. */
function numericValue(value: Stat['value']): number | null {
  if (typeof value === 'number') return value;
  const match = value.replace(/[^\d]/g, '');
  if (!match) return null;
  const parsed = Number(match);
  // Bracketed placeholders like "[00]+" count as non-numeric demo copy.
  if (typeof value === 'string' && value.includes('[')) return null;
  return Number.isFinite(parsed) ? parsed : null;
}

function useCountUp(target: number | null, run: boolean, reduce: boolean) {
  const [display, setDisplay] = useState(target === null ? null : 0);

  useEffect(() => {
    if (target === null || !run) return;
    if (reduce) {
      setDisplay(target);
      return;
    }
    let frame = 0;
    const duration = 1200;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, run, reduce]);

  return display;
}

function StatItem({ stat, index }: { stat: Stat; index: number }) {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const target = numericValue(stat.value);
  const count = useCountUp(target, inView, reduce);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shown =
    target !== null && count !== null
      ? `${count}${stat.suffix ?? ''}`
      : `${typeof stat.value === 'string' ? stat.value : ''}${stat.suffix ?? ''}`;

  return (
    <Reveal delay={index * 0.08} className="h-full">
      <div
        ref={ref}
        className="flex h-full flex-col items-center rounded-[24px] border border-white/15 bg-white/8 px-5 py-7 text-center backdrop-blur-md"
      >
        <p
          className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          aria-label={shown}
        >
          {shown}
        </p>
        <div
          aria-hidden
          className="mx-auto mt-3 h-1 w-12 rounded-full bg-gradient-to-r from-electric to-amber"
        />
        <p className="mt-3 text-sm font-medium text-ice/80">{stat.label}</p>
      </div>
    </Reveal>
  );
}

type StatsProps = {
  /** `band` = navy gradient band (home / about hero-style). */
  variant?: 'band' | 'panel';
  className?: string;
};

/** Animated counter grid — placeholder figures stay visibly marked. */
export function Stats({ variant = 'band', className = '' }: StatsProps) {
  const isBand = variant === 'band';

  return (
    <section
      aria-labelledby="stats-heading"
      className={
        isBand
          ? `relative overflow-hidden bg-[linear-gradient(135deg,#06152E_0%,#0B2A55_50%,#0A56B5_120%)] py-16 sm:py-20 ${className}`
          : `bg-white py-16 sm:py-20 ${className}`
      }
    >
      {isBand && (
        <>
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgb(255_255_255_/_0.14),transparent_70%)]"
          />
          <div
            aria-hidden
            className="absolute -right-20 top-1/3 h-72 w-72 rounded-full border border-white/10"
          />
          <div
            aria-hidden
            className="absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-electric/25 blur-[90px]"
          />
        </>
      )}

      <div className="container-site relative">
        <Reveal className="max-w-2xl mx-auto text-center">
          <p className={`eyebrow ${isBand ? 'text-amber' : 'text-amber-dark'}`}>
            By the numbers
          </p>
          <h2
            id="stats-heading"
            className={`heading-fluid mt-4 text-balance font-display font-extrabold leading-[1.1] tracking-[-0.02em] ${
              isBand ? 'text-white' : 'text-navy'
            }`}
          >
            Results we&apos;re <span className={isBand ? 'text-amber' : 'text-action'}>proud of</span>
          </h2>
          <p
            className={`mt-3 text-xs font-medium italic ${isBand ? 'text-ice/60' : 'text-muted'}`}
          >
            {statsDemoNote}
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <StatItem key={stat.id} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
