import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Smile,
  Activity,
  MapPin,
  Check,
  Star,
  Phone,
  Navigation,
  Tv,
  MessageCircle,
  Clock,
  Sparkles,
  Layers,
  Zap,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

import SavingsCalculator from "./_components/SavingsCalculator";
import InternationalQuoteForm from "./_components/InternationalQuoteForm";
import FaqAccordion from "./_components/FaqAccordion";
import MobileActionBar from "./_components/MobileActionBar";
import MeetTheDentists from "../components/actualcomponent/MeetTheDentist";
import TestimonialSection from "../components/actualcomponent/TestimonialSection";
import PatientStoryVideoPlayer from "./_components/PatientStoryVideoPlayer";

export const metadata: Metadata = {
  title: "International Dental Treatment in Amritsar | Singh Dental Care",
  description:
    "Implants, veneers, crowns and full-mouth rehabilitation for international patients from UK, USA, Canada, Australia and Middle East. Get a written treatment plan and fixed quote before you book a flight.",
  keywords: [
    "international dental care india",
    "dental tourism amritsar",
    "dental implants amritsar punjab",
    "singh dental care international",
    "dental tourism uk to india",
    "dental treatment india cost",
    "all on 4 dental implants india",
    "veneers amritsar cost",
    "best dentist in amritsar for nri",
    "nri dental care amritsar",
    "dental clinic shark tank india",
  ],
  alternates: {
    canonical: "https://www.singhdentalcare.in/international-patients",
  },
  openGraph: {
    title: "International Dental Treatment in Amritsar | Singh Dental Care",
    description:
      "Save up to 75% on implants, veneers and full mouth rehabilitation with transparent fixed quotes and specialist care in Amritsar, Punjab.",
    url: "https://www.singhdentalcare.in/international-patients",
    siteName: "Singh Dental Care",
    images: [
      {
        url: "https://res.cloudinary.com/ddrhe6ojc/image/upload/v1783944660/qgrmieqtkpqombmojegj.webp",
        width: 1200,
        height: 630,
        alt: "International Dental Patient Programme at Singh Dental Care Amritsar",
      },
    ],
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "International Dental Treatment in Amritsar | Singh Dental Care",
    description:
      "Get a written treatment plan and fixed quote before booking your flight. World-class multi-specialty dental care in Amritsar.",
    images: [
      "https://res.cloudinary.com/ddrhe6ojc/image/upload/v1783944660/qgrmieqtkpqombmojegj.webp",
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function InternationalPatientsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Dentist",
        "@id": "https://www.singhdentalcare.in/#dentist",
        name: "Singh Dental Care - International Patient Programme",
        url: "https://www.singhdentalcare.in/international-patients",
        telephone: "+919056190567",
        email: "it@singhdentalcare.in",
        description:
          "Multi-specialty dental hospital chain in Amritsar offering implants, veneers, crowns and smile design for international patients.",
        priceRange: "$$",
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "500",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "279, Main, 100 Feet Rd, East Mohan Nagar",
          addressLocality: "Amritsar",
          addressRegion: "Punjab",
          postalCode: "143001",
          addressCountry: "IN",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "International Dental Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Dental Implants with Crown",
                description: "Single and multiple titanium implants with zirconia crowns.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "All-on-4 Full Arch Dental Rehabilitation",
                description: "Immediate loading fixed dental bridge on four implants.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Porcelain Veneers and Digital Smile Design",
                description: "Custom aesthetic porcelain veneers for smile transformation.",
              },
            },
          ],
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />



      <main id="top" className="min-h-screen bg-white text-[#111418] antialiased">
        {/* ================= HERO SECTION ================= */}
        <section className="pt-8 sm:pt-12 md:pt-16 pb-12 sm:pb-16 md:pb-20">
          <div className="max-w-[1180px] mx-auto px-4 sm:px-6 text-center">
            <span className="inline-block text-[13px] font-semibold tracking-wider uppercase text-[#006A7F] mb-3">
              International Patient Programme · Amritsar, Punjab
            </span>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#111418] max-w-4xl mx-auto leading-[1.08]">
              The dental work you need, at a price you can afford, in one trip.
            </h1>

            <p className="mt-5 text-base sm:text-lg md:text-xl text-[#6b7280] max-w-3xl mx-auto leading-relaxed">
              Implants, veneers, crowns and full-mouth rehabilitation for patients from the UK, USA, Canada, Australia, the Middle East and Africa. Get a written treatment plan and fixed quote before you book a single flight.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#plan"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#006A7F] hover:bg-[#004e5e] text-white text-base transition-all duration-200 active:scale-[0.98] shadow-sm"
              >
                <span>Get My Treatment Plan</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#savings"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#006A7F] border border-[#bcd9df] hover:border-[#006A7F] hover:bg-[#e6f0f2]/40 text-base transition-all duration-200 active:scale-[0.98]"
              >
                <span>See How Much I’ll Save</span>
              </a>
            </div>

            {/* Checklist highlights */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm sm:text-base font-medium text-[#2b2f36]">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#006A7F] stroke-[2.8]" />
                <span>Fixed quote in writing</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#006A7F] stroke-[2.8]" />
                <span>Airport pickup included</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#006A7F] stroke-[2.8]" />
                <span>Warranty on implants and crowns</span>
              </div>
            </div>

            {/* Hero comparison banner */}
            <div className="mt-12 rounded-[32px] md:rounded-[40px] bg-gradient-to-br from-[#007a92] via-[#006a7f] to-[#004e5e] p-6 sm:p-10 md:p-14 text-white text-left shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
                <div className="md:col-span-5 space-y-4">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
                    Single dental implant with crown
                  </h2>
                  <p className="text-white/85 text-sm sm:text-base leading-relaxed">
                    Typical private clinic estimates for comparison. Your exact quote depends on your personal 3D CBCT scans and customized treatment plan.
                  </p>
                  <div>
                    <span className="inline-block bg-white/15 border border-white/25 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold text-white tracking-wide">
                      Honest · Transparent · Affordable
                    </span>
                  </div>
                </div>

                <div className="md:col-span-7">
                  <div
                    className="bg-white text-[#111418] rounded-[24px] md:rounded-[28px] p-6 sm:p-8 shadow-2xl space-y-4"
                    role="region"
                    aria-label="Price comparison: United States $3,500, United Kingdom $2,800, Singh Dental Care $600"
                  >
                    {/* US */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-2 sm:gap-4 py-2">
                      <span className="sm:col-span-4 text-sm sm:text-base font-medium text-[#2b2f36]">
                        United States
                      </span>
                      <div className="sm:col-span-6 bg-[#eef1f2] h-3.5 rounded-full overflow-hidden">
                        <div className="bg-[#c5ccd0] h-full rounded-full w-full" />
                      </div>
                      <span className="sm:col-span-2 text-right font-bold text-base sm:text-lg text-[#111418]">
                        $3,500
                      </span>
                    </div>

                    {/* UK */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-2 sm:gap-4 py-2 border-t border-gray-100">
                      <span className="sm:col-span-4 text-sm sm:text-base font-medium text-[#2b2f36]">
                        United Kingdom
                      </span>
                      <div className="sm:col-span-6 bg-[#eef1f2] h-3.5 rounded-full overflow-hidden">
                        <div className="bg-[#c5ccd0] h-full rounded-full w-[80%]" />
                      </div>
                      <span className="sm:col-span-2 text-right font-bold text-base sm:text-lg text-[#111418]">
                        $2,800
                      </span>
                    </div>

                    {/* Singh Dental Care */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-2 sm:gap-4 py-2 border-t border-gray-100">
                      <span className="sm:col-span-4 text-sm sm:text-base font-bold text-[#006A7F]">
                        Singh Dental Care
                      </span>
                      <div className="sm:col-span-6 bg-[#eef1f2] h-3.5 rounded-full overflow-hidden">
                        <div className="bg-[#006A7F] h-full rounded-full w-[17.2%]" />
                      </div>
                      <span className="sm:col-span-2 text-right font-extrabold text-lg sm:text-xl text-[#006A7F]">
                        $600
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= STATS BAND ================= */}
        <section className="bg-[#006A7F] text-white py-9 border-y border-[#005769]">
          <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-white stroke-[1.8]" />
                </div>
                <div>
                  <b className="block text-xl sm:text-2xl md:text-3xl font-bold tracking-tight">13+ Years</b>
                  <span className="text-xs sm:text-sm text-white/85">Clinical Excellence</span>
                </div>
              </div>

              <div className="flex items-center gap-4 lg:border-l lg:border-white/20 lg:pl-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                  <Smile className="w-6 h-6 text-white stroke-[1.8]" />
                </div>
                <div>
                  <b className="block text-xl sm:text-2xl md:text-3xl font-bold tracking-tight">25,000+</b>
                  <span className="text-xs sm:text-sm text-white/85">Happy Patients</span>
                </div>
              </div>

              <div className="flex items-center gap-4 lg:border-l lg:border-white/20 lg:pl-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                  <Activity className="w-6 h-6 text-white stroke-[1.8]" />
                </div>
                <div>
                  <b className="block text-xl sm:text-2xl md:text-3xl font-bold tracking-tight">1 Lakh+</b>
                  <span className="text-xs sm:text-sm text-white/85">Successful Treatments</span>
                </div>
              </div>

              <div className="flex items-center gap-4 lg:border-l lg:border-white/20 lg:pl-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white stroke-[1.8]" />
                </div>
                <div>
                  <b className="block text-xl sm:text-2xl md:text-3xl font-bold tracking-tight">3 Clinics</b>
                  <span className="text-xs sm:text-sm text-white/85">By Specialist Only</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= COMMON WORRIES & SOLUTIONS ================= */}
        <section className="py-14 sm:py-20 md:py-24">
          <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-block text-[13px] font-semibold tracking-wider uppercase text-[#006A7F] mb-3">
                Sound Familiar?
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#111418]">
                You’ve probably been told one of these.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="border border-gray-200 rounded-[28px] p-7 bg-white shadow-xs hover:border-[#006A7F]/40 transition-all duration-200">
                <h3 className="text-xl font-bold text-[#004e5e] mb-3 leading-snug">
                  “That’s $20,000.”
                </h3>
                <p className="text-sm sm:text-base text-[#6b7280] leading-relaxed">
                  You were quoted a fee that makes you delay necessary treatment, while the dental problem worsens and ends up costing significantly more.
                </p>
              </div>

              <div className="border border-gray-200 rounded-[28px] p-7 bg-white shadow-xs hover:border-[#006A7F]/40 transition-all duration-200">
                <h3 className="text-xl font-bold text-[#004e5e] mb-3 leading-snug">
                  “Wait 6 months.”
                </h3>
                <p className="text-sm sm:text-base text-[#6b7280] leading-relaxed">
                  Public NHS waiting lists and overbooked clinics at home leave you dealing with ongoing pain, restricted chewing, or hiding your smile.
                </p>
              </div>

              <div className="border border-gray-200 rounded-[28px] p-7 bg-white shadow-xs hover:border-[#006A7F]/40 transition-all duration-200">
                <h3 className="text-xl font-bold text-[#004e5e] mb-3 leading-snug">
                  “Is it safe abroad?”
                </h3>
                <p className="text-sm sm:text-base text-[#6b7280] leading-relaxed">
                  A fair question. You need strict international sterilization standards, qualified super-specialists, and warranties you can genuinely rely on.
                </p>
              </div>

              <div className="border border-gray-200 rounded-[28px] p-7 bg-white shadow-xs hover:border-[#006A7F]/40 transition-all duration-200">
                <h3 className="text-xl font-bold text-[#004e5e] mb-3 leading-snug">
                  “What about aftercare?”
                </h3>
                <p className="text-sm sm:text-base text-[#6b7280] leading-relaxed">
                  You want a structured aftercare plan once you fly back home, long-term warranty documentation, and accessible doctor check-ins.
                </p>
              </div>
            </div>

            <p className="mt-9 max-w-3xl mx-auto text-center text-base sm:text-lg text-[#2b2f36] leading-relaxed">
              We built our international patient programme specifically around these four worries. Your treatment is pre-planned remotely, executed seamlessly during a short stay in Amritsar, and supported with digital aftercare once you fly home.
            </p>
          </div>
        </section>

        {/* ================= SAVINGS CALCULATOR ================= */}
        <section id="savings" className="py-6 sm:py-10">
          <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
            <SavingsCalculator />
          </div>
        </section>

        {/* ================= TREATMENTS ================= */}
        <section id="treatments" className="py-14 sm:py-20 md:py-24">
          <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-block text-[13px] font-semibold tracking-wider uppercase text-[#006A7F] mb-3">
                Our Treatments
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#111418]">
                Treatments our international patients choose
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Dental implants */}
              <div className="border border-gray-200 rounded-[28px] p-8 bg-white hover:border-[#bcd9df] hover:-translate-y-1 hover:shadow-lg transition-all duration-200 flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[#e6f0f2] text-[#006A7F] flex items-center justify-center mb-5">
                    <ShieldCheck className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-[#111418] mb-2.5">
                    Dental Implants
                  </h3>
                  <p className="text-[#6b7280] text-sm sm:text-base leading-relaxed">
                    Replace missing teeth with biocompatible titanium implants from top global brands. Completed safely with high osseointegration rates.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-gray-100 text-xs font-semibold text-[#006A7F]">
                  Typical duration: 2 short visits or immediate load
                </div>
              </div>

              {/* All-on-4 */}
              <div className="border border-gray-200 rounded-[28px] p-8 bg-white hover:border-[#bcd9df] hover:-translate-y-1 hover:shadow-lg transition-all duration-200 flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[#e6f0f2] text-[#006A7F] flex items-center justify-center mb-5">
                    <Layers className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-[#111418] mb-2.5">
                    All-on-4 Full Arch
                  </h3>
                  <p className="text-[#6b7280] text-sm sm:text-base leading-relaxed">
                    A complete, fixed permanent set of teeth supported on four strategically angled implants. Walk out with teeth in a single visit.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-gray-100 text-xs font-semibold text-[#006A7F]">
                  Fixed prosthesis · Same trip provisional
                </div>
              </div>

              {/* Veneers */}
              <div className="border border-gray-200 rounded-[28px] p-8 bg-white hover:border-[#bcd9df] hover:-translate-y-1 hover:shadow-lg transition-all duration-200 flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[#e6f0f2] text-[#006A7F] flex items-center justify-center mb-5">
                    <Sparkles className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-[#111418] mb-2.5">
                    Veneers &amp; Smile Design
                  </h3>
                  <p className="text-[#6b7280] text-sm sm:text-base leading-relaxed">
                    Custom porcelain or E-max ceramic veneers. Preview your personalized digital smile mockup before we shape a single tooth.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-gray-100 text-xs font-semibold text-[#006A7F]">
                  Digital 3D Smile Preview · 5–7 days
                </div>
              </div>

              {/* Crowns and bridges */}
              <div className="border border-gray-200 rounded-[28px] p-8 bg-white hover:border-[#bcd9df] hover:-translate-y-1 hover:shadow-lg transition-all duration-200 flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[#e6f0f2] text-[#006A7F] flex items-center justify-center mb-5">
                    <Award className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-[#111418] mb-2.5">
                    Crowns &amp; Bridges
                  </h3>
                  <p className="text-[#6b7280] text-sm sm:text-base leading-relaxed">
                    Premium monolithic Zirconia and CAD/CAM ceramic crowns precisely shade-matched to your natural teeth with long-term warranty.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-gray-100 text-xs font-semibold text-[#006A7F]">
                  Zirconia warranty included
                </div>
              </div>

              {/* Root canal */}
              <div className="border border-gray-200 rounded-[28px] p-8 bg-white hover:border-[#bcd9df] hover:-translate-y-1 hover:shadow-lg transition-all duration-200 flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[#e6f0f2] text-[#006A7F] flex items-center justify-center mb-5">
                    <Zap className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-[#111418] mb-2.5">
                    Root Canal Treatment
                  </h3>
                  <p className="text-[#6b7280] text-sm sm:text-base leading-relaxed">
                    Save deeply infected or painful teeth with rotary microscopic endodontics, often completed painlessly in a single sitting.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-gray-100 text-xs font-semibold text-[#006A7F]">
                  Specialist Endodontist · Pain-free
                </div>
              </div>

              {/* Whitening & aligners */}
              <div className="border border-gray-200 rounded-[28px] p-8 bg-white hover:border-[#bcd9df] hover:-translate-y-1 hover:shadow-lg transition-all duration-200 flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[#e6f0f2] text-[#006A7F] flex items-center justify-center mb-5">
                    <Smile className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-[#111418] mb-2.5">
                    Teeth Whitening &amp; Aligners
                  </h3>
                  <p className="text-[#6b7280] text-sm sm:text-base leading-relaxed">
                    In-clinic laser teeth whitening and invisible clear aligners scanning. Effortlessly bundle into your trip before returning home.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-gray-100 text-xs font-semibold text-[#006A7F]">
                  Quick 45-min procedure or digital 3D scan
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= MEET THE DENTISTS ================= */}
        <div id="specialists">
          <MeetTheDentists />
        </div>

        {/* ================= PATIENT STORY FROM AUSTRALIA ================= */}
        <section className="py-16 md:py-24 bg-white border-t border-gray-100 overflow-hidden">
          <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="inline-block text-xs font-semibold tracking-wider uppercase text-[#006A7F] mb-3">
                Patient Journey
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f] leading-tight">
                A Story of our patient From Australia
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#6e6e73] leading-relaxed">
                Watch how our patient travelled from Australia to Amritsar for world-class dental care and a life-changing smile transformation.
              </p>
            </div>

            <PatientStoryVideoPlayer
              videoId="8z0e5EeCMg8"
              title="A Story of our patient From Australia | Singh Dental Care"
            />
          </div>
        </section>

        {/* ================= PATIENT TESTIMONIALS ================= */}
        <div id="testimonials">
          <TestimonialSection />
        </div>

        {/* ================= TRUST & SOCIAL PROOF ================= */}
        <section className="py-20 md:py-28 bg-white border-t border-gray-100">
          <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="inline-block text-xs font-semibold tracking-wider uppercase text-[#006A7F] mb-3">
                Uncompromising Quality
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f] leading-tight">
                Why patients trust us with their smile
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#6e6e73] leading-relaxed">
                Amritsar’s leading super-specialty dental chain, with three clinics across the city. Founder Dr. Bikram took Singh Dental Care to Shark Tank India with a goal of 100 clinics in 5 years, built on affordable world-class care under one roof.
              </p>
            </div>

            {/* 4 Stats Blocks */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
              <div className="bg-[#f5f5f7] rounded-[24px] p-6 sm:p-8 text-center border border-transparent">
                <b className="block text-3xl sm:text-4xl font-semibold text-[#1d1d1f] tracking-tight">25,000+</b>
                <span className="text-xs sm:text-sm text-[#6e6e73] font-medium mt-1 block">happy patients</span>
              </div>
              <div className="bg-[#f5f5f7] rounded-[24px] p-6 sm:p-8 text-center border border-transparent">
                <b className="block text-3xl sm:text-4xl font-semibold text-[#1d1d1f] tracking-tight">1 lakh+</b>
                <span className="text-xs sm:text-sm text-[#6e6e73] font-medium mt-1 block">successful treatments</span>
              </div>
              <div className="bg-[#f5f5f7] rounded-[24px] p-6 sm:p-8 text-center border border-transparent">
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <b className="text-3xl sm:text-4xl font-semibold text-[#1d1d1f] tracking-tight">4.9</b>
                  <span className="text-base text-[#6e6e73]">/ 5</span>
                </div>
                <span className="text-xs sm:text-sm text-[#6e6e73] font-medium block">on 500+ Google reviews</span>
              </div>
              <div className="bg-[#f5f5f7] rounded-[24px] p-6 sm:p-8 text-center border border-transparent">
                <b className="block text-3xl sm:text-4xl font-semibold text-[#1d1d1f] tracking-tight">13+ yrs</b>
                <span className="text-xs sm:text-sm text-[#6e6e73] font-medium mt-1 block">of clinical excellence</span>
              </div>
            </div>

            {/* 3 International Patient Quotes */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {/* Quote 1 */}
              <div className="bg-[#f5f5f7] rounded-[28px] p-8 flex flex-col justify-between hover:bg-[#ebebed] transition-colors duration-200 border border-transparent">
                <div>
                  <div className="flex items-center gap-1 text-[#f5a623] text-sm mb-4" aria-hidden="true">
                    ★★★★★
                  </div>
                  <p className="text-[#1d1d1f] text-base sm:text-[17px] leading-relaxed italic">
                    “I was quoted £14,000 at home. Here I paid a third, and the result is better than I expected.”
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-[#d2d2d7]/50">
                  <p className="font-semibold text-sm text-[#1d1d1f]">[Patient name], United Kingdom</p>
                  <p className="text-xs text-[#006A7F] font-medium mt-0.5">Full-arch implants</p>
                </div>
              </div>

              {/* Quote 2 */}
              <div className="bg-[#f5f5f7] rounded-[28px] p-8 flex flex-col justify-between hover:bg-[#ebebed] transition-colors duration-200 border border-transparent">
                <div>
                  <div className="flex items-center gap-1 text-[#f5a623] text-sm mb-4" aria-hidden="true">
                    ★★★★★
                  </div>
                  <p className="text-[#1d1d1f] text-base sm:text-[17px] leading-relaxed italic">
                    “They explained every step before I flew. No surprises on the bill, and the team looked after me.”
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-[#d2d2d7]/50">
                  <p className="font-semibold text-sm text-[#1d1d1f]">[Patient name], Canada</p>
                  <p className="text-xs text-[#006A7F] font-medium mt-0.5">Veneers</p>
                </div>
              </div>

              {/* Quote 3 */}
              <div className="bg-[#f5f5f7] rounded-[28px] p-8 flex flex-col justify-between hover:bg-[#ebebed] transition-colors duration-200 border border-transparent">
                <div>
                  <div className="flex items-center gap-1 text-[#f5a623] text-sm mb-4" aria-hidden="true">
                    ★★★★★
                  </div>
                  <p className="text-[#1d1d1f] text-base sm:text-[17px] leading-relaxed italic">
                    “I’d put off my implants for years. Two short visits and I’m eating normally again.”
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-[#d2d2d7]/50">
                  <p className="font-semibold text-sm text-[#1d1d1f]">[Patient name], Australia</p>
                  <p className="text-xs text-[#006A7F] font-medium mt-0.5">Dental implants</p>
                </div>
              </div>
            </div>

            {/* Actions: Google Reviews & Shark Tank */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
              <a
                href="https://maps.app.goo.gl/JTmZ62QsTwWWFYYK9"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#1d1d1f] border border-[#d2d2d7] hover:bg-[#f5f5f7] font-medium text-sm transition-all shadow-xs group"
              >
                <span>Read our Google reviews</span>
                <span className="transition-transform group-hover:translate-x-0.5">›</span>
              </a>

              <Link
                href="/shark-tank"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f5f5f7] text-[#006A7F] hover:bg-[#ebebed] font-medium text-sm transition-all shadow-xs group"
              >
                <Tv className="w-4 h-4 text-[#006A7F]" />
                <span>Watch Shark Tank India Pitch</span>
                <span className="transition-transform group-hover:translate-x-0.5">›</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ================= HOW IT WORKS ================= */}
        <section id="how" className="py-20 md:py-28 bg-[#f5f5f7]">
          <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="inline-block text-xs font-semibold tracking-wider uppercase text-[#006A7F] mb-3">
                Seamless Journey
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f]">
                How your treatment trip works
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#6e6e73]">
                Transparent, coordinated, and stress-free from your first message to your flight back home.
              </p>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5 list-none p-0 m-0">
              {/* Step 1 */}
              <li className="bg-white rounded-[24px] p-7 border border-black/[0.04] shadow-xs flex flex-col justify-between hover:-translate-y-1 transition-all duration-200">
                <div>
                  <div className="w-10 h-10 rounded-full bg-[#006A7F] text-white font-semibold flex items-center justify-center mb-5 text-sm">
                    1
                  </div>
                  <h3 className="text-lg font-semibold text-[#1d1d1f] mb-2 leading-snug">
                    Send us your details
                  </h3>
                  <p className="text-sm text-[#6e6e73] leading-relaxed">
                    Share your concerns and a recent X-ray or photos. It takes 5 minutes.
                  </p>
                </div>
              </li>

              {/* Step 2 */}
              <li className="bg-white rounded-[24px] p-7 border border-black/[0.04] shadow-xs flex flex-col justify-between hover:-translate-y-1 transition-all duration-200">
                <div>
                  <div className="w-10 h-10 rounded-full bg-[#006A7F] text-white font-semibold flex items-center justify-center mb-5 text-sm">
                    2
                  </div>
                  <h3 className="text-lg font-semibold text-[#1d1d1f] mb-2 leading-snug">
                    Receive your written plan
                  </h3>
                  <p className="text-sm text-[#6e6e73] leading-relaxed">
                    Within 48 hours you get a diagnosis, treatment options, fixed price and travel timeline.
                  </p>
                </div>
              </li>

              {/* Step 3 */}
              <li className="bg-white rounded-[24px] p-7 border border-black/[0.04] shadow-xs flex flex-col justify-between hover:-translate-y-1 transition-all duration-200">
                <div>
                  <div className="w-10 h-10 rounded-full bg-[#006A7F] text-white font-semibold flex items-center justify-center mb-5 text-sm">
                    3
                  </div>
                  <h3 className="text-lg font-semibold text-[#1d1d1f] mb-2 leading-snug">
                    Book with a small deposit
                  </h3>
                  <p className="text-sm text-[#6e6e73] leading-relaxed">
                    We help with your visit dates, hotel and airport pickup.
                  </p>
                </div>
              </li>

              {/* Step 4 */}
              <li className="bg-white rounded-[24px] p-7 border border-black/[0.04] shadow-xs flex flex-col justify-between hover:-translate-y-1 transition-all duration-200">
                <div>
                  <div className="w-10 h-10 rounded-full bg-[#006A7F] text-white font-semibold flex items-center justify-center mb-5 text-sm">
                    4
                  </div>
                  <h3 className="text-lg font-semibold text-[#1d1d1f] mb-2 leading-snug">
                    Treatment in a short stay
                  </h3>
                  <p className="text-sm text-[#6e6e73] leading-relaxed">
                    Most plans take 3 to 10 days. You’ll know the schedule before you arrive.
                  </p>
                </div>
              </li>

              {/* Step 5 */}
              <li className="bg-white rounded-[24px] p-7 border border-black/[0.04] shadow-xs flex flex-col justify-between hover:-translate-y-1 transition-all duration-200">
                <div>
                  <div className="w-10 h-10 rounded-full bg-[#006A7F] text-white font-semibold flex items-center justify-center mb-5 text-sm">
                    5
                  </div>
                  <h3 className="text-lg font-semibold text-[#1d1d1f] mb-2 leading-snug">
                    Aftercare back home
                  </h3>
                  <p className="text-sm text-[#6e6e73] leading-relaxed">
                    Video check-ins, a written warranty, and support if you have questions.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        {/* ================= GET TREATED, THEN ENJOY AMRITSAR ================= */}
        <section id="amritsar" className="py-20 md:py-28 bg-white border-t border-gray-100">
          <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="inline-block text-xs font-semibold tracking-wider uppercase text-[#006A7F] mb-3">
                Experience Punjab
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f] leading-tight">
                Get treated, then enjoy Amritsar
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#6e6e73] leading-relaxed">
                Many of our patients combine treatment with a few days in one of India’s most welcoming cities. Your coordinator schedules sightseeing around your appointments, so you rest when you need to and explore when you feel ready.
              </p>
            </div>

            {/* 6 Sightseeing Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {/* Card 1 */}
              <div className="bg-[#f5f5f7] rounded-[28px] p-8 flex flex-col justify-between hover:bg-[#ebebed] transition-all duration-200 border border-transparent">
                <div>
                  <span className="inline-block text-xs font-semibold text-[#006A7F] bg-[#e6f0f2] px-3.5 py-1 rounded-full mb-4">
                    Easy on recovery
                  </span>
                  <h3 className="text-xl font-semibold text-[#1d1d1f] mb-2.5">
                    Golden Temple (Harmandir Sahib)
                  </h3>
                  <p className="text-sm text-[#6e6e73] leading-relaxed">
                    Peaceful, free to enter, and open day and night. Visit at sunrise or after dark. The community kitchen serves free vegetarian meals to thousands every day.
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-[#f5f5f7] rounded-[28px] p-8 flex flex-col justify-between hover:bg-[#ebebed] transition-all duration-200 border border-transparent">
                <div>
                  <span className="inline-block text-xs font-semibold text-[#006A7F] bg-[#e6f0f2] px-3.5 py-1 rounded-full mb-4">
                    Easy on recovery
                  </span>
                  <h3 className="text-xl font-semibold text-[#1d1d1f] mb-2.5">
                    Jallianwala Bagh and Partition Museum
                  </h3>
                  <p className="text-sm text-[#6e6e73] leading-relaxed">
                    Two of the city’s most moving historical sites, both close to the temple and good for slow, shaded walks.
                  </p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="bg-[#f5f5f7] rounded-[28px] p-8 flex flex-col justify-between hover:bg-[#ebebed] transition-all duration-200 border border-transparent">
                <div>
                  <span className="inline-block text-xs font-semibold text-[#0071e3] bg-[#0071e3]/10 px-3.5 py-1 rounded-full mb-4">
                    Evening outing
                  </span>
                  <h3 className="text-xl font-semibold text-[#1d1d1f] mb-2.5">
                    Wagah Border ceremony
                  </h3>
                  <p className="text-sm text-[#6e6e73] leading-relaxed">
                    The daily flag-lowering parade at sunset, about an hour from the city. Loud, colourful and unforgettable. We arrange the car.
                  </p>
                </div>
              </div>

              {/* Card 4 */}
              <div className="bg-[#f5f5f7] rounded-[28px] p-8 flex flex-col justify-between hover:bg-[#ebebed] transition-all duration-200 border border-transparent">
                <div>
                  <span className="inline-block text-xs font-semibold text-[#4b5563] bg-black/[0.05] px-3.5 py-1 rounded-full mb-4">
                    Half-day
                  </span>
                  <h3 className="text-xl font-semibold text-[#1d1d1f] mb-2.5">
                    Gobindgarh Fort
                  </h3>
                  <p className="text-sm text-[#6e6e73] leading-relaxed">
                    A restored fort with museums, live shows and Punjabi cultural performances.
                  </p>
                </div>
              </div>

              {/* Card 5 */}
              <div className="bg-[#f5f5f7] rounded-[28px] p-8 flex flex-col justify-between hover:bg-[#ebebed] transition-all duration-200 border border-transparent">
                <div>
                  <span className="inline-block text-xs font-semibold text-[#92400e] bg-[#fef3c7] px-3.5 py-1 rounded-full mb-4">
                    Shopping
                  </span>
                  <h3 className="text-xl font-semibold text-[#1d1d1f] mb-2.5">
                    Hall Bazaar and Katra Jaimal Singh
                  </h3>
                  <p className="text-sm text-[#6e6e73] leading-relaxed">
                    Phulkari embroidery, Punjabi juttis, spices and dry fruits. A great place to buy gifts for home.
                  </p>
                </div>
              </div>

              {/* Card 6 */}
              <div className="bg-[#f5f5f7] rounded-[28px] p-8 flex flex-col justify-between hover:bg-[#ebebed] transition-all duration-200 border border-transparent">
                <div>
                  <span className="inline-block text-xs font-semibold text-[#b45309] bg-[#ffedd5] px-3.5 py-1 rounded-full mb-4">
                    Food
                  </span>
                  <h3 className="text-xl font-semibold text-[#1d1d1f] mb-2.5">
                    Amritsari kulcha, lassi and more
                  </h3>
                  <p className="text-sm text-[#6e6e73] leading-relaxed">
                    The city is famous for its food. After surgery we’ll tell you what to eat and what to avoid for a few days, such as very hot, hard or chewy food.
                  </p>
                </div>
              </div>
            </div>

            {/* 7-Day Sample Trip Itinerary */}
            <div className="bg-[#f5f5f7] rounded-[32px] p-8 sm:p-12 border border-black/[0.03]">
              <div className="max-w-2xl mb-8">
                <span className="inline-block text-xs font-semibold tracking-wider uppercase text-[#006A7F] mb-2">
                  Sample Itinerary
                </span>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#1d1d1f] tracking-tight">
                  A sample 7-day trip: crowns, root canal or veneers
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                <div className="bg-white rounded-[20px] p-6 border border-black/[0.04] shadow-xs">
                  <b className="block text-sm font-semibold text-[#006A7F] uppercase tracking-wider mb-2">Day 1</b>
                  <p className="text-sm text-[#1d1d1f] leading-relaxed">
                    Airport pickup, hotel check-in, rest. Evening walk at the Golden Temple.
                  </p>
                </div>

                <div className="bg-white rounded-[20px] p-6 border border-black/[0.04] shadow-xs">
                  <b className="block text-sm font-semibold text-[#006A7F] uppercase tracking-wider mb-2">Day 2</b>
                  <p className="text-sm text-[#1d1d1f] leading-relaxed">
                    Consultation, scans and your final plan. Afternoon free for Hall Bazaar.
                  </p>
                </div>

                <div className="bg-white rounded-[20px] p-6 border border-black/[0.04] shadow-xs">
                  <b className="block text-sm font-semibold text-[#006A7F] uppercase tracking-wider mb-2">Days 3 to 4</b>
                  <p className="text-sm text-[#1d1d1f] leading-relaxed">
                    Main treatment in the morning. Relaxed afternoons: museum, hotel or spa.
                  </p>
                </div>

                <div className="bg-white rounded-[20px] p-6 border border-black/[0.04] shadow-xs">
                  <b className="block text-sm font-semibold text-[#006A7F] uppercase tracking-wider mb-2">Day 5</b>
                  <p className="text-sm text-[#1d1d1f] leading-relaxed">
                    Free day: Jallianwala Bagh, Partition Museum or Gobindgarh Fort.
                  </p>
                </div>

                <div className="bg-white rounded-[20px] p-6 border border-black/[0.04] shadow-xs">
                  <b className="block text-sm font-semibold text-[#006A7F] uppercase tracking-wider mb-2">Day 6</b>
                  <p className="text-sm text-[#1d1d1f] leading-relaxed">
                    Final fitting and check-up. Wagah Border ceremony in the evening.
                  </p>
                </div>

                <div className="bg-white rounded-[20px] p-6 border border-black/[0.04] shadow-xs">
                  <b className="block text-sm font-semibold text-[#006A7F] uppercase tracking-wider mb-2">Day 7</b>
                  <p className="text-sm text-[#1d1d1f] leading-relaxed">
                    Last shopping, written warranty, airport drop.
                  </p>
                </div>
              </div>

              <p className="mt-8 text-xs text-[#86868b] leading-relaxed max-w-3xl">
                * Implant and full-arch plans often need longer stays or two visits, so your coordinator will adapt the itinerary. We always confirm with your dentist what activities are safe each day.
              </p>

              <div className="mt-8">
                <a
                  href="#plan"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#006A7F] hover:bg-[#004e5e] text-white font-medium text-sm transition-all shadow-sm group"
                >
                  <span>Plan my treatment and trip</span>
                  <span className="transition-transform group-hover:translate-x-1">›</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section id="faq" className="py-14 sm:py-20 md:py-24">
          <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-block text-[13px] font-semibold tracking-wider uppercase text-[#006A7F] mb-3">
                FAQ
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#111418]">
                Questions international patients ask us
              </h2>
            </div>

            <FaqAccordion />
          </div>
        </section>

        {/* ================= LEAD FORM SECTION ================= */}
        <section id="plan" className="py-10 sm:py-16">
          <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
            <InternationalQuoteForm />
          </div>
        </section>

        {/* ================= LOCATIONS ================= */}
        <section id="locations" className="py-14 sm:py-20 bg-[#f9fafb]">
          <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-block text-[13px] font-semibold tracking-wider uppercase text-[#006A7F] mb-3">
                Our Presence
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#111418]">
                Visit our clinics in Amritsar
              </h2>
              <p className="mt-3 text-base sm:text-lg text-[#6b7280]">
                Three state-of-the-art dental centres across Amritsar. Your coordinator will let you know which branch your specialist appointments are scheduled at.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* 100 Feet */}
              <div className="border border-gray-200 rounded-[28px] p-7 bg-white shadow-xs flex flex-col justify-between">
                <div className="space-y-2.5">
                  <h3 className="text-xl font-bold text-[#111418]">100 Feet Branch</h3>
                  <p className="text-sm text-[#6b7280] leading-relaxed">
                    279, Main, 100 Feet Rd, East Mohan Nagar, Amritsar, Punjab 143001
                  </p>
                  <p className="text-xs font-semibold text-[#111418] pt-1">
                    Mon – Sun: 10:00 AM – 8:00 PM
                  </p>
                  <p className="text-sm font-medium text-[#006A7F]">+91 90561 90567</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2.5 pt-4 border-t border-gray-100">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Singh+Dental+Care+100+Feet+Road+East+Mohan+Nagar+Amritsar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#006A7F] border border-[#bcd9df] hover:border-[#006A7F] text-xs font-semibold transition-all"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Get Directions</span>
                  </a>
                  <a
                    href="tel:+919056190567"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#006A7F] hover:bg-[#004e5e] text-white text-xs font-semibold transition-all"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Clinic</span>
                  </a>
                </div>
              </div>

              {/* Circular Road */}
              <div className="border border-gray-200 rounded-[28px] p-7 bg-white shadow-xs flex flex-col justify-between">
                <div className="space-y-2.5">
                  <h3 className="text-xl font-bold text-[#111418]">Circular Road Branch</h3>
                  <p className="text-sm text-[#6b7280] leading-relaxed">
                    5 AB, First floor, Circular Rd, Opp. Print &amp; Gift Gallery, near Gupta Hospital, Beauty Avenue, Amritsar, Punjab
                  </p>
                  <p className="text-xs font-semibold text-[#111418] pt-1">
                    Mon – Sat: 10:00 AM – 7:00 PM
                  </p>
                  <p className="text-sm font-medium text-[#006A7F]">+91 90561 90567</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2.5 pt-4 border-t border-gray-100">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Singh+Dental+Care+Circular+Road+Beauty+Avenue+Amritsar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#006A7F] border border-[#bcd9df] hover:border-[#006A7F] text-xs font-semibold transition-all"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Get Directions</span>
                  </a>
                  <a
                    href="tel:+919056190567"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#006A7F] hover:bg-[#004e5e] text-white text-xs font-semibold transition-all"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Clinic</span>
                  </a>
                </div>
              </div>

              {/* Khalsa College */}
              <div className="border border-gray-200 rounded-[28px] p-7 bg-white shadow-xs flex flex-col justify-between">
                <div className="space-y-2.5">
                  <h3 className="text-xl font-bold text-[#111418]">Khalsa College Branch</h3>
                  <p className="text-sm text-[#6b7280] leading-relaxed">
                    48, Dasmesh Avenue Main GT Road, Khalsa College Rd, Opp. Gate no 2, adj. Indian Oil Petrol Pump, Amritsar, Punjab 143001
                  </p>
                  <p className="text-xs font-semibold text-[#111418] pt-1">
                    Mon – Sun: 10:00 AM – 7:00 PM
                  </p>
                  <p className="text-sm font-medium text-[#006A7F]">+91 90561 90567</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2.5 pt-4 border-t border-gray-100">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Singh+Dental+Care+Khalsa+College+Road+Amritsar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#006A7F] border border-[#bcd9df] hover:border-[#006A7F] text-xs font-semibold transition-all"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Get Directions</span>
                  </a>
                  <a
                    href="tel:+919056190567"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#006A7F] hover:bg-[#004e5e] text-white text-xs font-semibold transition-all"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Clinic</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= DISCLAIMER FOOTNOTE ================= */}
        <section className="py-8 bg-white border-t border-gray-100">
          <div className="max-w-[1180px] mx-auto px-4 sm:px-6 text-center">
            <p className="text-xs text-[#9ca3af] max-w-3xl mx-auto leading-relaxed">
              * Note: Estimates and prices displayed are based on typical international market comparisons. Treatment timelines and outcomes vary depending on individual patient anatomy, radiographical scans, and clinical suitability. Final treatment plans and fixed quotes are issued in writing after thorough doctor assessment.
            </p>
          </div>
        </section>
      </main>

      {/* Floating Action Bar for Mobile Visitors */}
      <MobileActionBar />
    </>
  );
}
