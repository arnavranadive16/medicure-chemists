import { useState } from 'react';
import { CheckSquare, MessageCircle } from 'lucide-react';
import { PARTNER_BRANDS, PartnerBrand } from '../data/partnerBrands';
import { buildWhatsAppUrl, storeConfig } from '../config/storeConfig';
import RevealOnScroll from './RevealOnScroll';

function BrandVisual({ brand }: { brand: PartnerBrand }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (brand.logoPath && !imgFailed) {
    return (
      <div className="w-12 h-11 flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
        <img
          src={brand.logoPath}
          alt={`${brand.name} logo`}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="max-w-full max-h-full object-contain"
        />
      </div>
    );
  }

  const shapeClass =
    brand.shape === 'circle'
      ? 'rounded-full'
      : brand.shape === 'pill'
      ? 'rounded-2xl px-2'
      : brand.shape === 'hex'
      ? 'rounded-xl rotate-3'
      : 'rounded-xl';

  const fontSize =
    brand.mark.length >= 5
      ? 'text-[9px]'
      : brand.mark.length >= 3
      ? 'text-[10px]'
      : 'text-sm';

  return (
    <div
      style={{ backgroundColor: brand.bg, color: brand.fg }}
      className={`w-11 h-11 ${shapeClass} flex items-center justify-center font-outfit font-extrabold tracking-tight shadow-sm border border-black/5 transition-transform duration-200 group-hover:scale-110`}
    >
      <span className={fontSize}>{brand.mark}</span>
    </div>
  );
}

export default function TrustedBrandsSection() {
  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50 px-4">
      <div className="container-max">
        <RevealOnScroll>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary-600 mb-2">
              OUR PARTNERS
            </p>
            <h2 className="text-3xl md:text-4xl font-outfit font-bold text-dark mb-3">
              Medicines from{' '}
              <span className="text-primary-600">Trusted Companies</span>
            </h2>
            <p className="text-gray-500 text-sm sm:text-base mb-3">
              We stock medicines &amp; devices sourced directly from 50+ certified pharmaceutical
              manufacturers — 100% genuine, every time.
            </p>
            <p className="text-xs text-primary-600 font-medium inline-flex items-center justify-center gap-1.5">
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>
                Click on any brand card to order medicines — Place your order on WhatsApp!
              </span>
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delayMs={100}>
          <div className="flex flex-wrap gap-3 justify-center max-w-6xl mx-auto">
            {PARTNER_BRANDS.map((brand) => (
              <a
                key={brand.name}
                href={buildWhatsAppUrl(
                  `Hello ${storeConfig.storeName}, I would like to order medicines / products from ${brand.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group px-4 py-4 rounded-tl-2xl rounded-tr-lg rounded-bl-lg rounded-br-2xl border border-gray-100 bg-white shadow-sm hover:shadow-xl hover:border-primary-300 hover:-translate-y-1 transition-all duration-200 min-w-[108px] sm:min-w-[114px] flex flex-col items-center justify-center gap-2.5 text-center"
              >
                <BrandVisual brand={brand} />
                <span className="text-xs font-semibold text-gray-600 group-hover:text-primary-700 transition-colors">
                  {brand.name}
                </span>
              </a>
            ))}
          </div>
        </RevealOnScroll>

        <p className="text-center text-xs text-gray-400 mt-10 inline-flex w-full items-center justify-center gap-1.5">
          <CheckSquare className="w-4 h-4 text-primary-600 shrink-0" />
          <span>
            All medicines sourced directly from certified distributors &amp; manufacturers
          </span>
        </p>
      </div>
    </section>
  );
}
