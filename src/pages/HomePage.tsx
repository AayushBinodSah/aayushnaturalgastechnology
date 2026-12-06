import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { CertificatesSection } from '../components/CertificatesSection';
import { HeroSection } from '../components/HeroSection';
import { ResilientImage } from '../components/ResilientImage';
import { SectionReveal } from '../components/SectionReveal';
import { SITE_INFO, VEHICLE_PLATFORMS, YARD_GALLERY } from '../data/siteData';
import { PageRoute, routeToHash } from '../navigation';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

const CORE_PILLARS = [
  {
    num: '01.',
    title: 'CNG Retrofitting for All Vehicle Classes',
    body: 'Sequential and dual-fuel CNG installations for multi-axle heavy trucks, intercity buses, commercial delivery vans, passenger cars, taxis, and 3-wheelers with complete RTO RC Book endorsement.',
  },
  {
    num: '02.',
    title: 'Genuine Homologated Kits & Spares',
    body: 'Authorized distributor and service center for Mijo Auto Gas, Tomasetto Achille, SUV CNG Solution, Go Natural CNG, NGK CNG spark plugs, and seamless SS-304 high-pressure piping.',
  },
  {
    num: '03.',
    title: 'Cylinder Collection Center for Hydro Testing',
    body: 'PESO-compliant 3-year mandatory hydrostatic stretch testing at 340 bar, cylinder valve servicing, compliance plate riveting, and full statutory safety certification.',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredYard = YARD_GALLERY.slice(0, 3);

  const go = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <>
      <HeroSection onNavigate={onNavigate} />

      {/* COMPANY OVERVIEW & CORE SERVICES */}
      <section className="w-full py-20 lg:py-24 bg-white border-b border-slate-200">
        <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#006c4a]">
                About Aayush Natural Gas Technology
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1c30] tracking-tight leading-tight">
                Trusted Commercial &amp; Passenger CNG Engineering in Mumbai
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Operating from our multi-bay Chembur Works Hub on Anik Mahul Road, we help fleet
                operators, logistics companies, and vehicle owners cut fuel expenses by 55% to 62%
                through ARAI, ICAT, and VRDE approved CNG systems.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700 pt-1">
                {VEHICLE_PLATFORMS.map((p) => (
                  <li key={p.id} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#006c4a] shrink-0" />
                    <span>
                      <strong className="text-[#0b1c30]">{p.title}</strong> — {p.segmentLabel}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 flex flex-wrap gap-3">
                <a
                  href={routeToHash('services')}
                  onClick={(e) => go(e, 'services')}
                  className="inline-flex items-center gap-2 bg-[#0b1c30] hover:bg-[#006c4a] text-white text-sm font-semibold px-5 py-3 rounded-lg transition-colors duration-200"
                >
                  Explore Vehicles &amp; Services
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={routeToHash('savings')}
                  onClick={(e) => go(e, 'savings')}
                  className="inline-flex items-center gap-2 border border-slate-300 hover:border-[#0b1c30] text-[#0b1c30] text-sm font-semibold px-5 py-3 rounded-lg transition-colors duration-200"
                >
                  Calculate Fuel Savings
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200">
              {CORE_PILLARS.map((pillar) => (
                <div key={pillar.num} className="py-6 first:pt-6 last:pb-6 flex gap-5">
                  <span className="font-mono text-sm font-bold text-[#006c4a] pt-1 shrink-0 tabular-nums">
                    {pillar.num}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-[#0b1c30] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{pillar.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* OFFICIAL GOVERNMENT ACCREDITATIONS */}
      <CertificatesSection />

      {/* CHEMBUR FACILITY PREVIEW */}
      <section className="w-full py-20 lg:py-24 bg-slate-50 border-b border-slate-200">
        <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#006c4a] mb-2">
                Chembur Works Facility
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1c30] tracking-tight">
                Inside Our Retrofit Bays &amp; Cylinder Hub
              </h2>
              <p className="text-base text-slate-600 mt-3 leading-relaxed">
                A look at live fleet conversions, commercial haulage installations, and PESO
                hydro-tested cylinder inventory at our Mumbai workshop.
              </p>
            </div>
            <a
              href={routeToHash('facility')}
              onClick={(e) => go(e, 'facility')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#006c4a] hover:text-[#005137] whitespace-nowrap shrink-0"
            >
              View Full Facility Gallery
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredYard.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 flex flex-col"
              >
                <div className="relative h-56 overflow-hidden bg-slate-900">
                  <ResilientImage
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackTitle={item.title}
                    fallbackSubtitle={item.badge}
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#006c4a] mb-1.5">{item.badge}</p>
                    <h3 className="text-lg font-bold text-[#0b1c30] leading-snug">{item.title}</h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="font-medium text-slate-700">{item.footerLeft}</span>
                    <span>{item.footerRight}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </SectionReveal>
      </section>

      {/* BOTTOM CONSULTATION CALL-TO-ACTION */}
      <section className="w-full py-16 sm:py-20 bg-[#0b1c30] text-white">
        <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2">
                Chembur, Mumbai · {SITE_INFO.hours}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Ready to Convert Your Vehicle or Fleet to CNG?
              </h2>
              <p className="text-base text-slate-300 mt-2.5 leading-relaxed">
                Speak directly with our Chembur engineering team for an inspection slot, cylinder
                hydro-testing schedule, or fleet conversion quote.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={routeToHash('contact')}
                onClick={(e) => go(e, 'contact')}
                className="inline-flex items-center gap-2 bg-[#006c4a] hover:bg-emerald-600 text-white px-6 py-3.5 rounded-lg text-sm font-semibold transition-colors duration-200 whitespace-nowrap"
              >
                Book Workshop Inspection
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={`tel:${SITE_INFO.phonePrimary}`}
                className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-6 py-3.5 rounded-lg text-sm font-semibold font-mono transition-colors duration-200 whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                {SITE_INFO.phonePrimary}
              </a>
            </div>
          </div>
        </SectionReveal>
      </section>
    </>
  );
}
