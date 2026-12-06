import { ArrowRight } from 'lucide-react';
import { PlatformKey, VEHICLE_PLATFORMS } from '../data/siteData';
import { SectionReveal } from './SectionReveal';

interface PlatformsSectionProps {
  onSelectPlatformAudit: (platform: PlatformKey) => void;
}

export function PlatformsSection({ onSelectPlatformAudit }: PlatformsSectionProps) {
  return (
    <section
      id="platforms"
      className="w-full py-20 lg:py-24 bg-white border-b border-slate-200"
    >
      <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#006c4a] mb-2">
            Engineered Commercial Platforms
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1c30] tracking-tight">
            Vehicle Conversion Categories
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Tailored sequential injection and dual-fuel CNG systems engineered for specific load
            dynamics, engine displacements, and daily commercial duty cycles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {VEHICLE_PLATFORMS.map((platform) => (
            <article
              key={platform.id}
              className="hover-lift bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between min-w-0 overflow-hidden"
            >
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#006c4a] mb-2">
                  {platform.segmentLabel}
                </p>
                <h3 className="text-xl font-bold text-[#0b1c30] leading-snug">
                  {platform.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                  {platform.description}
                </p>

                <dl className="mt-5 space-y-2.5 bg-white p-4 rounded-xl border border-slate-200 text-xs leading-snug">
                  {platform.specs.map((spec, idx) => (
                    <div
                      key={spec.label}
                      className={`flex justify-between items-start gap-2.5 ${
                        idx > 0 ? 'pt-2 border-t border-slate-100' : ''
                      }`}
                    >
                      <dt className="text-slate-500 shrink-0">{spec.label}</dt>
                      <dd
                        className={`min-w-0 font-semibold text-right break-words ${
                          spec.accent ? 'text-[#006c4a]' : 'text-slate-900'
                        }`}
                      >
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlatformAudit(platform.id)}
                className="mt-6 inline-flex items-center justify-center gap-2 bg-[#0b1c30] hover:bg-[#006c4a] text-white py-3 px-4 rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer w-full whitespace-nowrap"
              >
                <span>{platform.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </article>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}
