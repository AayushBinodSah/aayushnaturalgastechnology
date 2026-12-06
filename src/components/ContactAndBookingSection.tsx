import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { PlatformKey, SITE_INFO } from '../data/siteData';
import { SectionReveal } from './SectionReveal';

export interface BookingPrefill {
  platform: PlatformKey | 'mixed';
  countBucket: string;
  notes: string;
  nonce: number;
}

interface ContactAndBookingSectionProps {
  prefill: BookingPrefill;
}

interface SubmittedRecord {
  name: string;
  phone: string;
  platform: string;
  hub: string;
}

export function ContactAndBookingSection({ prefill }: ContactAndBookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [platform, setPlatform] = useState<string>(prefill.platform);
  const [countBucket, setCountBucket] = useState<string>(prefill.countBucket);
  const [hub, setHub] = useState('');
  const [notes, setNotes] = useState(prefill.notes);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedRecord | null>(null);

  useEffect(() => {
    if (prefill.nonce > 0) {
      setPlatform(prefill.platform);
      setCountBucket(prefill.countBucket);
      if (prefill.notes) {
        setNotes(prefill.notes);
      }
      setSubmittedRecord(null);
      setErrorMsg('');
    }
  }, [prefill]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = name.trim();
    const digits = phone.replace(/\D/g, '');
    const cleanHub = hub.trim();

    if (cleanName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (digits.length < 9 || digits.length > 13) {
      setErrorMsg('Please enter a valid 10-digit contact phone number.');
      return;
    }
    if (cleanHub.length < 2) {
      setErrorMsg('Please enter your preferred location in Mumbai / MMR.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedRecord({
        name: cleanName,
        phone: phone.trim(),
        platform,
        hub: cleanHub,
      });
    }, 300);
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setName('');
    setPhone('');
    setCompany('');
    setHub('');
    setNotes('');
    setErrorMsg('');
  };

  return (
    <>
      {/* OFFICIAL CHEMBUR WORKS HUB CONTACT & SERVICES */}
      <section
        id="contact-works"
        className="w-full py-20 lg:py-24 bg-white border-b border-slate-200"
      >
        <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Contact Address & Hours */}
            <div className="lg:col-span-6 space-y-6 min-w-0">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#006c4a] mb-2">
                  Official Works &amp; Inspection Centre
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1c30] tracking-tight">
                  Visit Our Chembur Works Hub
                </h2>
                <p className="text-base text-slate-600 mt-3 leading-relaxed">
                  Equipped with computerized diagnostics, sequential CNG calibrators, multi-bay
                  fitment stations, and an official Cylinder Collection &amp; Hydro-Testing
                  Center.
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4 text-sm overflow-hidden">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#006c4a] shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-[#0b1c30]">Workshop Address</div>
                    <p className="text-slate-600 mt-0.5 leading-relaxed break-words">
                      {SITE_INFO.addressFull}
                    </p>
                    <a
                      href={SITE_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#006c4a] hover:underline mt-2"
                    >
                      Get Directions on Google Maps
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-slate-200">
                  <Phone className="w-5 h-5 text-[#006c4a] shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-[#0b1c30]">Direct Phone Numbers</div>
                    <div className="flex flex-wrap gap-2 text-[#006c4a] font-semibold font-mono mt-0.5">
                      <a className="hover:underline" href={`tel:${SITE_INFO.phonePrimary}`}>
                        {SITE_INFO.phonePrimary}
                      </a>
                      <span className="text-slate-400">/</span>
                      <a className="hover:underline" href={`tel:${SITE_INFO.phoneSecondary}`}>
                        {SITE_INFO.phoneSecondary}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-slate-200">
                  <Mail className="w-5 h-5 text-[#006c4a] shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-[#0b1c30]">Email Address</div>
                    <a
                      className="text-[#006c4a] font-mono hover:underline break-all mt-0.5 inline-block"
                      href={`mailto:${SITE_INFO.email}`}
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-slate-200">
                  <Clock className="w-5 h-5 text-[#006c4a] shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-[#0b1c30]">Working Hours</div>
                    <p className="text-slate-600 mt-0.5">{SITE_INFO.hours} (Sunday Closed)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-slate-200">
                  <ShieldCheck className="w-5 h-5 text-[#006c4a] shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-[#0b1c30]">Government Registrations</div>
                    <p className="text-slate-600 font-mono text-xs mt-0.5 leading-relaxed break-words">
                      GSTIN: <span className="font-bold text-[#006c4a]">{SITE_INFO.gstin}</span> ·{' '}
                      {SITE_INFO.udyamNo} · TC: {SITE_INFO.tcNumber}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Scope of Services */}
            <div className="lg:col-span-6 bg-[#0b1c30] text-white p-7 sm:p-9 rounded-2xl border border-slate-800 min-w-0 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-800">
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  Official Scope of Services
                </span>
                <span className="text-xs font-mono text-slate-300 whitespace-nowrap shrink-0">
                  LMV · LCV · HCV
                </span>
              </div>

              <div className="mt-6 space-y-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-white text-base leading-snug">
                      CNG Retrofitting
                    </h3>
                    <p className="text-slate-300 mt-1 leading-relaxed">
                      Specialized installation of sequential and dual-fuel CNG delivery kits for
                      heavy trucks, intercity buses, commercial delivery vans, and passenger cars.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-white text-base leading-snug">
                      Sales &amp; Service of CNG Kits &amp; Genuine Spares
                    </h3>
                    <p className="text-slate-300 mt-1 leading-relaxed">
                      Authorized distributor for Tomasetto Achille, Mijo Auto Gas, Go Natural CNG,
                      NGK spark plugs, injectors, reducers, and seamless SS-304 piping.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-white text-base leading-snug">
                      Authorized Cylinder Collection &amp; Hydro-Testing Hub
                    </h3>
                    <p className="text-slate-300 mt-1 leading-relaxed">
                      Mandatory 3-year hydrostatic stretch testing, PESO recertification, valve
                      servicing, and burst-pressure safety inspections.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap gap-3">
                <a
                  href={`tel:${SITE_INFO.phonePrimary}`}
                  className="bg-[#006c4a] hover:bg-emerald-600 text-white px-5 py-3 rounded-lg text-sm font-semibold transition-colors duration-200 whitespace-nowrap"
                >
                  Call Direct: {SITE_INFO.phonePrimary}
                </a>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="bg-slate-800 hover:bg-slate-700 text-white px-5 py-3 rounded-lg text-sm font-semibold transition-colors duration-200 whitespace-nowrap"
                >
                  Email Works Hub
                </a>
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* INSPECTION & QUOTE INQUIRY SECTION */}
      <section id="book-audit" className="w-full py-20 lg:py-24 bg-slate-50">
        <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Info Panel */}
              <div className="lg:col-span-5 bg-[#0b1c30] text-white p-7 sm:p-9 flex flex-col justify-between min-w-0">
                <div className="space-y-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    Schedule an Inspection
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    Book Your Vehicle Inspection at Chembur Works
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    Our automotive engineers will inspect your vehicle, check engine compression,
                    and coordinate all RTO &amp; PESO endorsement paperwork.
                  </p>
                  <ul className="space-y-3 pt-2 text-sm text-slate-200">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Complimentary Engine Dyno &amp; Compression Check</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>CNG Fitment &amp; Microsecond ECU Calibration</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Complete RTO &amp; PESO Documentation Handover</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-10 pt-5 border-t border-slate-800 text-xs font-mono text-slate-400">
                  <span className="text-slate-300 uppercase">Direct Helpline</span>
                  <div className="text-emerald-400 font-bold text-base mt-1">
                    {SITE_INFO.phonePrimary} / {SITE_INFO.phoneSecondary}
                  </div>
                  <div className="mt-1">{SITE_INFO.locationShort}</div>
                </div>
              </div>

              {/* Right Inquiry Form */}
              <div className="lg:col-span-7 p-7 sm:p-9 bg-white min-w-0">
                {submittedRecord ? (
                  <div className="h-full flex flex-col justify-center py-6 space-y-5">
                    <div className="inline-flex items-center gap-2 text-[#006c4a] text-sm font-semibold">
                      <CheckCircle2 className="w-5 h-5" />
                      Inquiry Submitted Successfully
                    </div>
                    <h4 className="text-2xl font-extrabold text-[#0b1c30]">
                      Thank you, {submittedRecord.name}
                    </h4>
                    <p className="text-base text-slate-600 leading-relaxed">
                      Our Chembur workshop desk has received your inspection request for{' '}
                      <span className="font-semibold text-slate-900">{submittedRecord.hub}</span>{' '}
                      and will call you on{' '}
                      <span className="font-mono font-semibold text-slate-900">
                        {submittedRecord.phone}
                      </span>{' '}
                      during business hours ({SITE_INFO.hours}).
                    </p>
                    <p className="text-sm text-slate-600">
                      For urgent fleet bookings or cylinder hydro-testing slots, call us directly at{' '}
                      <a
                        href={`tel:${SITE_INFO.phonePrimary}`}
                        className="font-mono font-semibold text-[#006c4a] hover:underline"
                      >
                        {SITE_INFO.phonePrimary}
                      </a>{' '}
                      or{' '}
                      <a
                        href={`tel:${SITE_INFO.phoneSecondary}`}
                        className="font-mono font-semibold text-[#006c4a] hover:underline"
                      >
                        {SITE_INFO.phoneSecondary}
                      </a>
                      .
                    </p>
                    <div>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="px-5 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="user-name"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="user-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Vikram Sharma"
                          className="w-full h-11 px-3.5 border border-slate-300 rounded-lg text-sm transition-all duration-200 focus:outline-none focus:border-[#006c4a] focus:ring-2 focus:ring-[#006c4a]/20"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="user-phone"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="user-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="9967748299"
                          className="w-full h-11 px-3.5 border border-slate-300 rounded-lg text-sm transition-all duration-200 focus:outline-none focus:border-[#006c4a] focus:ring-2 focus:ring-[#006c4a]/20"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="user-company"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Fleet / Company Name
                        </label>
                        <input
                          id="user-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="e.g. Express Haulage Logistics"
                          className="w-full h-11 px-3.5 border border-slate-300 rounded-lg text-sm transition-all duration-200 focus:outline-none focus:border-[#006c4a] focus:ring-2 focus:ring-[#006c4a]/20"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="user-platform"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Vehicle Platform *
                        </label>
                        <select
                          id="user-platform"
                          required
                          value={platform}
                          onChange={(e) => setPlatform(e.target.value)}
                          className="w-full h-11 px-3.5 border border-slate-300 rounded-lg text-sm transition-all duration-200 focus:outline-none focus:border-[#006c4a] focus:ring-2 focus:ring-[#006c4a]/20 bg-white"
                        >
                          <option value="truck">Heavy Commercial Trucks (Multi-Axle)</option>
                          <option value="bus">Intercity &amp; Transit Buses</option>
                          <option value="lcv">
                            4-Wheeler LCV / Cabs (Dzire, Ace, Bolero)
                          </option>
                          <option value="auto">3-Wheeler Auto Rickshaws (Bajaj / TVS)</option>
                          <option value="mixed">Mixed Fleet (5+ Vehicles)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="user-count"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Number of Vehicles
                        </label>
                        <select
                          id="user-count"
                          value={countBucket}
                          onChange={(e) => setCountBucket(e.target.value)}
                          className="w-full h-11 px-3.5 border border-slate-300 rounded-lg text-sm transition-all duration-200 focus:outline-none focus:border-[#006c4a] focus:ring-2 focus:ring-[#006c4a]/20 bg-white"
                        >
                          <option value="1">1 - 5 Vehicles</option>
                          <option value="6">6 - 20 Vehicles</option>
                          <option value="21">21 - 50 Vehicles</option>
                          <option value="50+">50+ Commercial Vehicles (Fleet Package)</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="user-hub"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Location / Area *
                        </label>
                        <input
                          id="user-hub"
                          type="text"
                          required
                          value={hub}
                          onChange={(e) => setHub(e.target.value)}
                          placeholder="e.g. Chembur, Navi Mumbai, Thane"
                          className="w-full h-11 px-3.5 border border-slate-300 rounded-lg text-sm transition-all duration-200 focus:outline-none focus:border-[#006c4a] focus:ring-2 focus:ring-[#006c4a]/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="user-notes"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Specific Requirements / Notes
                      </label>
                      <textarea
                        id="user-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share your daily running distance, cylinder capacity preference, or hydro-testing requirements..."
                        className="w-full p-3.5 border border-slate-300 rounded-lg text-sm transition-all duration-200 focus:outline-none focus:border-[#006c4a] focus:ring-2 focus:ring-[#006c4a]/20"
                      />
                    </div>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm font-medium"
                      >
                        {errorMsg}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#006c4a] hover:bg-[#005137] disabled:opacity-60 text-white py-3.5 px-6 rounded-lg font-semibold text-sm transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>
                        {isSubmitting
                          ? 'Submitting Inquiry...'
                          : 'Request Priority Inspection & Free Quote'}
                      </span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>
    </>
  );
}
