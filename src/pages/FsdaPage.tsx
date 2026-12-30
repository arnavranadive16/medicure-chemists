import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Clock,
  FileText,
  MapPin,
  PackageSearch,
  QrCode,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { storeConfig } from '../config/storeConfig';
import QrStandeeModal from '../components/QrStandeeModal';

export default function FsdaPage() {
  const [standeeOpen, setStandeeOpen] = useState(false);

  return (
    <div className="bg-gray-50/50 min-h-screen">
      {/* Top Hero */}
      <section className="bg-gradient-to-br from-indigo-50/90 via-slate-50/80 to-teal-50/90 py-12 px-4 border-b border-primary-100/60">
        <div className="container-max flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 bg-white border border-primary-200 text-primary-700 text-xs font-bold px-3.5 py-1.5 rounded-full mb-4 shadow-sm">
              <ShieldCheck className="w-4 h-4 text-primary-600" />
              <span>UP FSDA Circular {storeConfig.fsda.circularNumber}</span>
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-outfit font-bold text-dark leading-tight">
              Mandatory <span className="gradient-text">UP FSDA Disclosures</span>
            </h1>
            <p className="text-gray-600 text-sm sm:text-base mt-3 max-w-2xl">
              Official pharmacy licensing and Registered Pharmacist disclosures for{' '}
              <strong>{storeConfig.storeName}</strong> (Est. {storeConfig.establishedYear}),{' '}
              {storeConfig.address.fullAddress}.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setStandeeOpen(true)}
              className="btn-primary text-sm"
            >
              <QrCode className="w-4 h-4" />
              <span>View / Print Counter QR Standee</span>
            </button>
            <Link to="/stock" className="btn-secondary text-sm">
              <PackageSearch className="w-4 h-4" />
              <span>Weekly Stock</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Mandatory Disclosure Cards */}
      <section className="py-12 px-4">
        <div className="container-max space-y-8">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Card 1: Pharmacy Licence Disclosure */}
            <div className="rounded-3xl bg-white shadow-card border border-gray-100 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center">
                      <Building2 className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-primary-600">
                        UP FSDA Disclosure 01
                      </p>
                      <h2 className="font-outfit font-bold text-xl text-dark">
                        Pharmacy Licence Details
                      </h2>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 bg-primary-50 text-primary-700 text-xs font-bold px-3 py-1 rounded-full border border-primary-200">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    Active
                  </span>
                </div>

                <dl className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <dt className="text-xs text-gray-500 mb-1">Establishment Name</dt>
                    <dd className="font-semibold text-dark">
                      {storeConfig.storeName} (Est. {storeConfig.establishedYear})
                    </dd>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <dt className="text-xs text-gray-500 mb-1">Licence Holder / Proprietor</dt>
                    <dd className="font-semibold text-dark">{storeConfig.fsda.licenceHolder}</dd>
                  </div>
                  <div className="bg-primary-50/70 rounded-2xl p-4 border border-primary-100">
                    <dt className="text-xs text-primary-700 font-medium mb-1">
                      Form 20 Drug Licence No.
                    </dt>
                    <dd className="font-mono text-xs sm:text-sm font-bold text-primary-800">
                      {storeConfig.fsda.form20LicenceNo}
                    </dd>
                  </div>
                  <div className="bg-primary-50/70 rounded-2xl p-4 border border-primary-100">
                    <dt className="text-xs text-primary-700 font-medium mb-1">
                      Form 21 Drug Licence No.
                    </dt>
                    <dd className="font-mono text-xs sm:text-sm font-bold text-primary-800">
                      {storeConfig.fsda.form21LicenceNo}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-primary-600" />
                  {storeConfig.address.line1}, {storeConfig.address.sector},{' '}
                  {storeConfig.address.city}
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-dark">
                  <FileText className="w-3.5 h-3.5 text-primary-600" />
                  Circular: {storeConfig.fsda.circularNumber}
                </span>
              </div>
            </div>

            {/* Card 2: Pharmacist On Duty */}
            <div className="rounded-3xl bg-white shadow-card border border-gray-100 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
                      <UserCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-cyan-600">
                        UP FSDA Disclosure 02
                      </p>
                      <h2 className="font-outfit font-bold text-xl text-dark">
                        Pharmacist On Duty
                      </h2>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 bg-primary-50 text-primary-700 text-xs font-bold px-3 py-1 rounded-full border border-primary-100">
                    <Clock className="w-3.5 h-3.5" />
                    {storeConfig.timings}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-start gap-5">
                  {/* Pharmacist Portrait Placeholder */}
                  <div className="w-28 h-32 rounded-2xl border-2 border-dashed border-primary-200 bg-primary-50/50 flex flex-col items-center justify-center text-center p-2 shrink-0 overflow-hidden">
                    {storeConfig.fsda.pharmacist.portraitUrl ? (
                      <img
                        src={storeConfig.fsda.pharmacist.portraitUrl}
                        alt={storeConfig.fsda.pharmacist.name}
                        className="w-full h-full object-cover rounded-xl"
                      />
                    ) : (
                      <>
                        <UserCheck className="w-9 h-9 text-primary-400 mb-1" />
                        <span className="text-[10px] font-medium text-primary-600 leading-tight">
                          Pharmacist Portrait Placeholder
                        </span>
                      </>
                    )}
                  </div>

                  {/* Pharmacist Credentials */}
                  <dl className="flex-1 grid gap-3 text-sm w-full">
                    <div className="bg-gray-50 rounded-2xl px-4 py-3">
                      <dt className="text-xs text-gray-500">Registered Pharmacist Name</dt>
                      <dd className="font-semibold text-dark mt-0.5">
                        {storeConfig.fsda.pharmacist.name}
                      </dd>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div className="bg-gray-50 rounded-2xl px-4 py-3">
                        <dt className="text-xs text-gray-500">UPPC Registration No.</dt>
                        <dd className="font-mono text-xs sm:text-sm font-bold text-primary-700 mt-0.5">
                          {storeConfig.fsda.pharmacist.uppcRegNo}
                        </dd>
                      </div>
                      <div className="bg-gray-50 rounded-2xl px-4 py-3">
                        <dt className="text-xs text-gray-500">Qualification</dt>
                        <dd className="font-semibold text-dark mt-0.5">
                          {storeConfig.fsda.pharmacist.qualification}
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
                <span>Duty Schedule: {storeConfig.fsda.pharmacist.dutyHours}</span>
                <span className="text-amber-700 font-medium">
                  Schedule H / H1 / X dispensed only on valid Rx
                </span>
              </div>
            </div>
          </div>

          {/* Link Banner to Separate Weekly Stock Page */}
          <div className="rounded-3xl bg-gradient-to-r from-primary-600 to-cyan-600 text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-card">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-white/80 mb-1">
                WEEKLY MEDICINE INVENTORY
              </p>
              <h3 className="font-outfit font-bold text-2xl">
                Looking for Available Medicines &amp; Devices?
              </h3>
              <p className="text-sm text-white/85 mt-1">
                Browse our searchable weekly medicine &amp; diagnostic stock list on the dedicated
                Weekly Stock page.
              </p>
            </div>
            <Link
              to="/stock"
              className="inline-flex items-center gap-2 bg-white text-primary-700 hover:shadow-lg font-semibold text-sm px-6 py-3 rounded-2xl shrink-0 transition-all"
            >
              <PackageSearch className="w-4 h-4" />
              <span>Open Weekly Stock</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <QrStandeeModal isOpen={standeeOpen} onClose={() => setStandeeOpen(false)} />
    </div>
  );
}
