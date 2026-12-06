import { ArrowRight, MapPin } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { SectionReveal } from '../components/SectionReveal';
import { YardGallerySection } from '../components/YardGallerySection';
import { SITE_INFO } from '../data/siteData';
import { PageRoute, routeToHash } from '../navigation';

interface FacilityPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function FacilityPage({ onNavigate }: FacilityPageProps) {
  return (
    <>
      <PageBanner
        eyebrow="Chembur Works Hub · Mumbai"
        title="Our Workshop Facility & Live Fleet Conversions"
        description="Tour our Anik Mahul Road conversion bays, under-chassis heavy vehicle engineering yard, and PESO-approved Cylinder Collection Center for Hydro Testing."
        currentLabel="Facility"
        onNavigate={onNavigate}
        rightMeta={SITE_INFO.locationShort}
      />

      <YardGallerySection />

      <section className="w-full py-16 bg-white">
        <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#006c4a] mb-1.5">
              Visit Our Workshop
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1c30] tracking-tight">
              Schedule an On-Site Inspection in Chembur
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
              {SITE_INFO.addressFull} Open {SITE_INFO.hours}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={routeToHash('contact')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex items-center gap-2 bg-[#006c4a] hover:bg-[#005137] text-white text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
            >
              Book Inspection Slot
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={SITE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-slate-300 hover:border-[#0b1c30] text-[#0b1c30] text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#006c4a]" />
              Open in Google Maps
            </a>
          </div>
        </SectionReveal>
      </section>
    </>
  );
}
