import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Clock, User } from 'lucide-react';
import type { Post } from '../data/posts';
import { Reveal } from './Reveal';

type PostCardProps = {
  post: Post;
  index?: number;
};

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-KE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

export function PostCard({ post, index = 0 }: PostCardProps) {
  return (
    <Reveal delay={Math.min(index * 0.08, 0.3)} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-navy/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-electric/40 hover:shadow-card-hover">
        {/* Gradient banner with tag */}
        <div className="relative bg-[linear-gradient(135deg,#0B2A55_0%,#0A56B5_55%,#087BFA_120%)] px-7 py-8">
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_80%_0%,rgb(255_255_255_/_0.18),transparent_70%)]"
          />
          <div className="relative flex items-center justify-between gap-3">
            <span className="rounded-full border border-white/30 bg-white/15 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur">
              {post.tag}
            </span>
            {post.demo && (
              <span className="rounded-full bg-amber px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-navy">
                Sample
              </span>
            )}
          </div>
          <h3 className="relative mt-5 font-display text-lg font-extrabold leading-snug tracking-tight text-white">
            <Link
              to={`/blog/${post.slug}`}
              className="transition-colors hover:text-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B2A55]"
            >
              {post.title}
            </Link>
          </h3>
        </div>

        <div className="flex flex-1 flex-col p-7">
          <p className="text-sm leading-relaxed text-muted">{post.excerpt}</p>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-muted/90">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={13} className="text-electric" aria-hidden />
              {formatDate(post.date)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <User size={13} className="text-electric" aria-hidden />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} className="text-electric" aria-hidden />
              {post.readingTime}
            </span>
          </div>

          <Link
            to={`/blog/${post.slug}`}
            className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 self-start text-sm font-semibold text-action transition-colors hover:text-navy"
          >
            Read article
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}
