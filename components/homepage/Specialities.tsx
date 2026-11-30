"use client";

import { useState } from "react";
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
  const filtered = specialities.filter((s) =>
    s.title.toLowerCase().includes(search.toLowerCase())
  );
  const visibleSpecialities = search ? filtered : specialities.slice(0, 4);

  return (
    <section id="specialities" className="relative w-full overflow-hidden bg-[#FBFCFA]">
      <div className="relative z-10 flex flex-col items-center px-6 py-16 lg:py-24">

        <header className="mx-auto mb-8 flex w-fit items-center justify-center rounded-full border border-slate-300 px-7 py-3 lg:mb-16 lg:border-2 lg:px-14 lg:py-5">
          <h2 className={`text-[#334155] font-bold font-montserrat leading-none text-center tracking-[0px] capitalize ${locale === 'en'
            ? "text-xl leading-tight md:text-3xl lg:text-[42px]"
            : "text-[18px] leading-tight md:text-[28px] lg:text-[38px]"
            }`}>
            {t('title')}
          </h2>
        </header>

        {/* --- MOBILE/IPAD VIEW --- */}
        <div className="flex w-full max-w-[351px] flex-col items-center gap-4 rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-[0_12px_36px_rgba(15,23,42,0.06)] md:hidden">
          <nav className="w-full" aria-label="Specialities list">
            {visibleSpecialities.map((item, index) => (
                <Link
                  key={index}
                  href={`/speciality/${item.slug}`}
                  className="group flex min-h-[58px] w-full items-center justify-between border-b border-slate-100 px-1 py-2 transition-colors last:border-b-0"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="relative h-8 w-8 shrink-0">
                      <Image src={item.icon} alt={item.title} fill className="object-contain" />
                    </div>
                    <span className="truncate font-montserrat text-[15px] font-semibold text-slate-700 transition-colors group-hover:text-[var(--color-brand-primary)]">
                      {item.title}
                    </span>
                  </div>
                  <div className="ml-3 rounded-full bg-slate-100 p-1 transition-colors group-hover:bg-[var(--color-brand-primary)]">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-slate-600 group-hover:text-white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </div>
                </Link>
            ))}
            {search && visibleSpecialities.length === 0 && (
              <p className="py-5 text-center font-montserrat text-sm text-slate-500">{t('no_results')}</p>
            )}
          </nav>

          <div className="relative mt-1 h-11 w-full">
            <label htmlFor="speciality-search" className="sr-only">Search Specialities</label>
            <input
              id="speciality-search"
              type="search"
              placeholder={t('search_placeholder')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-full w-full rounded-xl border border-slate-200 bg-slate-50/70 px-11 font-montserrat text-sm outline-none transition focus:border-[var(--color-brand-primary)] focus:bg-white focus:ring-2 focus:ring-[var(--color-brand-primary)]/10 placeholder:text-slate-400"
            />
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-brand-primary)]" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
            </svg>
          </div>

          {!search && (
            <Link
              href="/speciality"
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-brand-accent)] px-5 font-montserrat text-sm font-bold text-white transition hover:bg-teal-700 active:scale-[0.99]"
            >
              <span>{t('view_all')}</span>
              <span aria-hidden="true" className="text-lg leading-none">›</span>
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
