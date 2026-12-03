"use client";


import Image from "next/image";
import { useTranslations, useLocale } from 'next-intl';
import { SITE_CONFIG } from "@/lib/site.config";

export default function OurOfficeSection() {
  const t = useTranslations('OurOffices');
  const locale = useLocale();

  const officeSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    "name": SITE_CONFIG.name,
    "url": SITE_CONFIG.url,
    "logo": `${SITE_CONFIG.url}${SITE_CONFIG.logo}`,
    "contactPoint": SITE_CONFIG.contact.verified
      ? [
          {
            "@type": "ContactPoint",
            "telephone": SITE_CONFIG.contact.telephone,
            "contactType": "customer service",
            "areaServed": ["IN", "UZ", "RU"],
            "availableLanguage": ["English", "Russian"]
          }
        ]
      : [],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Shifokorlar ko'chasi, 6B-uy",
      "addressLocality": "Toshkent",
      "addressCountry": "UZ"
    }
  };

  return (
    <section className="relative w-full flex items-center justify-center py-8 md:py-16 lg:py-32 mb-[40px] md:mb-0 mt-0 lg:mt-[-20px] min-h-0 lg:min-h-[853px] overflow-hidden bg-white" id="our-office">
      {/* Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(officeSchema) }}
      />

      {/* ================= BACKGROUND LAYER ================= */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div
          className="relative w-full max-w-[1533px] h-[853px] rounded-[40px] overflow-hidden lg:mt-[-200px]"
          style={{ transform: "rotate(180deg)" }}
        >
          <Image
            src="/images/sections/our-offices/background.png"
            alt="office section background grid"
            fill
            className="object-cover opacity-50 lg:opacity-100"
            priority={true}
          />
        </div>
      </div>

      {/* ================= MAIN CONTENT DIV ================= */}
      <div
        className="relative z-10 w-full max-w-[1330px] mx-auto px-6 md:px-12 flex flex-col items-center"
        style={{ gap: "32px" }}
      >

        {/* ================= OUR OFFICE HEADING ================= */}
        <header className="flex items-center justify-center border border-slate-300 lg:border-2 rounded-full mb-4 lg:mb-16 px-10 lg:px-14 py-3 lg:py-5 w-fit mx-auto bg-white shadow-sm">
          <h2 className={`text-[#334155] font-bold font-montserrat leading-none text-center tracking-[0px] capitalize ${locale === 'en'
            ? "text-2xl md:text-3xl lg:text-[42px]"
            : "text-[20px] md:text-[28px] lg:text-[38px]"
            }`}>
            {t('title')}
          </h2>
        </header>

        {/* ================= CONTENT DIV ================= */}
        <div
          className="w-full flex flex-col lg:flex-row items-center justify-center gap-[26px] lg:gap-8 xl:gap-[110px] lg:h-auto xl:h-[462px]"
        >
          {/* Left: Details and QR Div -> max-w expanded on md: viewports to eliminate huge left/right gutters */}
          <div
            className="flex flex-col w-full max-w-[380px] md:max-w-[680px] lg:max-w-none lg:flex-1 gap-8 md:gap-10 lg:gap-[40px]"
          >
            {/* Toshkent Section */}
            <div className="flex flex-col gap-3 md:gap-4">
              {/* Increased font size for tablet view (md:text-3xl) */}
              <h3 className="text-[var(--color-brand-primary-dark)] font-bold text-2xl md:text-3xl lg:text-[32px] leading-tight text-center lg:text-left">
                {t('uzbekistan')}
              </h3>
              <div className="flex flex-row items-start justify-between lg:justify-start gap-4 md:gap-8">
                {/* QR Code */}
                <div
                  className="relative order-2 lg:order-1 bg-white rounded-[10px] lg:rounded-[20px] p-1 lg:p-2 shadow-sm border border-gray-100 flex-shrink-0 w-[132px] h-[132px] md:w-[140px] md:h-[140px]"
                >
                  <Image
                    src="/images/sections/our-offices/qr-toshkent.svg"
                    alt="Tashkent QR Code"
                    fill
                    className="p-1 lg:p-2 object-contain"
                  />
                </div>

                {/* Info Div -> md:w-auto lets content fully utilize space on iPad layout */}
                <div
                  className="order-1 lg:order-2 flex flex-col items-start lg:pt-4 w-[178px] md:w-auto lg:w-auto lg:flex-1 justify-start gap-3 md:gap-6 lg:gap-12"
                >
                  {/* Phones */}
                  {SITE_CONFIG.contact.verified && (
                    <div className="flex items-start">
                      <a href={SITE_CONFIG.contact.phoneHref} className="flex items-center gap-2 lg:gap-4 text-[#334155] hover:text-[var(--color-brand-primary-dark)] transition-colors">
                        <div className="flex-shrink-0 w-5 h-5 lg:w-6 lg:h-6 relative">
                          <Image src="/images/sections/our-offices/phone-icon.svg" alt="" fill className="object-contain brand-icon" />
                        </div>
                        <span
                          className="text-[15px] md:text-[19px] lg:text-[23px] whitespace-nowrap"
                          style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500, lineHeight: "100%" }}
                        >
                          {SITE_CONFIG.contact.displayPhone}
                        </span>
                      </a>
                    </div>
                  )}
                  {/* Address */}
                  <div className="flex items-start gap-2 lg:gap-4 text-[#334155]">
                    <div className="flex-shrink-0 w-5 h-5 lg:w-6 lg:h-6 relative mt-0.5 lg:mt-0">
                      <Image src="/images/sections/our-offices/location-icon.svg" alt="location" fill className="object-contain brand-icon" />
                    </div>
                    {/* Increased font size for tablet view (md:text-[18px]) and removed narrow max-w text constraints */}
                    <span
                      className="text-[15px] md:text-[18px] lg:text-[23px] text-left break-words lg:whitespace-normal max-w-[150px] md:max-w-none lg:max-w-none"
                      style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500, lineHeight: "1.3" }}
                    >
                      {t('tashkent_addr')}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Qozog’iston Section */}
            <div className="flex flex-col gap-3 md:gap-4">
              {/* Increased font size for tablet view (md:text-3xl) */}
              <h3 className="text-[var(--color-brand-primary-dark)] font-bold text-2xl md:text-3xl lg:text-[32px] leading-tight text-center lg:text-left">
                {t('kazakhstan')}
              </h3>
              <div className="flex flex-row items-start justify-between lg:justify-start gap-4 md:gap-8">
                {/* QR Code */}
                <div
                  className="relative order-2 lg:order-1 bg-white rounded-[10px] lg:rounded-[20px] p-1 lg:p-2 shadow-sm border border-gray-100 flex-shrink-0 w-[132px] h-[132px] md:w-[140px] md:h-[140px]"
                >
                  <Image
                    src="/images/sections/our-offices/qr-qozogiston.png"
                    alt="Kazakhstan QR Code"
                    fill
                    className="p-1 lg:p-2 object-contain"
                  />
                </div>

                {/* Info Div -> md:w-auto lets content fully utilize space on iPad layout */}
                <div
                  className="order-1 lg:order-2 flex flex-col items-start lg:pt-4 w-[178px] md:w-auto lg:w-auto lg:flex-1 justify-start gap-3 md:gap-6 lg:gap-12"
                >
                  {/* Phones */}
                  {SITE_CONFIG.contact.verified && (
                    <div className="flex items-start">
                      <a href={SITE_CONFIG.contact.phoneHref} className="flex items-center gap-2 lg:gap-4 text-[#334155] hover:text-[var(--color-brand-primary-dark)] transition-colors">
                        <div className="flex-shrink-0 w-5 h-5 lg:w-6 lg:h-6 relative">
                          <Image src="/images/sections/our-offices/phone-icon.svg" alt="" fill className="object-contain brand-icon" />
                        </div>
                        <span
                          className="text-[15px] md:text-[19px] lg:text-[23px] whitespace-nowrap"
                          style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500, lineHeight: "100%" }}
                        >
                          {SITE_CONFIG.contact.displayPhone}
                        </span>
                      </a>
                    </div>
                  )}
                  {/* Address */}
                  <div className="flex items-start gap-2 lg:gap-4 text-[#334155]">
                    <div className="flex-shrink-0 w-5 h-5 lg:w-6 lg:h-6 relative mt-0.5 lg:mt-0">
                      <Image src="/images/sections/our-offices/location-icon.svg" alt="location" fill className="object-contain brand-icon" />
                    </div>
                    {/* Increased font size for tablet view (md:text-[18px]) and removed narrow max-w text constraints */}
                    <span
                      className="text-[15px] md:text-[18px] lg:text-[23px] text-left break-words lg:whitespace-normal max-w-[150px] md:max-w-none lg:max-w-none"
                      style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500, lineHeight: "1.3" }}
                    >
                      {t('shymkent_addr')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Icon of location (Desktop Only) */}
          <div
            className="hidden lg:block relative flex-shrink-0 w-[280px] h-[280px] xl:w-[462px] xl:h-[462px] animate-float drop-shadow-[0_35px_35px_rgba(0,0,0,0.25)]"
          >
            <Image
              src="/images/sections/our-offices/3d-map-icon.svg"
              alt="3D Map Location Icon"
              fill
              className="object-contain"
            />
          </div>

          <style jsx>{`
            @keyframes float {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-20px); }
            }
            .animate-float {
              animation: float 2s ease-in-out infinite;
            }
            .brand-icon {
              filter: none;
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}