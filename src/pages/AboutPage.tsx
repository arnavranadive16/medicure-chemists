import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  ChevronDown,
  Clock,
  HeartHandshake,
  MessageCircle,
  Navigation,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { storeConfig, buildWhatsAppUrl } from '../config/storeConfig';

const stats = [
  { value: 'Est. 2001', label: '25+ Years Serving Noida' },
  { value: `${storeConfig.googleRating}★`, label: `${storeConfig.googleReviewCount} Google Reviews` },
  { value: '100% Genuine', label: 'Authorised Stockists' },
  { value: '9:00 AM', label: 'Opens Daily at Sector 50' },
];

const values = [
  {
    icon: HeartHandshake,
    title: 'Customer-First Care',
    desc: 'Personalised guidance at our Central Market counter for chronic care, elderly patients, and families.',
    color: 'bg-red-50 text-red-600',
  },
  {
    icon: ShieldCheck,
    title: 'Quality & Cold-Chain Assured',
    desc: 'Every oncology, HIV, and general medicine is procured directly from certified stockists with proper storage.',
    color: 'bg-primary-50 text-primary-600',
  },
  {
    icon: Award,
    title: 'Full FSDA Transparency',
    desc: 'Openly publishing our Form 20 & Form 21 licences, pharmacist credentials, and weekly stock under UP FSDA Circular FSDA/OC/2026-27/3208.',
    color: 'bg-green-50 text-green-600',
  },
];

const faqs = [
  {
    q: 'Do you keep specialised Cancer (Oncology) and HIV medicines in stock?',
    a: 'Yes. The Medicure Chemists stocks a dedicated range of Oncology and HIV/ART therapies and arranges urgent same-day procurement against a valid specialist prescription.',
  },
  {
    q: 'Are Omron nebulisers, BP monitors, and Accu-Chek glucometers available?',
    a: 'Yes, we carry genuine Omron BP monitors and nebulisers, Accu-Chek Active glucometers and test strips, pulse oximeters, and digital thermometers.',
  },
  {
    q: 'Is blood pressure testing available at your Sector 50 store?',
    a: 'Yes, walk-in blood pressure checking is available at our Central Market, Sector 50 counter during store hours.',
  },
  {
    q: 'How do I order medicines on WhatsApp?',
    a: 'Click any "Order on WhatsApp" button on this site, share a clear photo of your prescription or list of wellness items, and our team will confirm stock and delivery/pickup immediately.',
  },
  {
    q: 'Where can I verify your pharmacy licence and pharmacist details?',
    a: 'Visit our UP FSDA Disclosures page (/fsda) to view our Form 20 & Form 21 licences, Registered Pharmacist UPPC details, and printable counter QR standee, or check /stock for weekly availability.',
  },
];

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div>
      {/* Gradient Hero */}
      <section className="bg-gradient-to-br from-primary-50 to-cyan-50 section-padding">
        <div className="container-max text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 bg-white text-primary-700 text-xs font-bold px-4 py-1.5 rounded-full shadow-sm border border-primary-100 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-orange-500" />
            SERVING SECTOR 50, NOIDA SINCE {storeConfig.establishedYear}
          </span>
          <h1 className="text-4xl sm:text-5xl font-outfit font-bold text-dark mb-4">
            About <span className="gradient-text">{storeConfig.storeName}</span>
          </h1>
          <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
            Built on trust, clinical accuracy, and compassionate neighbourhood care in Central
            Market, Sector 50, Noida.
          </p>
        </div>
      </section>

      {/* 4-Card Stats Row */}
      <section className="py-12 px-4 bg-white">
        <div className="container-max grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-3xl bg-white shadow-card border border-gray-100 p-6 text-center"
            >
              <div className="text-2xl sm:text-3xl font-outfit font-bold gradient-text mb-1">
                {s.value}
              </div>
              <div className="text-xs sm:text-sm text-gray-500 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 2-Column Story */}
      <section className="section-padding bg-gray-50/60">
        <div className="container-max grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary-600 mb-2">
              OUR STORY
            </p>
            <h2 className="text-3xl md:text-4xl font-outfit font-bold text-dark mb-4">
              25+ Years of Healthcare Trust in{' '}
              <span className="text-primary-600">Central Market, Sector 50</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Established in {storeConfig.establishedYear} and licensed under{' '}
              <strong>{storeConfig.fsda.licenceHolder}</strong>, {storeConfig.storeName} has grown
              into a dependable medical partner for residents across Sector 50, Sector 51, and the
              Noida City Centre corridor.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Beyond daily prescriptions, we focus on hard-to-find specialised Cancer (Oncology) and
              HIV medications, genuine home healthcare devices from Omron and Accu-Chek, baby and
              dermatologist-recommended skin essentials, and walk-in blood pressure testing.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(
                  `Hello ${storeConfig.storeName}, I would like to connect with your pharmacy team.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <Link to="/fsda" className="btn-secondary text-sm">
                <ShieldCheck className="w-4 h-4" />
                <span>View FSDA Licences</span>
              </Link>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-primary-600 to-cyan-600 text-white p-8 shadow-2xl space-y-5">
            <div className="flex items-center gap-3">
              <Star className="w-7 h-7 text-amber-300 fill-amber-300" />
              <div>
                <p className="font-outfit font-bold text-2xl">
                  {storeConfig.googleRating} / 5.0 Google Rating
                </p>
                <p className="text-xs text-white/80">
                  Based on {storeConfig.googleReviewCount} verified customer reviews
                </p>
              </div>
            </div>
            <div className="border-t border-white/15 pt-5 space-y-3 text-sm text-white/90">
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan-300 shrink-0" />
                <span>{storeConfig.timings}</span>
              </p>
              <p>
                <strong>Address:</strong> {storeConfig.address.fullAddress}
              </p>
              <p>
                <strong>Landmark:</strong> {storeConfig.address.landmark}
              </p>
              <div className="pt-2">
                <a
                  href={storeConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-white text-primary-700 hover:bg-indigo-50 text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Column Values */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary-500 mb-2">
              OUR VALUES
            </p>
            <h2 className="text-3xl font-outfit font-bold text-dark">
              Why Families Choose Us
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-3xl bg-white shadow-card border border-gray-100 p-6"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl ${val.color} flex items-center justify-center mb-4`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-outfit font-bold text-lg text-dark mb-2">{val.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="section-padding bg-gray-50/60">
        <div className="container-max max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary-600 mb-2">
              FAQ
            </p>
            <h2 className="text-3xl font-outfit font-bold text-dark">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl bg-white border border-gray-100 shadow-sm overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-outfit font-semibold text-dark text-sm sm:text-base"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-primary-600 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-50 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
