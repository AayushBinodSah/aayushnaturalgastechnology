export type PageRoute =
  | 'home'
  | 'services'
  | 'accreditations'
  | 'facility'
  | 'savings'
  | 'contact';

export interface NavItem {
  route: PageRoute;
  label: string;
  href: string;
  pageTitle: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    route: 'home',
    label: 'Home',
    href: '#/',
    pageTitle: 'Aayush Natural Gas Technology — TC / RTO Approved CNG RF Centre Mumbai',
  },
  {
    route: 'services',
    label: 'Services',
    href: '#/services',
    pageTitle: 'CNG Conversion Services & Vehicles — Aayush Natural Gas Technology',
  },
  {
    route: 'accreditations',
    label: 'Accreditations',
    href: '#/accreditations',
    pageTitle: 'Government Accreditations & RTO Approvals — Aayush Natural Gas Technology',
  },
  {
    route: 'facility',
    label: 'Facility',
    href: '#/facility',
    pageTitle: 'Chembur Workshop & Hydro-Testing Hub — Aayush Natural Gas Technology',
  },
  {
    route: 'savings',
    label: 'Fuel Savings',
    href: '#/savings',
    pageTitle: 'CNG Fuel Savings Estimator — Aayush Natural Gas Technology',
  },
  {
    route: 'contact',
    label: 'Contact',
    href: '#/contact',
    pageTitle: 'Contact & Book Inspection — Aayush Natural Gas Technology',
  },
];

const ROUTE_SET = new Set<PageRoute>(NAV_ITEMS.map((item) => item.route));

export function parseRouteFromHash(hash: string): PageRoute {
  const cleaned = hash.replace(/^#\/?/, '').split('?')[0].split('#')[0].toLowerCase().trim();
  if (!cleaned || cleaned === 'home') return 'home';
  if (ROUTE_SET.has(cleaned as PageRoute)) {
    return cleaned as PageRoute;
  }
  return 'home';
}

export function routeToHash(route: PageRoute): string {
  return route === 'home' ? '#/' : `#/${route}`;
}

export function getPageTitle(route: PageRoute): string {
  return NAV_ITEMS.find((item) => item.route === route)?.pageTitle || NAV_ITEMS[0].pageTitle;
}
