import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, Clock, Tag, User } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal } from '../components/Reveal';
import { NotFoundPage } from './NotFoundPage';
import { posts, postsDemoNote } from '../data/posts';

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-KE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

export function BlogPostPage() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  if (!post) return <NotFoundPage />;

  return (
    <div className="bg-white pt-[72px]">
      <Breadcrumbs items={[{ label: 'Blog', to: '/blog' }, { label: post.title }]} />

      <article className="py-14 sm:py-18">
        <div className="container-site max-w-3xl">
          <Reveal>
            <Link
              to="/blog"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-action transition-colors hover:text-navy"
            >
              <ArrowLeft size={16} aria-hidden />
              All articles
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-electric/30 bg-electric/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-action">
                {post.tag}
              </span>
              {post.demo && (
                <span className="rounded-full bg-amber px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-navy">
                  Sample article
                </span>
              )}
            </div>

            <h1 className="mt-5 text-balance font-display text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-navy sm:text-4xl">
              {post.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-b border-navy/10 pb-7 text-sm text-muted">
              <span className="inline-flex items-center gap-2">
                <User size={15} className="text-electric" aria-hidden />
                {post.author}
              </span>
              <span className="inline-flex items-center gap-2">
                <CalendarDays size={15} className="text-electric" aria-hidden />
                {formatDate(post.date)}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock size={15} className="text-electric" aria-hidden />
                {post.readingTime}
              </span>
              <span className="inline-flex items-center gap-2">
                <Tag size={15} className="text-electric" aria-hidden />
                {post.tag}
              </span>
            </div>
          </Reveal>

          <div className="mt-9 space-y-6">
            {post.content.map((paragraph, i) => (
              <Reveal key={i} delay={Math.min(i * 0.05, 0.2)}>
                <p className="text-base leading-relaxed text-ink/85 sm:text-lg sm:leading-[1.75]">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          {post.demo && (
            <Reveal>
              <p className="mt-10 rounded-2xl border border-dashed border-navy/25 bg-ice px-5 py-4 text-sm italic text-muted">
                {postsDemoNote}
              </p>
            </Reveal>
          )}

          <Reveal delay={0.1}>
            <div className="mt-12 rounded-[24px] bg-[linear-gradient(135deg,#06152E_0%,#0B2A55_55%,#0A56B5_120%)] p-8 text-center sm:p-10">
              <h2 className="font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                Ready to start your project?
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ice/75">
                Get an instant quote or talk to the M-TECH team about your next build.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  to="/quote"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-amber px-6 py-3.5 text-sm font-semibold text-navy transition-all duration-300 hover:-translate-y-0.5"
                >
                  Get a Quote
                  <ArrowRight size={16} aria-hidden />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all duration-300 hover:border-white/60 hover:bg-white/20"
                >
                  Contact us
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </article>
    </div>
  );
}
