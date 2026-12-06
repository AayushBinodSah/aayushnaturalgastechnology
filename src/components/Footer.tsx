import { ArrowUp } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { PageRoute, routeToHash } from '../navigation';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="w-full bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-4 min-w-0">
            <a
              href={routeToHash('home')}
              onClick={(e) => go(e, 'home')}
              className="inline-block"
            >
              <ResilientImage
                src={SITE_INFO.logoFooterUrl}
                alt={SITE_INFO.companyName}
                className="h-10 w-auto object-contain"
                fallbackMode="logo"
                fallbackTitle={SITE_INFO.companyName}
              />
            </a>
            <p className="text-sm text-slate-600 leading-relaxed max-w-md">
              Authorized Retrofitter Installer of CNG for LMV, LCV &amp; HCV Vehicles. Complete
              Sales &amp; Service of CNG Kits, Genuine Spares, and Government Certified Cylinder
              Collection Center for Hydro Testing in Chembur, Mumbai.
            </p>
            <div className="text-xs text-slate-600 space-y-1.5 leading-relaxed break-words">
              <div>
                <strong className="text-slate-800">Works:</strong> Gr. Floor, Shree Ganesh Patel
                Nagar, Anik Mahul Road, Chembur, Mumbai - 400074.
              </div>
              <div>
                <strong className="text-slate-800">Hours:</strong> {SITE_INFO.hours}
              </div>
              <div className="font-mono">
                <strong className="text-slate-800 font-sans">GSTIN:</strong> {SITE_INFO.gstin}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0b1c30]">
              Vehicles &amp; Services
            </h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <a
                  className="hover:text-[#006c4a] transition-colors"
                  href={routeToHash('services')}
                  onClick={(e) => go(e, 'services')}
                >
                  Heavy Trucks (HCV)
                </a>
              </li>
              <li>
                <a
                  className="hover:text-[#006c4a] transition-colors"
                  href={routeToHash('services')}
                  onClick={(e) => go(e, 'services')}
                >
                  Intercity &amp; School Buses
                </a>
              </li>
              <li>
                <a
                  className="hover:text-[#006c4a] transition-colors"
                  href={routeToHash('services')}
                  onClick={(e) => go(e, 'services')}
                >
                  Commercial Vans &amp; LCVs
                </a>
              </li>
              <li>
                <a
                  className="hover:text-[#006c4a] transition-colors"
                  href={routeToHash('services')}
                  onClick={(e) => go(e, 'services')}
                >
                  Cars &amp; Taxis (LMV)
                </a>
              </li>
              <li>
                <a
                  className="hover:text-[#006c4a] transition-colors"
                  href={routeToHash('services')}
                  onClick={(e) => go(e, 'services')}
                >
                  3-Wheeler Auto Rickshaws
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0b1c30]">
              Website Pages
            </h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <a
                  className="hover:text-[#006c4a] transition-colors"
                  href={routeToHash('home')}
                  onClick={(e) => go(e, 'home')}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  className="hover:text-[#006c4a] transition-colors"
                  href={routeToHash('accreditations')}
                  onClick={(e) => go(e, 'accreditations')}
                >
                  Udyam &amp; RTO Certificates
                </a>
              </li>
              <li>
                <a
                  className="hover:text-[#006c4a] transition-colors"
                  href={routeToHash('facility')}
                  onClick={(e) => go(e, 'facility')}
                >
                  Chembur Facility Gallery
                </a>
              </li>
              <li>
                <a
                  className="hover:text-[#006c4a] transition-colors"
                  href={routeToHash('savings')}
                  onClick={(e) => go(e, 'savings')}
                >
                  Fuel Savings Estimator
                </a>
              </li>
              <li>
                <a
                  className="hover:text-[#006c4a] transition-colors"
                  href={routeToHash('contact')}
                  onClick={(e) => go(e, 'contact')}
                >
                  Contact &amp; Book Inspection
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3 min-w-0">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0b1c30]">
              Direct Contact
            </h4>
            <p className="text-sm text-slate-600">Chembur Workshop Fleet Desk:</p>
            <div className="space-y-2.5 pt-1">
              <a
                href={`tel:${SITE_INFO.phonePrimary}`}
                className="block text-center bg-[#006c4a] hover:bg-[#005137] text-white py-2.5 px-3 rounded-lg text-xs font-semibold font-mono transition-colors duration-200 truncate"
              >
                {SITE_INFO.phonePrimary}
              </a>
              <a
                href={`tel:${SITE_INFO.phoneSecondary}`}
                className="block text-center border border-slate-300 hover:border-[#006c4a] text-[#0b1c30] py-2.5 px-3 rounded-lg text-xs font-semibold font-mono transition-colors duration-200 truncate"
              >
                {SITE_INFO.phoneSecondary}
              </a>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="block text-center bg-[#0b1c30] hover:bg-slate-800 text-white py-2.5 px-3 rounded-lg text-xs font-medium transition-colors duration-200 truncate"
              >
                {SITE_INFO.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="text-center sm:text-left leading-relaxed">
            © {new Date().getFullYear()} {SITE_INFO.companyName}. {SITE_INFO.shortTag}.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 text-slate-600 hover:text-[#006c4a] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
