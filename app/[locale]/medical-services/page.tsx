import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import MedicalServicesPageContent from "./MedicalServicesPageContent";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const title = locale === "ru" ? "Медицинские услуги в Индии | MedBridge Global Health"
    : "Medical Services in India | MedBridge Global Health";

  const description = locale === "ru"
    ? "Исследуйте медицинские услуги в Индии с MedBridge Global Health: кардиология, ортопедия, онкология, неврология и полная поддержка пациентов."
    : "Explore medical services in India with MedBridge Global Health: cardiology, orthopedics, oncology, neuroscience, and complete patient support.";

  return {
    title,
    description,
    alternates: { canonical: `https://medbridgeglobalhealth.com/${locale}/medical-services` },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <MedicalServicesPageContent locale={locale} />;
}
