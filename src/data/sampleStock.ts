export type StockCategory =
  | 'All'
  | 'Oncology & HIV'
  | 'Medical Devices'
  | 'Supplements'
  | 'Baby & Skin Care'
  | 'General Rx & OTC';

export interface StockItem {
  id: string;
  name: string;
  brand: string;
  category: Exclude<StockCategory, 'All'>;
  packSize: string;
  mrp: string;
  stockStatus: 'In Stock' | 'Limited Stock' | 'On Order (Same Day)';
  rxRequired: boolean;
  lastUpdated: string;
}

export const STOCK_CATEGORIES: StockCategory[] = [
  'All',
  'Oncology & HIV',
  'Medical Devices',
  'Supplements',
  'Baby & Skin Care',
  'General Rx & OTC',
];

export const SAMPLE_STOCK_ITEMS: StockItem[] = [
  {
    id: 'MC-001',
    name: 'Omron NE-C28 Compressor Nebuliser',
    brand: 'Omron',
    category: 'Medical Devices',
    packSize: '1 Unit (Kit)',
    mrp: '₹2,690',
    stockStatus: 'In Stock',
    rxRequired: false,
    lastUpdated: 'Weekly Update',
  },
  {
    id: 'MC-002',
    name: 'Omron HEM-7120 Automatic Blood Pressure Monitor',
    brand: 'Omron',
    category: 'Medical Devices',
    packSize: '1 Unit + Cuff',
    mrp: '₹2,340',
    stockStatus: 'In Stock',
    rxRequired: false,
    lastUpdated: 'Weekly Update',
  },
  {
    id: 'MC-003',
    name: 'Accu-Chek Active Blood Glucose Glucometer Kit',
    brand: 'Roche / Accu-Chek',
    category: 'Medical Devices',
    packSize: 'Meter + 10 Strips',
    mrp: '₹1,299',
    stockStatus: 'In Stock',
    rxRequired: false,
    lastUpdated: 'Weekly Update',
  },
  {
    id: 'MC-004',
    name: 'Accu-Chek Active Test Strips',
    brand: 'Roche / Accu-Chek',
    category: 'Medical Devices',
    packSize: 'Box of 50 Strips',
    mrp: '₹1,049',
    stockStatus: 'In Stock',
    rxRequired: false,
    lastUpdated: 'Weekly Update',
  },
  {
    id: 'MC-005',
    name: 'Imatinib Mesylate 400mg Tablets (Schedule H)',
    brand: 'Cipla / Natco',
    category: 'Oncology & HIV',
    packSize: 'Strip of 10 Tabs',
    mrp: 'On Rx Enquiry',
    stockStatus: 'In Stock',
    rxRequired: true,
    lastUpdated: 'Weekly Update',
  },
  {
    id: 'MC-006',
    name: 'Gefitinib 250mg Tablets (Schedule H)',
    brand: 'Natco / AstraZeneca',
    category: 'Oncology & HIV',
    packSize: 'Bottle of 30 Tabs',
    mrp: 'On Rx Enquiry',
    stockStatus: 'Limited Stock',
    rxRequired: true,
    lastUpdated: 'Weekly Update',
  },
  {
    id: 'MC-007',
    name: 'Capecitabine 500mg Tablets (Schedule H)',
    brand: 'Cipla / Roche',
    category: 'Oncology & HIV',
    packSize: 'Strip of 10 Tabs',
    mrp: 'On Rx Enquiry',
    stockStatus: 'In Stock',
    rxRequired: true,
    lastUpdated: 'Weekly Update',
  },
  {
    id: 'MC-008',
    name: 'Tenofovir + Lamivudine + Dolutegravir (TLD) 300/300/50mg',
    brand: 'Hetero / Cipla',
    category: 'Oncology & HIV',
    packSize: 'Bottle of 30 Tabs',
    mrp: 'On Rx Enquiry',
    stockStatus: 'In Stock',
    rxRequired: true,
    lastUpdated: 'Weekly Update',
  },
  {
    id: 'MC-009',
    name: 'Tenofovir Disoproxil + Emtricitabine 300/200mg',
    brand: 'Cipla / Mylan',
    category: 'Oncology & HIV',
    packSize: 'Bottle of 30 Tabs',
    mrp: 'On Rx Enquiry',
    stockStatus: 'In Stock',
    rxRequired: true,
    lastUpdated: 'Weekly Update',
  },
  {
    id: 'MC-010',
    name: 'Ensure Diabetes Care Nutrition Powder (Vanilla)',
    brand: 'Abbott',
    category: 'Supplements',
    packSize: '400g Jar',
    mrp: '₹875',
    stockStatus: 'In Stock',
    rxRequired: false,
    lastUpdated: 'Weekly Update',
  },
  {
    id: 'MC-011',
    name: 'Ensure Complete Balanced Nutrition (Chocolate)',
    brand: 'Abbott',
    category: 'Supplements',
    packSize: '400g Jar',
    mrp: '₹795',
    stockStatus: 'In Stock',
    rxRequired: false,
    lastUpdated: 'Weekly Update',
  },
  {
    id: 'MC-012',
    name: 'Pampers Active Baby Pants Diapers (Large)',
    brand: 'Pampers',
    category: 'Baby & Skin Care',
    packSize: 'Pack of 64 Pants',
    mrp: '₹1,199',
    stockStatus: 'In Stock',
    rxRequired: false,
    lastUpdated: 'Weekly Update',
  },
  {
    id: 'MC-013',
    name: 'Sebamed Baby Gentle Wash pH 5.5',
    brand: 'Sebamed',
    category: 'Baby & Skin Care',
    packSize: '400ml Bottle',
    mrp: '₹1,120',
    stockStatus: 'In Stock',
    rxRequired: false,
    lastUpdated: 'Weekly Update',
  },
  {
    id: 'MC-014',
    name: 'Cetaphil Gentle Skin Cleanser',
    brand: 'Galderma / Cetaphil',
    category: 'Baby & Skin Care',
    packSize: '250ml Bottle',
    mrp: '₹695',
    stockStatus: 'In Stock',
    rxRequired: false,
    lastUpdated: 'Weekly Update',
  },
  {
    id: 'MC-015',
    name: 'Venusia Max Intensive Moisturising Cream',
    brand: 'Dr. Reddy’s',
    category: 'Baby & Skin Care',
    packSize: '150g Tube',
    mrp: '₹599',
    stockStatus: 'In Stock',
    rxRequired: false,
    lastUpdated: 'Weekly Update',
  },
];

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

function normalizeCategory(raw: string): Exclude<StockCategory, 'All'> {
  const val = raw.toLowerCase();
  if (val.includes('onco') || val.includes('hiv') || val.includes('cancer') || val.includes('art')) {
    return 'Oncology & HIV';
  }
  if (val.includes('device') || val.includes('omron') || val.includes('gluco') || val.includes('bp')) {
    return 'Medical Devices';
  }
  if (val.includes('supp') || val.includes('nutri') || val.includes('ensure') || val.includes('vitamin')) {
    return 'Supplements';
  }
  if (val.includes('baby') || val.includes('skin') || val.includes('diaper') || val.includes('derma')) {
    return 'Baby & Skin Care';
  }
  return 'General Rx & OTC';
}

function normalizeStatus(raw: string): StockItem['stockStatus'] {
  const val = raw.toLowerCase();
  if (val.includes('limit') || val.includes('low')) return 'Limited Stock';
  if (val.includes('order') || val.includes('out')) return 'On Order (Same Day)';
  return 'In Stock';
}

export function parseStockCsv(csvText: string): StockItem[] {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) return [];

  const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase());
  const idx = (names: string[], fallback: number) => {
    const found = headers.findIndex((h) => names.some((n) => h.includes(n)));
    return found >= 0 ? found : fallback;
  };

  const nameIdx = idx(['name', 'medicine', 'item', 'product'], 0);
  const brandIdx = idx(['brand', 'company', 'manufacturer'], 1);
  const catIdx = idx(['category', 'type', 'section'], 2);
  const packIdx = idx(['pack', 'size', 'unit'], 3);
  const mrpIdx = idx(['mrp', 'price', 'rate'], 4);
  const statusIdx = idx(['status', 'stock', 'availability'], 5);
  const rxIdx = idx(['rx', 'prescription', 'schedule'], 6);
  const updatedIdx = idx(['update', 'date', 'week'], 7);

  return lines.slice(1).map((line, index) => {
    const cols = parseCsvLine(line);
    const rxRaw = (cols[rxIdx] ?? '').toLowerCase();
    return {
      id: `CSV-${index + 1}`,
      name: cols[nameIdx] || `Medicine Item ${index + 1}`,
      brand: cols[brandIdx] || 'Standard Pharma',
      category: normalizeCategory(cols[catIdx] || ''),
      packSize: cols[packIdx] || 'Standard Pack',
      mrp: cols[mrpIdx] || 'Ask Store',
      stockStatus: normalizeStatus(cols[statusIdx] || ''),
      rxRequired: rxRaw === 'yes' || rxRaw === 'true' || rxRaw === 'rx' || rxRaw === 'h',
      lastUpdated: cols[updatedIdx] || 'Live Sheet',
    };
  });
}
