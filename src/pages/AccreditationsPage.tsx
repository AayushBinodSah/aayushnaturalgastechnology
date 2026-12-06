import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CertificatesSection } from '../components/CertificatesSection';
import { PageBanner } from '../components/PageBanner';
import { SectionReveal } from '../components/SectionReveal';
import { SITE_INFO } from '../data/siteData';
import { PageRoute, routeToHash } from '../navigation';

interface AccreditationsPageProps {
  onNavigate: (route: PageRoute) => void;
}

const COMPLIANCE_POINTS = [
  {
    title: 'Ministry of MSME (Udyam Registration)',
    detail:
      'Registered Micro Services enterprise under NIC 74909 (Other Professional, Scientific & Technical Activities) with Udyam Registration No. UDYAM-MH-33-0087496.',
  },
  {
    title: 'Dy. RTO Mumbai (East) Wadala Trade Certificates',
    detail:
      'Authorized under Form No-17, Rule 35(1) with Trade Certificates MH03/TC/568 (LMV-NT) and MH03/TC/568(A) (HGV-TR) for both light and heavy commercial vehicles.',
  },
  {
    title: 'Maharashtra Transport Commissioner Sanction Order',
    detail:
      'Approved under Desk 2(1) / Outward No. 2540 (dated 20 Feb 2023) as a recognized CNG retrofitter for MIJO CNG, TOMASETTO, and SUV CNG SOLUTION conversion kits under CMVR Rules 115 & 126.',
  },
  {
    title: 'End-to-End RC Book Endorsement & PESO Plate',
    detail:
      'Every converted vehicle leaves with ARAI / ICAT / VRDE homologation dossiers, riveted PESO compliance identification plates, and full RTO fuel-endorsement support.',
  },
];

export function AccreditationsPage({ onNavigate }: AccreditationsPageProps) {
  return (
    <>
      <PageBanner
        eyebrow="Statutory Approvals & Licensing"
        title="Government Accreditations & RTO Sanctions"
        description="Review our official central and state government approvals certifying Aayush Natural Gas Technology as an authorized CNG retrofitting center in Mumbai."
        currentLabel="Accreditations"
        onNavigate={onNavigate}
        rightMeta={`${SITE_INFO.udyamNo} · GSTIN: ${SITE_INFO.gstin}`}
      />

      <CertificatesSection />

      <section className="w-full py-16 sm:py-20 bg-slate-50">
        <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#006c4a] mb-2">
              Legal Compliance &amp; Registration
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1c30] tracking-tight">
              What Our Accreditations Guarantee for Your Vehicle
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COMPLIANCE_POINTS.map((item) => (
              <div
                key={item.title}
                className="bg-white p-6 rounded-2xl border border-slate-200 flex items-start gap-3.5"
              >
                <CheckCircle2 className="w-5 h-5 text-[#006c4a] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-base font-bold text-[#0b1c30]">{item.title}</h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-600">
              Need verification copies for corporate fleet procurement or RTO submission?
            </p>
            <a
              href={routeToHash('contact')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex items-center gap-2 bg-[#006c4a] hover:bg-[#005137] text-white text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
            >
              Contact Chembur Works Office
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </SectionReveal>
      </section>
    </>
  );
}
