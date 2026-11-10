import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Award, Sparkles, ExternalLink } from 'lucide-react';

export interface MediaLogo {
  id: string;
  logoUrl: string; // Cloudinary URL
  altText: string;
  url?: string;
}

/**
 * Logos of companies, blogs, and pages that have mentioned Singh Dental Care.
 * Each logo includes a dummy link that can be replaced with the exact article URL.
 */
export const MEDIA_LOGOS: MediaLogo[] = [
  {
    id: 'logo-1',
    logoUrl: 'https://res.cloudinary.com/ddrhe6ojc/image/upload/v1790877195/Screenshot_2026-10-01_230453_kh8mpf.png',
    altText: 'Startup Article',
    url: 'https://startupstorymedia.com', // Replace with actual article link
  },
  {
    id: 'logo-2',
    logoUrl: 'https://res.cloudinary.com/ddrhe6ojc/image/upload/v1790877195/Screenshot_2026-10-01_230510_ugkwqc.png',
    altText: 'SharkTankAudit',
    url: 'https://sharktankaudit.com', // Replace with actual article link
  },
  {
    id: 'logo-3',
    logoUrl: 'https://res.cloudinary.com/ddrhe6ojc/image/upload/v1790877195/Screenshot_2026-10-01_230417_ar6nsz.png',
    altText: 'SharkTankSeason.com',
    url: 'https://sharktankseason.com', // Replace with actual article link
  },
  {
    id: 'logo-4',
    logoUrl: 'https://res.cloudinary.com/ddrhe6ojc/image/upload/v1790877194/Screenshot_2026-10-01_230543_eekivs.png',
    altText: 'The indian Express',
    url: 'https://indianexpress.com', // Replace with actual article link
  },
  {
    id: 'logo-5',
    logoUrl: 'https://res.cloudinary.com/ddrhe6ojc/image/upload/v1790877195/Screenshot_2026-10-01_230524_vlbnmb.png',
    altText: 'Viestories',
    url: 'https://viestories.com', // Replace with actual article link
  },
  {
    id: 'logo-6',
    logoUrl: 'https://res.cloudinary.com/ddrhe6ojc/image/upload/v1790877195/Screenshot_2026-10-01_230440_utxefc.png',
    altText: 'Snapdeal | Blogs',
    url: 'https://blog.snapdeal.com', // Replace with actual article link
  },
  {
    id: 'logo-7',
    logoUrl: 'https://res.cloudinary.com/ddrhe6ojc/image/upload/v1790877194/Screenshot_2026-10-01_230641_s4duxh.png',
    altText: 'Local Samosa',
    url: 'https://www.localsamosa.com', // Replace with actual article link
  },
  {
    id: 'logo-8',
    logoUrl: 'https://res.cloudinary.com/ddrhe6ojc/image/upload/v1790877194/Screenshot_2026-10-01_230600_md4up3.png',
    altText: 'SCREEN',
    url: 'https://indianexpress.com/section/entertainment/screen', // Replace with actual article link
  },
  {
    id: 'logo-9',
    logoUrl: 'https://res.cloudinary.com/ddrhe6ojc/image/upload/v1790877194/Screenshot_2026-10-01_230713_r7ddtq.png',
    altText: 'Medium',
    url: 'https://medium.com', // Replace with actual article link
  },
  {
    id: 'logo-10',
    logoUrl: 'https://res.cloudinary.com/ddrhe6ojc/image/upload/v1790877194/Screenshot_2026-10-01_230617_c5ois6.png',
    altText: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Shark_Tank_India', // Replace with actual article link
  },
  {
    id: 'logo-11',
    logoUrl: 'https://res.cloudinary.com/ddrhe6ojc/image/upload/v1790877194/Screenshot_2026-10-01_230734_rjb29j.png',
    altText: 'Tracxn',
    url: 'https://tracxn.com', // Replace with actual article link
  },
  {
    id: 'logo-12',
    logoUrl: 'https://res.cloudinary.com/ddrhe6ojc/image/upload/v1790877978/Screenshot_2026-10-01_233601_qpi5b5.png',
    altText: 'Fastway news',
    url: 'https://fastwaynews.com', // Replace with actual article link
  },
];

export interface MediaMentionsProps {
  title?: string;
  subtitle?: string;
  badgeText?: string;
  logos?: MediaLogo[];
  className?: string;
  asSection?: boolean;
}

export default function MediaMentions({
  title = "Featured & Mentioned In",
  subtitle = "Recognized across leading national media, blogs, and industry publications.",
  badgeText,
  logos = MEDIA_LOGOS,
  className = "",
  asSection = true,
}: MediaMentionsProps) {
  const Wrapper = asSection ? 'section' : 'div';

  return (
    <Wrapper className={`py-12 md:py-16 ${className}`}>
      <div className="apple-container-wide">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-12">
          {badgeText && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0071e3]/10 text-[#0071e3] text-xs font-semibold tracking-wider uppercase mb-3">
              <Award className="w-3.5 h-3.5" />
              <span>{badgeText}</span>
              <Sparkles className="w-3 h-3 text-[#0071e3]/60" />
            </div>
          )}

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.015em] text-[#1d1d1f] leading-tight">
            {title}
          </h2>

          {subtitle && (
            <p className="mt-2 text-sm sm:text-base text-[#6e6e73] leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        {/* Logos Display (Pure logos, no supporting text) */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-5 max-w-6xl mx-auto">
          {logos.map((item) => {
            const cardContent = (
              <div className="relative w-full h-full flex items-center justify-center p-3 sm:p-4">
                <div className="relative w-full h-full max-w-[150px] max-h-[50px] sm:max-w-[170px] sm:max-h-[58px]">
                  <Image
                    src={item.logoUrl}
                    alt={item.altText}
                    fill
                    sizes="(max-width: 640px) 150px, (max-width: 1024px) 180px, 200px"
                    className="object-contain"
                  />
                </div>
              </div>
            );

            const cardClasses =
              "w-[calc(50%-0.5rem)] sm:w-44 md:w-52 h-20 sm:h-24 bg-white rounded-2xl border border-[#e5e5ea]/80 shadow-[0_2px_8px_rgba(0,0,0,0.03)] flex items-center justify-center overflow-hidden transition-all duration-300";

            if (item.url) {
              return (
                <Link
                  key={item.id}
                  href={item.url}
                  target={item.url.startsWith('http') ? '_blank' : undefined}
                  rel={item.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`${cardClasses} cursor-pointer hover:shadow-[0_8px_24px_rgba(0,106,127,0.12)] hover:border-[#006A7F]/40 hover:-translate-y-1 group relative`}
                  title={`View feature on ${item.altText}`}
                >
                  {cardContent}
                  <span className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#006A7F]">
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </Link>
              );
            }

            return (
              <div key={item.id} className={cardClasses}>
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>
    </Wrapper>
  );
}
