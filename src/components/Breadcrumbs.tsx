import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

type BreadcrumbItem = {
  label: string;
  /** Route path; omit for the current (last) page. */
  to?: string;
};

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
  /** Tones match the page background under the navbar. */
  tone?: 'light' | 'dark';
};

/**
 * Inner-page breadcrumb bar — "Home / About Us" style, mirroring the
 * reference site. The last item is rendered as the current page.
 */
export function Breadcrumbs({ items, tone = 'light' }: BreadcrumbsProps) {
  const dark = tone === 'dark';

  return (
    <nav
      aria-label="Breadcrumb"
      className={`border-b ${dark ? 'border-white/10 bg-navy' : 'border-navy/10 bg-white'}`}
    >
      <ol className="container-site flex flex-wrap items-center gap-1.5 py-3.5 text-sm">
        <li className="flex items-center gap-1.5">
          <Link
            to="/"
            className={`inline-flex min-h-[32px] items-center gap-1.5 font-medium transition-colors ${
              dark
                ? 'text-ice/70 hover:text-electric-soft'
                : 'text-muted hover:text-action'
            }`}
          >
            <Home size={14} aria-hidden />
            Home
          </Link>
        </li>

        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              <ChevronRight
                size={14}
                className={dark ? 'text-ice/40' : 'text-muted/60'}
                aria-hidden
              />
              {isLast || !item.to ? (
                <span
                  aria-current="page"
                  className={`font-semibold ${dark ? 'text-white' : 'text-navy'}`}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className={`inline-flex min-h-[32px] items-center font-medium transition-colors ${
                    dark
                      ? 'text-ice/70 hover:text-electric-soft'
                      : 'text-muted hover:text-action'
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
