export const SITE = {
  brandName: 'Clearline Home',
  legalName: 'Clearline Home Solutions LLC',
  domain: 'getinternetonline.us',
  url: 'https://getinternetonline.us',
  phoneDisplay: '+1 (866) 482-2715',
  phoneShort: '(866) 482-2715',
  phoneHref: 'tel:+18664822715',
  phoneRaw: '+18664822715',
  email: 'support@getinternetonline.us',
  hours: 'Mon – Sun, 8:00 AM – 10:00 PM EST',
  year: 2026,
} as const;

export type ServiceId = 'internet' | 'tv' | 'security';

export interface ServiceDetail {
  id: ServiceId;
  eyebrow: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  ctaLabel: string;
  specs: { label: string; value: string }[];
  highlights: string[];
}

export const SERVICES: ServiceDetail[] = [
  {
    id: 'internet',
    eyebrow: '01 / Home Broadband',
    title: 'Fiber, Coax & Fixed 5G Matched to Your Actual Line',
    summary:
      'Advertised headline speeds rarely tell the full story. Upload stability, router placement, and whether fiber or coax terminates at your curb determine how smoothly your household works, streams, and games.',
    image: '/images/service-internet.jpg',
    imageAlt: 'Sunlit modern home office with oak shelving and a minimalist wireless mesh router',
    imageCaption: 'Street-qualified fiber, cable broadband, and multi-room Wi-Fi 6E/7 coverage.',
    ctaLabel: 'Check Internet Lines at Your Address',
    specs: [
      { label: 'Typical Tiers', value: '300 Mbps – 2 Gbps' },
      { label: 'Upload Profile', value: 'Symmetrical Fiber or High-Split Coax' },
      { label: 'Home Hardware', value: 'Wi-Fi 6E / Mesh Ready' },
    ],
    highlights: [
      'Street-by-street verification of fiber-to-the-home, cable broadband, and 5G wireless availability',
      'Clear breakdown of promotional vs. standard monthly rates, equipment fees, and data policies',
      'Practical guidance on when to rent a provider gateway versus pairing your own mesh system',
    ],
  },
  {
    id: 'tv',
    eyebrow: '02 / Cable & Live TV',
    title: 'Live Broadcasts, Regional Sports & On-Demand Without Channel Bloat',
    summary:
      'Paying for two hundred channels you never open makes little sense. We help you line up local affiliates, regional sports networks, news, and family entertainment with the right DVR storage and multi-room setup.',
    image: '/images/service-tv.jpg',
    imageAlt: 'Warm contemporary living room with a sleek wall-mounted 4K television above a walnut console',
    imageCaption: 'Live local channels, regional sports coverage, cloud DVR, and 4K set-top options.',
    ctaLabel: 'Review Live TV Lineups',
    specs: [
      { label: 'Channel Tiers', value: '75+ to 220+ Live Channels' },
      { label: 'Recording', value: 'Multi-Stream Cloud & Whole-Home DVR' },
      { label: 'Viewing', value: '4K HDR Boxes & Companion Apps' },
    ],
    highlights: [
      'Confirm exact regional sports networks (RSNs) and local broadcast affiliates for your ZIP code',
      'Compare traditional cable boxes against app-enabled streaming receivers to cut monthly box fees',
      'Coordinate internet + cable TV bundle discounts without locking into unnecessary add-ons',
    ],
  },
  {
    id: 'security',
    eyebrow: '03 / Smart Home Security',
    title: 'Entryway Visibility, Perimeter Sensors & 24/7 Monitored Response',
    summary:
      'Effective home protection fits your floor plan rather than forcing an oversized hardware kit. Build around front-door visibility, window and door contact sensors, cellular backup, and round-the-clock dispatch.',
    image: '/images/service-security.jpg',
    imageAlt: 'Modern American home front entryway with a sleek matte-charcoal smart video doorbell beside a timber door',
    imageCaption: 'Video doorbells, smart locks, indoor/outdoor cameras, and cellular-backed monitoring.',
    ctaLabel: 'Plan Your Home Security Setup',
    specs: [
      { label: 'Monitoring', value: '24/7 UL-Listed Professional Dispatch' },
      { label: 'Backup Link', value: 'Dual-Path Wi-Fi + LTE Cellular' },
      { label: 'Installation', value: 'Pro Technician or Guided Self-Install' },
    ],
    highlights: [
      'Right-sized sensor counts for apartments, townhomes, and multi-story single-family properties',
      'Dedicated cellular and battery backup so alarms remain active during power or Wi-Fi outages',
      'Transparent overview of hardware ownership, monitoring agreements, and mobile app controls',
    ],
  },
];

export interface ComparisonRow {
  technology: string;
  downloadRange: string;
  uploadStability: string;
  latency: string;
  idealFor: string;
}

export const INTERNET_COMPARISON: ComparisonRow[] = [
  {
    technology: 'Fiber Optic (FTTH)',
    downloadRange: '300 Mbps – 2+ Gbps',
    uploadStability: 'Symmetrical (matches download)',
    latency: '5 – 12 ms',
    idealFor: 'Remote work video calls, cloud backups, smart security cameras, 4K streaming households',
  },
  {
    technology: 'Cable Broadband (DOCSIS)',
    downloadRange: '200 Mbps – 1.2 Gbps',
    uploadStability: '20 – 200 Mbps (higher on mid/high-split)',
    latency: '14 – 28 ms',
    idealFor: 'Widely available suburban & metro homes needing fast downloads and cable TV bundling',
  },
  {
    technology: 'Fixed 5G Home Wireless',
    downloadRange: '100 – 400 Mbps',
    uploadStability: '15 – 50 Mbps (tower-dependent)',
    latency: '22 – 45 ms',
    idealFor: 'Quick plug-and-play setup, renters, or addresses awaiting wired fiber expansion',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Verify Street-Level Infrastructure',
    description:
      'Broadband lines and TV franchises can change from one block to the next. Call our desk so we can check what physically serves your exact street address.',
    detail: 'Checks wired fiber, coax broadband, fixed 5G, and regional broadcast availability.',
  },
  {
    number: '02',
    title: 'Match Plans, Equipment & Real Monthly Cost',
    description:
      'We walk through bandwidth tiers, channel packages, or security sensors side by side—including router fees, DVR boxes, and post-promotional pricing—before you decide.',
    detail: 'Zero scripted upsells. Clear answers on contract vs. no-contract terms.',
  },
  {
    number: '03',
    title: 'Schedule Activation & Home Setup',
    description:
      'Once you choose the setup that fits your household, we help submit your order and coordinate self-install kit delivery or an on-site technician window.',
    detail: 'Single phone call to align internet, cable TV, and security timelines.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is Clearline Home Solutions LLC (getinternetonline.us), and how does your desk work?',
    answer:
      'Clearline Home Solutions LLC operates getinternetonline.us as an independent residential connectivity and home security consultation and order-assistance desk. Instead of calling multiple carriers to piece together speeds, channel lineups, and security hardware, you can call +1 (866) 482-2715 once to review what reaches your street and place an order for eligible services.',
  },
  {
    question: 'Why do I need an address check instead of relying on ZIP code estimates alone?',
    answer:
      'Two houses in the same ZIP code can sit on completely different utility infrastructure—one street may have newly trenched fiber optic lines while a neighboring block relies on cable coax or fixed 5G wireless. Checking your exact street address avoids ordering a tier your building cannot support.',
  },
  {
    question: 'Do I have to bundle internet, cable TV, and home security together?',
    answer:
      'No. Every service can be ordered standalone. Bundling internet with live TV or adding home security can occasionally unlock multi-service credits or simplify installation into fewer technician visits, and we will tell you honestly whether bundling actually saves money at your address.',
  },
  {
    question: 'Are there annual contracts or hidden equipment fees?',
    answer:
      'Terms depend on the specific carrier, package, and hardware option you choose. Many residential internet plans today are month-to-month with no annual contract, while certain promotional TV bundles or financed security equipment packages carry term commitments. We review every fee and term clearly before any order is confirmed.',
  },
  {
    question: 'Can I use my own Wi-Fi router or mesh system?',
    answer:
      'In most residential broadband setups, yes. Using your own Wi-Fi 6E or Wi-Fi 7 mesh system can eliminate monthly equipment rental charges and improve upstairs or backyard coverage. During your call, we can note whether a carrier gateway is required for voice/fiber ONT handoff or if bring-your-own hardware is supported.',
  },
  {
    question: 'How fast can service be activated after I call?',
    answer:
      'If your home already has an active coax or fiber drop, self-installation kits typically ship within 2–4 business days and activate the same day they arrive. New line installations, multi-TV wiring, or professionally mounted security systems are generally scheduled within 3–7 days depending on local technician calendars.',
  },
];

