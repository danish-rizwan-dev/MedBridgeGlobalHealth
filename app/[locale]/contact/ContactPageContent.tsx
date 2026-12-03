"use client";

import { useState } from "react";
import Image from "next/image";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { SITE_CONFIG, whatsappHrefFor } from "@/lib/site.config";

export default function ContactPageContent({ locale }: { locale: string }) {
  const t = useTranslations("Navbar");
  const c = useTranslations("Contact");
  const p = useTranslations("ContactPage");
  const o = useTranslations("OurOffices");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const offices = [
    {
      city: o("uzbekistan"),
      address: o("tashkent_addr"),
      qr: "/images/sections/our-offices/qr-toshkent.svg",
    },
    {
      city: o("kazakhstan"),
      address: o("shymkent_addr"),
      qr: "/images/sections/our-offices/qr-qozogiston.png",
    },
  ];

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: p("metadata_title"),
    url: `${SITE_CONFIG.url}/${locale}/contact`,
    description: p("metadata_description"),
    mainEntity: {
      "@type": "MedicalOrganization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      telephone: SITE_CONFIG.contact.telephone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "New Delhi",
        addressCountry: "IN",
      },
    },
  };

  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[var(--color-brand-primary-dark)] via-[var(--color-brand-primary)] to-[var(--color-brand-accent)] text-white py-20 lg:py-28 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,#fff_0%,transparent_70%)]" />
        </div>
        <div className="relative z-10 max-w-[800px] mx-auto">
          <h1 className="text-3xl lg:text-[52px] font-bold font-montserrat leading-tight mb-4">
            {p("hero_title")}
          </h1>
          <p className="text-lg lg:text-xl opacity-90 max-w-[600px] mx-auto font-medium">
            {p("hero_subtitle")}
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="max-w-[1100px] mx-auto px-6 -mt-12 relative z-20">
        <div className={`grid grid-cols-1 gap-6 ${SITE_CONFIG.contact.verified ? "md:grid-cols-3" : "md:mx-auto md:max-w-[420px]"}`}>
          {SITE_CONFIG.contact.verified && (
          <a
            href={whatsappHrefFor(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center text-center bg-white rounded-[24px] p-8 shadow-lg border border-[var(--color-brand-border)] hover:shadow-xl transition-shadow"
          >
            <div className="w-14 h-14 rounded-full bg-[var(--color-brand-surface)] flex items-center justify-center mb-4">
              <MessageCircle className="w-6 h-6 text-[var(--color-brand-accent)]" />
            </div>
            <h2 className="text-[#0F172A] font-bold text-lg mb-2">{c("whatsapp")}</h2>
            <span className="text-[var(--color-brand-primary-dark)] font-medium hover:underline">
              {p("whatsapp_description")}
            </span>
          </a>
          )}

          {SITE_CONFIG.contact.verified && (
          <div className="flex flex-col items-center text-center bg-white rounded-[24px] p-8 shadow-lg border border-[var(--color-brand-border)] hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 rounded-full bg-[var(--color-brand-surface)] flex items-center justify-center mb-4">
              <Phone className="w-6 h-6 text-[var(--color-brand-primary)]" />
            </div>
            <h2 className="text-[#0F172A] font-bold text-lg mb-2">{c("phone")}</h2>
            <a href={SITE_CONFIG.contact.phoneHref} className="text-[var(--color-brand-primary-dark)] font-medium hover:underline">
              {SITE_CONFIG.contact.displayPhone}
            </a>
          </div>
          )}

          <div className="flex flex-col items-center text-center bg-white rounded-[24px] p-8 shadow-lg border border-[var(--color-brand-border)] hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 rounded-full bg-[var(--color-brand-surface)] flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-[var(--color-brand-primary)]" />
            </div>
            <h2 className="text-[#0F172A] font-bold text-lg mb-2">{p("head_office")}</h2>
            <p className="text-[#334155] font-medium">{p("head_office_address")}</p>
          </div>
        </div>
      </section>

      {/* Offices & Form */}
      <section className="max-w-[1100px] mx-auto px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left - Office Locations */}
          <div>
            <h2 className="text-[#334155] font-bold text-2xl lg:text-3xl font-montserrat mb-8">
              {o("title")}
            </h2>

            <div className="space-y-8">
              {offices.map((office) => (
                <div
                  key={office.city}
                  className="bg-[var(--color-brand-page)] rounded-[24px] p-6 lg:p-8 border border-[var(--color-brand-border)]"
                >
                  <h3 className="text-[var(--color-brand-primary-dark)] font-bold text-xl lg:text-2xl mb-4">
                    {office.city}
                  </h3>

                  <div className="flex gap-4">
                    <div className="relative w-[100px] h-[100px] shrink-0 bg-white rounded-[10px] p-2 shadow-sm border border-gray-100">
                      <Image
                        src={office.qr}
                        alt={p("qr_alt", { city: office.city })}
                        fill
                        className="object-contain p-1"
                      />
                    </div>

                    <div className="flex flex-col gap-3 min-w-0">
                      {SITE_CONFIG.contact.verified && (
                        <div className="flex items-start gap-2">
                          <Phone className="w-4 h-4 text-[var(--color-brand-primary)] mt-1 shrink-0" />
                          <a
                            href={SITE_CONFIG.contact.phoneHref}
                            className="text-[#334155] font-medium hover:text-[var(--color-brand-primary-dark)] transition-colors break-words"
                          >
                            {SITE_CONFIG.contact.displayPhone}
                          </a>
                        </div>
                      )}
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-[var(--color-brand-primary)] mt-1 shrink-0" />
                        <p className="text-[#334155] font-medium">{office.address}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-[var(--color-brand-page)] rounded-[24px] p-6 lg:p-8 border border-[var(--color-brand-border)]">
              <h3 className="text-[#0F172A] font-bold text-lg mb-3">{p("working_hours")}</h3>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[var(--color-brand-primary)] mt-1 shrink-0" />
                <p className="text-[#334155] font-medium">{p("working_hours_value")}</p>
              </div>
            </div>
          </div>

          {/* Right - Contact Form */}
          <div>
            <h2 className="text-[#334155] font-bold text-2xl lg:text-3xl font-montserrat mb-4">
              {p("form_title")}
            </h2>
            <p className="text-[#334155] font-medium mb-8">{p("form_subtitle")}</p>

            {submitted ? (
              <div className="bg-green-50 rounded-[24px] p-10 text-center border border-green-100" role="status">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-[#0F172A] font-bold text-xl mb-2">{p("success_title")}</h3>
                <p className="text-[#334155] font-medium">{p("success_text")}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-[#334155] font-semibold text-sm mb-1.5">
                    {p("full_name")}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-full border border-gray-200 bg-[#F9FAFB] text-[#334155] font-medium outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all"
                    placeholder={p("full_name_placeholder")}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-[#334155] font-semibold text-sm mb-1.5">
                    {p("email_address")}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-full border border-gray-200 bg-[#F9FAFB] text-[#334155] font-medium outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all"
                    placeholder={p("email_placeholder")}
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-[#334155] font-semibold text-sm mb-1.5">
                    {c("phone")}
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-full border border-gray-200 bg-[#F9FAFB] text-[#334155] font-medium outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all"
                    placeholder={p("phone_placeholder")}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-[#334155] font-semibold text-sm mb-1.5">
                    {p("message")}
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-[20px] border border-gray-200 bg-[#F9FAFB] text-[#334155] font-medium outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all resize-none"
                    placeholder={p("message_placeholder")}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  aria-busy={loading}
                  className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-teal-700 text-white font-bold rounded-full hover:bg-teal-700 transition-all active:scale-[0.98] disabled:opacity-70 cursor-pointer border-none"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" aria-label={p("sending")} />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      {p("send_message")}
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-[var(--color-brand-primary-dark)] to-[#0D9488] text-white py-16 px-6 text-center">
        <h2 className="text-2xl lg:text-3xl font-bold font-montserrat mb-4">
          {p("immediate_title")}
        </h2>
        <p className="text-lg opacity-90 max-w-[600px] mx-auto mb-8 font-medium">
          {p("immediate_text")}
        </p>
        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
          {SITE_CONFIG.contact.verified && (
            <>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[var(--color-brand-accent)] font-bold rounded-full hover:bg-gray-100 transition-all"
              >
                <Phone className="w-5 h-5" />
                {SITE_CONFIG.contact.displayPhone}
              </a>
              <a
                href={whatsappHrefFor(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white/10 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                {c("whatsapp")}
              </a>
            </>
          )}
          <button
            onClick={() => window.dispatchEvent(new CustomEvent("open-consultation-modal"))}
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white/10 transition-all cursor-pointer"
          >
            {t("request_call")}
          </button>
        </div>
      </section>
    </main>
  );
}
