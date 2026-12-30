export interface StoreConfig {
  storeName: string;
  shortBrandFirst: string;
  shortBrandSecond: string;
  tagline: string;
  establishedYear: number;
  googleRating: number;
  googleReviewCount: number;
  address: {
    line1: string;
    sector: string;
    city: string;
    state: string;
    pincode: string;
    fullAddress: string;
    landmark: string;
  };
  timings: string;
  deliveryHighlight: string;
  whatsappNumber: string;
  displayPhone: string;
  telHref: string;
  email: string;
  googleMapsUrl: string;
  googleSheetCsvUrl: string;
  fsda: {
    circularNumber: string;
    circularTitle: string;
    authorityName: string;
    licenceHolder: string;
    form20LicenceNo: string;
    form21LicenceNo: string;
    licenceValidity: string;
    pharmacist: {
      name: string;
      uppcRegNo: string;
      qualification: string;
      dutyHours: string;
      portraitUrl: string;
    };
  };
}

export const storeConfig: StoreConfig = {
  storeName: 'The Medicure Chemists',
  shortBrandFirst: 'THE MEDICURE',
  shortBrandSecond: 'CHEMISTS',
  tagline: 'Trusted Neighbourhood Pharmacy in Sector 50, Noida',
  establishedYear: 2001,
  googleRating: 4.5,
  googleReviewCount: 122,
  address: {
    line1: 'Central Market, B-1/2, B Block',
    sector: 'Sector 50',
    city: 'Noida',
    state: 'Uttar Pradesh',
    pincode: '201303',
    fullAddress:
      'Central Market, B-1/2, B Block, Sector 50, Noida, Uttar Pradesh 201303',
    landmark: 'Near Noida City Centre Metro Station',
  },
  timings: 'Opens 9:00 AM Daily',
  deliveryHighlight: 'Fast Local Delivery in Sector 50 & Nearby Noida',
  whatsappNumber: '919899057930',
  displayPhone: '+91 98990 57930',
  telHref: 'tel:+919899057930',
  email: 'contact@medicurechemists.in',
  googleMapsUrl: 'https://maps.app.goo.gl/jVwcYYxADgvSyJKq8',
  googleSheetCsvUrl: '',
  fsda: {
    circularNumber: 'FSDA/OC/2026-27/3208',
    circularTitle:
      'UP FSDA Mandatory Pharmacy Disclosure & Weekly Medicine Stock Portal',
    authorityName:
      'Food Safety and Drug Administration (FSDA), Uttar Pradesh',
    licenceHolder: 'Aakash Kumar',
    form20LicenceNo: 'UP-GBN-20-XXXX-2001 (Placeholder)',
    form21LicenceNo: 'UP-GBN-21-XXXX-2001 (Placeholder)',
    licenceValidity: 'Valid & Active — Retail Drug Licence (Form 20 & Form 21)',
    pharmacist: {
      name: 'Registered Pharmacist Name (Placeholder)',
      uppcRegNo: 'UPPC/REG/XXXXX (Placeholder)',
      qualification: 'D.Pharm / B.Pharm (Placeholder)',
      dutyHours: '9:00 AM Onwards Daily',
      portraitUrl: '',
    },
  },
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${storeConfig.whatsappNumber}?text=${encoded}`;
}

export const serviceCards = [
  {
    id: 'oncology-hiv',
    title: 'Oncology & HIV Care',
    subtitle: 'Specialised Life-Saving Medicines',
    description:
      'Authentic Cancer (Oncology) and HIV/ART prescription medications handled with temperature integrity and confidential pharmacist support.',
    badge: 'Specialised Rx',
    accentBg: 'bg-red-50',
    accentText: 'text-red-600',
    borderHover: 'hover:border-red-200',
    whatsappQuery:
      'Hello The Medicure Chemists, I would like to enquire about an Oncology / HIV prescription medicine.',
  },
  {
    id: 'medical-devices',
    title: 'Medical Devices',
    subtitle: 'Omron, Accu-Chek & Diagnostics',
    description:
      'Genuine Omron BP monitors & nebulisers, Accu-Chek glucometers & test strips, digital thermometers, and fingertip pulse oximeters.',
    badge: 'Warranty Backed',
    accentBg: 'bg-primary-50',
    accentText: 'text-primary-600',
    borderHover: 'hover:border-primary-200',
    whatsappQuery:
      'Hello The Medicure Chemists, I want to check availability for Omron / Accu-Chek medical devices.',
  },
  {
    id: 'baby-skin-care',
    title: 'Baby & Skin Care',
    subtitle: 'Paediatric & Derma Essentials',
    description:
      'Trusted baby diapers, infant washes, gentle moisturisers, sunscreens, and dermatologist-recommended daily skincare products.',
    badge: 'Family Care',
    accentBg: 'bg-cyan-50',
    accentText: 'text-cyan-600',
    borderHover: 'hover:border-cyan-200',
    whatsappQuery:
      'Hello The Medicure Chemists, I would like to order Baby Care / Skin Care essentials.',
  },
  {
    id: 'bp-supplements',
    title: 'BP Testing & Supplements',
    subtitle: 'In-Store Check & Clinical Nutrition',
    description:
      'Walk-in blood pressure monitoring at our Sector 50 counter along with Ensure, diabetic nutrition, multivitamins, and immunity boosters.',
    badge: 'Daily Wellness',
    accentBg: 'bg-green-50',
    accentText: 'text-green-600',
    borderHover: 'hover:border-green-200',
    whatsappQuery:
      'Hello The Medicure Chemists, I would like to enquire about supplements or in-store BP testing.',
  },
] as const;

export const customerReviews = [
  {
    name: 'Rajesh Sharma',
    locality: 'Sector 50, Noida',
    rating: 5,
    text: 'Been visiting The Medicure Chemists in Central Market for years. They always keep genuine specialised oncology medicines and guide properly on storage.',
    timeAgo: 'Verified Google Review',
  },
  {
    name: 'Meenakshi Verma',
    locality: 'Sector 51, Noida',
    rating: 5,
    text: 'Picked up an Omron nebuliser and Accu-Chek strips at short notice. Very polite staff, fast WhatsApp response, and reliable stock availability.',
    timeAgo: 'Verified Google Review',
  },
  {
    name: 'Ankit Malhotra',
    locality: 'Near City Centre Metro',
    rating: 4,
    text: 'Trusted chemist shop since 2001. Helpful with monthly BP & diabetes refills and quick home delivery around Sector 50.',
    timeAgo: 'Verified Google Review',
  },
] as const;
