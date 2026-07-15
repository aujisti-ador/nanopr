/**
 * Verified company + product facts (see CONTENT.md for provenance).
 * Locale-independent data shared by components and structured data.
 */

export const product = {
  name: 'NPSWS 002 Smart Body Composition Scale',
  brand: 'Nano Processor',
  model: 'NPSWS 002',
  sku: 'NPSWS-002',
  capacityKg: 180,
  capacityLb: 400,
  graduation: '0.05 kg / 0.1 lb',
  connectivity: 'Bluetooth 5.0, Wi-Fi',
  warrantyYears: 3,
  metricsCount: 13,
  priceCurrency: 'BDT',
};

/** Bangladesh primary contact — verified on the live nanoprocessor.net site. */
export const contact = {
  phone: '+880 1792-156431',
  phoneHref: 'tel:+8801792156431',
  email: 'info@nanoprocessor.net',
  emailHref: 'mailto:info@nanoprocessor.net',
  addressBD: 'Level-9, Al-Haz Shamsuddin Mansion, 17 Moghbazar, New Eskaton Road, Dhaka, Bangladesh',
  city: 'Dhaka',
  country: 'BD',
  // Retail listing — replace with the real Daraz product URL once live.
  retailUrl: 'https://www.daraz.com.bd/catalog/?q=nano%20processor%20body%20composition%20scale',
};

/** Corporate entities from product packaging (secondary — shown in footer). */
export const internationalOffices = [
  {
    region: 'Europe',
    name: 'Nano Processor Europe',
    address: 'Osterholzallee 144, 71636 Ludwigsburg, Germany',
    phone: '+49 741 6432236',
  },
  {
    region: 'United Kingdom',
    name: 'Nano Processor UK Limited',
    address: 'Beacon House, Stokenchurch Business Park, Ibstone Road, Stokenchurch, High Wycombe, HP14 3FE, United Kingdom',
    phone: '',
  },
  {
    region: 'Manufacturing',
    name: 'CMF Research & Development Co., Ltd',
    address: 'Unit 020, 3/F, Phase-2, Kwai Shing Industrial Building, 42–46 Tai Lin Pai Road, Kwai Chung, Hong Kong',
    phone: '',
  },
];

/** Social links — none exist yet. Fill hrefs when profiles go live; empty ones are hidden. */
export const socials: { label: string; icon: string; href: string }[] = [
  { label: 'Facebook', icon: 'facebook', href: '' },
  { label: 'Instagram', icon: 'instagram', href: '' },
  { label: 'YouTube', icon: 'youtube', href: '' },
];

export const brandDomain = 'nanoprocessor.net';
