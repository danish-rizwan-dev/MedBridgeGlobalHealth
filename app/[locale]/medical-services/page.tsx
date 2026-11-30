import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import MedicalServicesPageContent from "./MedicalServicesPageContent";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const title = locale === "ru" ? "Медицинские услуги в Индии | MedBridge Global Health"
    : locale === "uz" ? "Hindistonda tibbiy xizmatlar | MedBridge Global Health"
    : locale === "kk" ? "Үндістандағы медициналық қызметтер | MedBridge Global Health"
    : "Medical Services in India | MedBridge Global Health";

  const description = locale === "ru"
    ? "Исследуйте медицинские услуги в Индии с MedBridge Global Health: кардиология, ортопедия, онкология, неврология и полная поддержка пациентов."
    : locale === "uz"
    ? "MedBridge Global Health bilan Hindistondagi tibbiy xizmatlarni o'rganing: kardiologiya, ortopediya, onkologiya, nevrologiya va to'liq bemor yordami."
    : locale === "kk"
    ? "MedBridge Global Health арқылы Үндістандағы медициналық қызметтерді зерттеңіз: кардиология, ортопедия, онкология, неврология және толық пациент қолдауы."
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
