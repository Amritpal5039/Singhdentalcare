import type { Metadata } from "next";
import Image from "next/image";
import { ShieldCheck, Users, Building, Play } from "lucide-react";
import SharkTankVideoPlayer from "./_components/SharkTankVideoPlayer";
import SharkTankCTA from "./_components/SharkTankCTA";
import MediaMentions from "../components/actualcomponent/MediaMentions";

export const metadata: Metadata = {
  title: "Singh Dental Care at Shark Tank | Watch Season 4 Episode & Pitch",
  description:
    "Discover Singh Dental Care at Shark Tank India Season 4. Watch Dr. Bikramjeet Singh pitch our mission for 100 super-specialty dental clinics, transparent pricing, and world-class dental care.",
  keywords: [
    "singh dental care at shark tank",
    "singh dental care at shark tank india",
    "singh dental care shark tank",
    "singh dental care shark tank episode",
    "singh dental care shark tank season 4",
    "dr bikramjeet singh shark tank",
    "dr bikram singh shark tank",
    "shark tank india singh dental care",
    "singh dental care shark tank pitch",
    "singh dental care amritsar shark tank",
    "shark tank season 4 episode 42 dental",
    "shark tank dental clinic india",
    "dr bikramjeet singh amritsar dentist",
    "multi specialty dental clinic shark tank",
  ],
  alternates: {
    canonical: "https://www.singhdentalcare.in/shark-tank",
  },
  openGraph: {
    title: "Singh Dental Care at Shark Tank India | Watch Pitch Video",
    description:
      "Dr. Bikramjeet Singh pitched Singh Dental Care at Shark Tank India Season 4, sharing the vision to build 100 super-specialty dental clinics with honest, affordable care.",
    url: "https://www.singhdentalcare.in/shark-tank",
    siteName: "Singh Dental Care",
    images: [
      {
        url: "https://res.cloudinary.com/ddrhe6ojc/image/upload/v1782990485/a2_mx28go.webp",
        width: 1200,
        height: 630,
        alt: "Singh Dental Care at Shark Tank India with Dr. Bikramjeet Singh",
      },
    ],
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Singh Dental Care at Shark Tank India | Pitch Video",
    description:
      "Watch Dr. Bikramjeet Singh represent Singh Dental Care at Shark Tank India Season 4.",
    images: ["https://res.cloudinary.com/ddrhe6ojc/image/upload/v1782990485/a2_mx28go.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function SharkTankPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.singhdentalcare.in/shark-tank#webpage",
        "url": "https://www.singhdentalcare.in/shark-tank",
        "name": "Singh Dental Care at Shark Tank India | Watch Pitch Video",
        "description": "Watch Dr. Bikramjeet Singh pitch Singh Dental Care at Shark Tank India Season 4, sharing our 100 super-specialty dental clinics vision.",
        "breadcrumb": {
          "@id": "https://www.singhdentalcare.in/shark-tank#breadcrumb",
        },
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://www.singhdentalcare.in/#website",
          "url": "https://www.singhdentalcare.in",
          "name": "Singh Dental Care",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.singhdentalcare.in/shark-tank#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.singhdentalcare.in",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Singh Dental Care at Shark Tank",
            "item": "https://www.singhdentalcare.in/shark-tank",
          },
        ],
      },
      {
        "@type": "VideoObject",
        "@id": "https://www.singhdentalcare.in/shark-tank#video",
        "name": "Singh Dental Care at Shark Tank India Season 4 Pitch",
        "description": "Watch Dr. Bikramjeet Singh pitch Singh Dental Care at Shark Tank India Season 4, presenting our mission to build 100 super-specialty dental clinics across India.",
        "thumbnailUrl": [
          "https://img.youtube.com/vi/T1rZerWIdW0/maxresdefault.jpg",
          "https://res.cloudinary.com/ddrhe6ojc/image/upload/v1782990485/a2_mx28go.webp",
        ],
        "uploadDate": "2025-03-04T00:00:00+05:30",
        "embedUrl": "https://www.youtube.com/embed/T1rZerWIdW0",
        "contentUrl": "https://youtu.be/T1rZerWIdW0",
        "publisher": {
          "@type": "Dentist",
          "@id": "https://www.singhdentalcare.in/#dentist",
          "name": "Singh Dental Care",
          "logo": {
            "@type": "ImageObject",
            "url": "https://res.cloudinary.com/dkh75izoh/image/upload/v1777103371/with_less_space_krwfd4.png",
          },
        },
      },
      {
        "@type": "Dentist",
        "@id": "https://www.singhdentalcare.in/#dentist",
        "name": "Singh Dental Care",
        "alternateName": [
          "Singh Dental Care at Shark Tank",
          "Singh Dental Care Shark Tank",
          "Dr Bikramjeet Singh Shark Tank Dental Clinic",
        ],
        "url": "https://www.singhdentalcare.in",
        "logo": "https://res.cloudinary.com/dkh75izoh/image/upload/v1777103371/with_less_space_krwfd4.png",
        "founder": {
          "@type": "Person",
          "name": "Dr. Bikramjeet Singh",
          "jobTitle": "Chief Dentist & Founder",
        },
        "award": "Featured on Shark Tank India Season 4 Episode 42",
        "knowsAbout": [
          "Dentistry",
          "Dental Implants",
          "Orthodontics",
          "Root Canal Treatment",
          "Multi Specialty Dental Clinics",
        ],
        "sameAs": [
          "https://www.google.com/maps/place/Singh+Dental+Care/@31.6215178,74.8977264",
          "https://youtu.be/T1rZerWIdW0",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.singhdentalcare.in/shark-tank#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Did Singh Dental Care appear at Shark Tank India?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Dr. Bikramjeet Singh represented Singh Dental Care at Shark Tank India Season 4 (Episode 42), pitching our mission to establish 100 super-specialty dental clinics offering transparent, honest, and affordable oral healthcare.",
            },
          },
          {
            "@type": "Question",
            "name": "Who pitched Singh Dental Care at Shark Tank?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Dr. Bikramjeet Singh, the founder and chief dentist of Singh Dental Care, pitched the super-specialty dental clinic model to the Sharks on Shark Tank India Season 4.",
            },
          },
          {
            "@type": "Question",
            "name": "What was Singh Dental Care's pitch on Shark Tank India?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Singh Dental Care pitched a patient-centric dental chain model that replaces solitary dentist setups with 8 dedicated dental specialists under one roof, using advanced dental tech and fixed transparent pricing.",
            },
          },
        ],
      },
    ],
  };

  const sharkTankLogo =
    "https://res.cloudinary.com/ddrhe6ojc/image/upload/v1790880012/f2053c47574443c0958e0e5f91344f4e_qxmit5.png";
  const drBikramPitchImage =
    "https://res.cloudinary.com/ddrhe6ojc/image/upload/v1782990485/a2_mx28go.webp";

  return (
    <main className="min-h-screen bg-white">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section with Video at Top */}
      <section className="apple-section !pt-10 md:!pt-16 !pb-16 bg-gradient-to-b from-[#fbfbfd] via-white to-white relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-[#006A7F]/5 to-transparent blur-3xl pointer-events-none" />

        <div className="apple-container-wide relative z-10">
          {/* Header text */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h1 className="apple-hero-title mb-6 flex flex-col items-center justify-center gap-2 md:gap-3 leading-[1.06]">
              <span>Singh Dental Care at</span>
              <span className="sr-only">Shark Tank India</span>
              <span className="relative w-56 sm:w-72 md:w-84 h-16 sm:h-20 md:h-24 inline-block mt-1">
                <Image
                  src={sharkTankLogo}
                  alt="Shark Tank India Logo"
                  fill
                  priority
                  sizes="(max-width: 640px) 224px, (max-width: 768px) 288px, 336px"
                  className="object-contain"
                />
              </span>
            </h1>

            <p className="apple-subtitle text-[#6e6e73] leading-relaxed">
              Dr. Bikramjeet took our Patient-First Dental care model to National Television — presenting our mission to establish 100 multi-specialty Dental Clinics across India. Moreover, he is the First ever dentist to pitch on Shark Tank India.
            </p>
          </div>

          {/* Dedicated Video Section at Top (Autoplays with audio when visible) */}
          <div className="mb-8">
            <div className="text-center mb-4 sm:mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#006A7F]/10 border border-[#006A7F]/20 text-[#006A7F] text-xs sm:text-sm font-semibold tracking-wide uppercase">
                <Play className="w-3.5 h-3.5 fill-[#006A7F]" />
                <span>Watch our complete Shark Tank India pitch directly below</span>
              </span>
              <p className="text-sm sm:text-base font-medium text-[#1d1d1f] mt-2.5">
                Watch our complete Shark Tank India pitch directly below
              </p>
            </div>
            <SharkTankVideoPlayer
              videoId="T1rZerWIdW0"
              title="Singh Dental Care - Shark Tank India Season 4 Pitch"
            />
          </div>

          {/* Publisher & Media Mentions */}
          <div className="mt-12">
            <MediaMentions
              asSection={false}
              title="Featured Across Leading Media & Publications"
              subtitle="Following our appearance on Shark Tank India, Singh Dental Care has been recognized across prominent press, healthcare journals, and publications."
              className="!py-0 !border-0 !bg-transparent"
            />
          </div>
        </div>
      </section>

      {/* Pitch Highlights & Vision Section */}
      <section className="apple-section !pt-8 !pb-20 bg-white">
        <div className="apple-container-wide">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="apple-title-xl mb-4">
              The Pitch & The Vision
            </h2>
            <p className="apple-subtitle text-[#6e6e73]">
              How Singh Dental Care is reimagining oral healthcare from the ground up.
            </p>
          </div>

          {/* Featured Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
            {/* Left Column: Dr. Bikram Pitch Photo */}
            <div className="lg:col-span-7 bg-[#f5f5f7] rounded-[32px] p-8 md:p-10 flex flex-col justify-between relative overflow-hidden group">
              <div className="relative z-10">
                <span className="apple-eyebrow text-[#006A7F] font-semibold mb-3 block">
                  National Television Stage
                </span>
                <h3 className="apple-title-lg mb-4 text-[#1d1d1f]">
                  A Mission for World-Class Dentistry
                </h3>
                <p className="apple-body text-[#515154] leading-relaxed mb-6">
                  Appearing on Shark Tank India Season 4 (Episode 42), Dr. Bikramjeet pitched Singh Dental Care&apos;s pioneering model: moving beyond individual single-dentist clinics to a collaborative team of super-specialists under one roof.
                </p>
              </div>

              <div className="relative w-full aspect-[16/10] rounded-[24px] overflow-hidden shadow-md mt-4">
                <Image
                  src={drBikramPitchImage}
                  alt="Dr. Bikramjeet pitching on Shark Tank India"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              </div>
            </div>

            {/* Right Column: Logo & Highlights */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Shark Tank Logo Card */}
              <div className="bg-[#f5f5f7] rounded-[32px] p-8 flex flex-col items-center justify-center text-center relative overflow-hidden group border border-[#d2d2d7]/30">
                <div className="relative w-48 h-28 mb-4 transition-transform duration-500 group-hover:scale-105">
                  <Image
                    src={sharkTankLogo}
                    alt="Shark Tank India Logo"
                    fill
                    className="object-contain"
                  />
                </div>
                <p className="apple-caption text-[#6e6e73]">
                  Season 4 &bull; Episode 42 Feature
                </p>
              </div>

              {/* Pitch Stats Grid */}
              <div className="grid grid-cols-2 gap-4 flex-1">
                <div className="bg-[#f5f5f7] rounded-[28px] p-6 flex flex-col justify-center border border-[#d2d2d7]/20">
                  <div className="text-2xl sm:text-3xl font-bold text-[#006A7F] mb-1">
                    Our Mission
                  </div>
                  {/* <div className="text-xs uppercase tracking-wider text-[#6e6e73] font-medium">
                    The Ask for 5% Equity
                  </div> */}
                </div>

                <div className="bg-[#f5f5f7] rounded-[28px] p-6 flex flex-col justify-center border border-[#d2d2d7]/20">
                  <div className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] mb-1">
                    100 Clinics
                  </div>
                  <div className="text-xs uppercase tracking-wider text-[#6e6e73] font-medium">
                    5-Year Expansion Goal
                  </div>
                </div>

                <div className="bg-[#f5f5f7] rounded-[28px] p-6 flex flex-col justify-center border border-[#d2d2d7]/20">
                  <div className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] mb-1">
                    8 Specialists
                  </div>
                  <div className="text-xs uppercase tracking-wider text-[#6e6e73] font-medium">
                    Under One Single Roof
                  </div>
                </div>

                <div className="bg-[#006A7F] text-white rounded-[28px] p-6 flex flex-col justify-center">
                  <div className="text-2xl sm:text-3xl font-bold mb-1">
                    100%
                  </div>
                  <div className="text-xs uppercase tracking-wider text-white/80 font-medium">
                    Honest & Transparent Pricing
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Three Core Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-[28px] border border-[#d2d2d7]/40 bg-white hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 rounded-2xl bg-[#006A7F]/10 flex items-center justify-center text-[#006A7F] mb-6">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="apple-title-md mb-3 text-[#1d1d1f]">
                Super-Specialty Care
              </h3>
              <p className="apple-body text-[#6e6e73] leading-relaxed">
                Rather than one dentist handling every procedure, your root canal is done by an endodontist, your implant by an implantologist, and your braces by an orthodontist.
              </p>
            </div>

            <div className="p-8 rounded-[28px] border border-[#d2d2d7]/40 bg-white hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 rounded-2xl bg-[#006A7F]/10 flex items-center justify-center text-[#006A7F] mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="apple-title-md mb-3 text-[#1d1d1f]">
                Honest & Transparent
              </h3>
              <p className="apple-body text-[#6e6e73] leading-relaxed">
                No hidden costs, no unnecessary procedures. We believe that ethical treatment plans and clear communication form the bedrock of patient trust.
              </p>
            </div>

            <div className="p-8 rounded-[28px] border border-[#d2d2d7]/40 bg-white hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 rounded-2xl bg-[#006A7F]/10 flex items-center justify-center text-[#006A7F] mb-6">
                <Building className="w-6 h-6" />
              </div>
              <h3 className="apple-title-md mb-3 text-[#1d1d1f]">
                The 100-Clinic Vision
              </h3>
              <p className="apple-body text-[#6e6e73] leading-relaxed">
                Expanding our chain from Amritsar to cities across North India and beyond, bringing accessible, high-tech dental clinics closer to millions of families.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="apple-section !pt-0 !pb-24 bg-white">
        <div className="apple-container-wide">
          <div className="bg-[#f5f5f7] rounded-[32px] p-8 md:p-14 text-center relative overflow-hidden border border-[#d2d2d7]/30">
            <h2 className="apple-title-xl mb-4 text-[#1d1d1f]">
              Experience Shark Tank Recognized Dental Care
            </h2>
            <p className="apple-subtitle text-[#6e6e73] max-w-2xl mx-auto mb-8">
              Join thousands of happy patients who trust Singh Dental Care for painless, specialist-driven oral healthcare.
            </p>
            <SharkTankCTA />
          </div>
        </div>
      </section>
    </main>
  );
}
