import {
  BookingPrefill,
  ContactAndBookingSection,
} from '../components/ContactAndBookingSection';
import { FaqSection } from '../components/FaqSection';
import { PageBanner } from '../components/PageBanner';
import { SITE_INFO } from '../data/siteData';
import { PageRoute } from '../navigation';

interface ContactPageProps {
  prefill: BookingPrefill;
  onNavigate: (route: PageRoute) => void;
}

export function ContactPage({ prefill, onNavigate }: ContactPageProps) {
  return (
    <>
      <PageBanner
        eyebrow="Chembur Works Hub · Mumbai"
        title="Contact Us & Book a Vehicle Inspection"
        description="Reach our Chembur engineering desk directly by phone, email, or the inquiry form below to schedule CNG retrofitting, genuine spares service, or cylinder hydro-testing."
        currentLabel="Contact"
        onNavigate={onNavigate}
        rightMeta={`${SITE_INFO.phonePrimary} / ${SITE_INFO.phoneSecondary}`}
      />

      <ContactAndBookingSection prefill={prefill} />

      <FaqSection />
    </>
  );
}
