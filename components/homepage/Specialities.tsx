"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { useTranslations, useLocale } from 'next-intl';

export default function Specialities() {
  const t = useTranslations('Specialities');
  const locale = useLocale();

  const specialities = [
    { title: t('cardio'), icon: "/images/sections/specialities/cardiac.svg", slug: "cardiological-assistance" },
    { title: t('ortho'), icon: "/images/sections/specialities/ortho.svg", slug: "orthopedics" },
    { title: t('cancer'), icon: "/images/sections/specialities/cancer.svg", slug: "cancer-treatment" },
    { title: t('neuro'), icon: "/images/sections/specialities/neuro.svg", slug: "neuroscience" },
    { title: t('gastro'), icon: "/images/sections/specialities/gastro.svg", slug: "gastrosciences" },
    { title: t('liver'), icon: "/images/sections/specialities/liver.svg", slug: "liver-transplant" },
    { title: t('lungs'), icon: "/images/sections/specialities/lungs.svg", slug: "lung-transplantation" },
    { title: t('gyno'), icon: "/images/sections/specialities/gyno.svg", slug: "obstetrics-and-gynecology" },
  ];

  const [search, setSearch] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (search) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 4) % specialities.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [search, specialities.length]);

  const filtered = specialities.filter((s) =>
    s.title.toLowerCase().includes(search.toLowerCase())
  );

  const showScrolling = !search;

  return (
    <section id="specialities" className="relative w-full overflow-hidden bg-[#FBFCFA]">
      <div className="relative z-10 flex flex-col items-center px-6 py-16 lg:py-24">

        <header className="flex items-center justify-center border-2 border-[#334155] rounded-full mb-12 lg:mb-16 px-10 lg:px-14 py-4 lg:py-5 w-fit mx-auto">
          <h2 className={`text-[#334155] font-bold font-montserrat leading-none text-center tracking-[0px] capitalize ${locale === 'en'
            ? "text-2xl md:text-3xl lg:text-[42px]"
            : "text-[20px] md:text-[28px] lg:text-[38px]"
            }`}>
            {t('title')}
          </h2>
        </header>

        {/* --- MOBILE/IPAD VIEW --- */}
        <div className="flex md:hidden flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 gap-5 w-full max-w-[351px] shadow-[0_8px_28px_rgba(15,23,42,0.04)] transition-all duration-300 overflow-hidden">

          {showScrolling ? (
            <div className="w-full h-[328px] overflow-hidden relative">
              <nav
                className="w-full flex flex-col gap-[32px] transition-transform duration-700 ease-in-out"
                style={{ transform: `translateY(-${currentIndex * 82}px)` }}
                aria-label="Scrolling specialities list"
              >
                {[...specialities, ...specialities].map((item, index) => (
                  <Link
                    key={index}
                    href={`/speciality/${item.slug}`}
                    className="group flex items-center justify-between w-full h-[50px] border-b border-black/5 pb-2 shrink-0 transition-colors"
                    title={`Learn more about ${item.title}`}
                  >
                    <div className="flex items-center gap-[20px]">
                      <div className="relative w-[35px] h-[35px]">
                        <Image src={item.icon} alt={item.title} fill className="object-contain" />
                      </div>
                      <span className="font-montserrat font-bold text-[#334155] text-lg">
                        {item.title}
                      </span>
                    </div>
                    <div className="bg-[#334155] group-hover:bg-[var(--color-brand-primary)] rounded-full p-1 transition-colors">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 18l6-6-6-6" />
                      </svg>
                    </div>
                  </Link>
                ))}
              </nav>
            </div>
          ) : (
            <nav className="w-full flex flex-col gap-[32px]" aria-label="Static specialities list">
              {filtered.map((item, index) => (
                <Link
                  key={index}
                  href={`/speciality/${item.slug}`}
                  className="group flex items-center justify-between w-full h-[50px] border-b border-black/5 pb-2 transition-colors"
                >
                  <div className="flex items-center gap-[20px]">
                    <div className="relative w-[35px] h-[35px]">
                      <Image src={item.icon} alt={item.title} fill className="object-contain" />
                    </div>
                    <span className="font-montserrat font-bold text-[#334155] text-lg">
                      {item.title}
                    </span>
                  </div>
                  <div className="bg-[#334155] group-hover:bg-[var(--color-brand-primary)] rounded-full p-1 transition-colors">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </div>
                </Link>
              ))}
            </nav>
          )}

          <div className="relative w-full h-[49px] mt-4">
            <label htmlFor="speciality-search" className="sr-only">Search Specialities</label>
            <input
              id="speciality-search"
              type="search"
              placeholder={t('search_placeholder')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-full rounded-full border border-[var(--color-brand-primary)] px-12 focus:outline-none text-sm font-montserrat placeholder:text-gray-400"
            />
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-brand-primary)]" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
            </svg>
          </div>

          {!search && (
            <Link
              href="/speciality"
              className="flex items-center w-full h-[49px] bg-[var(--color-brand-accent)] rounded-full text-white font-bold pl-[40px] pr-[30px] active:scale-95 transition-all hover:bg-teal-700 whitespace-nowrap"
            >
              <span className="mr-3">{t('view_all')}</span>
              <span className="text-xl">›</span>
            </Link>
          )}
        </div>

        {/* --- DESKTOP & TABLET VIEW --- */}
        <div className="hidden md:block w-full max-w-[1317px] px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4 xl:gap-6">
            {specialities.map((item, index) => (
              <Link
                key={index}
                href={`/speciality/${item.slug}`}
                className="group relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_8px_28px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-brand-accent)]/35 hover:shadow-[0_14px_36px_rgba(15,23,42,0.08)] lg:p-5 xl:p-8 cursor-pointer"
              >
                <div className="relative z-20 w-[60px] h-[60px] lg:w-[85px] lg:h-[85px] mb-6 transition-transform duration-500 group-hover:scale-110">
                  <Image
                    src={item.icon}
                    alt={`${item.title} icon`}
                    fill
                    className="object-contain"
                  />
                </div>
                <h3 className="relative z-20 text-[#0F172A] text-[18px] lg:text-[22px] font-bold font-montserrat mb-4 group-hover:text-[var(--color-brand-primary)] transition-colors leading-tight text-center">
                  {item.title}
                </h3>
                <div className="relative z-20 text-[14px] font-bold text-gray-400 group-hover:text-[var(--color-brand-primary)] transition-all flex items-center gap-1">
                  {t('know_more')} <span>›</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="flex justify-center mt-12 lg:mt-16">
            <Link
              href="/speciality"
              className="group relative z-20 flex items-center gap-3 px-8 lg:px-10 py-3 lg:py-4 rounded-full bg-[var(--color-brand-accent)] text-white font-bold text-base lg:text-lg hover:bg-teal-700 transition-all"
            >
              {t('view_all')}
              <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
                ›
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
