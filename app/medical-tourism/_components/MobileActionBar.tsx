"use client";

import { MessageCircle, FileText } from "lucide-react";

const WA_NUMBER = "919056190567";

export default function MobileActionBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/95 backdrop-blur-md border-t border-gray-200 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-lg flex items-center gap-2">
      <a
        href="#plan"
        className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-full bg-[#006A7F] hover:bg-[#004e5e] text-white font-semibold text-sm transition-all shadow-sm active:scale-[0.98]"
      >
        <FileText className="w-4 h-4" />
        <span>Free Treatment Plan</span>
      </a>

      <a
        href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
          "Hello Singh Dental Care, I am an international patient and would like to ask some questions regarding dental treatment in Amritsar."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-full bg-white hover:bg-gray-50 text-[#006A7F] border border-[#006A7F]/30 font-semibold text-sm transition-all shadow-sm active:scale-[0.98]"
      >
        <MessageCircle className="w-4 h-4 text-[#25D366]" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
