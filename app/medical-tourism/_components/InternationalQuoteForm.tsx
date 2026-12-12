"use client";

import { useState } from "react";
import { Send, CheckCircle2, MessageCircle, Shield, Clock } from "lucide-react";

const TREATMENTS_LIST = [
  { value: "implant", label: "Dental implant with crown" },
  { value: "allon4", label: "All-on-4 full arch" },
  { value: "veneers", label: "Veneers and smile design" },
  { value: "crowns", label: "Crowns and bridges" },
  { value: "rct", label: "Root canal treatment" },
  { value: "whiten", label: "Teeth whitening and aligners" },
  { value: "fullmouth", label: "Full mouth rehabilitation" },
  { value: "other", label: "Other / General Consultation" },
];

const COUNTRIES_LIST = [
  { value: "US", label: "United States" },
  { value: "UK", label: "United Kingdom" },
  { value: "CA", label: "Canada" },
  { value: "AU", label: "Australia" },
  { value: "ME", label: "Middle East (UAE / Saudi / Qatar / Oman)" },
  { value: "AF", label: "Africa (Kenya / Uganda / Tanzania)" },
  { value: "NZ", label: "New Zealand" },
  { value: "EU", label: "Europe" },
  { value: "OT", label: "Other Country" },
];

const WA_NUMBER = "919056190567";

export default function InternationalQuoteForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [country, setCountry] = useState("UK");
  const [treatment, setTreatment] = useState("implant");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<{ name?: boolean; contact?: boolean }>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: { name?: boolean; contact?: boolean } = {};
    if (!name.trim()) newErrors.name = true;
    if (!contact.trim()) newErrors.contact = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);

    const countryObj = COUNTRIES_LIST.find((c) => c.value === country);
    const countryLabel = countryObj ? countryObj.label : country;

    const treatObj = TREATMENTS_LIST.find((t) => t.value === treatment);
    const treatLabel = treatObj ? treatObj.label : treatment;

    const message =
      "Hello Singh Dental Care, I would like a treatment plan and fixed quote.\n\n" +
      `*Full Name:* ${name.trim()}\n` +
      `*Contact (Email/WhatsApp):* ${contact.trim()}\n` +
      `*Country:* ${countryLabel}\n` +
      `*Treatment Required:* ${treatLabel}\n` +
      (notes.trim() ? `*Notes / Questions:* ${notes.trim()}\n\n` : "\n") +
      "I look forward to receiving my diagnosis, fixed price quote and travel timeline.";

    const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-[#e6f0f2]/70 border border-[#bcd9df] rounded-[32px] md:rounded-[40px] p-6 sm:p-10 md:p-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
        {/* Left intro column */}
        <div className="lg:col-span-5 space-y-6">
          <span className="inline-block text-[13px] font-semibold tracking-wider uppercase text-[#006A7F]">
            No Obligation · Confidential
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#111418] leading-[1.15]">
            Get your treatment plan &amp; fixed quote
          </h2>
          <p className="text-base sm:text-lg text-[#374151] leading-relaxed">
            Tell us what you need. Our senior specialist reviews your case and replies within <strong>48 hours</strong> with clear clinical options, fixed transparent pricing, and a recommended trip timeline.
          </p>

          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3 text-sm sm:text-base font-medium text-[#2b2f36]">
              <CheckCircle2 className="w-5 h-5 text-[#006A7F] flex-shrink-0" />
              <span>zero obligation to book</span>
            </div>
            <div className="flex items-center gap-3 text-sm sm:text-base font-medium text-[#2b2f36]">
              <Clock className="w-5 h-5 text-[#006A7F] flex-shrink-0" />
              <span>Guaranteed response within 48 hours</span>
            </div>
            <div className="flex items-center gap-3 text-sm sm:text-base font-medium text-[#2b2f36]">
              <Shield className="w-5 h-5 text-[#006A7F] flex-shrink-0" />
              <span>Strict medical confidentiality</span>
            </div>
          </div>

          <div className="pt-4 border-t border-[#bcd9df]/60">
            <p className="text-sm text-[#4b5563] mb-3">Prefer a quick chat right now?</p>
            <a
              href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                "Hello Singh Dental Care, I am visiting your international patient page and would like to speak with a patient coordinator."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#006A7F] border border-[#bcd9df] hover:border-[#006A7F] font-semibold text-sm transition-all shadow-sm hover:shadow"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>Message us directly on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Right form column */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-white rounded-[24px] md:rounded-[32px] p-6 sm:p-8 md:p-10 shadow-sm border border-gray-100 space-y-5"
          >
            <div>
              <label htmlFor="lead-name" className="block text-sm font-semibold text-[#2b2f36] mb-1.5">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="lead-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: false }));
                }}
                placeholder="e.g. Gurpreet Singh or John Smith"
                className={`w-full bg-[#f8fafb] text-[#111418] border rounded-2xl px-4 py-3.5 text-base font-medium transition-all focus:outline-none focus:ring-4 ${
                  errors.name
                    ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                    : "border-[#cfd6da] focus:border-[#006A7F] focus:ring-[#006A7F]/10"
                }`}
                required
              />
              {errors.name && (
                <p className="text-xs text-red-600 mt-1.5">Please provide your full name</p>
              )}
            </div>

            <div>
              <label htmlFor="lead-contact" className="block text-sm font-semibold text-[#2b2f36] mb-1.5">
                Email or WhatsApp Number <span className="text-red-500">*</span>
              </label>
              <input
                id="lead-contact"
                type="text"
                value={contact}
                onChange={(e) => {
                  setContact(e.target.value);
                  if (errors.contact) setErrors((prev) => ({ ...prev, contact: false }));
                }}
                placeholder="+44 7123 456789 or email@example.com"
                className={`w-full bg-[#f8fafb] text-[#111418] border rounded-2xl px-4 py-3.5 text-base font-medium transition-all focus:outline-none focus:ring-4 ${
                  errors.contact
                    ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                    : "border-[#cfd6da] focus:border-[#006A7F] focus:ring-[#006A7F]/10"
                }`}
                required
              />
              {errors.contact && (
                <p className="text-xs text-red-600 mt-1.5">Please enter your WhatsApp number or email</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="lead-country" className="block text-sm font-semibold text-[#2b2f36] mb-1.5">
                  Country of Residence
                </label>
                <div className="relative">
                  <select
                    id="lead-country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-[#f8fafb] text-[#111418] border border-[#cfd6da] rounded-2xl px-4 py-3.5 pr-10 text-base font-medium focus:outline-none focus:border-[#006A7F] focus:ring-4 focus:ring-[#006A7F]/10 transition-all appearance-none cursor-pointer"
                  >
                    {COUNTRIES_LIST.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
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
                <label htmlFor="lead-treat" className="block text-sm font-semibold text-[#2b2f36] mb-1.5">
                  Treatment You Need
                </label>
                <div className="relative">
                  <select
                    id="lead-treat"
                    value={treatment}
                    onChange={(e) => setTreatment(e.target.value)}
                    className="w-full bg-[#f8fafb] text-[#111418] border border-[#cfd6da] rounded-2xl px-4 py-3.5 pr-10 text-base font-medium focus:outline-none focus:border-[#006A7F] focus:ring-4 focus:ring-[#006A7F]/10 transition-all appearance-none cursor-pointer"
                  >
                    {TREATMENTS_LIST.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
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

            <div>
              <label htmlFor="lead-notes" className="block text-sm font-semibold text-[#2b2f36] mb-1.5">
                Anything we should know? <span className="text-gray-400 font-normal">(Optional)</span>
              </label>
              <textarea
                id="lead-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share your concerns, previous quotes, planned travel dates, or if you have recent X-rays available..."
                className="w-full bg-[#f8fafb] text-[#111418] border border-[#cfd6da] rounded-2xl px-4 py-3 text-base font-medium focus:outline-none focus:border-[#006A7F] focus:ring-4 focus:ring-[#006A7F]/10 transition-all resize-y min-h-[96px]"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#006A7F] hover:bg-[#004e5e] text-white font-semibold py-4 px-6 rounded-full transition-all duration-200 active:scale-[0.99] text-base shadow-md cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Send &amp; Get My Plan</span>
            </button>

            <p className="text-xs text-[#6b7280] text-center pt-1">
              Clicking &ldquo;Send&rdquo; will open WhatsApp with your details prefilled, ready to send instantly to our dedicated international coordinator.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
