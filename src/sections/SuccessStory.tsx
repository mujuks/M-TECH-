import { Quote, Star } from 'lucide-react';
import { successStory, successStoryDemoNote } from '../data/successStory';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

/**
 * Featured success story — one customer case rendered above the
 * testimonials carousel (mirrors the reference site's "Success Story").
 */
export function SuccessStory() {
  return (
    <section
      aria-labelledby="success-story-heading"
      className="bg-white py-20 sm:py-24"
    >
      <div className="container-site">
        <SectionHeading
          id="success-story-heading"
          eyebrow={successStory.eyebrow}
          title="Real results for real businesses"
          highlight="Real results"
        />

        <Reveal>
          <p className="mt-4 text-center text-xs font-medium italic text-muted">
            {successStoryDemoNote}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <article className="relative mt-12 overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#06152E_0%,#0B2A55_50%,#0A56B5_120%)] p-8 sm:p-10 lg:p-12">
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_90%_10%,rgb(8_123_250_/_0.35),transparent_70%)]"
            />
            <div
              aria-hidden
              className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10"
            />

            <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber text-navy">
                    <Quote size={22} aria-hidden />
                  </span>
                  <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} size={16} className="fill-amber text-amber" aria-hidden />
                    ))}
                  </div>
                </div>

                <h3 className="mt-6 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {successStory.title}
                </h3>

                <blockquote className="mt-5 text-base leading-relaxed text-ice/85 sm:text-lg">
                  &ldquo;{successStory.quote}&rdquo;
                </blockquote>

                <footer className="mt-6 flex flex-wrap items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-electric font-display text-sm font-extrabold text-white">
                    {successStory.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{successStory.name}</p>
                    <p className="text-xs text-ice/65">{successStory.role}</p>
                  </div>
                  <span className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-ice/90">
                    {successStory.service}
                  </span>
                </footer>
              </div>

              <div className="grid gap-4 self-center">
                {successStory.metrics.map((metric) => (
                  <div
                    key={metric.id}
                    className="rounded-2xl border border-white/15 bg-white/8 px-5 py-5 backdrop-blur-md"
                  >
                    <p className="font-display text-2xl font-extrabold text-amber sm:text-3xl">
                      {metric.value}
                    </p>
                    <p className="mt-1.5 text-sm text-ice/75">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
