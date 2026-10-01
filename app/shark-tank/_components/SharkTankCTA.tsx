"use client";

import React from "react";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";

export default function SharkTankCTA() {
  const openAppointment = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-appointment-modal"));
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 w-full max-w-md sm:max-w-none mx-auto">
      <button
        type="button"
        onClick={openAppointment}
        className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 sm:py-4 rounded-full bg-[#006A7F] hover:bg-[#005466] text-white text-[16px] sm:text-[17px] font-medium shadow-[0_4px_14px_rgba(0,106,127,0.3)] hover:shadow-[0_6px_20px_rgba(0,106,127,0.4)] transition-all duration-200 active:scale-[0.98] cursor-pointer w-full sm:w-auto"
      >
        <Calendar className="w-5 h-5 shrink-0" />
        <span>Book an Appointment</span>
      </button>

      <Link
        href="/about"
        className="group inline-flex items-center justify-center gap-2.5 px-8 py-3.5 sm:py-4 rounded-full bg-white hover:bg-[#f9f9fb] border border-[#d2d2d7] hover:border-[#86868b] text-[#1d1d1f] text-[16px] sm:text-[17px] font-medium shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_14px_rgba(0,0,0,0.08)] transition-all duration-200 active:scale-[0.98] cursor-pointer w-full sm:w-auto"
      >
        <span>Learn Our Story</span>
        <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
