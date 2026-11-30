"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Phone, ChevronRight } from "lucide-react";
import { useTranslations, useLocale } from 'next-intl';
import { Link } from "@/i18n/routing";

/**
 * Animated Counter Component - Original Logic Restored
 */
const Counter = ({ end, duration = 3000, shouldStart }: { end: number; duration?: number; shouldStart: boolean }) => {
  const [count, setCount] = useState(end); // Start at end value for SSR

  useEffect(() => {
    if (!shouldStart) return;
    let cancelled = false;
    let animationFrameId: number;

    animationFrameId = window.requestAnimationFrame(() => {
      if (cancelled) return;
      setCount(0);
      let startTime: number | null = null;
      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        if (!cancelled) {
          setCount(Math.floor(progress * end));
          if (progress < 1) {
            animationFrameId = window.requestAnimationFrame(step);
          }
        }
      };
      animationFrameId = window.requestAnimationFrame(step);
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [end, duration, shouldStart]);

  return <span>{count.toLocaleString()}+</span>;
};

export default function BeyondBoundaries() {
  const t = useTranslations('BeyondBoundaries');
  const locale = useLocale();
  const [hasStarted, setHasStarted] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setHasStarted(true);
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { label: t('stat_patients'), value: 10000, suffix: "+" },
    { label: t('stat_countries'), value: 70, suffix: "+" },
    { label: t('stat_hospitals'), value: 10, suffix: "+" },
  ];

  return (
    <section
      ref={sectionRef}
      id="beyond-boundaries"
      // RESPONSIVE FIX: Switched background activation and min-height to md: to fully cover tablet screens
      className="relative w-full bg-white md:bg-[var(--color-brand-primary)] overflow-hidden flex flex-col items-center justify-center py-12 md:py-16 lg:py-0 lg:min-h-[682px]"
    >
      {/* 1. Background Image Layer (Active on Tablet & Desktop) */}
      <div className="absolute inset-0 z-0 pointer-events-none hidden md:block" aria-hidden="true">
        <Image
          src="/images/sections/common/beyond-boundaries-lines.jpg"
          alt="Topographical background lines"
          fill
          className="object-cover opacity-100"
        />
      </div>

      {/* --- MOBILE VIEW ONLY --- */}
      <div
        className="relative z-10 flex h-[682px] w-full max-w-[376px] flex-col items-center overflow-hidden rounded-[40px] px-6 py-[35px] md:hidden"
        style={{ background: 'linear-gradient(180deg, var(--color-brand-primary) 0%, var(--color-brand-primary-dark) 100%)' }}
      >
        {/* Background Lines for Mobile Card */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-100">
          <Image src="/images/sections/common/beyond-boundaries-lines.jpg" alt="" fill className="object-cover" />
        </div>

        {/* Category Header */}
        <p className="mb-4 flex h-[42px] w-full items-center justify-center whitespace-pre-line text-center font-montserrat text-[17px] font-semibold leading-[100%] text-white">
          {t('title').split(' ').join('\n')}
        </p>
        {/* Main Title */}
        <h2 className="mb-[30px] w-full text-center font-montserrat text-[21px] font-bold leading-[1.15] text-white">
          {t('heading')}
        </h2>

        {/* The Globe Asset */}
        <div className="relative mb-[30px] h-[290px] w-full max-w-[343px] shrink-0">
          <Image
            src="/images/sections/common/globe.svg"
            alt="World Medical Network Globe"
            fill
            className="object-contain"
          />
        </div>

        {/* Number Line (Stats) */}
        <div className="flex items-start justify-between w-full mb-[40px]">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-start text-white">
              <p className="text-[24px] font-bold leading-tight font-montserrat">
                <Counter end={stat.value} shouldStart={hasStarted} />
              </p>
              <p className="text-[10px] font-medium opacity-90 leading-tight max-w-[80px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Know More and Contact Button Row */}
        <div className="mt-auto flex w-full items-center justify-center gap-4">
          <button className="group flex items-center gap-1 text-white font-bold text-[16px]">
            {t('know_more')}
            <ChevronRight size={18} className="transition-transform group-hover:translate-x-1" />
          </button>

          <Link href="/contact" className="bg-white text-[#334155] px-[20px] py-[10px] rounded-full font-bold flex items-center gap-2 shadow-xl text-[14px]">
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
            <button className="group flex items-center justify-center lg:justify-start gap-2 text-white font-bold text-lg no-underline mx-auto lg:mx-0">
              {t('know_more')} <ChevronRight size={22} className="transition-transform duration-300 group-hover:translate-x-3" />
            </button>
          </header>

          <div className="relative flex justify-center w-full lg:w-auto">
            <div className="relative w-[380px] h-[340px] sm:w-[420px] sm:h-[380px] xl:w-[524px] xl:h-[480px]">
              <Image src="/images/sections/common/globe.svg" alt="World Medical Network Globe" fill className="object-contain" />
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

          <div className="flex flex-row justify-center lg:justify-start gap-[48px] xl:gap-[112px] w-full lg:w-auto">
            {stats.map((stat, idx) => (
              <article key={idx} className="flex flex-col items-center lg:items-start text-white text-center lg:text-left">
                <p className="text-[36px] sm:text-[42px] xl:text-[48px] font-bold leading-tight">
                  <Counter end={stat.value} shouldStart={hasStarted} />
                </p>
                <p className="text-[13px] sm:text-[14px] font-medium opacity-90 max-w-[155px]">{stat.label}</p>
              </article>
            ))}
          </div>
        </footer>
      </div>
    </section>
  );
}
