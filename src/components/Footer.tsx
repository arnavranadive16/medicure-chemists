import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BellRing,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { storeConfig, buildWhatsAppUrl } from '../config/storeConfig';

export default function Footer() {
  const [contactInput, setContactInput] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleReminderSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactInput.trim()) return;
    setSubmitted(true);
  };

  const reminderWhatsappUrl = buildWhatsAppUrl(
    `Hello ${storeConfig.storeName}, please add me to your monthly medicine refill reminder list. My contact / medicine details: ${contactInput.trim() || 'Monthly Refill'}`
  );

  return (
    <footer className="bg-dark text-white">
      {/* "Stay Healthy, Stay Updated" Refill-Reminder Strip */}
      <section
        id="refill-reminder"
        className="bg-gradient-to-r from-primary-600 to-cyan-600 py-12 px-4"
      >
        <div className="container-max text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white text-xs font-semibold px-3.5 py-1 rounded-full mb-3">
            <BellRing className="w-3.5 h-3.5" />
            <span>MONTHLY REFILL &amp; STOCK ALERTS</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-outfit font-bold text-white mb-2">
            Stay Healthy, Stay Updated
          </h3>
          <p className="text-white/80 mb-6 text-sm max-w-xl mx-auto">
            Never miss your monthly BP, Diabetes, Oncology, or HIV prescription refills. Leave your
            WhatsApp number or email for timely refill reminders from our Sector 50 counter.
          </p>

          {!submitted ? (
            <form
              onSubmit={handleReminderSubmit}
              className="max-w-lg mx-auto flex flex-col sm:flex-row gap-3"
            >
              <div className="relative flex-1">
                <BellRing className="w-4 h-4 text-white/70 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={contactInput}
                  onChange={(e) => setContactInput(e.target.value)}
                  placeholder="Enter WhatsApp number or email for refills..."
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-white/30 bg-white/20 backdrop-blur text-sm text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/60"
                />
              </div>
              <button
                type="submit"
                className="px-7 py-3.5 rounded-2xl font-semibold text-sm bg-white text-primary-600 hover:shadow-lg transition-all shrink-0"
              >
                Set Reminder
              </button>
            </form>
          ) : (
            <div className="max-w-lg mx-auto bg-white/15 backdrop-blur-sm border border-white/25 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
              <div className="flex items-center gap-2.5 text-sm text-white">
                <CheckCircle2 className="w-5 h-5 text-green-300 shrink-0" />
                <span>
                  Reminder noted for <strong>{contactInput}</strong>. Confirm instantly on WhatsApp!
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={reminderWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Confirm via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setContactInput('');
                  }}
                  className="text-xs text-white/80 hover:text-white underline px-2"
                >
                  Reset
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Main Footer Grid */}
      <div className="container-max py-12 px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5 mb-4">
              <img src="/logo.svg" alt={storeConfig.storeName} className="h-10 w-10" />
              <div>
                <div className="font-outfit font-bold text-lg tracking-wide">
                  <span className="text-indigo-400">{storeConfig.shortBrandFirst}</span>{' '}
                  <span className="text-teal-400">{storeConfig.shortBrandSecond}</span>
                </div>
                <div className="text-xs text-gray-400">
                  Serving Sector 50, Noida Since {storeConfig.establishedYear}
                </div>
              </div>
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed max-w-md mb-4">
              Your trusted neighbourhood pharmacy at Central Market, Sector 50, Noida. Specialising
              in genuine prescription medicines, Cancer (Oncology) &amp; HIV care, Omron &amp;
              Accu-Chek devices, and baby &amp; skin essentials.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 bg-white/10 text-amber-300 text-xs font-semibold px-3 py-1.5 rounded-xl">
                <Star className="w-3.5 h-3.5 fill-amber-300" />
                {storeConfig.googleRating}★ ({storeConfig.googleReviewCount} Google Reviews)
              </span>
              <Link
                to="/fsda"
                className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-primary-500 text-gray-200 text-xs font-semibold px-3 py-1.5 rounded-xl transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
                <span>UP FSDA {storeConfig.fsda.circularNumber}</span>
              </Link>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3">
            <h4 className="font-outfit font-semibold text-lg text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <Link to="/" className="hover:text-cyan-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/fsda" className="hover:text-cyan-400 transition-colors">
                  UP FSDA Disclosures
                </Link>
              </li>
              <li>
                <Link to="/stock" className="hover:text-cyan-400 transition-colors">
                  Weekly Medicine Stock
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-cyan-400 transition-colors">
                  About Us (Est. {storeConfig.establishedYear})
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-cyan-400 transition-colors">
                  Contact &amp; Directions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h4 className="font-outfit font-semibold text-lg text-white mb-4">Contact Store</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <span>
                    {storeConfig.address.fullAddress}{' '}
                    <span className="text-gray-500">({storeConfig.address.landmark})</span>
                  </span>
                  <div className="mt-1.5 text-xs">
                    <a
                      href={storeConfig.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-400 hover:underline font-medium"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{storeConfig.timings}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-green-400 shrink-0" />
                <a href={storeConfig.telHref} className="hover:text-white transition-colors">
                  {storeConfig.displayPhone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-primary-400 shrink-0" />
                <a
                  href={`mailto:${storeConfig.email}`}
                  className="hover:text-white transition-colors"
                >
                  {storeConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Mandatory Schedule H / H1 / X Disclaimer & Bottom Bar */}
      <div className="border-t border-white/10 py-5 px-4 pb-24 md:pb-5">
        <div className="container-max flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs text-gray-400">
          <div className="shrink-0">
            <p>
              © {new Date().getFullYear()} {storeConfig.storeName} (Est. {storeConfig.establishedYear}
              ). Licence Holder: {storeConfig.fsda.licenceHolder}.
            </p>
          </div>
          <p className="text-gray-400 leading-relaxed max-w-3xl">
            <span className="text-amber-400 font-semibold">
              ⚠️ Schedule H / H1 / X Prescription Disclaimer:
            </span>{' '}
            Medicines falling under Schedule H, Schedule H1, and Schedule X of the Drugs and
            Cosmetics Rules, 1945 are sold strictly against a valid original prescription from a
            Registered Medical Practitioner. Always consult a qualified physician before starting,
            changing, or stopping any medication.
          </p>
        </div>
      </div>
    </footer>
  );
}
