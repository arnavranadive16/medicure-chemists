import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  PackageSearch,
  RefreshCw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { storeConfig, buildWhatsAppUrl } from '../config/storeConfig';
import {
  SAMPLE_STOCK_ITEMS,
  STOCK_CATEGORIES,
  StockCategory,
  StockItem,
  parseStockCsv,
} from '../data/sampleStock';

export default function StockPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [selectedCategory, setSelectedCategory] = useState<StockCategory>('All');
  const [stockItems, setStockItems] = useState<StockItem[]>(SAMPLE_STOCK_ITEMS);
  const [dataSource, setDataSource] = useState<'sample' | 'sheet'>('sample');
  const [loadingSheet, setLoadingSheet] = useState(false);
  const [sheetError, setSheetError] = useState<string | null>(null);

  useEffect(() => {
    const csvUrl = storeConfig.googleSheetCsvUrl.trim();
    if (!csvUrl) {
      setStockItems(SAMPLE_STOCK_ITEMS);
      setDataSource('sample');
      return;
    }

    let cancelled = false;
    setLoadingSheet(true);
    setSheetError(null);

    fetch(csvUrl)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((text) => {
        if (cancelled) return;
        const parsed = parseStockCsv(text);
        if (parsed.length > 0) {
          setStockItems(parsed);
          setDataSource('sheet');
        } else {
          setStockItems(SAMPLE_STOCK_ITEMS);
          setDataSource('sample');
          setSheetError('Google Sheet CSV returned no rows; showing sample stock.');
        }
      })
      .catch(() => {
        if (cancelled) return;
        setStockItems(SAMPLE_STOCK_ITEMS);
        setDataSource('sample');
        setSheetError('Could not load live Google Sheet; showing fallback sample stock.');
      })
      .finally(() => {
        if (!cancelled) setLoadingSheet(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stockItems.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.packSize.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [stockItems, query, selectedCategory]);

  const statusBadgeClass = (status: StockItem['stockStatus']) => {
    if (status === 'In Stock') return 'bg-green-100 text-green-700';
    if (status === 'Limited Stock') return 'bg-amber-100 text-amber-800';
    return 'bg-sky-100 text-sky-700';
  };

  return (
    <div className="bg-gray-50/50 min-h-screen">
      {/* Top Hero */}
      <section className="bg-gradient-to-br from-indigo-50/90 via-slate-50/80 to-teal-50/90 py-12 px-4 border-b border-primary-100/60">
        <div className="container-max flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 bg-white border border-primary-200 text-primary-700 text-xs font-bold px-3.5 py-1.5 rounded-full mb-4 shadow-sm">
              <PackageSearch className="w-4 h-4 text-primary-600" />
              <span>Weekly Updated Inventory • {storeConfig.address.sector}, Noida</span>
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-outfit font-bold text-dark leading-tight">
              Weekly <span className="gradient-text">Medicine &amp; Device Stock</span>
            </h1>
            <p className="text-gray-600 text-sm sm:text-base mt-3 max-w-2xl">
              Search stocked Oncology &amp; HIV therapies, Omron &amp; Accu-Chek medical devices,
              Ensure nutrition, and baby &amp; skin essentials at {storeConfig.storeName}.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={buildWhatsAppUrl(
                `Hello ${storeConfig.storeName}, I want to enquire about medicine stock availability.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order on WhatsApp</span>
            </a>
            <Link to="/fsda" className="btn-secondary text-sm">
              <ShieldCheck className="w-4 h-4" />
              <span>UP FSDA Disclosures</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Searchable Weekly Medicine Stock Table */}
      <section className="py-12 px-4">
        <div className="container-max">
          <div className="rounded-3xl bg-white shadow-card border border-gray-100 p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h2 className="font-outfit font-bold text-2xl text-dark">
                    Available Stock Directory
                  </h2>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full ${
                      dataSource === 'sheet'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-primary-50 text-primary-700'
                    }`}
                  >
                    {loadingSheet ? (
                      <>
                        <RefreshCw className="w-3 h-3 animate-spin" />
                        <span>Syncing CSV...</span>
                      </>
                    ) : dataSource === 'sheet' ? (
                      <>
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Live Google Sheet</span>
                      </>
                    ) : (
                      <span>Sample Catalogue ({stockItems.length} items)</span>
                    )}
                  </span>
                </div>
                <p className="text-sm text-gray-500">
                  Filter by category or search by product/brand name and send a direct WhatsApp
                  order request.
                </p>
              </div>

              {/* Search Input */}
              <div className="relative w-full lg:w-80">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Omron, Ensure, Imatinib..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-gray-200 text-sm text-dark focus:outline-none focus:ring-2 focus:ring-primary-400"
                />
              </div>
            </div>

            {sheetError && (
              <div className="mb-5 flex items-center gap-2 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{sheetError}</span>
              </div>
            )}

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 mb-6">
              {STOCK_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                      active
                        ? 'bg-primary-600 text-white shadow-sm'
                        : 'bg-gray-100 text-gray-600 hover:bg-primary-50 hover:text-primary-700'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto rounded-2xl border border-gray-100">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-primary-50/70 text-primary-800 text-xs font-bold uppercase tracking-wider">
                    <th className="py-3.5 px-4">Medicine / Product</th>
                    <th className="py-3.5 px-4">Category</th>
                    <th className="py-3.5 px-4">Pack Size</th>
                    <th className="py-3.5 px-4">MRP</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Order</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {filteredItems.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50/80 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-dark">{item.name}</div>
                        <div className="text-xs text-gray-500 flex items-center gap-2 mt-0.5">
                          <span>{item.brand}</span>
                          {item.rxRequired && (
                            <span className="bg-red-50 text-red-600 border border-red-100 text-[10px] font-bold px-2 py-0.5 rounded-full">
                              Rx Required
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs font-medium text-gray-600">
                        {item.category}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-gray-600">{item.packSize}</td>
                      <td className="py-3.5 px-4 font-semibold text-dark">{item.mrp}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${statusBadgeClass(
                            item.stockStatus
                          )}`}
                        >
                          {item.stockStatus}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <a
                          href={buildWhatsAppUrl(
                            `Hello ${storeConfig.storeName}, I would like to order: ${item.name} (${item.packSize}) — Brand: ${item.brand}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white text-xs font-semibold px-3.5 py-2 rounded-xl transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Order</span>
                        </a>
                      </td>
                    </tr>
                  ))}
                  {filteredItems.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-10 text-center text-gray-500 text-sm">
                        No items match &ldquo;{query}&rdquo;. Message us on WhatsApp — we can
                        arrange same-day availability!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Mobile Card List */}
            <div className="md:hidden space-y-3">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-gray-100 bg-gray-50/50 p-4 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-outfit font-bold text-sm text-dark">{item.name}</p>
                      <p className="text-xs text-gray-500">
                        {item.brand} • {item.packSize}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${statusBadgeClass(
                        item.stockStatus
                      )}`}
                    >
                      {item.stockStatus}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                    <div className="text-xs">
                      <span className="text-gray-400 mr-1.5">{item.category}</span>
                      <span className="font-bold text-dark">{item.mrp}</span>
                    </div>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello ${storeConfig.storeName}, I would like to order: ${item.name} (${item.packSize}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white text-xs font-semibold px-3 py-1.5 rounded-xl"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
              {filteredItems.length === 0 && (
                <div className="py-8 text-center text-gray-500 text-sm">
                  No matching stock items found. Message us on WhatsApp for quick sourcing.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
