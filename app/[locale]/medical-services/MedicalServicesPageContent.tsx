"use client";

import Image from "next/image";
import { ArrowRight, Globe, Stethoscope ,Sparkles , Hospital , Users} from "lucide-react";
import { Link } from "@/i18n/routing";
import { SITE_CONFIG } from "@/lib/site.config";

type Locale = "en" | "ru";
const tr = (locale: Locale, labels: Record<string, string>) => labels[locale] || labels.en;

export default function MedicalServicesPageContent({ locale }: { locale: string }) {
  const l = locale as Locale;

  const services = [
    {
      title: { en: "Comprehensive Medical Services", ru: "Полный спектр медицинских услуг" },
      description: {
        en: "MedBridge Global Health connects international patients with top-quality care across cardiology, orthopedics, oncology, neurology, and more.",
        ru: "MedBridge Global Health обеспечивает международных пациентов качественной помощью в кардиологии, ортопедии, онкологии, неврологии и других направлениях.",
      },
      icon: Sparkles,
    },
    {
      title: { en: "Trusted Partner Hospitals", ru: "Надёжные партнёры" },
      description: {
        en: "Partner hospitals are accredited by JCI and NABH to ensure patient safety and international standards.",
        ru: "Партнёрские больницы аккредитованы JCI и NABH для обеспечения безопасности пациентов и международных стандартов.",
      },
      icon: Hospital,
    },
    {
      title: { en: "Personalised Care Pathways", ru: "Персонализированные планы" },
      description: {
        en: "Our coordinators tailor treatment plans, hospital selection, and travel support to your medical needs.",
        ru: "Наши координаторы подбирают планы лечения, выбор больницы и поддержку поездки под ваши потребности.",
      },
      icon: Users,
    },
  ];

  const highlightCards = [
    {
      label: { en: "Cardiology", ru: "Кардиология" },
      description: { en: "Advanced heart care, bypass surgery, and minimally invasive interventions.", ru: "Передовая кардиологическая помощь, шунтирование и малоинвазивные вмешательства." },
    },
    {
      label: { en: "Orthopedics", ru: "Ортопедия" },
      description: { en: "Joint replacements, spinal surgery, and sports injury recovery.", ru: "Замена суставов, позвоночная хирургия и восстановление после травм." },
    },
    {
      label: { en: "Oncology", ru: "Онкология" },
      description: { en: "Comprehensive cancer treatment with precision surgery and chemotherapy support.", ru: "Комплексная онкологическая помощь с точной хирургией и химиотерапией." },
    },
  ];

  const contactCards = [
    {
      title: { en: "Free Consultation", ru: "Бесплатная консультация" },
      description: { en: "Speak with a coordinator about your condition and treatment options.", ru: "Поговорите с координатором о вашей болезни и вариантах лечения." },
      href: "/contact",
    },
    {
      title: { en: "Treatment Estimate", ru: "Оценка стоимости" },
      description: { en: "Receive a clear cost estimate for your planned procedure.", ru: "Получите понятную оценку стоимости вашей запланированной процедуры." },
      href: "/treatment-cost-estimate",
    },
    {
      title: { en: "Visa Assistance", ru: "Помощь с визой" },
      description: { en: "Prepare all travel and medical visa documents without stress.", ru: "Подготовьте все документы для поездки и визы без стресса." },
      href: "/medical-visa-assistance",
    },
  ];

  return (
    <main className="min-h-screen bg-[#FAFAFA] text-[#0F172A]">
      <section className="relative overflow-hidden bg-gradient-to-br from-[var(--color-brand-primary)] to-[var(--color-brand-primary-dark)] text-white">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.45),_transparent_40%)]" />
        <div className="relative max-w-[1200px] mx-auto px-6 py-16 lg:py-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 bg-white/15 text-white text-sm font-bold px-4 py-1.5 rounded-full mb-5 backdrop-blur-sm">
              <Stethoscope className="w-4 h-4" />
              {tr(l, { en: "Medical Services in India", ru: "Медицинские услуги в Индии" })}
            </span>
            <h1 className="font-montserrat font-bold text-4xl lg:text-[56px] leading-tight mb-6">
              {tr(l, { en: "World-Class Treatment Across India’s Top Hospitals", ru: "Мировой уровень лечения в лучших больницах Индии" })}
            </h1>
            <p className="max-w-2xl text-base lg:text-xl text-white/90 leading-relaxed">
              {tr(l, { en: "From complex surgery to rehabilitation, MedBridge Global Health helps international patients navigate medical services, hospital appointments, and complete travel support.", ru: "От сложных операций до реабилитации — MedBridge Global Health помогает международным пациентам ориентироваться в медицинских услугах, записях в больницу и поддержке путешествий." })}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-[var(--color-brand-accent)] font-bold shadow-lg shadow-[#00000020] hover:opacity-95 transition">
                {tr(l, { en: "Get Started", ru: "Начать" })}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/treatment-cost-estimate" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/60 bg-white/10 px-6 py-3 text-white font-semibold hover:bg-white/20 transition">
                {tr(l, { en: "Estimate Treatment Cost", ru: "Оценить стоимость" })}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-6 py-16 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-3">
          {services.map((item, index) => (
            <div key={index} className="rounded-[32px] border border-gray-100 bg-white p-8 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)] flex items-center justify-center mb-5">
                <item.icon className="w-6 h-6" />
              </div>
              <h2 className="font-bold text-xl mb-3 font-montserrat">{tr(l, item.title)}</h2>
              <p className="text-[#334155] text-sm leading-relaxed">{tr(l, item.description)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[var(--color-brand-surface)] py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-flex items-center justify-center rounded-full bg-[var(--color-brand-surface-strong)] px-4 py-1 text-sm font-semibold text-[var(--color-brand-primary-dark)] mb-4">
              {tr(l, { en: "Featured Services", ru: "Популярные услуги" })}
            </span>
            <h2 className="font-montserrat font-bold text-3xl lg:text-4xl leading-tight">
              {tr(l, { en: "Specialist Services for Every Treatment Need", ru: "Специализированные услуги для любого лечения" })}
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {highlightCards.map((card, index) => (
              <div key={index} className="rounded-[28px] bg-white p-8 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-xl mb-3 font-montserrat">{tr(l, card.label)}</h3>
                <p className="text-[#334155] text-sm leading-relaxed">{tr(l, card.description)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-6 py-16 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-3">
          {contactCards.map((card, index) => (
            <Link key={index} href={card.href} className="group rounded-[28px] border border-gray-100 bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-xl font-montserrat">{tr(l, card.title)}</h3>
                <ArrowRight className="w-5 h-5 text-[var(--color-brand-primary)] transition group-hover:translate-x-1" />
              </div>
              <p className="text-[#334155] text-sm leading-relaxed">{tr(l, card.description)}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[var(--color-brand-primary)] py-16 lg:py-24 text-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-[var(--color-brand-surface-strong)] font-bold mb-4">
                {tr(l, { en: "Need help now?", ru: "Нужна помощь сейчас?" })}
              </p>
              <h2 className="font-montserrat font-bold text-3xl lg:text-4xl leading-tight mb-4">
                {tr(l, { en: "Speak to a medical coordinator today", ru: "Поговорите с медицинским координатором сегодня" })}
              </h2>
              <p className="text-[var(--color-brand-surface)] text-sm lg:text-base leading-relaxed max-w-2xl">
                {tr(l, { en: "We arrange hospital appointments, treatment plans, and travel support so you can focus on recovery.", ru: "Мы организуем записи в больницы, планы лечения и поддержку поездки, чтобы вы могли сосредоточиться на восстановлении." })}
              </p>
            </div>
            <div className="rounded-[32px] bg-white p-10 text-[#0F172A] shadow-xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-3xl bg-[var(--color-brand-surface-strong)] flex items-center justify-center text-[var(--color-brand-primary)]">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  {SITE_CONFIG.contact.verified && (
                    <>
                      <p className="text-sm uppercase tracking-[0.24em] text-[var(--color-brand-primary)] font-bold mb-1">{tr(l, { en: "Call us", ru: "Позвоните нам" })}</p>
                      <a href={SITE_CONFIG.contact.phoneHref} className="font-semibold text-xl hover:text-[var(--color-brand-primary-dark)] transition-colors">
                        {SITE_CONFIG.contact.displayPhone}
                      </a>
                    </>
                  )}
                </div>
              </div>
              <p className="text-[#334155] text-sm leading-relaxed mb-8">
                {tr(l, { en: "International patients can contact us for a free medical services consultation.", ru: "Международные пациенты могут связаться с нами для бесплатной консультации по медицинским услугам." })}
              </p>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-[var(--color-brand-accent)] px-6 py-3 text-white font-bold hover:bg-teal-700 transition">
                <ArrowRight className="w-4 h-4" />
                {tr(l, { en: "Contact Us", ru: "Свяжитесь с нами" })}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
