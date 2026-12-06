import { useMemo } from 'react';
import { CALCULATOR_PLATFORMS, PlatformKey, SITE_INFO } from '../data/siteData';
import { SectionReveal } from './SectionReveal';

interface RoiCalculatorSectionProps {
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
}

const DIESEL_PRICE = 90.0;
const CNG_PRICE = 75.0;
const OPERATING_DAYS = 26;

export function RoiCalculatorSection({
  selectedPlatform,
  onPlatformChange,
  fleetSize,
  onFleetSizeChange,
  dailyKm,
  onDailyKmChange,
  onBookFromCalculator,
}: RoiCalculatorSectionProps) {
  const metrics = useMemo(() => {
    const config = CALCULATOR_PLATFORMS[selectedPlatform] || CALCULATOR_PLATFORMS.truck;
    const monthlyKm = dailyKm * OPERATING_DAYS;
    const dieselCost = (monthlyKm / config.dieselEff) * DIESEL_PRICE;
    const cngCost = (monthlyKm / config.cngEff) * CNG_PRICE;

    const monthlySavingsPerVeh = Math.max(0, dieselCost - cngCost);
    const netSavingPercent =
      dieselCost > 0 ? Math.round((monthlySavingsPerVeh / dieselCost) * 100) : 0;
    const totalMonthlySavings = monthlySavingsPerVeh * fleetSize;
    const totalAnnualSavings = totalMonthlySavings * 12;

    const totalInvestment = config.kitCost * fleetSize;
    const paybackMonths =
      totalMonthlySavings > 0 ? (totalInvestment / totalMonthlySavings).toFixed(1) : '0.0';

    const dieselCO2 = ((monthlyKm * 12) / config.dieselEff) * 2.68;
    const cngCO2 = ((monthlyKm * 12) / config.cngEff) * 1.95;
    const co2Tons = Math.max(0, Math.round(((dieselCO2 - cngCO2) * fleetSize) / 1000));
    const co2Percent = dieselCO2 > 0 ? Math.round(((dieselCO2 - cngCO2) / dieselCO2) * 100) : 0;

    return {
      monthlyFormatted: `₹${Math.round(totalMonthlySavings).toLocaleString('en-IN')}`,
      perVehFormatted: `₹${Math.round(monthlySavingsPerVeh).toLocaleString('en-IN')} per vehicle`,
      annualFormatted: `₹${Math.round(totalAnnualSavings).toLocaleString('en-IN')}`,
      paybackLabel: `${paybackMonths} Months`,
      co2Label: `~${co2Tons.toLocaleString('en-IN')} Tons/Yr`,
      co2PercentLabel: `-${co2Percent}% CO₂ Emissions`,
      netSavingPercent,
    };
  }, [selectedPlatform, fleetSize, dailyKm]);

  return (
    <section
      id="savings-calculator"
      className="w-full py-20 lg:py-24 bg-[#0b1c30] text-white"
    >
      <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2">
            Commercial Fuel Savings Estimator
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Estimate Your Fleet Savings on CNG
          </h2>
          <p className="text-base text-slate-300 mt-3 leading-relaxed">
            See your projected monthly savings, annual operating cost reduction, and payback
            period based on Mumbai diesel and CNG rates.
          </p>
        </div>

        <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Controls Column */}
            <div className="lg:col-span-6 space-y-7 min-w-0">
              <div>
                <p className="text-sm font-semibold text-slate-800 mb-3">
                  1. Select Vehicle Platform
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {(Object.keys(CALCULATOR_PLATFORMS) as PlatformKey[]).map((key) => {
                    const item = CALCULATOR_PLATFORMS[key];
                    const active = selectedPlatform === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => onPlatformChange(key)}
                        className={`px-3 py-2.5 rounded-lg border text-xs font-semibold transition-colors duration-200 text-center truncate cursor-pointer ${
                          active
                            ? 'bg-[#006c4a] text-white border-[#006c4a]'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex justify-between items-baseline gap-2">
                  <label htmlFor="calc-fleet-size" className="text-sm font-semibold text-slate-800">
                    2. Fleet Size
                  </label>
                  <span className="text-lg font-mono font-bold text-[#006c4a] tabular-nums">
                    {fleetSize} {fleetSize === 1 ? 'Vehicle' : 'Vehicles'}
                  </span>
                </div>
                <input
                  id="calc-fleet-size"
                  type="range"
                  min={1}
                  max={100}
                  value={fleetSize}
                  onChange={(e) => onFleetSizeChange(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#006c4a]"
                />
                <div className="flex justify-between text-xs font-mono text-slate-500">
                  <span>1 Vehicle</span>
                  <span>50 Vehicles</span>
                  <span>100 Vehicles</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex justify-between items-baseline gap-2">
                  <label htmlFor="calc-daily-km" className="text-sm font-semibold text-slate-800">
                    3. Average Daily Distance
                  </label>
                  <span className="text-lg font-mono font-bold text-[#006c4a] tabular-nums">
                    {dailyKm} km/day
                  </span>
                </div>
                <input
                  id="calc-daily-km"
                  type="range"
                  min={50}
                  max={800}
                  step={25}
                  value={dailyKm}
                  onChange={(e) => onDailyKmChange(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#006c4a]"
                />
                <div className="flex justify-between text-xs font-mono text-slate-500">
                  <span>50 km</span>
                  <span>400 km</span>
                  <span>800 km</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 text-xs sm:text-sm text-slate-600 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="font-semibold text-slate-800">Mumbai Benchmark Rates:</span>
                <span className="font-mono">Diesel ₹{DIESEL_PRICE.toFixed(2)}/L</span>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono">CNG ₹{CNG_PRICE.toFixed(2)}/kg</span>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono">{OPERATING_DAYS} days/month</span>
              </div>
            </div>

            {/* Output Summary Column */}
            <div className="lg:col-span-6 bg-slate-50 rounded-2xl p-6 sm:p-7 border border-slate-200 flex flex-col justify-between min-w-0">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
                  <span className="text-sm font-semibold text-slate-800">
                    Projected Operational Savings
                  </span>
                  <span className="text-xs font-mono font-bold text-[#006c4a] tabular-nums">
                    ~{metrics.netSavingPercent}% Net Fuel Reduction
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                  <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 min-w-0 overflow-hidden">
                    <div className="text-xs text-slate-500 font-medium">Monthly Fuel Savings</div>
                    <div className="text-xl sm:text-2xl font-mono font-extrabold text-[#006c4a] mt-1 tabular-nums leading-tight break-words">
                      {metrics.monthlyFormatted}
                    </div>
                    <div className="text-xs text-slate-500 mt-1 tabular-nums">
                      {metrics.perVehFormatted}
                    </div>
                  </div>

                  <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 min-w-0 overflow-hidden">
                    <div className="text-xs text-slate-500 font-medium">Annual Fleet Savings</div>
                    <div className="text-xl sm:text-2xl font-mono font-extrabold text-[#006c4a] mt-1 tabular-nums leading-tight break-words">
                      {metrics.annualFormatted}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">Retained operating margin</div>
                  </div>

                  <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 min-w-0 overflow-hidden">
                    <div className="text-xs text-slate-500 font-medium">Estimated Payback</div>
                    <div className="text-xl sm:text-2xl font-mono font-extrabold text-[#0b1c30] mt-1 tabular-nums leading-tight break-words">
                      {metrics.paybackLabel}
                    </div>
                    <div className="text-xs text-[#006c4a] font-medium mt-1">Rapid breakeven</div>
                  </div>

                  <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 min-w-0 overflow-hidden">
                    <div className="text-xs text-slate-500 font-medium">Annual CO₂ Reduction</div>
                    <div className="text-xl sm:text-2xl font-mono font-extrabold text-sky-700 mt-1 tabular-nums leading-tight break-words">
                      {metrics.co2Label}
                    </div>
                    <div className="text-xs text-slate-500 mt-1 tabular-nums">
                      {metrics.co2PercentLabel}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onBookFromCalculator({
                      platform: selectedPlatform,
                      fleetSize,
                      dailyKm,
                      monthlySavingsFormatted: metrics.monthlyFormatted,
                    })
                  }
                  className="flex-1 text-center bg-[#006c4a] hover:bg-[#005137] text-white py-3 px-5 rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer"
                >
                  Request Fleet Quote
                </button>
                <a
                  href={`tel:${SITE_INFO.phonePrimary}`}
                  className="text-center border border-slate-300 hover:border-[#0b1c30] text-[#0b1c30] bg-white py-3 px-5 rounded-lg text-sm font-semibold transition-colors duration-200 whitespace-nowrap"
                >
                  Call {SITE_INFO.phonePrimary}
                </a>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
