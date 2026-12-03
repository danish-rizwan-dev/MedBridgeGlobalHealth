"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Phone, ChevronRight, Building2, Stethoscope, HeartHandshake } from "lucide-react";
import { useTranslations, useLocale } from 'next-intl';
import { Link } from "@/i18n/routing";

/**
 * Non-numeric highlights only — numeric claims (130+/70+/10,000+/10+)
 * were removed until the company can substantiate them.
 */
const highlightIcons = [Building2, Stethoscope, HeartHandshake] as const;

export default function BeyondBoundaries() {
  const t = useTranslations('BeyondBoundaries');
  const locale = useLocale();
  const sectionRef = useRef<HTMLElement>(null);

  const highlights = [
    t('highlight_1'),
    t('highlight_2'),
    t('highlight_3'),
  ];

  return (
    <section
      ref={sectionRef}
      id="beyond-boundaries"
      className="relative w-full bg-white md:bg-[var(--color-brand-primary)] overflow-hidden flex flex-col items-center justify-center py-12 md:py-16 lg:py-0 lg:min-h-[682px]"
    >
      {/* Background Image Layer (Active on Tablet & Desktop) */}
      <div className="absolute inset-0 z-0 pointer-events-none hidden md:block" aria-hidden="true">
        <Image
          src="/images/sections/common/beyond-boundaries-lines.jpg"
          alt=""
          fill
          className="object-cover opacity-100"
        />
      </div>

      {/* --- MOBILE VIEW ONLY --- */}
      <div
        className="relative z-10 flex min-h-[572px] w-full max-w-[314px] flex-col items-start overflow-hidden rounded-[34px] px-6 pt-7 pb-9 md:hidden"
        style={{ background: 'linear-gradient(180deg, var(--color-brand-primary) 0%, var(--color-brand-primary-dark) 100%)' }}
      >
        <div className="absolute inset-0 z-0 pointer-events-none opacity-100">
          <Image src="/images/sections/common/beyond-boundaries-lines.jpg" alt="" fill className="object-cover" />
        </div>

        <p className="mb-3 flex h-9 w-[153px] items-center whitespace-pre-line font-montserrat text-[16px] font-semibold leading-[100%] text-white">
          {t('title').split(' ').join('\n')}
        </p>
        <h2 className="mb-4 w-full font-montserrat text-[21px] font-bold leading-[1.05] text-white">
          {t('heading')}
        </h2>

        {/* Globe Asset */}
        <div className="relative mb-4 ml-[-10px] h-[208px] w-[276px] shrink-0">
          <Image
            src="/images/sections/common/globe.svg"
            alt=""
            fill
            className="object-contain"
          />
        </div>

        {/* Non-numeric highlights */}
        <div className="mb-6 flex w-full flex-col items-start gap-3">
          {highlights.map((label, idx) => {
            const Icon = highlightIcons[idx];
            return (
              <div key={idx} className="flex items-center gap-3 text-white">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/15">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <p className="text-[15px] font-bold leading-tight">{label}</p>
              </div>
            );
          })}
        </div>

        {/* Know More and Contact Button Row */}
        <div className="mt-auto flex w-full flex-wrap items-center gap-x-2 gap-y-3">
          <Link
            href="/speciality"
            className="group flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2 py-1 text-white font-bold text-[14px] transition-colors hover:bg-white/10"
          >
            {t('know_more')}
            <ChevronRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>

          <Link href="/contact" className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white px-3.5 py-[10px] text-[13px] font-bold text-[#334155] shadow-xl">
            <Phone size={16} fill="#334155" />
            {t('contact_now')}
          </Link>
        </div>
      </div>

      {/* --- TABLET & DESKTOP VIEW --- */}
      <div className="hidden md:flex relative z-10 w-full max-w-[1320px] px-6 flex-col gap-10 lg:gap-0">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between text-center lg:text-left">

          <header className="flex-1 text-white lg:pt-10 mb-6 lg:mb-0 flex flex-col items-center lg:items-start">
            <div className="inline-flex items-center justify-center border-2 border-white rounded-full mb-6 lg:mb-8 px-10 lg:px-14 py-4 lg:py-5 w-fit mx-auto lg:mx-0 backdrop-blur-sm">
              <h2 className={`text-white font-bold font-montserrat leading-none text-center tracking-[0px] capitalize ${locale === 'en'
                ? "text-2xl md:text-3xl lg:text-[42px]"
                : "text-[20px] md:text-[28px] lg:text-[38px]"
                }`}>
                {t('title')}
              </h2>
            </div>
            <h3 className="text-[32px] sm:text-4xl lg:text-[42px] xl:text-[48px] font-bold leading-[1.2] lg:leading-[1.1] max-w-[550px] xl:max-w-[620px] mb-6 lg:mb-10 mx-auto lg:mx-0">
              {t('heading')}
            </h3>
            <Link
              href="/speciality"
              className="group flex items-center justify-center lg:justify-start gap-2 rounded-full px-2 py-1 text-white font-bold text-lg transition-colors hover:bg-white/10"
            >
              {t('know_more')} <ChevronRight size={22} className="transition-transform duration-300 group-hover:translate-x-3" />
            </Link>
          </header>

          <div className="relative flex justify-center w-full lg:w-auto">
            <div className="relative w-[380px] h-[340px] sm:w-[420px] sm:h-[380px] xl:w-[524px] xl:h-[480px]">
              <Image src="/images/sections/common/globe.svg" alt="" fill className="object-contain" />
            </div>
          </div>
        </div>

        <footer className="mt-4 lg:mt-[-20px] flex flex-col lg:flex-row items-center justify-between w-full gap-10 lg:gap-0">
          <div className="w-full lg:w-auto flex justify-center lg:block">
            <Link href="/contact" className="bg-white text-[#334155] px-8 py-3.5 rounded-full font-bold flex items-center gap-3 shadow-2xl transition-all hover:scale-105">
              <Phone size={20} fill="#334155" />
              <span>{t('contact_now')}</span>
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-6 xl:gap-[64px] w-full lg:w-auto">
            {highlights.map((label, idx) => {
              const Icon = highlightIcons[idx];
              return (
                <article key={idx} className="flex items-center gap-4 text-white text-center lg:text-left">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/15">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <p className="text-[18px] sm:text-[20px] xl:text-[24px] font-bold leading-tight max-w-[220px]">
                    {label}
                  </p>
                </article>
              );
            })}
          </div>
        </footer>
      </div>
    </section>
  );
}
