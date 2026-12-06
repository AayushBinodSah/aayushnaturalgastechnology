export type PlatformKey = 'truck' | 'bus' | 'lcv' | 'auto';

export interface CertificateItem {
  id: string;
  authorityTag: string;
  scopeBadge: string;
  title: string;
  imageUrl: string;
  enlargeImageUrl: string;
  imageAlt: string;
  footerLabel: string;
  metadata: {
    label: string;
    value: string;
    highlight?: boolean;
    mono?: boolean;
    stacked?: boolean;
  }[];
}

export interface YardItem {
  id: string;
  category: 'fleet' | 'hydro';
  badge: string;
  badgeTone: 'navy' | 'green';
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  footerLeft: string;
  footerRight: string;
}

export interface VehiclePlatform {
  id: PlatformKey;
  segmentLabel: string;
  segmentHighlight: boolean;
  title: string;
  description: string;
  ctaLabel: string;
  specs: {
    label: string;
    value: string;
    accent?: boolean;
  }[];
}

export interface PlatformCalcConfig {
  id: PlatformKey;
  label: string;
  dieselEff: number;
  cngEff: number;
  kitCost: number;
  defaultDailyKm: number;
}

export interface WorkflowStage {
  step: string;
  title: string;
  description: string;
  statusNote: string;
}

export const SITE_INFO = {
  companyName: 'Aayush Natural Gas Technology',
  shortTag: 'TC / RTO Approved CNG RF Centre',
  gstin: '27ETLPS4272Q1ZK',
  udyamNo: 'UDYAM-MH-33-0087496',
  tcNumber: 'MH03/TC/568 & 568(A)',
  locationShort: 'Chembur, Mumbai - 400074',
  addressFull:
    'Aayush Natural Gas Technology, Gr. Floor, Shree Ganesh Patel Nagar, Anik Mahul Road, Chembur, Mumbai - 400074.',
  phonePrimary: '9967748299',
  phoneSecondary: '9867090290',
  email: 'binods127@gmail.com',
  hours: 'Mon – Sat: 9:30 AM – 7:30 PM',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Aayush+Natural+Gas+Technology+Anik+Mahul+Road+Chembur+Mumbai+400074',
  logoHeaderUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAlCIRn6nscyJKVXSGbUZGjqbKhNw8qGOt0oN3MZthzLppLrhUqIkK_92UMMsmt5JR3L8JFkxEnmgc67cKlyvWWE4kdYHZJJzUXvD36tnQWq7YXgxuQyFBxozjtDMnGVerc8ZOIzbVOZ7DSQU5wLToC9g2IWAJZPVTky4GHsbOIxhfUilTh_Jyu1ebBeApjKfPzqOC-AGwRfQ09bhpFeabr-6nHA4IlzmCblIfYDhh_P5eFSkmJHo-6ZlkT0DvnHoFZg2w',
  logoFooterUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAcUPP27-iIGy2ChTNs2Q7NGPi9F2GWSGQdepm7TcgyHKgHzmOyiLZNf7QRtIQ6NjQ6CpGdxYXxriNt3gcAY6h1qbYdeL5QBniX_HgCV9e91VMQPiDmfTl0-10ZP75MDjTzRWQu91fdMTw4FDcnwPpqOo6E08SOow8WnfM5W8fKPnBJDRyWi601upXWzhhqzjDyo9tmJBqR2fJ9U1ggUShSPJs1a8JYLeEQQZ1JUuwYlpSWAME59BdiNFO92QGdU5r98cA',
  heroImageUrl: '/assets/aistudio/Screenshot_2026-12-06_150748_20123703.png',
};

export const AUTHORIZED_BRANDS = [
  { name: 'TOMASETTO ACHILLE', sub: 'Sequential Systems', highlight: false },
  { name: 'MIJO AUTO GAS', sub: 'Gas Injectors & Kits', highlight: false },
  { name: 'NGK SPARK PLUGS', sub: 'Dedicated CNG Plugs', highlight: false },
  { name: 'GO NATURAL CNG', sub: 'Clean Fuel Tech', highlight: false },
  { name: 'CYLINDER COLLECTION HUB', sub: 'Hydro-Testing Center', highlight: true },
];

export const KEY_STATS = [
  {
    value: '14,200+',
    label: 'Vehicles Converted',
    sub: 'Commercial & Passenger',
    tone: 'emerald' as const,
  },
  {
    value: '55% - 62%',
    label: 'Avg Fuel Cost Savings',
    sub: 'Diesel vs CNG Parity',
    tone: 'emerald' as const,
  },
  {
    value: '42,000 T',
    label: 'Annual CO₂ Reduced',
    sub: 'ESG Metric',
    tone: 'sky' as const,
  },
  {
    value: '48 hrs',
    label: 'Average Turnaround',
    sub: 'Minimal Fleet Downtime',
    tone: 'white' as const,
  },
  {
    value: '100%',
    label: 'RTO & PESO Passed',
    sub: 'Endorsed on RC Book',
    tone: 'emerald' as const,
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'udyam',
    authorityTag: 'Govt. of India · MSME',
    scopeBadge: 'National Portal',
    title: 'Udyam Registration Certificate',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCRtHJ1dHr2hTBIif_hCEGZdqztr65LTIoQV2tqu6qG1T4836fZHsFgBoDG51HnMG0orVpUS8V9hssSvpONa9h6ebH0MXUHfOOAUrFO6EVlBmfYN0nugpiWFBEhriZAcdM_sIfqIHZKKkD62Ld6kk1H0ZcJnkP8MRLdCGPjW2x0YaQ4nxCRZTLLePtd3lB7Wg7te0R8keX9fXR988E-LnWmPJZID4J3_IOblxhrtzUpjET7hT3GYG8j6SY2KD18TX4RXD8',
    enlargeImageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBenS6S3jv9nbGiUYR13guI_5KupgPma2lPbdz1tV4Xbh1JPMkrJBNZ5Zej3CW0BjF1qp0oN3L6EoImg7zHyQw5Ox7hxkGlJLpFhnMcQdRBa0MFFe_irSsO59yWbY7M4KHyM5ZouOLMmX_Jauwx9E0ftWabjHUq3TfOWU2phLG1o2pCcQjoHsUWDCARqn5OUDO0ajORB1lahYEnR-9_HngF3EUfeYu-R9kolCtkLCumVkmlkP_IszfXeoGQhQenubu18ms',
    imageAlt: 'Government of India Udyam Registration Certificate',
    footerLabel: 'Central MSME Verified',
    metadata: [
      { label: 'Udyam Reg. No', value: 'UDYAM-MH-33-0087496', highlight: true, mono: true },
      { label: 'Enterprise', value: 'AAYUSH NATURAL GAS TECH' },
      { label: 'Enterprise Type', value: 'Micro Services', highlight: true },
      { label: 'Udyog Aadhaar (UAM)', value: 'MH33E0043649', mono: true, stacked: true },
      {
        label: 'Classification',
        value: 'NIC 74909 — Other Professional, Scientific & Technical Activities',
        stacked: true,
      },
    ],
  },
  {
    id: 'form17',
    authorityTag: 'Form No-17 · Rule 35(1)',
    scopeBadge: 'Valid India',
    title: 'Trade Certificate (RTO Mumbai)',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBVQJY3EWurOyPhueFnwEh7-TaCF7JS7lW-APQKP2OEHP7al4r79zmTC9A7CiH-UqDX_2lHQTdqUZUm6MSmjnynvHma_ILUQDG8VVVwrrkPEa7Pmy8-pNhomIWUjEVdIHqnnwuttJWu9rBHdQjQ5KDgXM2Oz5agaViLKXLaBv1m-bvrsLP5ewwtrJWz9sLd5PxR69lvB70PkmMcVno5MbNyWMAA6pQL5akn2kXYiW0RdK3qfRkSanOn8DLY3Nygxbf1coU',
    enlargeImageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD-YYvuJ73UN-xcuwSfRZ6i91Fn2EkDHVAHEZB42yW2OAtGmrmbljv9LAbDab3BqFVN4VYOCEK25ioEibnUoGhTyGwfmMCm7qQdGf0uyg5USq1WLGcL0eld1-PLUeyM2jPsATCWpKK1nZZ15vVE-Pm__JH-xxKT8q4L7GhOEj5KkooeozPpAc05sD0QlPtDcVXvdXmAl1mxRT0YwhIM-ZP3jT6Yjfu-YAVncT2qrDZOwtWHRQ-uUmem2g7DEAVz1zOw_i8',
    imageAlt: 'Form No-17 Trade Certificate Dy RTO Mumbai East',
    footerLabel: 'RTO Stamped & Valid',
    metadata: [
      {
        label: 'Certificate No',
        value: 'MH03/TC/568 (LMV-NT) / MH03/TC/568(A) (HGV-TR)',
        mono: true,
      },
      { label: 'Holder', value: 'M/S AAYUSH NATURAL GAS' },
      { label: 'Vehicle Scope', value: 'LMV(NT) & HGV(TR)', highlight: true, mono: true },
      { label: 'Authority', value: 'Dy. RTO Mumbai (East) Wadala' },
    ],
  },
  {
    id: 'tc-sanction',
    authorityTag: 'TC Maharashtra Sanction',
    scopeBadge: 'State Govt',
    title: 'Workshop Sanction Order (Ref. No. 2540)',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAZzFCaG8CfN0emkWjULAgC71c08KbsH4jdj2aUuNkJa6SEO7knEVQpdRUUZjKhfx407jSMKe9xoDhFyJHBxZZvcHSq-QK33N4J-AqdcKHWrEM4IxTV_m-epY04wbu6bwn-rlkpi0KaHzhVEkIyYjpV71ynLbwaKYxppghupfn9iWKwAEy2sNsJ_A8fMc8Kf8ENff3Wt_WvsOZwGcKC800afW0N3q8AoynXkHog-kbfUg4DC83fLtdXBWFakTIaZBoH1So',
    enlargeImageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAW6DM0bnFauSJqv3ILxRsbMsSg3xuanov1SyYWT2LZtMOx142o8ucUbZHIzvz_2Eo9R7IZRXKUoxioLMv6rbym7kYduuCOGPfecjvFectYigT9e7yNH1eWO8LLlOt4ASpw5-u6xkyb_LwzjYVdGISjHgqKEKPkzNDrnvjOtg9p3-iGcQKMAHKOfpmARJj2yTO3ieGKzTVQYlvGFnr6_KSUA2uRpm2s6ps2yuv9VlYzf0OcZQhAlY3XU0dH-HbemaK7-rg',
    imageAlt: 'Maharashtra Transport Commissioner Workshop Sanction Order',
    footerLabel: 'TC Sanction Order',
    metadata: [
      {
        label: 'Order Dispatch No',
        value: 'Desk 2(1) / Outward No. 2540 · 20 Feb 2023',
        mono: true,
        stacked: true,
      },
      { label: 'Recognized Workshop', value: 'Aayush Natural Gas, Chembur', stacked: true },
      {
        label: 'Homologated Kits',
        value: 'MIJO CNG, TOMASETTO & SUV CNG SOLUTION',
        highlight: true,
        mono: true,
        stacked: true,
      },
      { label: 'Vehicle Scope', value: 'Four-Wheelers & Heavy Vehicles (HCV & 4-W)' },
      { label: 'Statutory Rules', value: 'CMVR Rules 115 & 126', mono: true },
    ],
  },
];

export const YARD_GALLERY: YardItem[] = [
  {
    id: 'yard-mail-van',
    category: 'fleet',
    badge: 'National Logistics Fleet Turnaround',
    badgeTone: 'navy',
    title: 'Commercial Mail & Parcel Van Fleet',
    description:
      'Active conversion staging of national logistics mail vans and commercial transport carriers at our Chembur yard.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCzjkb7p72FBvSaEQ5PE0PCkdHQYgyyR9mUWV-ogY94C0NIoQDAZLp9UqWoqSQvCMl-T2Y-dkl_maPGZ4PWx4JnCVWB0s6DXOl6kf4uRFqtwi8iql_mFkaQedYUKVsPQDN0uHlEwC5ZjfOAL-boehWDo11O8qZAyV9JoYwjeSmU_uVQj8voo_8IgsO2_BlpWwrzgSnM0XSK5YfIhuuqbjULzEaGNPZOA7gRpL9XTkK9X6Dq7cBhiOWLUpiSV467TtUmArM',
    imageAlt: 'Commercial heavy tipper trucks lined up in Chembur retrofit workshop yard',
    footerLeft: 'Government Fleet Endorsed',
    footerRight: 'Chembur Yard',
  },
  {
    id: 'yard-hydro-hub',
    category: 'hydro',
    badge: 'PESO Tested Inventory',
    badgeTone: 'green',
    title: 'Cylinder Collection & Hydro-Testing Hub',
    description:
      'Fresh consignment of brand-new Type-1 seamless carbon-steel high pressure cylinders staged on pallets, hydro-tested to 340 bar burst threshold.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAk2U3jbfwz6u8lbTsc3BeVcWYMk0lVWLh9RUAv3HQY_47SMVUN23jO9zCu9EMXQVS6_5K4cbRsqeLkT3ZgJnPgy3ObFXzBmlY5NlbXhBJV9ePNfSlplIhxJSyomRllWAdRgddaMM_NAEoW6aaWNkt0xhpkYGhAmsrNjIT2t5cjv5B8NR4REGPBbPf-itSYajbMbVqhbrwtHwcAELIRQFTUmUiUvGed6Rw8LD0RZJjJWuibW4sZutkw53pE3xpQwDiboQs',
    imageAlt: 'PESO approved CNG cylinders palletized in staging yard',
    footerLeft: '340 Bar Hydro-Tested',
    footerRight: 'PESO Certified',
  },
  {
    id: 'yard-cargo',
    category: 'fleet',
    badge: 'Commercial Haulage Fleet',
    badgeTone: 'navy',
    title: 'Air Freight & Heavy Commercial Logistics',
    description:
      'Commercial logistics carriers and urban transport trucks fitted with sequential dual-fuel injection systems to maximize fuel displacement.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBoxXDiNvO9ftwvD_iTXJLyyO6I9IAdyom9Dg-Zm3vAOhks4_DvCETbAmrJhq_KvCVkGhRad363WQ_yIiLPXwU7xOS8x9mL68gAKyf1xA_N1gkb_IQIhG-x2-Sw6fpxNKlDam1Hz_mXclCahCK-lyhCYLc6LcK0MtNl6msKkxlpNtZnxKksdW-TJVOTcc8_ZbewoLxNxkJniiFQLr3sr6eNM7YOTPM8IxkM0vJThKGhSaMkb4c3XNeGcdl_0Jz9stOmfYA',
    imageAlt: 'Red commercial cargo transport trucks lined up in Chembur retrofit workshop yard',
    footerLeft: 'Sequential Dual-Fuel',
    footerRight: 'Air Freight Logistics',
  },
  {
    id: 'yard-chassis',
    category: 'fleet',
    badge: 'Precision Under-Chassis Fitment',
    badgeTone: 'green',
    title: 'Heavy Haulage Under-Chassis Engineering',
    description:
      'Specialized underbody cascade cylinder integration with heavy-duty structural impact cages and stainless steel seamless 304 gas lines.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDy6v_4v8SK6owW918MJCNS75RklZaDZoC4BywjImODaG_6-jOxQ41lfuLlq2vXW0-yt810rjGjfyU--cEJbdJSQRztd1Dcd5rIdZE5OHTR8JXGYJp-0VPhXL4r-Z8spGp6qaBiOO9EkILMLordLzxk9RTLIZKat0TM3f2ka-n6xh6Cx0n9jBgjWYbF0JyP6nrwWWQy1IT11-N4XNisiasRlVqZplwyrQUSWSmWZHDEfUdATBWfSulLSA',
    imageAlt: 'Commercial cargo container truck chassis showing underbody CNG cylinders',
    footerLeft: '100% Deck Space Saved',
    footerRight: 'Heavy Duty Guard',
  },
  {
    id: 'yard-multibay',
    category: 'fleet',
    badge: 'High-Volume Bay',
    badgeTone: 'navy',
    title: 'Multi-Bay Fleet Turnaround',
    description:
      'Concurrent multi-vehicle conversion line capable of executing up to 10 commercial truck or van conversions simultaneously.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBRYWyR93f1ttA6Qkhj-HWHfVajW9LDjRwLz6csMda7Zx9zvEvWXc-BRz9NMnEKPUpX2p6H0IVVM3kiIOJdaH5KyVHdb8rJpGVP10SCx6YgusjLm1pRzdN6Gy7ewqzB88nTK-43j0t3AYU-8tAQho5rZRT9Ig-Kyr0ZobiNKySE8JuFJcXMIqmD4D5Y7Xsy0eDcJSw_ndUMoNPVTd-3GndqYIdjqpisJ3nbIsjgsvvLnvnSemcELFNPyhcMktwVpr8MEws',
    imageAlt: 'Line of mail trucks receiving retrofit in Mumbai yard',
    footerLeft: '48-Hour Turnaround',
    footerRight: 'Rapid Commissioning',
  },
  {
    id: 'yard-inspection',
    category: 'hydro',
    badge: 'Safety Inspection',
    badgeTone: 'green',
    title: 'On-Site Hydro-Testing & Inspection',
    description:
      'Rigorous nitrogen leak testing and high-pressure hydrostatic inspections performed before riveting compliance identity plates.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCvFVC1T9jnuShXFeelTRkyHhH7pdzl4YUvJlauFYpL4EpyLXhaSkaRQmAxRZ99qNFxKaLfkO_oGOI_5ORM1kR0Zr3v9w2BbodszhPsoLsYvgKqoOeU29ZCQIHKBWREoTNTtVxn5IhP2owTyXW9gJklZ8ynCg5EmSizJKMhqnbkG4Y6m8eY2JTAcdAOPhUVrPQPn1qBXEcT3EaOHKgVB_V253Az6oifyLdZt60OrGJcpgaPiXB5ZVG7IWmgi6UpE51Sojg',
    imageAlt: 'Lineup of commercial transport fleet trucks staged at Chembur retrofit workshop',
    footerLeft: 'Nitrogen Leak Tested',
    footerRight: 'RTO Stamping',
  },
];

export const VEHICLE_PLATFORMS: VehiclePlatform[] = [
  {
    id: 'truck',
    segmentLabel: 'Heavy Duty HCV',
    segmentHighlight: true,
    title: 'Multi-Axle Heavy Trucks',
    description:
      'Diesel Dual-Fuel sequential gas injection for long-haul transport. Retains high torque with massive operational expenditure reduction.',
    ctaLabel: 'Request Truck Audit',
    specs: [
      { label: 'GVW Capacity', value: '16T to 49T' },
      { label: 'Range', value: 'Up to 500 km' },
      { label: 'Torque Retention', value: '90% Baseline', accent: true },
      { label: 'OEM Brands', value: 'Tata, Leyland, Eicher' },
    ],
  },
  {
    id: 'bus',
    segmentLabel: 'Passenger Transit',
    segmentHighlight: false,
    title: 'Intercity & School Buses',
    description:
      'Under-chassis lightweight cascade cylinder fitment. Zero passenger cabin compromise, smooth acceleration, and zero smoke.',
    ctaLabel: 'Request Bus Audit',
    specs: [
      { label: 'Fleet Scope', value: 'Intercity & Staff' },
      { label: 'Noise', value: '-40% Decibels', accent: true },
      { label: 'Luggage Space', value: '100% Retained' },
      { label: 'Soot', value: '0% Black Smoke', accent: true },
    ],
  },
  {
    id: 'lcv',
    segmentLabel: 'LCVs & Cabs',
    segmentHighlight: false,
    title: '4-Wheelers & LCV Fleets',
    description:
      'Italian sequential injection systems for delivery pickups, app cabs, intra-city freight couriers, and company fleet sedans.',
    ctaLabel: 'Request LCV Audit',
    specs: [
      { label: 'Target', value: 'TATA 407, Eicher 1059' },
      { label: 'Switch', value: 'Sequential, Conventional' },
      { label: 'AC Power', value: '15% Power Drop', accent: true },
      { label: 'Payback', value: '6.5 - 11.5 Months', accent: true },
    ],
  },
  {
    id: 'auto',
    segmentLabel: 'Urban Last-Mile',
    segmentHighlight: true,
    title: '3-Wheeler Auto Rickshaws',
    description:
      'Vibration-resistant conversion kits tailored for urban passenger auto rickshaws and last-mile cargo three-wheelers.',
    ctaLabel: 'Request Auto Audit',
    specs: [
      { label: 'Models', value: 'Bajaj, TVS, Piaggio' },
      { label: 'Payback', value: '180 to 365 Days', accent: true },
      { label: 'Daily Profit', value: '+₹500 / Shift', accent: true },
      { label: 'Safety Valve', value: 'Dual Solenoid' },
    ],
  },
];

export const CALCULATOR_PLATFORMS: Record<PlatformKey, PlatformCalcConfig> = {
  truck: {
    id: 'truck',
    label: 'Heavy Truck',
    dieselEff: 3.5,
    cngEff: 4.2,
    kitCost: 185000,
    defaultDailyKm: 300,
  },
  bus: {
    id: 'bus',
    label: 'Transit Bus',
    dieselEff: 4.2,
    cngEff: 4.8,
    kitCost: 165000,
    defaultDailyKm: 250,
  },
  lcv: {
    id: 'lcv',
    label: 'LCV / Taxi',
    dieselEff: 14.0,
    cngEff: 20.0,
    kitCost: 48000,
    defaultDailyKm: 200,
  },
  auto: {
    id: 'auto',
    label: '3-W Auto',
    dieselEff: 22.0,
    cngEff: 32.0,
    kitCost: 28000,
    defaultDailyKm: 150,
  },
};

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: '01',
    title: 'Dyno Scan & Diagnostics',
    description:
      'Complete pre-conversion computer scan, engine cylinder compression analysis, oxygen baseline checks, and chassis stress inspection.',
    statusNote: 'Pre-Scan Clearance Passed',
  },
  {
    step: '02',
    title: 'HP/SS Piping & Kit Fitment',
    description:
      'Precision installation of high-speed Italian gas injectors, seamless SS-304 high-pressure fuel lines, and vibration-damped structural brackets.',
    statusNote: 'Seamless 304 High-Pressure',
  },
  {
    step: '03',
    title: '300-340 Bar Hydro-Test & ECU',
    description:
      'High-pressure nitrogen leak detection followed by 200–250 bar pressure verification. Microsecond ECU tuning for clean torque curve alignment.',
    statusNote: 'Hydro-Tested & Calibrated',
  },
  {
    step: '04',
    title: 'RTO & Plate Punching',
    description:
      'ARAI / ICAT / VRDE certification dossier generation, PESO compliance stamp plate riveting, and official fuel notation update directly on RC Book.',
    statusNote: '100% Legal Registration',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Is Aayush Natural Gas Technology authorized for official RTO RC Book endorsement?',
    answer:
      'Yes. We hold Trade Certificates MH03/TC/568 (LMV-NT) and MH03/TC/568(A) (HGV-TR) from Dy. RTO Mumbai (East) Wadala along with Maharashtra Transport Commissioner Workshop Sanction Order Ref. No. 2540. Every conversion includes ARAI / ICAT / VRDE documentation and compliance plate riveting for legal RC Book endorsement.',
  },
  {
    question: 'How long does a commercial vehicle CNG retrofit take at your Chembur workshop?',
    answer:
      'Most passenger cars, LCVs, and multi-axle commercial vehicles are completed within 24 to 48 hours, including pre-fitment diagnostics, stainless steel piping, nitrogen leak testing, ECU calibration, and compliance documentation. Our multi-bay facility can process multiple fleet vehicles concurrently.',
  },
  {
    question: 'How often is CNG cylinder hydro-testing required under PESO regulations?',
    answer:
      'Under PESO guidelines, all high-pressure CNG cylinders must undergo mandatory hydrostatic stretch testing every 3 years. Our Chembur facility operates as an Authorized Cylinder Collection Hub providing complete cylinder removal, 340 bar hydro-testing, PESO recertification, and re-installation.',
  },
  {
    question: 'Which CNG kit brands and spare parts do you supply and service?',
    answer:
      'We are an authorized installer and spares supplier for homologated systems including Tomasetto Achille sequential systems, Mijo Auto Gas kits and injectors, Go Natural CNG components, and dedicated NGK CNG spark plugs, alongside seamless SS-304 high-pressure piping and solenoid safety valves.',
  },
  {
    question: 'Which vehicle categories are eligible for CNG conversion?',
    answer:
      'We are licensed to retrofit Light Motor Vehicles (LMV — private cars and taxis), Light Commercial Vehicles (LCV — delivery vans, Tata 407, Eicher 1059, pickups), Heavy Commercial Vehicles (HCV — 16T to 49T multi-axle trucks and intercity/school buses), as well as 3-wheeler auto rickshaws.',
  },
];

