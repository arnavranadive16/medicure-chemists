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
      ? `${window.location.origin}/fsda`
      : 'https://medicurechemists.in/fsda';

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-dark/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="standee-modal-title"
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-gray-100">
        {/* Modal Header (hidden on print) */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary-600" />
            <h3 id="standee-modal-title" className="font-outfit font-bold text-base text-dark">
              Counter QR Standee Preview
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-200 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Standee Card */}
        <div className="p-6 max-h-[75vh] overflow-y-auto">
          <div
            id="qr-standee-printable"
            className="rounded-3xl border-2 border-primary-600 bg-white p-6 text-center shadow-card"
          >
            <div className="bg-gradient-to-r from-primary-600 to-cyan-600 text-white rounded-2xl py-2.5 px-4 mb-5">
              <p className="text-[11px] font-bold uppercase tracking-widest opacity-90">
                UP FSDA Circular {storeConfig.fsda.circularNumber}
              </p>
              <p className="font-outfit font-bold text-base mt-0.5">
                Scan for Live Licence &amp; Weekly Stock
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 mb-1">
              <img src="/logo.svg" alt="" className="w-7 h-7" />
              <h4 className="font-outfit font-bold text-xl text-dark">
                {storeConfig.storeName}
              </h4>
            </div>
            <p className="text-xs text-gray-500 mb-4">
              Est. {storeConfig.establishedYear} • {storeConfig.timings}
            </p>

            {/* QR Code */}
            <div className="inline-flex flex-col items-center p-4 bg-white rounded-2xl border-2 border-dashed border-sky-400 mb-4">
              <QRCodeSVG
                value={targetUrl}
                size={180}
                level="H"
                fgColor="#3730a3"
                bgColor="#ffffff"
              />
              <span className="mt-2.5 text-[11px] font-mono text-primary-700 break-all max-w-[220px]">
                {targetUrl}
              </span>
            </div>

            {/* Mandatory Details */}
            <div className="bg-primary-50 rounded-2xl p-3.5 text-left text-xs text-gray-700 space-y-1.5 mb-3">
              <p>
                <span className="font-semibold text-primary-700">Licence Holder:</span>{' '}
                {storeConfig.fsda.licenceHolder}
              </p>
              <p>
                <span className="font-semibold text-primary-700">Form 20 / 21:</span>{' '}
                {storeConfig.fsda.form20LicenceNo} | {storeConfig.fsda.form21LicenceNo}
              </p>
              <p>
                <span className="font-semibold text-primary-700">Pharmacist:</span>{' '}
                {storeConfig.fsda.pharmacist.name} ({storeConfig.fsda.pharmacist.uppcRegNo})
              </p>
            </div>

            <div className="text-[11px] text-gray-500 space-y-1">
              <p className="inline-flex items-center justify-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                <span>{storeConfig.address.fullAddress}</span>
              </p>
              <p className="flex items-center justify-center gap-1 font-medium text-primary-700">
                <Phone className="w-3.5 h-3.5 shrink-0" />
                <span>WhatsApp / Call: {storeConfig.displayPhone}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-200 transition-colors"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="btn-primary text-sm py-2.5 px-5"
          >
            <Printer className="w-4 h-4" />
            <span>Print Standee</span>
          </button>
        </div>
      </div>
    </div>
  );
}
