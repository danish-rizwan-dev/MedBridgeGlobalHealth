"use client";

import { Link } from "@/i18n/routing";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Phone, ArrowUpRight } from "lucide-react";
import { useTranslations, useLocale } from 'next-intl';

export default function MedBridgeGlobalNetwork() {
  const t = useTranslations('MedBridgeGlobalNetwork');
  const locale = useLocale();

  type NetworkHospital = {
    location: string;
    name: string;
    description: string;
    // Real photograph where available; null renders a neutral monogram card
    // (never a wrong building photo).
    image: string | null;
    slug: string | null;
    initials: string;
  };

  const hospitalData: NetworkHospital[] = [
    {
      location: t('locations.gurugram'),
      name: t('hospitals.medanta'),
      description: t('hospitals.medanta_desc'),
      image: "/images/hospitals/medanta-gurugram.jpg",
      slug: "medanta-gurugram",
      initials: "MM",
    },
    {
      location: t('locations.gurugram'),
      name: t('hospitals.fortis'),
      description: t('hospitals.fortis_desc'),
      image: "/images/hospitals/fortis-memorial.jpg",
      slug: "fortis-memorial",
      initials: "FM",
    },
    {
      location: t('locations.gurugram'),
      name: t('hospitals.artemis'),
      description: t('hospitals.artemis_desc'),
      image: null,
      slug: null,
      initials: "AH",
    },
    {
      location: t('locations.gurugram'),
      name: t('hospitals.max'),
      description: t('hospitals.max_desc'),
      image: null,
      slug: null,
      initials: "MH",
    },
    {
      location: t('locations.gurugram'),
      name: t('hospitals.paras'),
      description: t('hospitals.paras_desc'),
      image: null,
      slug: null,
      initials: "PH",
    },
    {
      location: t('locations.gurugram'),
      name: t('hospitals.marengo'),
      description: t('hospitals.marengo_desc'),
      image: null,
      slug: null,
      initials: "MA",
    },
    {
      location: t('locations.lucknow'),
      name: t('hospitals.medbridge_lucknow'),
      description: t('hospitals.medbridge_lucknow_desc'),
      image: "/images/sections/network/lucknow-hosp.png",
      slug: null,
      initials: "ML",
    },
    {
      location: t('locations.patna'),
      name: t('hospitals.jay_prabha'),
      description: t('hospitals.jay_prabha_desc'),
      image: "/images/sections/network/patna-hosp.jpg",
      slug: null,
      initials: "JP",
    },
  ];

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(true);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      skipSnaps: false,
      duration: 35,
    },
    [Autoplay({ delay: 3500, stopOnInteraction: false })]
  );

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768); // Adjusted breakpoint to accurately check for phones
    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    onSelect();
  }, [emblaApi]);

  return (
    <section className="relative w-full bg-transparent flex flex-col items-center mt-12 lg:mt-16 mb-16 ">

      {/* HEADING */}
      <header className="relative z-10 mx-auto mb-12 flex w-fit max-w-[calc(100%-32px)] items-center justify-center rounded-full border border-slate-300 lg:border-2 bg-white px-5 py-3 text-center lg:mb-16 lg:px-14 lg:py-5">
        <h2 className={`text-[#334155] font-bold font-montserrat leading-none text-center tracking-[0px] capitalize ${locale === 'en'
            ? "text-[18px] leading-tight sm:text-2xl md:text-3xl lg:text-[42px]"
            : "text-[17px] leading-tight sm:text-[20px] md:text-[28px] lg:text-[38px]"
          }`}>
          {t('title')}
        </h2>
      </header>

      <div className="relative w-full max-w-[1280px] xl:max-w-[1440px] mx-auto px-4 lg:px-8">
        
        {/* ================= NAVIGATION BUTTONS ================= */}
        <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 lg:-translate-y-[65%] lg:-mt-[3px] left-[90px] right-[100px] z-50 pointer-events-none justify-between">
          <button
            onClick={scrollPrev}
            className="pointer-events-auto w-20 h-20 flex items-center justify-center transition-all hover:scale-110 active:scale-95 group"
            aria-label="Previous hospital"
          >
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g>
                <foreignObject x="0" y="0" width="80" height="80">
                  <div style={{ backdropFilter: "blur(5px)", clipPath: "url(#bgblur_network_left_clip)", height: "100%", width: "100%" }}></div>
                </foreignObject>
                <rect x="11.5" y="11.5" width="57" height="57" rx="28.5" fill="white" fillOpacity="0.5" stroke="white" strokeWidth="3" />
                <path fillRule="evenodd" clipRule="evenodd" d="M34.7071 37.7071L41.3417 31.0726L43 32.731L37.1946 38.5363L43 44.3417L41.3417 46L34.7071 39.3655C34.4873 39.1456 34.3638 38.8473 34.3638 38.5363C34.3638 38.2253 34.4873 37.9271 34.7071 37.7071Z" fill="var(--color-brand-primary)" />
              </g>
              <defs>
                <clipPath id="bgblur_network_left_clip">
                  <rect x="11.5" y="11.5" width="57" height="57" rx="28.5" />
                </clipPath>
              </defs>
            </svg>
          </button>
          
          <button
            onClick={scrollNext}
            className="pointer-events-auto w-20 h-20 flex items-center justify-center transition-all hover:scale-110 active:scale-95 group"
            aria-label="Next hospital"
          >
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="rotate-180">
              <g>
                <foreignObject x="0" y="0" width="80" height="80">
                  <div style={{ backdropFilter: "blur(5px)", clipPath: "url(#bgblur_network_right_clip)", height: "100%", width: "100%" }}></div>
                </foreignObject>
                <rect x="11.5" y="11.5" width="57" height="57" rx="28.5" fill="white" fillOpacity="0.5" stroke="white" strokeWidth="3" />
                <path fillRule="evenodd" clipRule="evenodd" d="M34.7071 37.7071L41.3417 31.0726L43 32.731L37.1946 38.5363L43 44.3417L41.3417 46L34.7071 39.3655C34.4873 39.1456 34.3638 38.8473 34.3638 38.5363C34.3638 38.2253 34.4873 37.9271 34.7071 37.7071Z" fill="var(--color-brand-primary)" />
              </g>
              <defs>
                <clipPath id="bgblur_network_right_clip">
                  <rect x="11.5" y="11.5" width="57" height="57" rx="28.5" />
                </clipPath>
              </defs>
            </svg>
          </button>
        </div>

        {/* CAROUSEL */}
        <div className="w-full lg:ml-27 cursor-grab active:cursor-grabbing" ref={emblaRef}>
          <div className="flex -ml-4">
            {hospitalData.map((hospital, index) => {
              const total = hospitalData.length;
              const diff = (index - selectedIndex + total) % total;
              
              // FIX: If it is mobile, only highlight the 1st card. If it is MD/iPad, highlight both visible cards (0 and 1).
              const isInFront = isMobile ? diff === 0 : (diff === 0 || diff === 1);

              return (
                <article
                  key={index}
                  className="relative flex-[0_0_88%] md:flex-[0_0_46%] lg:flex-[0_0_42%] pl-4 min-w-0 transition-opacity duration-500"
                  style={{ opacity: isInFront ? 1 : 0.3 }}
                >
                  <div
                    className="relative overflow-hidden bg-[var(--color-brand-primary)]"
                    style={{
                      width: "100%",
                      height: "clamp(350px, 50vh, 400px)",
                      borderRadius: "40px",
                    }}
                  >
                    <div className="relative z-20 pt-12 px-6 lg:p-8 pb-0 flex flex-col gap-1 lg:gap-2">
                      <address className="flex items-center gap-2 text-white/90 not-italic">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="shrink-0" aria-hidden="true">
                          <path d="M12 21C16 17.5 19 14.4183 19 10C19 6.13401 15.866 3 12 3C8.13401 3 5 6.13401 5 10C5 14.4183 8 17.5 12 21Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          <circle cx="12" cy="10" r="2.5" fill="white" />
                        </svg>
                        <span className="text-xs lg:text-sm font-bold uppercase tracking-wider">
                          {hospital.location}
                        </span>
                      </address>
                      
                      {/* Fixed header constraint width to avoid single-character wrapping columns */}
                      <h3 className="text-white font-bold text-[23px] lg:text-[28px] leading-[110%] lg:leading-tight max-w-[65%] md:max-w-[55%] lg:max-w-[320px]">
                        {hospital.name}
                      </h3>
                    </div>

                    <div
                      className="absolute top-0 right-0 w-3/5 md:w-1/2 lg:w-3/5 h-[65%] lg:h-[70%] z-10 overflow-hidden"
                      style={{
                        borderRadius: "0 40px 0 80px",
                        WebkitMaskImage: "linear-gradient(to left, black 70%, transparent 100%)",
                        maskImage: "linear-gradient(to left, black 70%, transparent 100%)",
                      }}
                    >
                      {hospital.image ? (
                        <Image
                          src={hospital.image}
                          alt={hospital.name}
                          fill
                          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 42vw"
                          priority={index < 2}
                          className="object-cover transition-transform duration-700 hover:scale-105"
                        />
                      ) : (
                        <div
                          className="flex h-full w-full items-center justify-center"
                          style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.22), rgba(255,255,255,0.06))" }}
                          aria-hidden="true"
                        >
                          <span className="text-[64px] lg:text-[80px] font-bold text-white/85 leading-none tracking-tight">
                            {hospital.initials}
                          </span>
                        </div>
                      )}
                    </div>

                    <div
                      className="absolute bottom-3 lg:bottom-4 left-3 lg:left-4 right-3 lg:right-4 h-[160px] lg:h-[185px] z-30 p-5 lg:p-6 flex items-start justify-between"
                      style={{
                        background: "linear-gradient(135deg, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.1))",
                        backdropFilter: "blur(25px)",
                        WebkitBackdropFilter: "blur(25px)",
                        borderRadius: "30px",
                        border: "1px solid rgba(255, 255, 255, 0.4)",
                      }}
                    >
                      <div className="max-w-[52%] md:max-w-[55%] lg:max-w-[60%]">
                        <p className="text-white text-[12px] lg:text-[15px] font-medium leading-snug lg:leading-relaxed line-clamp-5 lg:line-clamp-none">
                          {hospital.description}
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-3 lg:gap-4 shrink-0 pt-1">
                        <Link
                          href={hospital.slug ? `/hospitals/${hospital.slug}` : "/hospitals"}
                          className="flex items-center gap-3 text-white font-bold text-[14px] lg:text-[18px] hover:underline group"
                        >
                          <span className={`leading-tight text-right ${locale === 'en' ? 'text-[14px] lg:text-[18px]' : 'text-[11px] lg:text-[15px]'}`}>
                            {t('know_more')}
                          </span>
                          <div className="bg-white rounded-full p-2 lg:p-3 transition-transform group-hover:rotate-45 flex items-center justify-center">
                            <ArrowUpRight size={18} className="text-[var(--color-brand-primary)] lg:w-[24px] lg:h-[24px]" strokeWidth={3} />
                          </div>
                        </Link>

                        <Link
                          href="/contact"
                          className="bg-white text-[#334155] px-3 md:px-3.5 py-2.5 lg:px-6 lg:py-3 rounded-full font-bold text-[11px] md:text-[12px] lg:text-[15px] flex items-center gap-1.5 md:gap-2 shadow-lg transition-transform hover:scale-105"
                        >
                          <Phone size={14} className="md:w-[16px]" fill="#334155" />
                          <span className="whitespace-nowrap">{t('contact_now')}</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* PAGINATION DOTS */}
        <nav className="flex justify-center gap-2 mt-8" aria-label="Carousel Pagination">
          {hospitalData.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => emblaApi?.scrollTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={selectedIndex === i ? "true" : "false"}
              className={`h-2 rounded-full transition-all duration-500 ease-out ${selectedIndex === i ? "w-8 bg-[var(--color-brand-accent)]" : "w-2 bg-gray-200"}`}
            />
          ))}
        </nav>
      </div>
    </section>
  );
}
