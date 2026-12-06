import { ChevronRight } from 'lucide-react';
import { PageRoute, routeToHash } from '../navigation';

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  currentLabel: string;
  onNavigate: (route: PageRoute) => void;
  rightMeta?: string;
}

export function PageBanner({
  eyebrow,
  title,
  description,
  currentLabel,
  onNavigate,
  rightMeta,
}: PageBannerProps) {
  return (
    <section className="w-full bg-[#0b1c30] text-white border-b border-slate-800 py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400 mb-5">
          <a
            href={routeToHash('home')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="hover:text-white transition-colors"
          >
            Home
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
          <span className="text-emerald-400 font-medium">{currentLabel}</span>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2">
              {eyebrow}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              {title}
            </h1>
            <p className="text-base text-slate-300 mt-3 leading-relaxed">{description}</p>
          </div>

          {rightMeta && (
            <p className="text-xs sm:text-sm font-mono text-slate-300 shrink-0 lg:text-right">
              {rightMeta}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
