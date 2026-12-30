import { MessageCircle, Phone } from 'lucide-react';
import { storeConfig, buildWhatsAppUrl } from '../config/storeConfig';

export default function MobileBottomBar() {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${storeConfig.storeName}, I want to order medicines / upload a prescription.`
  );

  return (
    <>
      {/* Sticky Mobile Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-lg px-3 py-2.5 grid grid-cols-2 gap-2.5">
        <a
          href={storeConfig.telHref}
          className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-primary-50 border border-primary-200 text-primary-700 font-semibold text-sm active:scale-[0.98] transition-transform"
        >
          <Phone className="w-4 h-4" />
          <span>Call Store</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-green-500 hover:bg-green-600 text-white font-semibold text-sm shadow-sm active:scale-[0.98] transition-transform"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Order on WhatsApp</span>
        </a>
      </div>

      {/* Desktop Floating WhatsApp FAB (matches nandichemists.in) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Order on WhatsApp"
        className="hidden md:flex fixed right-6 bottom-6 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg items-center justify-center transition-transform hover:scale-105"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </>
  );
}
