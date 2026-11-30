"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { SITE_CONFIG } from "@/lib/site.config";

export default function FounderSection() {
  const t = useTranslations("Leadership");

  const leaders = [
    {
      name: "Abdul Malik Khan",
      title: t("founder_title"),
      image: SITE_CONFIG.founder.image,
      alt: t("founder_photo_alt"),
    },
    {
      name: "Zaid Amir Khan",
      image: "/Picture/Zaid Amir Khan.png",
      alt: "Zaid Amir Khan",
    },
    {
      name: "Shahabaz Ashfaque",
      image: "/Picture/Shahabaz Ashfaque.png",
      alt: "Shahabaz Ashfaque",
    },
    {
      name: "Abdul Rauf",
      image: "/Picture/Abdul Rauf.png",
      alt: "Abdul Rauf",
    },
  ];

  return (
    <section
      id="leadership"
      aria-label={t("title")}
      className="w-full bg-[#FBFCFA] py-16 font-montserrat md:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <header className="mb-9 border-l-[3px] border-[var(--color-brand-accent)] pl-5 md:mb-12">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.14em] text-[var(--color-brand-accent)]">
            MedBridge Global Health
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-brand-neutral)] md:text-4xl lg:text-[42px]">
            {t("title")}
          </h2>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {leaders.map((leader, index) => (
            <article
              key={leader.name}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_28px_rgba(15,23,42,0.045)] transition-shadow duration-300 hover:shadow-[0_14px_36px_rgba(15,23,42,0.09)]"
            >
              <div className="relative aspect-[4/4.5] w-full bg-slate-100">
                <Image
                  src={leader.image}
                  alt={leader.alt}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 300px"
                  className="object-cover object-top"
                  priority={index === 0}
                />
              </div>
              <div className="min-h-[116px] border-t border-slate-100 px-5 py-5">
                <h3 className="text-xl font-bold leading-tight text-[var(--color-brand-neutral)]">
                  {leader.name}
                </h3>
                {leader.title ? (
                  <p className="mt-2 text-sm font-medium leading-relaxed text-slate-600">
                    {leader.title}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
