export type CategoryId = 'all' | 'drip' | 'sprinklers' | 'rainpipe' | 'mulching';

export interface Product {
  id: string;
  slug: string;
  category: Exclude<CategoryId, 'all'>;
  name: { en: string; kn: string };
  subtitle: { en: string; kn: string };
  price: number;
  unit: { en: string; kn: string };
  specs: { en: string[]; kn: string[] };
  badge?: { en: string; kn: string };
  image: string;
  inStock: boolean;
}

export interface ServiceItem {
  id: string;
  step: string;
  title: { en: string; kn: string };
  description: { en: string; kn: string };
  highlights: { en: string[]; kn: string[] };
  ctaText: { en: string; kn: string };
}

export const SHOP_INFO = {
  name: {
    en: "Ashwini Enterprises",
    kn: "ಅಶ್ವಿನಿ ಎಂಟರ್‌ಪ್ರೈಸಸ್",
  },
  tagline: {
    en: "Precision Drip Irrigation, Sprinklers, Rain Pipes & Mulching Film",
    kn: "ಹನಿ ನೀರಾವರಿ, ಸ್ಪ್ರಿಂಕ್ಲರ್‌ಗಳು, ರೈನ್ ಪೈಪ್ ಮತ್ತು ಮಲ್ಚಿಂಗ್ ಪೇಪರ್ ವಿತರಕರು",
  },
  dealerBadge: {
    en: "Authorized Tufbore Irrigation Dealer • Kalaburagi",
    kn: "ಅಧಿಕೃತ ಟಫ್‌ಬೋರ್ (Tufbore) ಹನಿ ನೀರಾವರಿ ವಿತರಕರು • ಕಲಬುರಗಿ",
  },
  established: "Est. Kalaburagi, Karnataka",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  hours: {
    en: "Mon – Sat: 8:30 AM – 8:00 PM  |  Sun: 9:00 AM – 2:00 PM",
    kn: "ಸೋಮ – ಶನಿ: ಬೆಳಿಗ್ಗೆ 8:30 – ರಾತ್ರಿ 8:00  |  ಭಾನು: ಬೆಳಿಗ್ಗೆ 9:00 – ಮಧ್ಯಾಹ್ನ 2:00",
  },
  address: {
    en: "Ashwini Enterprises, Kalaburagi, Karnataka 585102",
    kn: "ಅಶ್ವಿನಿ ಎಂಟರ್‌ಪ್ರೈಸಸ್, ಕಲಬುರಗಿ, ಕರ್ನಾಟಕ 585102",
  },
  location: {
    lat: 17.3483177,
    lng: 76.8384758,
    placeUrl:
      "https://www.google.com/maps/place/Ashwini+Enterprises/@17.3483228,76.8359009,791m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3bc8c742a72e47f7:0x80ea8fba7d9ba587!8m2!3d17.3483177!4d76.8384758!16s%2Fg%2F11xt9nvzmf",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=17.3483177,76.8384758",
    embedUrl:
      "https://www.google.com/maps?q=17.3483177,76.8384758&z=17&output=embed",
    landmarks: {
      en: [
        "Easy pickup access for tractors, Bolero pickups & tempos right outside the shop.",
        "Direct loading of 500m drip coils, PVC sub-main pipes & mulching rolls.",
        "Share your village/farm pin on WhatsApp for same-day survey scheduling.",
      ],
      kn: [
        "ಅಂಗಡಿಯ ಮುಂಭಾಗದಲ್ಲೇ ಟ್ರ್ಯಾಕ್ಟರ್ ಮತ್ತು ಪಿಕಪ್ ವಾಹನಗಳಿಗೆ ಸುಲಭ ಲೋಡಿಂಗ್ ಸೌಲಭ್ಯ.",
        "500 ಮೀ. ಡ್ರಿಪ್ ಬಂಡಲ್‌ಗಳು ಮತ್ತು ಮಲ್ಚಿಂಗ್ ರೋಲ್‌ಗಳ ತಕ್ಷಣದ ವಿತರಣೆ.",
        "ಸ್ಥಳ ಪರಿಶೀಲನೆಗಾಗಿ ನಿಮ್ಮ ಜಮೀನಿನ ಲೊಕೇಶನ್ ಅನ್ನು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ.",
      ],
    },
  },
};

export const CATEGORIES: { id: CategoryId; label: { en: string; kn: string } }[] = [
  { id: 'all', label: { en: 'All Equipment', kn: 'ಎಲ್ಲಾ ಸಾಮಗ್ರಿಗಳು' } },
  { id: 'drip', label: { en: 'Drip Pipes & Laterals', kn: 'ಡ್ರಿಪ್ ಪೈಪ್‌ಗಳು' } },
  { id: 'mulching', label: { en: 'Mulching Paper', kn: 'ಮಲ್ಚಿಂಗ್ ಪೇಪರ್' } },
  { id: 'sprinklers', label: { en: 'Sprinklers & Filters', kn: 'ಸ್ಪ್ರಿಂಕ್ಲರ್ & ಫಿಲ್ಟರ್' } },
  { id: 'rainpipe', label: { en: 'Rain Pipes', kn: 'ರೈನ್ ಪೈಪ್‌ಗಳು' } },
];

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    slug: "16mm-inline-drip-pipe-40cm",
    category: "drip",
    name: {
      en: "16mm Inline Drip Lateral Pipe (40cm Spacing)",
      kn: "16mm ಇನ್‌ಲೈನ್ ಡ್ರಿಪ್ ಪೈಪ್ (40cm ಅಂತರ)",
    },
    subtitle: {
      en: "UV-stabilized virgin LLDPE coil engineered for row vegetables, chilli & cotton",
      kn: "ತರಕಾರಿ, ಮೆಣಸಿನಕಾಯಿ ಮತ್ತು ಹತ್ತಿ ಬೆಳೆಗಳಿಗೆ ಬಾಳಿಕೆ ಬರುವ UV-ಸ್ಥಿರೀಕೃತ ಡ್ರಿಪ್ ಬಂಡಲ್",
    },
    price: 2450,
    unit: { en: "per 500m Bundle", kn: "500 ಮೀ. ಬಂಡಲ್‌ಗೆ" },
    specs: {
      en: ["DIA: 16mm | WALL: 1.2mm", "DISCHARGE: 4.0 LPH", "ISI CERTIFIED • UV GRADE"],
      kn: ["ಗಾತ್ರ: 16mm | ದಪ್ಪ: 1.2mm", "ನೀರಿನ ಹರಿವು: 4.0 LPH", "ISI ಪ್ರಮಾಣಿತ • UV ರಕ್ಷಣೆ"],
    },
    badge: { en: "Best Seller", kn: "ಹೆಚ್ಚು ಮಾರಾಟ" },
    image: "/images/field-drip.webp",
    inStock: true,
  },
  {
    id: "prod-2",
    slug: "16mm-plain-lateral-pipe",
    category: "drip",
    name: {
      en: "16mm Plain Lateral Pipe (Orchard & Plantation)",
      kn: "16mm ಪ್ಲೇನ್ ಲ್ಯಾಟರಲ್ ಪೈಪ್ (ತೋಟಗಾರಿಕೆ ಬೆಳೆಗಳಿಗೆ)",
    },
    subtitle: {
      en: "Heavy-wall plain lateral for custom online dripper punching in fruit orchards",
      kn: "ನಿಂಬೆ, ದಾಳಿಂಬೆ, ಬಾಳೆ ಮತ್ತು ಹಣ್ಣಿನ ತೋಟಗಳಿಗೆ ಸೂಕ್ತವಾದ ಪೈಪ್",
    },
    price: 2150,
    unit: { en: "per 500m Bundle", kn: "500 ಮೀ. ಬಂಡಲ್‌ಗೆ" },
    specs: {
      en: ["DIA: 16mm | CLASS-2", "CRACK-RESISTANT POLYMER", "5+ YR FIELD LIFE"],
      kn: ["ಗಾತ್ರ: 16mm | ಕ್ಲಾಸ್-2", "ಬಿರುಕು ಬಿಡದ ಗಟ್ಟಿ ಪೈಪ್", "5+ ವರ್ಷಗಳ ಬಾಳಿಕೆ"],
    },
    image: "/images/shop-stock.webp",
    inStock: true,
  },
  {
    id: "prod-3",
    slug: "mulching-paper-25-micron",
    category: "mulching",
    name: {
      en: "Silver-Black Mulching Film (25 Micron)",
      kn: "ಸಿಲ್ವರ್-ಬ್ಲ್ಯಾಕ್ ಮಲ್ಚಿಂಗ್ ಪೇಪರ್ (25 ಮೈಕ್ರಾನ್)",
    },
    subtitle: {
      en: "High-reflectivity film for Watermelon, Muskmelon, Pumpkin & Tomato beds",
      kn: "ಕಲ್ಲಂಗಡಿ, ಕರಬೂಜ, ಕುಂಬಳಕಾಯಿ ಮತ್ತು ಟೊಮೆಟೊ ಬೆಳೆಗಳಿಗೆ ವಿಶೇಷ ಮಲ್ಚಿಂಗ್",
    },
    price: 1850,
    unit: { en: "per 400m Roll (1.2m)", kn: "400 ಮೀ. ರೋಲ್‌ಗೆ (1.2m)" },
    specs: {
      en: ["THICKNESS: 25 MICRON", "ZERO WEED GROWTH", "REPELS THRIPS & WHITEFLY"],
      kn: ["ದಪ್ಪ: 25 ಮೈಕ್ರಾನ್", "ಸಂಪೂರ್ಣ ಕಳೆ ನಿಯಂತ್ರಣ", "ಕೀಟ ಬಾಧೆ ತಡೆಯುವ ಬೆಳ್ಳಿ ಪದರ"],
    },
    badge: { en: "Watermelon & Pumpkin", kn: "ಕಲ್ಲಂಗಡಿ & ಕುಂಬಳಕಾಯಿ" },
    image: "/images/field-drip.webp",
    inStock: true,
  },
  {
    id: "prod-4",
    slug: "mulching-paper-30-micron",
    category: "mulching",
    name: {
      en: "Heavy-Duty Mulching Sheet (30 Micron)",
      kn: "ಹೆವಿ-ಡ್ಯೂಟಿ ಮಲ್ಚಿಂಗ್ ಶೀಟ್ (30 ಮೈಕ್ರಾನ್)",
    },
    subtitle: {
      en: "Extra tear-resistance for multi-harvest Capsicum, Ginger & Papaya crops",
      kn: "ದೊಡ್ಡ ಮೆಣಸಿನಕಾಯಿ, ಶುಂಠಿ ಮತ್ತು ಪಪ್ಪಾಯಿ ಬೆಳೆಗಳಿಗೆ ಹೆಚ್ಚಿನ ಬಾಳಿಕೆಯ ಶೀಟ್",
    },
    price: 2200,
    unit: { en: "per 400m Roll (1.2m)", kn: "400 ಮೀ. ರೋಲ್‌ಗೆ (1.2m)" },
    specs: {
      en: ["THICKNESS: 30 MICRON", "HIGH PUNCTURE STRENGTH", "PUNCHED / PLAIN OPTIONS"],
      kn: ["ದಪ್ಪ: 30 ಮೈಕ್ರಾನ್", "ಹರಿಯದ ಗಟ್ಟಿ ಗುಣಮಟ್ಟ", "ರಂಧ್ರಗಳಿರುವ ರೋಲ್ ಲಭ್ಯ"],
    },
    image: "/images/shop-stock.webp",
    inStock: true,
  },
  {
    id: "prod-5",
    slug: "micro-sprinkler-kit",
    category: "sprinklers",
    name: {
      en: "360° Rotary Micro & Mini Sprinkler Set",
      kn: "360° ರೋಟರಿ ಮೈಕ್ರೋ & ಮಿನಿ ಸ್ಪ್ರಿಂಕ್ಲರ್ ಸೆಟ್",
    },
    subtitle: {
      en: "Uniform droplet distribution for groundnut, onion, leafy greens & nurseries",
      kn: "ಶೇಂಗಾ, ಈರುಳ್ಳಿ, ಸೊಪ್ಪು ಮತ್ತು ನರ್ಸರಿಗಳಿಗೆ ಸಮನಾದ ನೀರಿನ ಸಿಂಪಡಣೆ",
    },
    price: 145,
    unit: { en: "per Complete Set", kn: "ಒಂದು ಪೂರ್ಣ ಸೆಟ್‌ಗೆ" },
    specs: {
      en: ["RADIUS: 6–10 METERS", "LOW PRESSURE OPERATION", "ANTI-CLOG SWIVEL HEAD"],
      kn: ["ವ್ಯಾಪ್ತಿ: 6–10 ಮೀಟರ್", "ಕಡಿಮೆ ಒತ್ತಡದಲ್ಲೂ ಕೆಲಸ", "ಕಸ ಸಿಲುಕದ ನोजಲ್"],
    },
    image: "/images/field-sprinkler.webp",
    inStock: true,
  },
  {
    id: "prod-6",
    slug: "laser-punched-rain-pipe",
    category: "rainpipe",
    name: {
      en: "40mm Laser-Punched Rain Pipe (100m Bundle)",
      kn: "40mm ಲೇಸರ್ ರೈನ್ ಪೈಪ್ (100 ಮೀ. ಬಂಡಲ್)",
    },
    subtitle: {
      en: "Gentle rain-like spray across 20ft width; portable, foldable & reusable",
      kn: "20 ಅಡಿ ಅಗಲದವರೆಗೆ ಮಳೆಯಂತೆ ನೀರು ಸಿಂಪಡಣೆ; ಸುಲಭವಾಗಿ ಸುತ್ತಿ ಇಡಬಹುದು",
    },
    price: 1650,
    unit: { en: "per 100m Bundle", kn: "100 ಮೀ. ಬಂಡಲ್‌ಗೆ" },
    specs: {
      en: ["SIZE: 40mm | NANO HOLES", "SPRAY WIDTH: 18–20 FT", "FAST TOOL-FREE LAYING"],
      kn: ["ಗಾತ್ರ: 40mm | ಲೇಸರ್ ರಂಧ್ರ", "ಸಿಂಪಡಣೆ ಅಗಲ: 18–20 ಅಡಿ", "ಸುಲಭ ಜೋಡಣೆ & ಮರುಬಳಕೆ"],
    },
    badge: { en: "Quick Setup", kn: "ಸುಲಭ ಅಳವಡಿಕೆ" },
    image: "/images/field-sprinkler.webp",
    inStock: true,
  },
  {
    id: "prod-7",
    slug: "venturi-injector-screen-filter",
    category: "sprinklers",
    name: {
      en: "Screen / Disc Filter & Venturi Fertilizer Kit",
      kn: "ಸ್ಕ್ರೀನ್ / ಡಿಸ್ಕ್ ಫಿಲ್ಟರ್ & ವೆಂಚುರಿ ಗೊಬ್ಬರ ಕಿಟ್",
    },
    subtitle: {
      en: "Blocks sand/algae from clogging drippers and feeds liquid fertilizer to roots",
      kn: "ಡ್ರಿಪ್ಪರ್‌ಗಳಲ್ಲಿ ಕಸ ಸಿಲುಕದಂತೆ ತಡೆಯುತ್ತದೆ ಮತ್ತು ನೇರವಾಗಿ ಬೇರಿಗೆ ಗೊಬ್ಬರ ನೀಡುತ್ತದೆ",
    },
    price: 1350,
    unit: { en: "per 2-Inch Filter Unit", kn: "2-ಇಂಚಿನ ಫಿಲ್ಟರ್‌ಗೆ" },
    specs: {
      en: ["PORT: 2 INCH (25 m³/hr)", "120 MESH STAINLESS CORE", "QUICK FLUSH VALVE"],
      kn: ["ಗಾತ್ರ: 2 ಇಂಚು (25 m³/hr)", "120 ಮೆಶ್ ಸ್ಟೇನ್‌ಲೆಸ್ ಕೋರ್", "ಸುಲಭ ಫ್ಲಶ್ ವಾಲ್ವ್"],
    },
    image: "/images/shop-fittings.webp",
    inStock: true,
  },
  {
    id: "prod-8",
    slug: "drip-fittings-accessories-pack",
    category: "sprinklers",
    name: {
      en: "Drip Fittings (Grommet, Take-off, End Cap, Cock)",
      kn: "ಡ್ರಿಪ್ ಫಿಟ್ಟಿಂಗ್ಸ್ (ಗ್ರೋಮೆಟ್, ಟೇಕ್-ಆಫ್, ಎಂಡ್ ಕ್ಯಾಪ್, ವಾಲ್ವ್)",
    },
    subtitle: {
      en: "High-grip virgin polymer connectors, joiners, lateral valves & punch tools",
      kn: "ನೀರು ಸೋರಿಕೆಯಾಗದ ಗಟ್ಟಿಮುಟ್ಟಾದ ಜಾಯ್ನರ್‌ಗಳು, ವಾಲ್ವ್‌ಗಳು ಮತ್ತು ಪಂಚ್ ಉಪಕರಣಗಳು",
    },
    price: 450,
    unit: { en: "per 100-Pc Pack", kn: "100 ಪೀಸ್ ಪ್ಯಾಕ್‌ಗೆ" },
    specs: {
      en: ["16mm BARBED GRIP", "ZERO-LEAK SEAL", "ALL SPARES IN STOCK"],
      kn: ["16mm ಬಿಗಿಯಾದ ಹಿಡಿತ", "ನೀರು ಸೋರಿಕೆ ಇಲ್ಲ", "ಎಲ್ಲಾ ಬಿಡಿಭಾಗ ಲಭ್ಯ"],
    },
    image: "/images/shop-fittings.webp",
    inStock: true,
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "service-survey",
    step: "01",
    title: {
      en: "On-Site Farm Land Survey & Material Estimation",
      kn: "ಜಮೀನಿನ ಸ್ಥಳ ಪರಿಶೀಲನೆ ಮತ್ತು ಸಾಮಗ್ರಿ ಅಂದಾಜು (Land Survey)",
    },
    description: {
      en: "Before you spend a single rupee, our technician visits your plot, checks borewell/pump head pressure, measures row spacing, and calculates the exact count of drip bundles, PVC mainlines, and fittings needed.",
      kn: "ನೀವು ಖರೀದಿಸುವ ಮೊದಲೇ ನಮ್ಮ ತಂತ್ರಜ್ಞರು ನಿಮ್ಮ ಹೊಲಕ್ಕೆ ಭೇಟಿ ನೀಡಿ, ಬೋರ್‌ವೆಲ್ ಒತ್ತಡ ಮತ್ತು ಸಾಲುಗಳ ಅಳತೆ ಮಾಡಿ ನಿಖರವಾದ ಸಾಮಗ್ರಿ ಅಂದಾಜು ಪಟ್ಟಿ ನೀಡುತ್ತಾರೆ.",
    },
    highlights: {
      en: [
        "Exact acre-by-acre bundle & pipe count (zero wastage)",
        "Pump HP & elevation pressure verification",
        "Written itemized rate quote before purchase",
      ],
      kn: [
        "ಎಕರೆವಾರು ನಿಖರವಾದ ಬಂಡಲ್ ಮತ್ತು ಪೈಪ್ ಲೆಕ್ಕಾಚಾರ",
        "ಪಂಪ್ ಸಾಮರ್ಥ್ಯ ಮತ್ತು ನೀರಿನ ಒತ್ತಡದ ಪರಿಶೀಲನೆ",
        "ಖರೀದಿಸುವ ಮೊದಲೇ ಲಿಖಿತ ದರ ಪಟ್ಟಿ",
      ],
    },
    ctaText: {
      en: "Schedule Farm Survey",
      kn: "ಜಮೀನು ಸರ್ವೆ ಬುಕ್ ಮಾಡಿ",
    },
  },
  {
    id: "service-install",
    step: "02",
    title: {
      en: "Complete Field Laying & Pressure Testing",
      kn: "ಸಂಪೂರ್ಣ ಡ್ರಿಪ್ ಅಳವಡಿಕೆ ಮತ್ತು ನೀರಿನ ಪರೀಕ್ಷೆ (Installation)",
    },
    description: {
      en: "Our trained field crew handles trenching, PVC sub-main solvent jointing, screen filter & venturi assembly, lateral punching, and live pressure testing down to the tail-end emitter.",
      kn: "ಮುಖ್ಯ ಪೈಪ್ ಜೋಡಣೆ, ಫಿಲ್ಟರ್, ವೆಂಚುರಿ ಮತ್ತು ಕೊನೆಯ ಸಾಲಿನವರೆಗೆ ಸಮನಾಗಿ ನೀರು ಹರಿಯುವಂತೆ ನಮ್ಮ ನುರಿತ ತಂಡವು ನಿಮ್ಮ ಜಮೀನಿನಲ್ಲಿ ಸಂಪೂರ್ಣ ವ್ಯವಸ್ಥೆಯನ್ನು ಅಳವಡಿಸಿಕೊಡುತ್ತದೆ.",
    },
    highlights: {
      en: [
        "Experienced local installation technicians",
        "Filter, venturi & sub-mainline assembly",
        "Live tail-end water discharge check before handover",
      ],
      kn: [
        "ಅನುಭವಿ ಸ್ಥಳೀಯ ಅಳವಡಿಕೆ ತಂತ್ರಜ್ಞರು",
        "ಫಿಲ್ಟರ್, ವೆಂಚುರಿ ಮತ್ತು ಮುಖ್ಯ ಪೈಪ್ ಜೋಡಣೆ",
        "ಕೊನೆಯ ಸಾಲಿನವರೆಗೆ ನೀರು ಹರಿಯುವುದನ್ನು ಪರೀಕ್ಷಿಸಲಾಗುತ್ತದೆ",
      ],
    },
    ctaText: {
      en: "Book Installation Crew",
      kn: "ಅಳವಡಿಕೆ ತಂಡವನ್ನು ಕರೆಸಿ",
    },
  },
];
