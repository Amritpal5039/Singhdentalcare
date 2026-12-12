"use client";

import { useState, useEffect } from "react";
import { Plus, Minus } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

const FAQS: FaqItem[] = [
  {
    q: "Is dental treatment in India safe?",
    a: "It is when you choose the clinic carefully, and you should ask for the details. At Singh Dental Care every treatment is handled by a dedicated specialist, across 8 specialities, and your plan is reviewed by a specialist before it reaches you. You can also read our Google reviews and meet the team before you decide.",
  },
  {
    q: "Why is it so much cheaper?",
    a: "Clinic running costs such as real estate, staffing and custom dental lab work are significantly lower in India than in the UK, USA, Canada or Australia. Because we run our own digital workflows and 3 high-volume super-specialty centres in Amritsar, we pass those direct cost savings to you without compromising on imported CE/FDA-certified materials (e.g. Nobel Biocare, Straumann, 3M, Ivoclar Vivadent).",
  },
  {
    q: "How long do I need to stay in Amritsar?",
    a: "Most single visits take 3 to 10 days depending on the procedure. For standard implants with immediate loading, veneers, or crowns, 3–7 days is usually sufficient. Full arch rehabilitation may take 7–10 days. You will receive an exact calendar itinerary before you even book your flight ticket.",
  },
  {
    q: "What if there’s a problem after I return home?",
    a: "You are never left on your own. Our international care programme includes scheduled video follow-up consultations, detailed digital treatment records/X-rays provided to you on a USB drive and cloud link, and a written warranty on your dental implants and zirconia crowns.",
  },
  {
    q: "Can you assist with local hotels and airport pickup?",
    a: "Yes! Amritsar has an International Airport (ATQ) with direct flights from London Gatwick, Birmingham, Dubai, Sharjah, Doha, Singapore, Milan and Kuala Lumpur. Our team arranges complimentary airport pickup and drop-off, and provides a curated list of vetted 4-star and 5-star partner hotels within 5–10 minutes of our clinics.",
  },
  {
    q: "How do payments and deposits work?",
    a: "A small refundable deposit confirms your priority chair time and specialist booking. Your written plan clearly sets out the exact fixed price with zero hidden fees. The balance is paid during your visit in Amritsar via major international credit cards, debit cards, bank transfers, or cash.",
  },
];

export default function FaqAccordion() {
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({
    0: true, // first one open by default
  });

  const toggle = (index: number) => {
    setOpenIndices((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  useEffect(() => {
    const handleBeforePrint = () => {
      const allOpen: Record<number, boolean> = {};
      FAQS.forEach((_, i) => {
        allOpen[i] = true;
      });
      setOpenIndices(allOpen);
    };

    window.addEventListener("beforeprint", handleBeforePrint);
    return () => window.removeEventListener("beforeprint", handleBeforePrint);
  }, []);

  return (
    <div className="max-w-3xl mx-auto space-y-3.5">
      {FAQS.map((faq, index) => {
        const isOpen = !!openIndices[index];
        return (
          <div
            key={index}
            className={`rounded-2xl border transition-all duration-200 bg-white overflow-hidden ${
              isOpen
                ? "border-[#006A7F]/40 shadow-sm ring-1 ring-[#006A7F]/10"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(index)}
              className="w-full flex items-center justify-between text-left px-6 py-5 gap-4 cursor-pointer focus:outline-none"
              aria-expanded={isOpen}
            >
              <span className="font-semibold text-base sm:text-lg text-[#111418] tracking-tight">
                {faq.q}
              </span>
              <span
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-200 ${
                  isOpen
                    ? "bg-[#006A7F] text-white border-[#006A7F]"
                    : "border-[#bcd9df] text-[#006A7F] hover:bg-[#e6f0f2]"
                }`}
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>

            {isOpen && (
              <div className="px-6 pb-6 pt-1 text-[#6b7280] text-sm sm:text-base leading-relaxed border-t border-gray-50">
                <p>{faq.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
