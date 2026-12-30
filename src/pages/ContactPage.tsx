import { FormEvent, useState } from 'react';
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { storeConfig, buildWhatsAppUrl } from '../config/storeConfig';

export default function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [enquiryType, setEnquiryType] = useState('Medicine / Prescription Order');
  const [message, setMessage] = useState('');

  const isValid = fullName.trim().length > 0 && phone.trim().length > 0 && message.trim().length > 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    const text = [
      `Hello ${storeConfig.storeName},`,
      `*Enquiry Type:* ${enquiryType}`,
      `*Name:* ${fullName.trim()}`,
      `*Phone:* ${phone.trim()}`,
      `*Details / Medicines:* ${message.trim()}`,
    ].join('\n');

    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <div>
      {/* Gradient Hero */}
      <section className="bg-gradient-to-br from-primary-50 to-cyan-50 section-padding">
        <div className="container-max text-center max-w-2xl mx-auto">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-600 mb-2">
            GET IN TOUCH
          </p>
          <h1 className="text-4xl sm:text-5xl font-outfit font-bold text-dark mb-4">
            Contact <span className="gradient-text">{storeConfig.storeName}</span>
          </h1>
          <p className="text-gray-600 text-base sm:text-lg">
            Reach our Sector 50 pharmacy counter directly by phone, directions, or send your
            prescription enquiry on WhatsApp.
          </p>
        </div>
      </section>

      {/* 2-Column Contact Cards + WhatsApp Enquiry Form */}
      <section className="section-padding bg-white">
        <div className="container-max grid lg:grid-cols-12 gap-8 items-start">
          {/* Left 4 Tinted Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl bg-white shadow-card border border-gray-100 p-5 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-outfit font-bold text-base text-dark">Phone &amp; WhatsApp</h2>
                <a
                  href={storeConfig.telHref}
                  className="text-sm font-semibold text-primary-600 hover:underline block mt-1"
                >
                  {storeConfig.displayPhone}
                </a>
                <p className="text-xs text-gray-500 mt-0.5">
                  Direct pharmacist counter support
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-white shadow-card border border-gray-100 p-5 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-outfit font-bold text-base text-dark">Store Address</h2>
                <p className="text-sm text-gray-600 mt-1">{storeConfig.address.fullAddress}</p>
                <p className="text-xs text-gray-500 mt-1">{storeConfig.address.landmark}</p>
                <a
                  href={storeConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-green-600 hover:text-green-700 mt-2"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>

            <div className="rounded-3xl bg-white shadow-card border border-gray-100 p-5 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-outfit font-bold text-base text-dark">Store Timings</h2>
                <p className="text-sm font-semibold text-dark mt-1">{storeConfig.timings}</p>
                <p className="text-xs text-gray-500 mt-0.5">Open all days of the week</p>
              </div>
            </div>

            <div className="rounded-3xl bg-white shadow-card border border-gray-100 p-5 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-outfit font-bold text-base text-dark">Email</h2>
                <a
                  href={`mailto:${storeConfig.email}`}
                  className="text-sm text-primary-600 hover:underline block mt-1"
                >
                  {storeConfig.email}
                </a>
                <p className="text-xs text-gray-500 mt-0.5">
                  Licence Holder: {storeConfig.fsda.licenceHolder}
                </p>
              </div>
            </div>
          </div>

          {/* Right: WhatsApp Prescription / Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6 sm:p-8 space-y-5"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-primary-600 mb-1">
                  WHATSAPP PRESCRIPTION &amp; ENQUIRY
                </p>
                <h2 className="font-outfit font-bold text-2xl text-dark">
                  Send Us a Message or Medicine List
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Fill in the details below to open a pre-filled WhatsApp chat — you can attach a
                  photo of your prescription directly inside WhatsApp.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Enquiry Category
                </label>
                <select
                  value={enquiryType}
                  onChange={(e) => setEnquiryType(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-400"
                >
                  <option>Medicine / Prescription Order</option>
                  <option>Oncology / HIV Specialised Rx</option>
                  <option>Omron / Accu-Chek Medical Device</option>
                  <option>Baby / Skin Care / Supplements</option>
                  <option>Monthly Refill Reminder</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Medicines / Message *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="List medicine names, device model, or write your question..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
                />
              </div>

              <button
                type="submit"
                disabled={!isValid}
                className={`w-full py-3.5 rounded-2xl font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all ${
                  isValid
                    ? 'bg-green-500 hover:bg-green-600 text-white shadow-md'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Query on WhatsApp</span>
                <Send className="w-4 h-4" />
              </button>

              <p className="text-xs text-gray-400 flex items-center justify-center gap-1.5 text-center">
                <ShieldCheck className="w-4 h-4 text-primary-500 shrink-0" />
                <span>
                  Schedule H, H1 &amp; X medicines are supplied strictly against a valid doctor&apos;s
                  prescription.
                </span>
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
