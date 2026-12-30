import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Baby,
  CheckCircle2,
  Clock,
  HeartPulse,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Pill,
  QrCode,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
} from 'lucide-react';
import {
  storeConfig,
  serviceCards,
  customerReviews,
  buildWhatsAppUrl,
} from '../config/storeConfig';
import HeroPillsCanvas from '../components/HeroPillsCanvas';
import TrustedBrandsSection from '../components/TrustedBrandsSection';
import RevealOnScroll from '../components/RevealOnScroll';

const serviceIcons = {
  'oncology-hiv': Pill,
  'medical-devices': Stethoscope,
  'baby-skin-care': Baby,
  'bp-supplements': HeartPulse,
} as const;

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = searchTerm.trim();
    navigate(q ? `/stock?q=${encodeURIComponent(q)}` : '/stock');
  };

  const mainWhatsappUrl = buildWhatsAppUrl(
    `Hello ${storeConfig.storeName}, I would like to order medicines or share my prescription.`
  );

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-gradient-to-br from-indigo-50/90 via-slate-50/80 to-teal-50/90 pt-8 pb-16">
        {/* Ambient blurred orbs matching nandichemists.in */}
        <div
          className="absolute -top-10 -left-16 w-72 h-72 rounded-full bg-primary-300/20 blur-3xl animate-float pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute top-1/3 -right-16 w-96 h-96 rounded-full bg-cyan-300/20 blur-3xl animate-float-delayed pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-blue-200/20 blur-3xl animate-float-slow pointer-events-none"
          aria-hidden="true"
        />

        {/* Animated 3D-shaded floating capsule pills canvas */}
        <HeroPillsCanvas />

        <div className="container-max relative z-10 px-4 py-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <div>
              {/* Status Pill */}
              <div className="inline-flex flex-wrap items-center gap-2 bg-white/85 backdrop-blur-sm rounded-[1.25rem] sm:rounded-full px-4 py-2 mb-6 shadow-sm border border-white/60">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-xs font-bold text-primary-700">
                  {storeConfig.timings} • {storeConfig.address.sector}, Noida
                </span>
                <span className="hidden sm:inline text-gray-300">|</span>
                <span className="text-xs font-extrabold text-green-600 uppercase">
                  {storeConfig.googleRating}★ ({storeConfig.googleReviewCount} Google Reviews)
                </span>
              </div>

              {/* Hero H1 */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-outfit font-bold text-dark leading-tight mb-5">
                Genuine Medicines{' '}
                <span className="gradient-text">&amp; Specialised Care</span>
                <span className="block text-3xl sm:text-4xl lg:text-5xl text-gray-600 font-medium mt-1">
                  at Sector 50, Noida
                </span>
              </h1>

              {/* Subheadline */}
              <p className="text-gray-500 text-base sm:text-lg mb-7 max-w-lg leading-relaxed">
                Serving Central Market, Sector 50 since {storeConfig.establishedYear}. Your trusted
                chemist for genuine daily prescriptions, specialised Cancer (Oncology) &amp; HIV
                care, and warranty-backed medical devices.
              </p>

              {/* Quick Stock Search Input */}
              <form onSubmit={handleHeroSearch} className="max-w-lg mb-7">
                <div className="relative flex items-center">
                  <Search className="w-4 h-4 text-gray-400 absolute left-4 pointer-events-none" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search medicines, Omron devices, Oncology/HIV Rx..."
                    className="w-full pl-11 pr-28 py-3.5 rounded-2xl border border-gray-200 bg-white/85 backdrop-blur-sm text-sm text-dark placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-400 shadow-sm"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 px-4 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold transition-colors"
                  >
                    Check Stock
                  </button>
                </div>
              </form>

              {/* CTA Row */}
              <div className="flex flex-wrap gap-4">
                <a
                  href={mainWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-sm sm:text-base"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order on WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link to="/stock" className="btn-secondary text-sm sm:text-base">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Check Weekly Stock</span>
                </Link>
              </div>

              {/* Stats Row */}
              <div className="flex flex-wrap gap-x-8 gap-y-4 mt-10">
                <div>
                  <div className="text-2xl font-outfit font-bold gradient-text">Est. 2001</div>
                  <div className="text-xs text-gray-500">25+ Years in Noida</div>
                </div>
                <div>
                  <div className="text-2xl font-outfit font-bold gradient-text">
                    {storeConfig.googleRating}★
                  </div>
                  <div className="text-xs text-gray-500">
                    {storeConfig.googleReviewCount} Google Reviews
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-outfit font-bold gradient-text">100%</div>
                  <div className="text-xs text-gray-500">Genuine &amp; Licensed</div>
                </div>
              </div>
            </div>

            {/* Right Column: Clean Editorial Storefront & Service Ledger Card */}
            <div className="relative w-full mt-2 lg:mt-0">
              <div
                className="hidden sm:block absolute -inset-2 translate-x-2 translate-y-2 rounded-tl-[2.75rem] rounded-tr-2xl rounded-bl-2xl rounded-br-[2.75rem] bg-gradient-to-br from-primary-200/50 to-cyan-200/50 border border-indigo-200/60 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative bg-white rounded-tl-[2.75rem] rounded-tr-2xl rounded-bl-2xl rounded-br-[2.75rem] border border-gray-200/90 shadow-xl overflow-hidden">
                {/* Storefront Header Bar */}
                <div className="bg-dark text-white px-6 py-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0">
                      <img src="/logo.svg" alt="" className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <p className="font-outfit font-bold text-base leading-tight">
                        {storeConfig.storeName}
                      </p>
                      <p className="text-xs text-gray-300">
                        {storeConfig.address.line1}, {storeConfig.address.sector} • Est.{' '}
                        {storeConfig.establishedYear}
                      </p>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 rounded-full px-3 py-1 text-xs font-semibold">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span>
                      {storeConfig.googleRating} ({storeConfig.googleReviewCount})
                    </span>
                  </div>
                </div>

                {/* Scannable Counter Directory */}
                <div className="p-6 space-y-4">
                  <div className="divide-y divide-gray-100">
                    <div className="pb-3.5 flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
                          <Pill className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-outfit font-semibold text-sm text-dark">
                            Cancer (Oncology) &amp; HIV Therapies
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            Specialist prescriptions &amp; temperature-controlled stock
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 text-[11px] font-semibold bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">
                        Available
                      </span>
                    </div>

                    <div className="py-3.5 flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-xl bg-indigo-50 text-primary-600 flex items-center justify-center shrink-0 mt-0.5">
                          <Stethoscope className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-outfit font-semibold text-sm text-dark">
                            Omron &amp; Accu-Chek Medical Devices
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            Nebulisers, BP monitors, glucometers &amp; test strips
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 text-[11px] font-semibold bg-indigo-50 text-primary-700 px-2.5 py-1 rounded-full">
                        In Store
                      </span>
                    </div>

                    <div className="pt-3.5 flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-xl bg-teal-50 text-cyan-600 flex items-center justify-center shrink-0 mt-0.5">
                          <HeartPulse className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-outfit font-semibold text-sm text-dark">
                            Walk-in BP Check, Nutrition &amp; Skin Care
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            Ensure, baby essentials &amp; dermatologist skincare
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 text-[11px] font-semibold bg-teal-50 text-cyan-700 px-2.5 py-1 rounded-full">
                        Walk-in
                      </span>
                    </div>
                  </div>

                  {/* Regulatory Trust Strip */}
                  <div className="bg-gray-50 border border-gray-200/70 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                      <div className="text-xs">
                        <p className="font-semibold text-dark">
                          UP FSDA Circular {storeConfig.fsda.circularNumber}
                        </p>
                        <p className="text-gray-500">
                          Form 20 &amp; 21 Licensed • Prop. {storeConfig.fsda.licenceHolder}
                        </p>
                      </div>
                    </div>
                    <Link
                      to="/fsda"
                      className="text-xs font-semibold text-primary-600 hover:text-primary-700 inline-flex items-center gap-1 shrink-0"
                    >
                      <span>View Licences</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Bottom Store Timings & Directions Bar */}
                <div className="px-6 py-3.5 bg-indigo-50/50 border-t border-indigo-100/70 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-2 font-semibold text-dark">
                    <span className="w-2 h-2 rounded-full bg-green-500" />
                    {storeConfig.timings}
                  </span>
                  <div className="flex items-center gap-3 text-gray-600">
                    <span className="hidden sm:inline">{storeConfig.address.landmark}</span>
                    <a
                      href={storeConfig.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-primary-600 hover:underline inline-flex items-center gap-1"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Directions</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR PARTNERS — MEDICINES FROM TRUSTED COMPANIES (50+ Brands) */}
      <TrustedBrandsSection />

      {/* 3. 4 SPECIALISED SERVICE CARDS */}
      <section className="py-16 bg-white border-t border-gray-100 px-4">
        <div className="container-max">
          <RevealOnScroll>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary-600 mb-2">
                OUR SPECIALITIES
              </p>
              <h2 className="text-3xl md:text-4xl font-outfit font-bold text-dark mb-3">
                Comprehensive Pharmacy{' '}
                <span className="text-primary-600">Services &amp; Care</span>
              </h2>
              <p className="text-gray-500 text-sm sm:text-base">
                From critical oncology and HIV therapies to everyday diagnostics, baby essentials,
                and chronic care supplements — all sourced directly from authorised distributors.
              </p>
            </div>
          </RevealOnScroll>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceCards.map((card, index) => {
              const Icon = serviceIcons[card.id];
              return (
                <RevealOnScroll key={card.id} delayMs={index * 90}>
                  <div
                    className={`h-full rounded-tl-[2rem] rounded-tr-lg rounded-bl-lg rounded-br-[2rem] bg-white shadow-card border border-gray-100 ${card.borderHover} hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col`}
                  >
                    <div className="h-1.5 w-full bg-gradient-to-r from-primary-500 to-cyan-500 opacity-85" />
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className={`w-12 h-12 rounded-full ${card.accentBg} ${card.accentText} flex items-center justify-center ring-4 ring-gray-50`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span
                          className={`text-[11px] font-bold px-3 py-1 rounded-full ${card.accentBg} ${card.accentText}`}
                        >
                          {card.badge}
                        </span>
                      </div>

                      <h3 className="font-outfit font-bold text-lg text-dark mb-1">{card.title}</h3>
                      <p className="text-xs font-semibold text-primary-600 mb-2.5">{card.subtitle}</p>
                      <p className="text-sm text-gray-500 leading-relaxed mb-5 flex-1">
                        {card.description}
                      </p>

                      <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-2">
                        <a
                          href={buildWhatsAppUrl(card.whatsappQuery)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-green-600 hover:text-green-700 inline-flex items-center gap-1"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp Enquiry</span>
                        </a>
                        <Link
                          to="/stock"
                          className="text-xs font-semibold text-primary-600 hover:text-primary-700 inline-flex items-center gap-0.5"
                        >
                          <span>Stock</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SECTOR 50 STORE LOCATION CARD + PRESCRIPTION BOX */}
      <section className="py-16 bg-gradient-to-b from-gray-50/70 to-white border-t border-gray-100 px-4">
        <div className="container-max">
          <RevealOnScroll>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-red-500 mb-2">
                  OUR PRESENCE
                </p>
                <h2 className="text-3xl md:text-4xl font-outfit font-bold text-dark">
                  Visit Our <span className="text-green-600">Sector 50 Pharmacy</span>
                </h2>
                <p className="text-gray-500 text-sm sm:text-base mt-2 max-w-xl">
                  Conveniently located in Central Market, Sector 50 — minutes away from Noida City
                  Centre Metro Station.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-600 to-cyan-600 hover:opacity-95 text-white font-semibold text-sm px-6 py-3 rounded-2xl shadow-md shadow-primary-100 self-start md:self-auto transition-opacity"
              >
                <span>Contact &amp; Enquiry Form</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </RevealOnScroll>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Store Location Card */}
            <RevealOnScroll className="lg:col-span-6" delayMs={60}>
              <div className="h-full rounded-tl-[2.25rem] rounded-tr-xl rounded-bl-xl rounded-br-[2.25rem] bg-white shadow-card border border-gray-100 hover:shadow-xl hover:border-primary-200 transition-all duration-300 flex flex-col overflow-hidden">
                <div className="relative aspect-video bg-gradient-to-br from-primary-600 via-primary-700 to-dark p-6 flex flex-col justify-between text-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="bg-white/95 backdrop-blur-sm shadow-sm rounded-full px-3 py-1 text-[10px] font-bold text-primary-700 uppercase tracking-wider">
                      MAIN PHARMACY • EST. {storeConfig.establishedYear}
                    </span>
                    <span className="inline-flex items-center gap-1 bg-amber-400 text-dark rounded-full px-3 py-1 text-[11px] font-bold">
                      <Star className="w-3 h-3 fill-dark" />
                      {storeConfig.googleRating} ({storeConfig.googleReviewCount} Reviews)
                    </span>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-widest text-cyan-400 font-semibold">
                      Central Market • B Block
                    </p>
                    <p className="font-outfit font-bold text-2xl mt-1">
                      {storeConfig.storeName}
                    </p>
                    <p className="text-xs text-white/80 mt-1 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0" />
                      <span>{storeConfig.address.landmark}</span>
                    </p>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-outfit font-bold text-dark text-lg mb-3">
                    Sector 50 Flagship Store (Central Market, B-1/2)
                  </h3>

                  <div className="space-y-2.5 text-sm text-gray-600 mb-6">
                    <p className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                      <span>{storeConfig.address.fullAddress}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-primary-600 shrink-0" />
                      <span className="font-medium text-dark">{storeConfig.timings}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-green-600 shrink-0" />
                      <span>{storeConfig.displayPhone}</span>
                    </p>
                  </div>

                  <div className="border-t border-gray-100 pt-4 mt-auto flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={storeConfig.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold text-xs px-4 py-2 rounded-full transition-colors"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Get Directions</span>
                    </a>
                    <a
                      href={storeConfig.telHref}
                      className="inline-flex items-center gap-1.5 bg-indigo-50 hover:bg-indigo-100 text-primary-700 font-semibold text-xs px-4 py-2 rounded-full transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call Store</span>
                    </a>
                  </div>
                </div>
              </div>
            </RevealOnScroll>

            {/* Order with Prescription Upload Box */}
            <RevealOnScroll className="lg:col-span-6" delayMs={140}>
              <div className="h-full rounded-tl-xl rounded-tr-[2.25rem] rounded-bl-[2.25rem] rounded-br-xl bg-gradient-to-br from-primary-50 to-cyan-50 p-6 sm:p-8 flex flex-col justify-center">
                <div className="text-center mb-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary-500 mb-1">
                    QUICK PRESCRIPTION ORDER
                  </p>
                  <h3 className="font-outfit font-bold text-2xl text-dark">
                    Order with Your Prescription
                  </h3>
                </div>

                <div className="upload-area rounded-3xl p-7 text-center bg-white/75 backdrop-blur-sm shadow-sm">
                  <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-4 animate-float">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <p className="font-outfit font-bold text-lg text-dark mb-2">
                    Send Prescription via WhatsApp
                  </p>
                  <p className="text-sm text-gray-500 max-w-md mx-auto mb-6">
                    Share a photo of your doctor&apos;s prescription directly on WhatsApp. Our
                    registered pharmacist verifies availability &amp; arranges quick pickup or home
                    delivery around Sector 50.
                  </p>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${storeConfig.storeName}, I am sharing my prescription to check medicine availability & order.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-2xl px-8 py-3.5 shadow-sm transition-all hover:scale-105"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Open WhatsApp</span>
                  </a>
                  <p className="text-[11px] text-gray-400 mt-4">
                    Original prescription required at counter/delivery for Schedule H, H1 &amp; X
                    medicines.
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 5. UP FSDA COMPLIANCE PREVIEW BANNER */}
      <section className="section-padding bg-gradient-to-r from-dark to-gray-900 text-white relative overflow-hidden">
        <div
          className="absolute -left-16 top-0 w-72 h-72 rounded-full bg-primary-500 opacity-10 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-cyan-500 opacity-10 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <RevealOnScroll>
          <div className="container-max relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 rounded-full px-4 py-1.5 text-xs font-bold mb-4">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                UP FSDA CIRCULAR {storeConfig.fsda.circularNumber}
              </span>

              <h2 className="text-3xl md:text-4xl font-outfit font-bold text-white mb-3">
                Verified Licence &amp;{' '}
                <span className="text-cyan-400">Weekly Stock Disclosure</span>
              </h2>

              <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-6">
                In full compliance with Uttar Pradesh FSDA guidelines, inspect our Form 20 &amp;
                Form 21 retail drug licences under proprietor{' '}
                <strong className="text-white">{storeConfig.fsda.licenceHolder}</strong>, Registered
                Pharmacist credentials, printable counter QR standee, and searchable weekly
                medicine availability.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/fsda"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500 to-cyan-500 hover:shadow-glow text-white px-6 py-3 rounded-2xl font-semibold text-sm transition-all hover:scale-105"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>View UP FSDA Disclosures</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/stock"
                  className="text-xs font-semibold text-teal-300 hover:text-white underline underline-offset-4"
                >
                  Browse Weekly Stock →
                </Link>
              </div>
            </div>

            {/* 3 Translucent Chamfered Tiles */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full lg:w-auto shrink-0">
              <Link
                to="/fsda"
                className="h-28 sm:w-32 sm:h-32 rounded-tl-3xl rounded-tr-lg rounded-bl-lg rounded-br-3xl border border-white/15 bg-gradient-to-br from-primary-500/25 to-cyan-500/25 p-3 flex flex-col items-center justify-center text-center hover:border-white/40 hover:-translate-y-1 transition-all"
              >
                <ShieldCheck className="w-7 h-7 text-indigo-300 mb-2" />
                <span className="font-outfit font-bold text-xs text-white">Form 20 &amp; 21</span>
                <span className="text-[11px] text-gray-400">Drug Licences</span>
              </Link>

              <Link
                to="/stock"
                className="h-28 sm:w-32 sm:h-32 rounded-tl-3xl rounded-tr-lg rounded-bl-lg rounded-br-3xl border border-white/15 bg-gradient-to-br from-teal-500/25 to-emerald-500/25 p-3 flex flex-col items-center justify-center text-center hover:border-white/40 hover:-translate-y-1 transition-all"
              >
                <Activity className="w-7 h-7 text-teal-300 mb-2" />
                <span className="font-outfit font-bold text-xs text-white">Weekly Stock</span>
                <span className="text-[11px] text-gray-400">Live Search</span>
              </Link>

              <Link
                to="/fsda"
                className="h-28 sm:w-32 sm:h-32 rounded-tl-3xl rounded-tr-lg rounded-bl-lg rounded-br-3xl border border-white/15 bg-gradient-to-br from-indigo-500/25 to-violet-500/25 p-3 flex flex-col items-center justify-center text-center hover:border-white/40 hover:-translate-y-1 transition-all"
              >
                <QrCode className="w-7 h-7 text-violet-300 mb-2" />
                <span className="font-outfit font-bold text-xs text-white">QR Standee</span>
                <span className="text-[11px] text-gray-400">Counter Print</span>
              </Link>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 6. GOOGLE REVIEWS / TESTIMONIALS */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <RevealOnScroll>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary-500 mb-2">
                PATIENT TRUST • {storeConfig.googleRating}★ ({storeConfig.googleReviewCount} GOOGLE
                REVIEWS)
              </p>
              <h2 className="text-3xl md:text-4xl font-outfit font-bold text-dark mb-3">
                What Sector 50 Customers Say
              </h2>
              <p className="text-gray-500 text-sm sm:text-base">
                Serving generations of families around Central Market, Sector 50, Noida since 2001.
              </p>
            </div>
          </RevealOnScroll>

          <div className="grid md:grid-cols-3 gap-6">
            {customerReviews.map((review, index) => (
              <RevealOnScroll key={review.name} delayMs={index * 100}>
                <div className="h-full bg-white rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-md p-6 shadow-card border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-full bg-primary-50 border-2 border-primary-100 flex items-center justify-center font-outfit font-bold text-primary-600">
                          {review.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-outfit font-bold text-sm text-dark">{review.name}</p>
                          <p className="text-xs text-gray-400">{review.locality}</p>
                        </div>
                      </div>
                      <Sparkles className="w-5 h-5 text-primary-200" />
                    </div>

                    <div className="flex items-center gap-1 text-amber-400 mb-3">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>

                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </div>

                  <p className="text-xs text-gray-400 pt-3 border-t border-gray-50">
                    {review.timeAgo}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
