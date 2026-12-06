import { useState } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { NAV_ITEMS, PageRoute, routeToHash } from '../navigation';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <>
      {/* TOP CORPORATE UTILITY BAR */}
      <div className="w-full bg-[#0b1c30] text-slate-300 border-b border-slate-800 text-xs py-2.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] sm:text-xs">
            <span className="font-semibold text-white">{SITE_INFO.shortTag}</span>
            <span className="hidden sm:inline text-slate-500" aria-hidden="true">
              ·
            </span>
            <span className="hidden sm:inline font-mono">GSTIN: {SITE_INFO.gstin}</span>
            <span className="hidden lg:inline text-slate-500" aria-hidden="true">
              ·
            </span>
            <span className="hidden lg:inline">{SITE_INFO.locationShort}</span>
            <span className="hidden xl:inline text-slate-500" aria-hidden="true">
              ·
            </span>
            <span className="hidden xl:inline">{SITE_INFO.hours}</span>
          </div>

          <a
            className="text-emerald-400 hover:text-emerald-300 font-semibold font-mono flex items-center gap-1.5 transition-colors duration-200 whitespace-nowrap ml-auto sm:ml-0"
            href={`tel:${SITE_INFO.phonePrimary}`}
          >
            <Phone className="w-3.5 h-3.5 shrink-0" />
            {SITE_INFO.phonePrimary} / {SITE_INFO.phoneSecondary}
          </a>
        </div>
      </div>

      {/* MAIN WEBSITE NAVIGATION HEADER */}
      <header
        id="site-header"
        className="w-full bg-white/95 backdrop-blur-md sticky top-0 z-40 border-b border-slate-200/80 transition-all duration-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-8">
          <a
            href={routeToHash('home')}
            onClick={(e) => handleLinkClick(e, 'home')}
            className="flex items-center py-1 transition-opacity duration-200 hover:opacity-90 shrink-0"
          >
            <ResilientImage
              src={SITE_INFO.logoHeaderUrl}
              alt={SITE_INFO.companyName}
              className="h-10 sm:h-12 w-auto object-contain"
              fallbackMode="logo"
              fallbackTitle={SITE_INFO.companyName}
            />
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 font-medium text-sm text-slate-600"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, item.route)}
                  className={`nav-link-hover whitespace-nowrap shrink-0 transition-colors py-1 ${
                    isActive
                      ? 'text-[#006c4a] font-semibold border-b-2 border-[#006c4a]'
                      : 'text-slate-600 hover:text-[#0b1c30]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={routeToHash('contact')}
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="hidden sm:inline-flex items-center gap-2 bg-[#006c4a] hover:bg-[#005137] text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 shadow-xs hover:shadow-md whitespace-nowrap shrink-0"
            >
              Book Inspection
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-lg bg-slate-100 text-slate-700 transition-colors duration-200 hover:bg-slate-200"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION MENU */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-lg">
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.route}
                  href={item.href}
                  aria-current={currentRoute === item.route ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, item.route)}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    currentRoute === item.route
                      ? 'text-[#006c4a] bg-emerald-50 font-semibold'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-slate-200 flex flex-col gap-2">
                <a
                  href={routeToHash('contact')}
                  onClick={(e) => handleLinkClick(e, 'contact')}
                  className="inline-flex items-center justify-center bg-[#006c4a] hover:bg-[#005137] text-white px-4 py-3 rounded-lg text-sm font-semibold"
                >
                  Book Inspection
                </a>
                <a
                  href={`tel:${SITE_INFO.phonePrimary}`}
                  className="inline-flex items-center justify-center gap-2 bg-[#0b1c30] text-white px-4 py-3 rounded-lg text-sm font-semibold"
                >
                  <Phone className="w-4 h-4" />
                  Call {SITE_INFO.phonePrimary}
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
