import { partners, partnersDemoNote } from '../data/partners';
import { Reveal } from '../components/Reveal';

/**
 * Infinite logo/name marquee of partners and clients — mirrors the
 * "Our Partners" band on the reference site. Tiles are not links.
 */
export function Partners() {
  const row = (hidden: boolean) => (
    <div className="flex gap-4 pr-4" aria-hidden={hidden || undefined}>
      {partners.map((partner) => (
        <div
          key={partner.id}
          className="flex h-[72px] w-[180px] shrink-0 items-center justify-center rounded-2xl border border-navy/10 bg-white px-5 shadow-sm"
        >
          {partner.logo ? (
            <img
              src={partner.logo}
              alt={partner.name}
              className="max-h-10 w-auto object-contain"
              loading="lazy"
            />
          ) : (
            <span className="text-sm font-bold uppercase tracking-wide text-navy/55">
              {partner.name}
            </span>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <section aria-labelledby="partners-heading" className="bg-white py-16 sm:py-20">
      <div className="container-site">
        <Reveal className="max-w-2xl mx-auto text-center">
          <p className="eyebrow text-amber-dark">Our partners</p>
          <h2
            id="partners-heading"
            className="heading-fluid mt-4 text-balance font-display font-extrabold leading-[1.1] tracking-[-0.02em] text-navy"
          >
            Trusted by businesses <span className="text-action">worldwide</span>
          </h2>
          <p className="mt-3 text-xs font-medium italic text-muted">{partnersDemoNote}</p>
        </Reveal>
      </div>

      <div className="marquee-mask group mt-10 overflow-hidden">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
