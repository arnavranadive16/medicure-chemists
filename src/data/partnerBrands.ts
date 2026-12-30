export interface PartnerBrand {
  name: string;
  logoPath?: string;
  mark: string;
  bg: string;
  fg: string;
  shape: 'rounded' | 'circle' | 'pill' | 'hex';
}

export const PARTNER_BRANDS: PartnerBrand[] = [
  { name: 'Sun Pharma', logoPath: '/logos/sun-pharma.png', mark: 'SUN', bg: '#fef3c7', fg: '#d97706', shape: 'circle' },
  { name: 'Cipla', logoPath: '/logos/cipla.png', mark: 'C', bg: '#0284c7', fg: '#ffffff', shape: 'rounded' },
  { name: "Dr. Reddy's", logoPath: '/logos/dr-reddys.jpg', mark: 'DRL', bg: '#f3e8ff', fg: '#6b21a8', shape: 'circle' },
  { name: 'Zydus', logoPath: '/logos/zydus.png', mark: 'Z', bg: '#ccfbf1', fg: '#0f766e', shape: 'circle' },
  { name: 'Lupin', mark: 'LUPIN', bg: '#dcfce7', fg: '#15803d', shape: 'pill' },
  { name: 'Abbott India', logoPath: '/logos/abbott-india.png', mark: 'a', bg: '#eff6ff', fg: '#1d4ed8', shape: 'rounded' },
  { name: 'Pfizer', logoPath: '/logos/pfizer.png', mark: 'Pf', bg: '#e0f2fe', fg: '#0369a1', shape: 'pill' },
  { name: 'GSK', logoPath: '/logos/gsk.png', mark: 'G', bg: '#ea580c', fg: '#ffffff', shape: 'rounded' },
  { name: 'Novartis', logoPath: '/logos/novartis.png', mark: 'NV', bg: '#fff7ed', fg: '#c2410c', shape: 'pill' },
  { name: 'Sanofi', logoPath: '/logos/sanofi.png', mark: 'S', bg: '#f3e8ff', fg: '#1e1b4b', shape: 'circle' },

  { name: 'Mankind', mark: 'M', bg: '#e0f2fe', fg: '#0284c7', shape: 'rounded' },
  { name: 'Torrent', mark: 'T', bg: '#1e1b4b', fg: '#ffffff', shape: 'rounded' },
  { name: 'Alkem', logoPath: '/logos/alkem.ico', mark: 'a', bg: '#dbeafe', fg: '#1e40af', shape: 'hex' },
  { name: 'Intas', logoPath: '/logos/intas.png', mark: 'INTAS', bg: '#ecfeff', fg: '#0891b2', shape: 'pill' },
  { name: 'Glenmark', logoPath: '/logos/glenmark.jpg', mark: 'G', bg: '#dc2626', fg: '#ffffff', shape: 'circle' },
  { name: 'Emcure', logoPath: '/logos/emcure.jpg', mark: 'E', bg: '#9d174d', fg: '#ffffff', shape: 'rounded' },
  { name: 'Wockhardt', logoPath: '/logos/wockhardt.png', mark: 'W', bg: '#fee2e2', fg: '#dc2626', shape: 'rounded' },
  { name: 'Ajanta', logoPath: '/logos/ajanta.png', mark: 'aj', bg: '#f3e8ff', fg: '#7e22ce', shape: 'pill' },
  { name: 'J.B. Chemicals', logoPath: '/logos/jb-chemicals.ico', mark: 'JB', bg: '#ea580c', fg: '#ffffff', shape: 'rounded' },
  { name: 'Micro Labs', logoPath: '/logos/micro-labs.ico', mark: 'ML', bg: '#e0f2fe', fg: '#0369a1', shape: 'rounded' },

  { name: 'Himalaya', logoPath: '/logos/himalaya.png', mark: 'H', bg: '#ffedd5', fg: '#ea580c', shape: 'circle' },
  { name: 'Dabur', logoPath: '/logos/dabur.jpg', mark: 'D', bg: '#9f1239', fg: '#ffffff', shape: 'rounded' },
  { name: 'Bayer India', logoPath: '/logos/bayer-india.png', mark: 'BAYER', bg: '#ecfdf5', fg: '#059669', shape: 'circle' },
  { name: 'J&J', logoPath: '/logos/jnj.png', mark: 'J&J', bg: '#fef2f2', fg: '#dc2626', shape: 'pill' },
  { name: "Johnson's Baby", logoPath: '/logos/johnsons-baby.ico', mark: 'JB', bg: '#eff6ff', fg: '#2563eb', shape: 'circle' },
  { name: 'Nestlé', logoPath: '/logos/nestle.png', mark: 'N', bg: '#f1f5f9', fg: '#334155', shape: 'rounded' },
  { name: 'Reckitt', logoPath: '/logos/reckitt.png', mark: 'R', bg: '#fce7f3', fg: '#db2777', shape: 'circle' },
  { name: 'Merck', logoPath: '/logos/merck.png', mark: 'M', bg: '#ccfbf1', fg: '#0d9488', shape: 'circle' },
  { name: 'AstraZeneca', logoPath: '/logos/astrazeneca.png', mark: 'AZ', bg: '#fef3c7', fg: '#b45309', shape: 'hex' },
  { name: 'Boehringer', logoPath: '/logos/boehringer.png', mark: 'BI', bg: '#dcfce7', fg: '#15803d', shape: 'rounded' },

  { name: 'Roche India', logoPath: '/logos/roche-india.png', mark: 'Roche', bg: '#eff6ff', fg: '#1d4ed8', shape: 'hex' },
  { name: 'Biocon', mark: 'B', bg: '#1e3a8a', fg: '#ffffff', shape: 'rounded' },
  { name: 'IPCA Labs', logoPath: '/logos/ipca-labs.ico', mark: 'IPCA', bg: '#e0f2fe', fg: '#0284c7', shape: 'circle' },
  { name: 'Granules India', logoPath: '/logos/granules-india.ico', mark: 'GI', bg: '#fee2e2', fg: '#b91c1c', shape: 'circle' },
  { name: "Divi's Labs", logoPath: '/logos/divis-labs.png', mark: 'DL', bg: '#fef2f2', fg: '#dc2626', shape: 'circle' },
  { name: 'Strides Pharma', logoPath: '/logos/strides-pharma.png', mark: 'SP', bg: '#dcfce7', fg: '#059669', shape: 'pill' },
  { name: 'Aristo Pharma', logoPath: '/logos/aristo-pharma.png', mark: 'AP', bg: '#dc2626', fg: '#ffffff', shape: 'rounded' },
  { name: 'FDC Limited', logoPath: '/logos/fdc-limited.png', mark: 'FL', bg: '#1d4ed8', fg: '#ffffff', shape: 'rounded' },
  { name: 'Cadila', logoPath: '/logos/cadila.jpg', mark: 'CP', bg: '#f3e8ff', fg: '#4c1d95', shape: 'hex' },
  { name: 'Natco Pharma', logoPath: '/logos/natco-pharma.png', mark: 'NATCO', bg: '#eff6ff', fg: '#1e40af', shape: 'hex' },

  { name: 'P&G Health', logoPath: '/logos/pg-health.png', mark: 'P&G', bg: '#1d4ed8', fg: '#ffffff', shape: 'circle' },
  { name: 'USV Pvt Ltd', logoPath: '/logos/usv-pvt-ltd.png', mark: 'UP', bg: '#1e3a8a', fg: '#ffffff', shape: 'rounded' },
  { name: 'Centaur Pharma', mark: 'CP', bg: '#b91c1c', fg: '#ffffff', shape: 'rounded' },
  { name: 'Eris Lifesciences', logoPath: '/logos/eris-lifesciences.png', mark: 'EL', bg: '#ea580c', fg: '#ffffff', shape: 'rounded' },
  { name: 'Systopic Labs', logoPath: '/logos/systopic-labs.png', mark: 'S', bg: '#6d28d9', fg: '#ffffff', shape: 'rounded' },
  { name: 'Elder Pharma', logoPath: '/logos/elder-pharma.png', mark: 'EP', bg: '#16a34a', fg: '#ffffff', shape: 'rounded' },
  { name: 'Shreya Life', logoPath: '/logos/shreya-life.png', mark: 'SL', bg: '#9d174d', fg: '#ffffff', shape: 'rounded' },
  { name: 'Indoco Remedies', mark: 'IR', bg: '#1d4ed8', fg: '#ffffff', shape: 'circle' },
  { name: 'Omron Health', logoPath: '/logos/omron-health.png', mark: 'OMRON', bg: '#e0f2fe', fg: '#0369a1', shape: 'pill' },
  { name: 'Accu-Chek', logoPath: '/logos/accu-chek.png', mark: 'AC', bg: '#eff6ff', fg: '#1d4ed8', shape: 'hex' },
];
