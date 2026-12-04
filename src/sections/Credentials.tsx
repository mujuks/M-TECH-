import { ArrowUpRight, FileCheck2 } from 'lucide-react';
import { credentials, credentialsDemoNote } from '../data/credentials';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

/**
 * Trust & standards band — data protection, quality, professional ICT
 * standards. Certificate actions stay disabled until a real URL is set.
 */
export function Credentials() {
  return (
    <section
      aria-labelledby="credentials-heading"
      className="relative overflow-hidden bg-[linear-gradient(160deg,#06152E_0%,#0B2A55_55%,#0A56B5_130%)] py-20 sm:py-24"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_85%_10%,rgb(8_123_250_/_0.3),transparent_65%)]"
      />
      <div
        aria-hidden
        className="absolute -left-24 top-1/2 h-72 w-72 rounded-full border border-white/10"
      />

      <div className="container-site relative">
        <SectionHeading
          id="credentials-heading"
          tone="dark"
          eyebrow="Credentials"
          title="Trust & standards"
          highlight="standards"
          subtitle="We uphold high standards in data protection, quality delivery, and professional ICT practice."
        />

        <Reveal>
          <p className="mt-4 text-center text-xs font-medium italic text-ice/55">
            {credentialsDemoNote}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {credentials.map((cred, i) => {
            const Icon = cred.icon;
            const hasLink = cred.certificateUrl.length > 0;

            return (
              <Reveal key={cred.id} delay={i * 0.08} className="h-full">
                <article className="group flex h-full flex-col rounded-[24px] border border-white/15 bg-white/8 p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-electric/50 hover:bg-white/12">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-electric/20 text-electric-soft transition-colors duration-300 group-hover:bg-electric group-hover:text-white">
                    <Icon size={26} aria-hidden />
                  </div>

                  <h3 className="mt-5 font-display text-lg font-extrabold tracking-tight text-white">
                    {cred.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ice/70">
                    {cred.description}
                  </p>

                  {hasLink ? (
                    <a
                      href={cred.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 self-start text-sm font-semibold text-electric-soft transition-colors hover:text-amber"
                    >
                      View certificate
                      <ArrowUpRight size={15} aria-hidden />
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="mt-6 inline-flex min-h-[44px] cursor-default items-center gap-1.5 self-start text-sm font-semibold text-ice/40"
                      title="Certificate link coming soon"
                    >
                      <FileCheck2 size={15} aria-hidden />
                      View certificate
                      <span className="ml-1 rounded-full border border-white/20 px-2 py-0.5 text-[10px] uppercase tracking-wider">
                        Soon
                      </span>
                    </span>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
