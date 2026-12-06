import { FaqSection } from '../components/FaqSection';
import { PageBanner } from '../components/PageBanner';
import { RoiCalculatorSection } from '../components/RoiCalculatorSection';
import { PlatformKey } from '../data/siteData';
import { PageRoute } from '../navigation';

interface SavingsPageProps {
  selectedPlatform: PlatformKey;
  onPlatformChange: (platform: PlatformKey) => void;
  fleetSize: number;
  onFleetSizeChange: (size: number) => void;
  dailyKm: number;
  onDailyKmChange: (km: number) => void;
  onBookFromCalculator: (summary: {
    platform: PlatformKey;
    fleetSize: number;
    dailyKm: number;
    monthlySavingsFormatted: string;
  }) => void;
  onNavigate: (route: PageRoute) => void;
}

export function SavingsPage({
  selectedPlatform,
  onPlatformChange,
  fleetSize,
  onFleetSizeChange,
  dailyKm,
  onDailyKmChange,
  onBookFromCalculator,
  onNavigate,
}: SavingsPageProps) {
  return (
    <>
      <PageBanner
        eyebrow="Commercial Fleet Economics"
        title="CNG Fuel Savings & Payback Estimator"
        description="Estimate monthly and annual savings, breakeven timeline, and CO₂ emission reductions when converting your Mumbai fleet from diesel to CNG."
        currentLabel="Fuel Savings"
        onNavigate={onNavigate}
        rightMeta="Mumbai Rates: Diesel ₹90/L · CNG ₹75/kg"
      />

      <RoiCalculatorSection
        selectedPlatform={selectedPlatform}
        onPlatformChange={onPlatformChange}
        fleetSize={fleetSize}
        onFleetSizeChange={onFleetSizeChange}
        dailyKm={dailyKm}
        onDailyKmChange={onDailyKmChange}
        onBookFromCalculator={onBookFromCalculator}
      />

      <FaqSection />
    </>
  );
}
