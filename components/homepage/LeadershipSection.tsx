"use client";

import Image from "next/image";
import { Link } from "@/i18n/routing";
import { ArrowRight, Award } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { leaders } from "@/lib/leadership";

/**
 * Leadership — four premium profile cards.
 * Order and details are client-confirmed (see lib/leadership.ts).
 */
export default function LeadershipSection() {
  const t = useTranslations("Leadership");
  const locale = useLocale();

  return (
    <section
      className="relative w-full overflow-hidden bg-gradient-to-br from-[var(--color-brand-primary-dark)] via-[var(--color-brand-primary)] to-[var(--color-brand-accent)] py-12 lg:py-20"
      id="leadership"
      aria-label={t("title")}
    >
      {/* Decorative top stroke */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1511px] h-[1px] z-20"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,1) 50%, rgba(255,255,255,0) 100%)",
          boxShadow: "0 0 8px rgba(255,255,255,0.4)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-col items-center px-5">
        {/* Header: brand label + Leadership */}
        <header className="mb-10 flex flex-col items-center text-center lg:mb-14">
          <p className="mb-4 text-[13px] font-bold uppercase tracking-[0.22em] text-white/85 lg:text-[14px]">
            {t("brand_label")}
          </p>
          <h2
            className={`inline-flex items-center justify-center rounded-full border-2 border-white/80 px-10 py-4 font-montserrat font-bold leading-none text-white lg:px-14 lg:py-5 ${
              locale === "en" ? "text-2xl md:text-3xl lg:text-[42px]" : "text-[22px] md:text-[28px] lg:text-[38px]"
            }`}
          >
            {t("title")}
          </h2>
        </header>

        {/* Cards */}
        <ul className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 xl:grid-cols-4 xl:gap-6">
          {leaders.map((leader, index) => {
            const name = t(`members.${leader.slug}.name`);
            const designation = t(`members.${leader.slug}.designation`);
            const alt = t(`members.${leader.slug}.photo_alt`);

            return (
              <li key={leader.slug} className="list-none">
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] bg-white shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${
                    leader.isFounder ? "ring-2 ring-[#F59E0B]/70" : "ring-1 ring-white/40"
                  }`}
                >
                  {/* Portrait */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-200">
                    <Image
                      src={leader.image}
                      alt={alt}
                      fill
                      sizes="(max-width: 480px) 90vw, (max-width: 640px) 45vw, (max-width: 1280px) 33vw, 300px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      loading={index === 0 ? "eager" : "lazy"}
                    />
                    <span
                      className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[var(--color-brand-primary)] to-[var(--color-brand-accent)]"
                      aria-hidden="true"
                    />
                    {leader.isFounder && (
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-brand-primary-dark)] shadow-md">
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        {t("founder_badge")}
                      </span>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex flex-1 flex-col items-center px-5 pb-6 pt-5 text-center">
                    <h3 className="font-montserrat text-[19px] font-bold leading-tight text-[#0F172A] lg:text-[20px]">
                      {name}
                    </h3>
                    <p className="mt-2 text-[13.5px] font-semibold text-[var(--color-brand-accent)]">
                      {designation}
                    </p>
                    <p className="mt-1.5 text-[13px] font-medium text-slate-500">
                      {t("experience_label", { years: leader.experienceYears })}
                    </p>
                    <Link
                      href={`/team/${leader.slug}`}
                      className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[13.5px] font-semibold text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)] ${
                        leader.isFounder
                          ? "bg-[var(--color-brand-primary-dark)] hover:bg-[var(--color-brand-accent)]"
                          : "bg-[#0F172A] hover:bg-[var(--color-brand-accent)]"
                      }`}
                    >
                      {t("view_profile")}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
