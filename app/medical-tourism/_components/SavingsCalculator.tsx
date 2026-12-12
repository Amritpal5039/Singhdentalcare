"use client";

import { useState, useId } from "react";
import Link from "next/link";
import { Calculator, ArrowRight, ShieldCheck } from "lucide-react";

interface TreatmentInfo {
  label: string;
  sdc: number | null;
  local: Record<string, number>;
}

const TREATMENTS: Record<string, TreatmentInfo> = {
  implant: {
    label: "Dental implant with crown",
    sdc: 600,
    local: { US: 3500, UK: 2800, CA: 3200, AU: 3400 },
  },
  allon4: { label: "All-on-4 full arch", sdc: 600,
    local: { US: 3500, UK: 2800, CA: 3200, AU: 3400 } },
  veneers: { label: "Veneers and smile design", sdc: null, local: {} },
  crowns: { label: "Crowns and bridges", sdc: null, local: {} },
  rct: { label: "Root canal treatment", sdc: null, local: {} },
  whiten: { label: "Teeth whitening and aligners", sdc: null, local: {} },
};

const COUNTRIES: Record<string, string> = {
  US: "United States",
  UK: "United Kingdom",
  CA: "Canada",
  AU: "Australia",
  ME: "Middle East",
  AF: "Africa",
};

const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export default function SavingsCalculator() {
  const [treatment, setTreatment] = useState<string>("implant");
  const [country, setCountry] = useState<string>("US");
  const [quantity, setQuantity] = useState<number>(1);

  const treatId = useId();
  const countryId = useId();
  const qtyId = useId();

  const selectedTreatment = TREATMENTS[treatment];
  const localPrice = selectedTreatment?.local[country];
  const hasExactData =
    selectedTreatment &&
    selectedTreatment.sdc !== null &&
    localPrice !== undefined;

  const typicalTotal = hasExactData ? localPrice * quantity : 0;
  const sdcTotal = hasExactData ? (selectedTreatment.sdc ?? 0) * quantity : 0;
  const savings = hasExactData ? typicalTotal - sdcTotal : 0;
  const percentage =
    hasExactData && typicalTotal > 0
      ? Math.round((savings / typicalTotal) * 100)
      : 0;
  const countryName = COUNTRIES[country] || country;

  return (
    <div className="bg-[#e6f0f2]/60 border border-[#bcd9df]/80 rounded-[32px] md:rounded-[40px] p-6 sm:p-8 md:p-14">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="inline-block text-[13px] font-semibold tracking-wider uppercase text-[#006A7F] mb-3">
          Savings Calculator
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#111418]">
          Work out your saving in 10 seconds
        </h2>
        <p className="mt-3 text-base sm:text-lg text-[#6b7280]">
          Choose a treatment and where you live. We’ll show a typical estimate. Your personal quote is 100% free with no obligation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-stretch max-w-4xl mx-auto">
        {/* Controls */}
        <div className="bg-white rounded-[24px] md:rounded-[28px] p-6 sm:p-8 shadow-sm border border-gray-100 flex flex-col justify-center space-y-5">
          <div>
            <label
              htmlFor={treatId}
              className="block text-sm font-semibold text-[#2b2f36] mb-2"
            >
              Treatment
            </label>
            <div className="relative">
              <select
                id={treatId}
                value={treatment}
                onChange={(e) => setTreatment(e.target.value)}
                className="w-full bg-[#f8fafb] text-[#111418] border border-[#cfd6da] rounded-2xl px-4 py-3.5 pr-10 text-base font-medium focus:outline-none focus:border-[#006A7F] focus:ring-4 focus:ring-[#006A7F]/10 transition-all appearance-none cursor-pointer"
              >
                {Object.entries(TREATMENTS).map(([key, item]) => (
                  <option key={key} value={key}>
                    {item.label}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#006A7F]">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor={countryId}
              className="block text-sm font-semibold text-[#2b2f36] mb-2"
            >
              Where do you live?
            </label>
            <div className="relative">
              <select
                id={countryId}
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full bg-[#f8fafb] text-[#111418] border border-[#cfd6da] rounded-2xl px-4 py-3.5 pr-10 text-base font-medium focus:outline-none focus:border-[#006A7F] focus:ring-4 focus:ring-[#006A7F]/10 transition-all appearance-none cursor-pointer"
              >
                {Object.entries(COUNTRIES).map(([key, name]) => (
                  <option key={key} value={key}>
                    {name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#006A7F]">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor={qtyId}
              className="block text-sm font-semibold text-[#2b2f36] mb-2"
            >
              How many units / teeth?
            </label>
            <div className="relative">
              <select
                id={qtyId}
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value, 10) || 1)}
                className="w-full bg-[#f8fafb] text-[#111418] border border-[#cfd6da] rounded-2xl px-4 py-3.5 pr-10 text-base font-medium focus:outline-none focus:border-[#006A7F] focus:ring-4 focus:ring-[#006A7F]/10 transition-all appearance-none cursor-pointer"
              >
                {Array.from({ length: 16 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "unit" : "units"}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#006A7F]">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Results output */}
        <div className="bg-white rounded-[24px] md:rounded-[28px] p-6 sm:p-8 shadow-sm border border-gray-100 flex flex-col justify-center" aria-live="polite">
          {hasExactData ? (
            <div className="flex flex-col h-full justify-between">
              <div className="space-y-3">
                <div className="flex justify-between items-baseline pb-3 border-b border-gray-100">
                  <span className="text-sm sm:text-base text-[#6b7280]">
                    Typical price in {countryName}
                  </span>
                  <span className="text-lg sm:text-xl font-bold text-[#111418]">
                    {usdFormatter.format(typicalTotal)}
                  </span>
                </div>

                <div className="flex justify-between items-baseline pb-3 border-b border-gray-100">
                  <span className="text-sm sm:text-base font-semibold text-[#006A7F]">
                    At Singh Dental Care
                  </span>
                  <span className="text-xl sm:text-2xl font-bold text-[#006A7F]">
                    {usdFormatter.format(sdcTotal)}
                  </span>
                </div>
              </div>

              <div className="mt-5 bg-gradient-to-br from-[#006A7F] to-[#004e5e] text-white rounded-2xl p-5 sm:p-6 shadow-md">
                <span className="block text-xs font-semibold uppercase tracking-wider text-white/80">
                  Estimated Total Savings
                </span>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                    {usdFormatter.format(savings)}
                  </span>
                  <span className="text-lg sm:text-xl font-medium text-[#bcd9df]">
                    ({percentage}% off)
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-xs text-white/90">
                  <ShieldCheck className="w-4 h-4 text-[#bcd9df]" />
                  <span>Includes written warranty on implants & crowns</span>
                </div>
              </div>

              <a
                href="#plan"
                className="mt-5 inline-flex items-center justify-center gap-2 w-full bg-[#006A7F] hover:bg-[#004e5e] text-white font-semibold py-3.5 px-6 rounded-full transition-all duration-200 active:scale-[0.99] text-center"
              >
                <span>Get My Exact Quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ) : (
            <div className="flex flex-col h-full justify-between space-y-4">
              <div className="bg-[#f6f8f9] rounded-2xl p-5 text-[#2b2f36]">
                <div className="flex items-center gap-2 mb-2 text-[#006A7F] font-semibold">
                  <Calculator className="w-5 h-5" />
                  <span>Customized Assessment Required</span>
                </div>
                <p className="text-sm text-[#4b5563] leading-relaxed">
                  Treatment cost for <strong>{selectedTreatment?.label}</strong> depends on personal anatomy, X-rays, and bone structure.
                </p>
                <p className="text-sm text-[#4b5563] mt-2">
                  Send us your case details and our chief implantologist / specialist will prepare a <strong>written treatment plan with a fixed quote within 48 hours</strong>.
                </p>
              </div>

              <a
                href="#plan"
                className="inline-flex items-center justify-center gap-2 w-full bg-[#006A7F] hover:bg-[#004e5e] text-white font-semibold py-3.5 px-6 rounded-full transition-all duration-200 active:scale-[0.99] text-center"
              >
                <span>Request Free Written Quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          )}

          <p className="text-xs text-[#9ca3af] mt-4 text-center">
            Estimates in USD based on typical private clinic fees. Final price confirmed in writing after reviewing your X-rays.
          </p>
        </div>
      </div>
    </div>
  );
}
