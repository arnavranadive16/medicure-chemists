import { QRCodeSVG } from 'qrcode.react';
import { Printer, X, ShieldCheck, MapPin, Phone } from 'lucide-react';
import { storeConfig } from '../config/storeConfig';

interface QrStandeeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QrStandeeModal({ isOpen, onClose }: QrStandeeModalProps) {
  if (!isOpen) return null;

  const targetUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/fsda-stock`
      : '/fsda-stock';

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-dark/65 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="standee-modal-title"
    >
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-200">
        {/* Modal Header (hidden on print) */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-primary-600" />
            <h3 id="standee-modal-title" className="font-outfit font-bold text-sm text-dark">
              Counter QR Standee (A5 / Counter Print)
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-200 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Printable Counter Standee */}
        <div className="p-5 max-h-[76vh] overflow-y-auto bg-gray-100/70">
          <div
            id="qr-standee-printable"
            className="rounded-2xl border-2 border-dark bg-white text-center overflow-hidden shadow-md"
          >
            {/* Official Regulatory Masthead */}
            <div className="bg-dark text-white px-5 py-3.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-teal-300">
                UP FSDA Mandatory Public Disclosure
              </p>
              <p className="font-outfit font-bold text-sm tracking-wide mt-0.5">
                Circular No. {storeConfig.fsda.circularNumber}
              </p>
            </div>

            {/* Store Identity */}
            <div className="px-5 py-4 border-b border-gray-200">
              <div className="flex items-center justify-center gap-2.5">
                <img src="/logo.svg" alt="" className="w-7 h-7" />
                <h4 className="font-outfit font-extrabold text-xl tracking-tight text-dark uppercase">
                  {storeConfig.storeName}
                </h4>
              </div>
              <p className="text-[11px] font-medium text-gray-500 mt-1">
                Est. {storeConfig.establishedYear} • {storeConfig.timings} •{' '}
                {storeConfig.address.sector}, {storeConfig.address.city}
              </p>
            </div>

            {/* Crisp High-Contrast QR Block */}
            <div className="px-5 py-5 bg-slate-50/70 flex flex-col items-center">
              <div className="bg-white p-3.5 rounded-xl border border-gray-300 shadow-sm">
                <QRCodeSVG
                  value={targetUrl}
                  size={172}
                  level="H"
                  fgColor="#0f172a"
                  bgColor="#ffffff"
                />
              </div>
              <p className="mt-3 font-outfit font-bold text-xs tracking-wide uppercase text-dark">
                Scan for Drug Licence &amp; Weekly Stock
              </p>
              <p className="mt-1 text-[10px] font-mono text-gray-500 break-all max-w-[260px]">
                {targetUrl}
              </p>
            </div>

            {/* Structured Regulatory Details Table */}
            <div className="border-t border-gray-200 text-left divide-y divide-gray-200 text-[11px]">
              <div className="grid grid-cols-3 px-4 py-2.5">
                <span className="text-gray-500 font-medium">Licence Holder</span>
                <span className="col-span-2 font-semibold text-dark text-right">
                  {storeConfig.fsda.licenceHolder}
                </span>
              </div>
              <div className="grid grid-cols-3 px-4 py-2.5">
                <span className="text-gray-500 font-medium">Form 20 / 21</span>
                <span className="col-span-2 font-mono text-[10px] font-semibold text-dark text-right">
                  {storeConfig.fsda.form20LicenceNo}
                  <br />
                  {storeConfig.fsda.form21LicenceNo}
                </span>
              </div>
              <div className="grid grid-cols-3 px-4 py-2.5">
                <span className="text-gray-500 font-medium">Pharmacist</span>
                <span className="col-span-2 font-semibold text-dark text-right">
                  {storeConfig.fsda.pharmacist.name}
                  <span className="block font-mono text-[10px] font-normal text-gray-500">
                    {storeConfig.fsda.pharmacist.uppcRegNo}
                  </span>
                </span>
              </div>
            </div>

            {/* Bottom Address & Contact Strip */}
            <div className="bg-gray-100 border-t border-gray-200 px-4 py-3 text-[11px] text-gray-700 space-y-1">
              <p className="flex items-center justify-center gap-1.5 leading-snug">
                <MapPin className="w-3.5 h-3.5 text-primary-600 shrink-0" />
                <span>{storeConfig.address.fullAddress}</span>
              </p>
              <p className="flex items-center justify-center gap-1.5 font-semibold text-dark">
                <Phone className="w-3.5 h-3.5 text-primary-600 shrink-0" />
                <span>Call / WhatsApp: {storeConfig.displayPhone}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className="px-5 py-3.5 border-t border-gray-200 bg-white flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-100 transition-colors"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="btn-primary text-xs py-2.5 px-5 rounded-xl"
          >
            <Printer className="w-4 h-4" />
            <span>Print Standee</span>
          </button>
        </div>
      </div>
    </div>
  );
}
