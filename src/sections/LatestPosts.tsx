import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { posts, postsDemoNote } from '../data/posts';
import { SectionHeading } from '../components/SectionHeading';
import { PostCard } from '../components/PostCard';
import { Reveal } from '../components/Reveal';

/** Homepage "Latest news" — the three most recent posts. */
export function LatestPosts() {
  const latest = [...posts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  return (
    <section aria-labelledby="latest-posts-heading" className="bg-ice py-20 sm:py-24">
      <div className="container-site">
        <SectionHeading
          id="latest-posts-heading"
          eyebrow="Blog"
          title="Our latest news & updates"
          highlight="latest news"
          subtitle="Practical tips on web, design, and growing your business online."
        />

        <Reveal>
          <p className="mt-4 text-center text-xs font-medium italic text-muted">
            {postsDemoNote}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((post, i) => (
            <PostCard key={post.slug} post={post} index={i} />
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-10 text-center">
            <Link
              to="/blog"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-action"
            >
              View all articles
              <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
