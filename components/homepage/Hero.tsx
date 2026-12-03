"use client";

import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";

const CalendarIcon = () => (
  <span className="relative h-5 w-5 shrink-0">
    <Image
      src="/images/sections/common/appointment-calendar.svg"
      alt=""
      fill
      sizes="20px"
      className="object-contain brightness-0 invert"
    />
  </span>
);

export default function Hero() {
  const t = useTranslations("Hero");
  const locale = useLocale();
  const headingSizeClass =
    locale === "ru"
      ? "text-[30px] min-[400px]:text-[32px] md:text-[48px] lg:text-[60px]"
      : "text-[30px] min-[400px]:text-[34px] md:text-[52px] lg:text-[66px]";

  return (
    <section
      className="relative flex min-h-[590px] items-start overflow-hidden bg-white pb-24 pt-8 md:min-h-[660px] md:items-center md:pb-32 md:pt-20 lg:min-h-[700px]"
      aria-label="Affordable Medical Treatment in India"
    >
      {/* Background video */}
      <video
        className="absolute inset-0 z-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src="/images/hero bg.mp4" type="video/mp4" />
      </video>
      {/* Readability overlay */}
      <div
        className="absolute inset-0 z-0 bg-white/85 lg:bg-gradient-to-r lg:from-white lg:via-white/85 lg:to-white/35"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-8 px-6 sm:px-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.9fr)] lg:gap-4 lg:px-16">
        <div className="max-w-[760px]">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[2px] w-9 bg-[var(--color-brand-accent)]" aria-hidden="true" />
            <span className="font-montserrat text-base font-bold tracking-[0.01em] text-[var(--color-brand-accent)] md:text-lg">
              {t("brand")}
            </span>
          </div>

          <h1 className={`font-montserrat font-bold leading-[1.08] tracking-[-0.035em] text-[var(--color-brand-neutral)] ${headingSizeClass}`}>
            {t("heading_main")}{" "}
            <span className="text-[var(--color-brand-primary)]">{t("heading_highlight")}</span>
          </h1>

          <p className="mt-6 max-w-[700px] font-montserrat text-[16px] font-medium leading-7 text-slate-600 md:mt-7 md:text-[18px] md:leading-8">
            {t("description")}
          </p>

          <button
            onClick={() => window.dispatchEvent(new CustomEvent("open-consultation-modal"))}
            aria-label="Book a medical consultation with MedBridge Global experts"
            title="Book a medical consultation"
            className="mt-8 inline-flex h-[54px] items-center justify-center gap-3 rounded-lg bg-[var(--color-brand-accent)] px-7 font-montserrat text-[16px] font-bold text-white shadow-sm transition-colors hover:bg-teal-700 active:scale-[0.98] md:mt-9 md:h-[58px] md:px-8"
          >
            <CalendarIcon />
            <span>{t("button")}</span>
          </button>
        </div>

        <div className="relative mx-auto hidden h-[340px] w-full max-w-[420px] lg:block xl:h-[390px] xl:max-w-[470px]">
          <Image
            src="/images/sections/common/globe.svg"
            alt="Patients and healthcare teams connected around the world"
            fill
            sizes="(max-width: 1280px) 35vw, 470px"
            priority
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
}
