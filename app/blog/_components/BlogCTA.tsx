"use client";

import Link from "next/link";

export default function BlogCTA() {
  const openModal = () => {
    window.dispatchEvent(new CustomEvent('open-appointment-modal'));
  };

  return (
    <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
      <button 
        onClick={openModal}
        className="px-8 sm:px-10 py-4 sm:py-5 bg-white text-[#006A7F] rounded-full font-bold text-[16px] sm:text-[17px] hover:bg-[#f0f7f8] shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] cursor-pointer"
      >
        Book Appointment Now
      </button>
      <Link 
        href="/locations" 
        className="px-8 sm:px-10 py-4 sm:py-5 bg-white/15 hover:bg-white/25 text-white border border-white/30 backdrop-blur-sm rounded-full font-bold text-[16px] sm:text-[17px] transition-all hover:scale-[1.02]"
      >
        Find Our Clinics
      </Link>
    </div>
  );
}
