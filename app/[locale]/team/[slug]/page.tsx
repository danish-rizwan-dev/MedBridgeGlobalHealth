import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import { ArrowLeft, Award, Briefcase, ListChecks, UserRound } from "lucide-react";
import { leaders, getLeader } from "@/lib/leadership";
import { Link as I18nLink } from "@/i18n/routing";
import Footer from "@/components/layout/Footer";
import { SITE_CONFIG } from "@/lib/site.config";

const SITE_URL = SITE_CONFIG.url;

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return leaders.map((leader) => ({ slug: leader.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const leader = getLeader(slug);
  if (!leader) return {};

  const messages = (await import(`@/messages/${locale}.json`)).default;
  const member = messages.Leadership?.members?.[slug] ?? {};

  const name = member.name ?? leader.slug;
  const description = `${name} — ${member.designation ?? ""} | MedBridge Global Health`;
  const canonical = `${SITE_URL}/${locale}/team/${leader.slug}`;

  return {
    title: `${name} — ${member.designation ?? "Leadership"}`,
    description,
    alternates: {
      canonical,
      languages: {
        en: `${SITE_URL}/en/team/${leader.slug}`,
        ru: `${SITE_URL}/ru/team/${leader.slug}`,
      },
    },
    openGraph: {
      title: name,
      description,
      url: canonical,
      type: "profile",
      images: [{ url: `${SITE_URL}${leader.image}`, width: 900, height: 900, alt: name }],
    },
  };
}

export default async function TeamMemberPage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const leader = getLeader(slug);
  if (!leader) notFound();

  const t = await getTranslations({ locale, namespace: "Leadership" });
  const tNav = await getTranslations({ locale, namespace: "Navbar" });

  const name = t(`members.${slug}.name` as Parameters<typeof t>[0]);
  const designation = t(`members.${slug}.designation` as Parameters<typeof t>[0]);
  const alt = t(`members.${slug}.photo_alt` as Parameters<typeof t>[0]);
  const biography = (t(`members.${slug}.biography` as Parameters<typeof t>[0]) ?? "")
    .split("\n")
    .filter(Boolean);
  const expertise = (t(`members.${slug}.expertise` as Parameters<typeof t>[0]) ?? "")
    .split("\n")
    .filter(Boolean);
  const responsibilities = (t(`members.${slug}.responsibilities` as Parameters<typeof t>[0]) ?? "")
    .split("\n")
    .filter(Boolean);

  const others = leaders.filter((l) => l.slug !== slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    jobTitle: designation,
    image: `${SITE_URL}${leader.image}`,
    url: `${SITE_URL}/${locale}/team/${leader.slug}`,
    worksFor: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_URL,
    },
  };

  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[var(--color-brand-primary-dark)] via-[var(--color-brand-primary)] to-[var(--color-brand-accent)] py-12 lg:py-20">
        <div className="relative z-10 mx-auto flex w-full max-w-[1180px] flex-col items-center gap-10 px-5 lg:flex-row lg:items-start lg:gap-14">
          {/* Photo */}
          <div
            className={`relative w-[260px] shrink-0 sm:w-[320px] overflow-hidden rounded-[36px] border-[5px] border-white/50 bg-white/10 shadow-2xl ${
              leader.isFounder ? "ring-2 ring-[#F59E0B]/80" : ""
            }`}
          >
            <div className="relative aspect-square w-full">
              <Image
                src={leader.image}
                alt={alt}
                fill
                sizes="(max-width: 640px) 80vw, 340px"
                className="object-cover object-top"
                priority
              />
            </div>
          </div>

          {/* Details */}
          <div className="flex max-w-[640px] flex-col items-center text-center text-white lg:items-start lg:text-left">
            <p className="mb-3 text-[12.5px] font-bold uppercase tracking-[0.22em] text-white/85">
              {t("brand_label")}
            </p>
            <nav aria-label="Breadcrumb" className="mb-4 text-[13px] text-white/80">
              <I18nLink href="/" className="hover:underline">
                {tNav("home")}
              </I18nLink>
              <span aria-hidden="true"> / </span>
              <I18nLink href="/#leadership" className="hover:underline">
                {t("title")}
              </I18nLink>
            </nav>
            {leader.isFounder && (
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[var(--color-brand-primary-dark)] shadow-md">
                <Award className="h-4 w-4" aria-hidden="true" />
                {t("founder_badge")}
              </span>
            )}
            <h1 className="font-montserrat text-[30px] font-bold leading-tight lg:text-[42px]">{name}</h1>
            <p className="mt-3 text-[17px] font-bold text-white/90 lg:text-[20px]">{designation}</p>
            <p className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-4 py-1.5 text-[13.5px] font-bold text-white">
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              {t("experience_full_label", { years: leader.experienceYears })}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto flex w-full max-w-[900px] flex-col gap-12 px-5 py-14 lg:py-20">
        <article>
          <h2 className="mb-5 flex items-center gap-3 font-montserrat text-[24px] font-bold text-[#0F172A] lg:text-[28px]">
            <UserRound className="h-6 w-6 text-[var(--color-brand-primary)]" aria-hidden="true" />
            {t("biography_title")}
          </h2>
          <div className="flex flex-col gap-4 text-[15.5px] leading-relaxed text-slate-600">
            {biography.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </article>

        <article>
          <h2 className="mb-5 flex items-center gap-3 font-montserrat text-[24px] font-bold text-[#0F172A] lg:text-[28px]">
            <ListChecks className="h-6 w-6 text-[var(--color-brand-primary)]" aria-hidden="true" />
            {t("expertise_title")}
          </h2>
          <ul className="flex flex-col gap-3">
            {expertise.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-[15px] font-medium text-slate-700">
                <span className="mt-[9px] h-[5px] w-[5px] shrink-0 rounded-full bg-[var(--color-brand-accent)]" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </article>

        <article>
          <h2 className="mb-5 flex items-center gap-3 font-montserrat text-[24px] font-bold text-[#0F172A] lg:text-[28px]">
            <Briefcase className="h-6 w-6 text-[var(--color-brand-primary)]" aria-hidden="true" />
            {t("responsibilities_title")}
          </h2>
          <ul className="flex flex-col gap-3">
            {responsibilities.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-[15px] font-medium text-slate-700">
                <span className="mt-[9px] h-[5px] w-[5px] shrink-0 rounded-full bg-[var(--color-brand-primary)]" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </article>

        <I18nLink
          href="/#leadership"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--color-brand-border)] bg-[var(--color-brand-surface)] px-6 py-3 text-[14px] font-bold text-[var(--color-brand-primary-dark)] transition-colors hover:bg-[var(--color-brand-surface-strong)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t("back_to_leadership")}
        </I18nLink>
      </section>

      {/* Other members */}
      <section className="mx-auto w-full max-w-[1180px] px-5 pb-16 lg:pb-24">
        <h2 className="mb-8 text-center font-montserrat text-[22px] font-bold text-[#0F172A] lg:text-[26px]">
          {t("other_members_title")}
        </h2>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {others.map((other) => (
            <li key={other.slug} className="list-none">
              <Link
                href={`/${locale}/team/${other.slug}`}
                className="group flex flex-col items-center overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
                  <Image
                    src={other.image}
                    alt={t(`members.${other.slug}.photo_alt` as Parameters<typeof t>[0])}
                    fill
                    sizes="(max-width: 640px) 90vw, 300px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex w-full flex-col items-center px-4 py-4 text-center">
                  <h3 className="text-[16px] font-bold text-[#0F172A]">
                    {t(`members.${other.slug}.name` as Parameters<typeof t>[0])}
                  </h3>
                  <p className="mt-1 text-[12.5px] font-semibold text-[var(--color-brand-accent)]">
                    {t(`members.${other.slug}.designation` as Parameters<typeof t>[0])}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Footer />
    </main>
  );
}
