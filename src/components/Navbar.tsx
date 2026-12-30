import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, ShieldCheck } from 'lucide-react';
import { storeConfig, buildWhatsAppUrl } from '../config/storeConfig';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Weekly Stock', to: '/stock' },
  { label: 'UP FSDA', to: '/fsda' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${storeConfig.storeName}, I would like to place a medicine order / enquiry.`
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-primary-600 to-cyan-600 text-white text-[11px] sm:text-xs py-1.5 px-4 text-center font-outfit font-bold tracking-wide flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5">
        <span className="inline-flex items-center gap-1.5">
          <span className="animate-pulse" aria-hidden="true">
            🚚
          </span>
          <span>{storeConfig.deliveryHighlight.toUpperCase()}</span>
        </span>
        <span className="hidden sm:inline text-white/30">|</span>
        <Link
          to="/fsda"
          className="inline-flex items-center gap-1 font-medium text-white/95 hover:text-white underline underline-offset-2"
        >
          <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
          <span>
            UP FSDA Circular {storeConfig.fsda.circularNumber} • View Disclosures
          </span>
        </Link>
        <span className="hidden sm:inline text-white/30">|</span>
        <Link
          to="/stock"
          className="font-medium text-white/95 hover:text-white underline underline-offset-2"
        >
          Weekly Stock
        </Link>
      </div>

      {/* Main Navigation Row */}
      <div className="container-max flex items-center justify-between gap-4 px-4 py-2.5">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <img
            src="/logo.svg"
            alt={`${storeConfig.storeName} Logo`}
            className="h-10 w-10 object-contain transition-transform group-hover:scale-105"
          />
          <div className="leading-tight">
            <div className="font-outfit font-bold text-[15px] sm:text-base tracking-wide">
              <span className="text-primary-600">{storeConfig.shortBrandFirst}</span>{' '}
              <span className="text-cyan-600">{storeConfig.shortBrandSecond}</span>
            </div>
            <div className="text-[11px] text-gray-500 font-medium">
              Est. {storeConfig.establishedYear} • Sector 50, Noida
            </div>
          </div>
        </Link>

        {/* Center Desktop Links */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-primary-600 font-semibold'
                    : 'text-gray-600 hover:text-primary-600'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right CTAs */}
        <div className="flex items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Order on WhatsApp</span>
          </a>

          <a
            href={storeConfig.telHref}
            className="hidden md:inline-flex items-center gap-1.5 text-primary-600 hover:text-primary-700 font-semibold text-sm"
          >
            <Phone className="w-4 h-4" />
            <span>{storeConfig.displayPhone}</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label="Open navigation menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            className="fixed inset-0 bg-dark/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] bg-white h-full shadow-2xl p-6 flex flex-col z-10">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <span className="font-outfit font-bold text-lg text-dark">Menu</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-1 py-4" aria-label="Mobile Navigation">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-primary-50 text-primary-600 font-semibold'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="border-t border-gray-100 pt-4 mt-2 flex flex-col gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold text-sm py-3 rounded-xl transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order on WhatsApp</span>
              </a>
              <a
                href={storeConfig.telHref}
                className="w-full inline-flex items-center justify-center gap-2 bg-primary-50 hover:bg-primary-100 text-primary-700 font-semibold text-sm py-3 rounded-xl transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call: {storeConfig.displayPhone}</span>
              </a>
            </div>

            <div className="mt-auto pt-4 border-t border-gray-100 text-xs text-gray-500">
              <p className="font-semibold text-dark">{storeConfig.timings}</p>
              <p className="mt-1">{storeConfig.address.fullAddress}</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
