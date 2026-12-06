import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { PlatformsSection } from '../components/PlatformsSection';
import { SectionReveal } from '../components/SectionReveal';
import { WorkflowSection } from '../components/WorkflowSection';
import { AUTHORIZED_BRANDS, PlatformKey, SITE_INFO } from '../data/siteData';
import { PageRoute, routeToHash } from '../navigation';

interface ServicesPageProps {
  onSelectPlatformAudit: (platform: PlatformKey) => void;
  onNavigate: (route: PageRoute) => void;
}

export function ServicesPage({ onSelectPlatformAudit, onNavigate }: ServicesPageProps) {
  return (
    <>
      <PageBanner
        eyebrow="Vehicles & Engineering Scope"
        title="CNG Conversion Services & Vehicle Platforms"
        description="RTO-endorsed sequential and dual-fuel CNG systems for multi-axle heavy trucks, buses, LCVs, passenger cars, and 3-wheelers, backed by genuine spares and PESO hydro-testing."
        currentLabel="Services"
        onNavigate={onNavigate}
        rightMeta={`TC: ${SITE_INFO.tcNumber}`}
      />

      <PlatformsSection onSelectPlatformAudit={onSelectPlatformAudit} />

      {/* GENUINE SPARES & CYLINDER HYDRO-TESTING SCOPE */}
      <section className="w-full py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#006c4a] mb-2">
                After-Sales &amp; Safety
              </p>
              <h2 className="text-3xl font-extrabold text-[#0b1c30] tracking-tight">
                Genuine Spares &amp; Cylinder Hydro-Testing
              </h2>
              <p className="text-base text-slate-600 mt-3 leading-relaxed">
                Beyond new CNG installations, our Chembur facility provides ongoing preventive
                maintenance, ECU retuning, original replacement parts, and mandatory 3-year PESO
                cylinder hydro-testing.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={routeToHash('savings')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('savings');
                  }}
                  className="inline-flex items-center gap-2 bg-[#006c4a] hover:bg-[#005137] text-white text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
                >
                  Estimate Your Fuel Savings
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={routeToHash('contact')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="inline-flex items-center gap-2 border border-slate-300 hover:border-[#0b1c30] text-[#0b1c30] text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
                >
                  Book Inspection
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
                <h3 className="text-lg font-bold text-[#0b1c30]">Sales &amp; Service of CNG Kits</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Authorized stockist of reducers, high-speed sequential gas injectors, wiring
                  harnesses, NGK dedicated CNG spark plugs, and seamless SS-304 piping.
                </p>
                <ul className="space-y-2 pt-2 text-xs text-slate-700">
                  {AUTHORIZED_BRANDS.slice(0, 4).map((brand) => (
                    <li key={brand.name} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#006c4a] shrink-0" />
                      <span>
                        <strong className="text-[#0b1c30]">{brand.name}</strong> · {brand.sub}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
                <h3 className="text-lg font-bold text-[#0b1c30]">
                  Cylinder Collection Center for Hydro Testing
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Complete removal, 340 bar hydrostatic stretch testing, ultrasonic inspection,
                  valve servicing, compliance plate stamping, and PESO recertification every 3
                  years.
                </p>
                <ul className="space-y-2 pt-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#006c4a] shrink-0" />
                    <span>340 Bar Hydrostatic Stretch Testing</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#006c4a] shrink-0" />
                    <span>Official PESO Compliance Plate &amp; Certificate</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#006c4a] shrink-0" />
                    <span>High-Pressure Valve Check &amp; Nitrogen Leak Test</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#006c4a] shrink-0" />
                    <span>Fast Turnaround at Anik Mahul Road, Chembur</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>

      <WorkflowSection />
    </>
  );
}
