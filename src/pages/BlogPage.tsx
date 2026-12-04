import { Breadcrumbs } from '../components/Breadcrumbs';
import { PostCard } from '../components/PostCard';
import { SectionHeading } from '../components/SectionHeading';
import { posts, postsDemoNote } from '../data/posts';
import { Reveal } from '../components/Reveal';

export function BlogPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="bg-ice pt-[72px]">
      <Breadcrumbs items={[{ label: 'Blog' }]} />

      <section aria-labelledby="blog-heading" className="py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            id="blog-heading"
            eyebrow="Blog"
            title="News, tips & insights"
            highlight="insights"
            subtitle="Articles on web development, design, branding, and running a modern business online."
          />

          <Reveal>
            <p className="mt-4 text-center text-xs font-medium italic text-muted">
              {postsDemoNote}
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sorted.map((post, i) => (
              <PostCard key={post.slug} post={post} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
