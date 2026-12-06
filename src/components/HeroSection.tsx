import { Phone, ArrowRight, Mail, CheckCircle2 } from 'lucide-react';
import { AUTHORIZED_BRANDS, KEY_STATS, SITE_INFO } from '../data/siteData';
import { PageRoute, routeToHash } from '../navigation';
import { ResilientImage } from './ResilientImage';
import { SectionReveal } from './SectionReveal';

interface HeroSectionProps {
  onNavigate: (route: PageRoute) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <>
      {/* CORPORATE WEBSITE HERO SECTION */}
      <section
        id="about-hero"
        className="w-full bg-white border-b border-slate-200 py-14 sm:py-20 lg:py-24 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute -top-24 right-0 w-96 h-96 bg-emerald-100/35 rounded-full blur-3xl pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Editorial Content */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#006c4a]">
                <span className="font-semibold">TC / RTO Approved CNG RF Centre</span>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="text-slate-600">LMV, LCV &amp; HCV</span>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="text-slate-600">Chembur, Mumbai</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[50px] font-extrabold text-[#0b1c30] tracking-tight leading-[1.12]">
                Government Approved{' '}
                <span className="text-[#006c4a]">CNG</span> Retrofitting &amp;
                <span className="block text-xl sm:text-2xl lg:text-[24px] font-bold text-[#0b1c30] mt-2.5 tracking-tight leading-snug">
                  Cylinder Collection Center for Hydro Testing
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Convert your diesel and petrol vehicles to clean, cost-effective CNG. Aayush
                Natural Gas Technology is a licensed retrofitter for passenger cars, delivery
                vans, buses, and heavy multi-axle fleets, complete with genuine spares and an
                authorized Cylinder Collection &amp; Hydro-Testing Hub in Chembur, Mumbai.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <a
                  href={`tel:${SITE_INFO.phonePrimary}`}
                  className="inline-flex items-center justify-center gap-2.5 bg-[#006c4a] hover:bg-[#005137] text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  Call {SITE_INFO.phonePrimary}
                </a>
                <a
                  href={routeToHash('savings')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('savings');
                  }}
                  className="inline-flex items-center justify-center gap-2 border border-slate-300 hover:border-[#0b1c30] text-[#0b1c30] font-semibold text-sm sm:text-base px-6 py-3.5 rounded-lg transition-colors duration-200 whitespace-nowrap"
                >
                  Estimate Fuel Savings
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
              </div>

              <div className="pt-5 border-t border-slate-200/80 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#006c4a] shrink-0" />
                  RTO Wadala Endorsed
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#006c4a] shrink-0" />
                  ARAI / ICAT / VRDE Kits
                </span>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-flex items-center gap-1.5 text-slate-700 hover:text-[#006c4a] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#006c4a] shrink-0" />
                  {SITE_INFO.email}
                </a>
              </div>
            </div>

            {/* Right Workshop Photography */}
            <div className="lg:col-span-6 flex flex-col justify-between min-w-0">
              <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-[#0b1c30] flex flex-col h-full">
                <div className="relative overflow-hidden bg-white p-2 sm:p-3 flex items-center justify-center lg:flex-1">
                  <ResilientImage
                    src={SITE_INFO.heroImageUrl}
                    alt="Aayush Natural Gas Technology NIC Homologation CNG Kit Retrofitter Banner"
                    className="w-full h-auto max-h-[420px] object-contain"
                    fallbackTitle="Aayush Natural Gas Technology"
                    fallbackSubtitle="TC / RTO Approved CNG RF Centre"
                  />
                </div>
                <div className="p-5 sm:p-6 bg-[#0b1c30] text-white">
                  <p className="text-xs font-mono text-emerald-400 font-semibold uppercase tracking-wider">
                    Chembur Works Facility · Mumbai
                  </p>
                  <h2 className="text-lg font-bold text-white mt-1 leading-snug">
                    State-of-the-Art Commercial CNG Retrofit Center
                  </h2>
                  <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
                    Computerized sequential gas calibration, dyno diagnostics, and PESO-approved
                    high-pressure cylinder fitment with up to 55% lower fuel cost per ton-km.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AUTHORIZED BRANDS PARTNER STRIP */}
      <section className="w-full bg-slate-50 border-b border-slate-200 py-8">
        <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="shrink-0 text-center lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#006c4a]">
                Authorized Equipment Partners
              </p>
              <p className="text-base font-bold text-[#0b1c30] mt-0.5">
                Genuine Homologated Spares &amp; Kits
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center lg:justify-end gap-3">
              {AUTHORIZED_BRANDS.map((brand) => (
                <div
                  key={brand.name}
                  className={
                    brand.highlight
                      ? 'bg-[#006c4a] text-white px-4 py-2.5 rounded-lg text-xs font-bold'
                      : 'bg-white px-4 py-2.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-800'
                  }
                >
                  {brand.name}
                  <span
                    className={`block text-[11px] font-normal mt-0.5 ${
                      brand.highlight ? 'text-emerald-100' : 'text-slate-500'
                    }`}
                  >
                    {brand.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* KEY IMPACT METRICS BAND */}
      <section className="w-full bg-[#0b1c30] text-white py-12 sm:py-14">
        <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 text-center lg:text-left lg:divide-x divide-slate-800">
            {KEY_STATS.map((stat, idx) => {
              const colorClass =
                stat.tone === 'emerald'
                  ? 'text-emerald-400'
                  : stat.tone === 'sky'
                    ? 'text-sky-400'
                    : 'text-white';
              const spanClass =
                idx === KEY_STATS.length - 1 ? 'col-span-2 sm:col-span-1' : '';
              return (
                <div
                  key={stat.label}
                  className={`min-w-0 lg:px-6 first:lg:pl-0 last:lg:pr-0 ${spanClass}`}
                >
                  <div
                    className={`font-mono text-2xl sm:text-3xl font-bold tabular-nums leading-tight whitespace-nowrap ${colorClass}`}
                  >
                    {stat.value}
                  </div>
                  <div className="text-sm font-semibold text-white mt-1.5 leading-snug">
                    {stat.label}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5 leading-snug">{stat.sub}</div>
                </div>
              );
            })}
          </div>
        </SectionReveal>
      </section>
    </>
  );
}
