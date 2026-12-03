"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import Image from "next/image";
import { Link, usePathname } from "@/i18n/routing";
import {
  Search,
  Phone,
  Menu,
  X,
  ChevronDown,
  Stethoscope,
  Building2,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslations, useLocale } from "next-intl";
import { doctors } from "@/components/doctors/data";
import { SITE_CONFIG, whatsappHrefFor } from "@/lib/site.config";

type SearchItem = {
  label: string;
  description: string;
  href: string;
  category: "doctor" | "speciality" | "service";
};

export default function Navbar() {
  const t = useTranslations("Navbar");
  const c = useTranslations("Contact");
  const s = useTranslations("ServiceBar");
  const tSpec = useTranslations("Specialities");
  const tDoc = useTranslations("DoctorProfile");
  const locale = useLocale();
  const pathname = usePathname();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSearchPanelOpen, setIsSearchPanelOpen] = useState(false);
  const servicesDropdownRef = useRef<HTMLLIElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const searchPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (servicesDropdownRef.current && !servicesDropdownRef.current.contains(e.target as Node)) {
        setIsServicesOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
      if (searchPanelRef.current && !searchPanelRef.current.contains(e.target as Node)) {
        setIsSearchPanelOpen(false);
      }
    }
    function handleKeydown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        setIsServicesOpen(false);
        setIsSearchOpen(false);
        setIsSearchPanelOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeydown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeydown);
    };
  }, []);

  // Lock background scroll while the mobile drawer is open
  useEffect(() => {
    if (!isMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isMenuOpen]);

  const navLinks = [
    { name: t("home"), href: "/" },
    { name: t("speciality"), href: "/speciality" },
    { name: t("doctors"), href: "/doctors" },
    { name: t("hospitals"), href: "/hospitals" },
    { name: t("contact"), href: "/contact" },
  ];

  const services = useMemo(
    () => [
      { label: s("opinion"), slug: "second-opinion" },
      { label: s("cost"), slug: "treatment-cost-estimate" },
      { label: s("services"), slug: "medical-services" },
      { label: s("visa"), slug: "medical-visa-assistance" },
      { label: s("consult"), slug: "free-consultation" },
    ],
    [s],
  );

  const specialities = useMemo(() => {
    const specLabel = (slug: string): string => {
      const map: Record<string, string> = {
        "cardiological-assistance": tSpec("cardio"),
        orthopedics: tSpec("ortho"),
        "cancer-treatment": tSpec("cancer"),
        neuroscience: tSpec("neuro"),
        gastrosciences: tSpec("gastro"),
        "liver-transplant": tSpec("liver"),
        "lung-transplantation": tSpec("lungs"),
        "obstetrics-and-gynecology": tSpec("gyno"),
      };
      if (map[slug]) return map[slug];
      const inline: Record<string, Record<string, string>> = {
        "plastic-aesthetic-and-reconstructive-surgery": {
          en: "Plastic & Aesthetic Surgery",
          ru: "Пластическая хирургия",
        },
        "gynecology-and-gynecological-oncology": {
          en: "Gynecological Oncology",
          ru: "Онкогинекология",
        },
        "rheumatology-and-immunology": {
          en: "Rheumatology & Immunology",
          ru: "Ревматология и иммунология",
        },
        "peripheral-vascular-and-endovascular-sciences": {
          en: "Vascular Surgery",
          ru: "Сосудистая хирургия",
        },
        ophthalmology: {
          en: "Ophthalmology",
          ru: "Офтальмология",
        },
        "bone-marrow-transplant": {
          en: "Bone Marrow Transplant",
          ru: "Трансплантация костного мозга",
        },
        "endocrinology-and-diabetology": {
          en: "Endocrinology & Diabetology",
          ru: "Эндокринология и диабетология",
        },
        "kidney-transplant": {
          en: "Kidney Transplant",
          ru: "Трансплантация почки",
        },
        "respiratory-medicine-and-sleep-medicine": {
          en: "Respiratory Medicine",
          ru: "Пульмонология",
        },
        "ent-head-and-neck-surgery": {
          en: "ENT & Head-Neck Surgery",
          ru: "ЛОР и хирургия головы/шеи",
        },
      };
      return inline[slug]?.[locale] || slug;
    };

    const slugs = [
      "cardiological-assistance",
      "orthopedics",
      "cancer-treatment",
      "neuroscience",
      "gastrosciences",
      "liver-transplant",
      "lung-transplantation",
      "obstetrics-and-gynecology",
      "plastic-aesthetic-and-reconstructive-surgery",
      "gynecology-and-gynecological-oncology",
      "rheumatology-and-immunology",
      "peripheral-vascular-and-endovascular-sciences",
      "ophthalmology",
      "bone-marrow-transplant",
      "endocrinology-and-diabetology",
      "kidney-transplant",
      "respiratory-medicine-and-sleep-medicine",
      "ent-head-and-neck-surgery",
    ];
    return slugs.map((slug) => ({ label: specLabel(slug), slug }));
  }, [tSpec, locale]);

  const docTranslationKey = (slug: string): string => `doctor_name_${slug.replace(/-/g, "_")}`;
  const docDeptKey = (slug: string): string => `doctor_department_${slug.replace(/-/g, "_")}`;

  const searchItems: SearchItem[] = useMemo(() => {
    const items: SearchItem[] = [];

    doctors.forEach((doc) => {
      const nameKey = docTranslationKey(doc.slug);
      const deptKey = docDeptKey(doc.slug);
      const docName = tDoc.has(nameKey) ? tDoc(nameKey) : doc.name;
      const deptLabel = tDoc.has(deptKey) ? tDoc(deptKey) : doc.department;
      items.push({
        label: docName,
        description: `${deptLabel} — ${doc.hospital}`,
        href: `/doctors/${doc.slug}`,
        category: "doctor",
      });
    });

    specialities.forEach((spec) => {
      items.push({
        label: spec.label,
        description: t("speciality"),
        href: `/speciality/${spec.slug}`,
        category: "speciality",
      });
    });

    services.forEach((svc) => {
      items.push({
        label: svc.label,
        description: t("services"),
        href: `/${svc.slug}`,
        category: "service",
      });
    });

    return items;
  }, [services, specialities, tDoc, t]);

  const filteredResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase().trim();
    return searchItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.description.toLowerCase().includes(q),
    );
  }, [searchQuery, searchItems]);

  const groupedResults = useMemo(() => {
    const groups: { category: SearchItem["category"]; items: SearchItem[] }[] = [];
    const categories: SearchItem["category"][] = ["doctor", "speciality", "service"];
    categories.forEach((cat) => {
      const items = filteredResults.filter((r) => r.category === cat);
      if (items.length > 0) groups.push({ category: cat, items });
    });
    return groups;
  }, [filteredResults]);

  const categoryIcon = {
    doctor: Stethoscope,
    speciality: Building2,
    service: Sparkles,
  };

  const categoryLabel = {
    doctor: t("doctors"),
    speciality: t("speciality"),
    service: t("services"),
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  const linkBase =
    "relative rounded-lg px-2.5 py-2 whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)] xl:px-3";
  const activeLink = "bg-[var(--color-brand-surface-strong)] font-semibold text-[var(--color-brand-primary-dark)]";
  const idleLink = "text-slate-600 hover:text-[var(--color-brand-primary)] hover:bg-[var(--color-brand-surface)]";

  const searchInputClass =
    "w-full h-full font-medium outline-none bg-transparent placeholder:text-[#A0A0A0] text-[#555555] pl-[44px] pr-3 text-[13px] xl:text-[14px]";
  const noResultsTitle =
    locale === "ru" ? "Ничего не найдено" : "No results found";
  const noResultsHint =
    locale === "ru"
      ? "Попробуйте поискать врача, направление или услугу"
      : "Try searching for a doctor, speciality, or service";

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white"
      style={{ boxShadow: "0px 4px 18px 0px rgba(15, 23, 42, 0.04)" }}
    >
      <nav
        className="mx-auto flex w-full items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 md:px-8 xl:px-10 h-[70px] lg:h-[76px] xl:h-[84px]"
        style={{ maxWidth: "1512px" }}
        aria-label="Main Medical Navigation"
      >
        {/* LOGO */}
        <div className="flex-shrink-0">
          <Link
            href="/"
            aria-label="MedBridge Global Health Home"
            className="relative block w-[247px] min-[400px]:w-[267px] sm:w-[291px] lg:w-[233px] xl:w-[268px] 2xl:w-[290px] h-[50px] min-[400px]:h-[54px] sm:h-[58px] lg:h-[56px] xl:h-[64px] 2xl:h-[70px]"
          >
            <Image
              src="/images/medbridgeglobalhealthlogo.png"
              alt="MedBridge Global Health"
              fill
              className="object-contain object-left"
              priority
            />
          </Link>
        </div>

        {/* DESKTOP NAVIGATION — full nav visible from 1024px up */}
        <div className="hidden lg:flex min-w-0 flex-grow items-center justify-between gap-2 xl:gap-4">
          <ul
            className="flex items-center gap-1 xl:gap-1.5 text-[13px] xl:text-[14px] font-medium text-slate-600"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`${linkBase} ${isActive(link.href) ? activeLink : idleLink}`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li ref={servicesDropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                aria-expanded={isServicesOpen}
                aria-haspopup="menu"
                className={`flex items-center gap-1 rounded-lg px-2.5 py-2 whitespace-nowrap transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)] xl:px-3 ${
                  isServicesOpen || isActive("/second-opinion") || isActive("/treatment-cost-estimate") || isActive("/medical-services") || isActive("/medical-visa-assistance")
                    ? activeLink
                    : idleLink
                }`}
              >
                {t("services")}
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${isServicesOpen ? "rotate-180" : ""}`}
                />
              </button>
              {isServicesOpen && (
                <div
                  role="menu"
                  className="absolute top-full left-0 mt-2 w-[240px] bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50"
                >
                  {services.map((service) => {
                    if (service.slug === "free-consultation") {
                      return (
                        <button
                          key={service.slug}
                          role="menuitem"
                          onClick={() => {
                            setIsServicesOpen(false);
                            window.dispatchEvent(new CustomEvent("open-consultation-modal"));
                          }}
                          className="w-full text-left px-4 py-2.5 text-[14px] text-[#555555] hover:text-[var(--color-brand-primary)] hover:bg-gray-50 transition-colors cursor-pointer"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {service.label}
                        </button>
                      );
                    }
                    return (
                      <Link
                        key={service.slug}
                        role="menuitem"
                        href={`/${service.slug}`}
                        onClick={() => setIsServicesOpen(false)}
                        className="block px-4 py-2.5 text-[14px] text-[#555555] hover:text-[var(--color-brand-primary)] hover:bg-gray-50 transition-colors"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {service.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </li>
          </ul>

          {/* RIGHT ACTION ITEMS */}
          <div className="flex items-center gap-2 xl:gap-3 ml-1">
            {/* Inline search — from 1280px up */}
            <div ref={searchRef} className="relative hidden xl:block">
              <div
                role="search"
                className={`relative flex items-center rounded-full border border-slate-200 bg-slate-50 focus-within:border-[var(--color-brand-primary)] h-[42px] xl:h-[46px] w-[150px] 2xl:w-[190px] focus-within:w-[210px] 2xl:focus-within:w-[250px] transition-all duration-300 ${isSearchOpen && searchQuery ? "ring-2 ring-[var(--color-brand-primary)]/20" : ""}`}
              >
                <div className="absolute left-0 top-0 bg-[var(--color-brand-primary)] rounded-l-full flex items-center justify-center text-white h-full w-[44px]">
                  <Search size={17} strokeWidth={2.5} />
                </div>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (e.target.value.trim()) setIsSearchOpen(true);
                  }}
                  onFocus={() => {
                    if (searchQuery.trim()) setIsSearchOpen(true);
                  }}
                  placeholder={t("search_placeholder")}
                  aria-label={t("search_placeholder")}
                  className={searchInputClass}
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                />
              </div>

              {isSearchOpen && searchQuery.trim() && (
                <div className="absolute top-full right-0 mt-2 w-[380px] xl:w-[440px] bg-white rounded-2xl shadow-xl border border-gray-100 py-3 z-50 max-h-[70vh] overflow-y-auto">
                  <SearchResults
                    groupedResults={groupedResults}
                    categoryIcon={categoryIcon}
                    categoryLabel={categoryLabel}
                    noResultsTitle={noResultsTitle}
                    noResultsHint={noResultsHint}
                    onSelect={() => {
                      setIsSearchOpen(false);
                      setSearchQuery("");
                    }}
                  />
                </div>
              )}
            </div>

            {/* Compact search icon button — 1024–1279px (opens search panel) */}
            <div ref={searchPanelRef} className="relative hidden lg:block xl:hidden">
              <button
                type="button"
                onClick={() => setIsSearchPanelOpen((v) => !v)}
                aria-expanded={isSearchPanelOpen}
                aria-label={t("search_placeholder")}
                className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-[var(--color-brand-primary)] transition-colors hover:border-[var(--color-brand-primary)] hover:bg-[var(--color-brand-surface)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
              >
                <Search size={18} strokeWidth={2.5} />
              </button>
              {isSearchPanelOpen && (
                <div className="absolute top-full right-0 mt-2 w-[340px] bg-white rounded-2xl shadow-xl border border-gray-100 p-3 z-50">
                  <div
                    role="search"
                    className="relative flex items-center rounded-full border border-slate-200 bg-slate-50 focus-within:border-[var(--color-brand-primary)] h-[42px]"
                  >
                    <div className="absolute left-0 top-0 bg-[var(--color-brand-primary)] rounded-l-full flex items-center justify-center text-white h-full w-[44px]">
                      <Search size={17} strokeWidth={2.5} />
                    </div>
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t("search_placeholder")}
                      aria-label={t("search_placeholder")}
                      autoFocus
                      className={searchInputClass}
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    />
                  </div>
                  {searchQuery.trim() && (
                    <div className="mt-2 max-h-[50vh] overflow-y-auto">
                      <SearchResults
                        groupedResults={groupedResults}
                        categoryIcon={categoryIcon}
                        categoryLabel={categoryLabel}
                        noResultsTitle={noResultsTitle}
                        noResultsHint={noResultsHint}
                        onSelect={() => {
                          setIsSearchPanelOpen(false);
                          setSearchQuery("");
                        }}
                      />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* REQUEST CALL BACK — opens the consultation form */}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-consultation-modal"))}
              className="flex items-center justify-center gap-1.5 xl:gap-2 rounded-full bg-[var(--color-brand-accent)] hover:bg-teal-700 active:scale-[0.98] text-white shadow-sm flex-shrink-0 cursor-pointer border-none outline-none h-[42px] xl:h-[46px] px-3.5 xl:px-5 text-[13px] xl:text-[14px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-accent)]"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <Phone className="w-4 h-4 xl:w-[18px] xl:h-[18px]" fill="currentColor" stroke="none" />
              <span className="whitespace-nowrap">{t("request_call")}</span>
            </button>

            {/* LANGUAGE SWITCHER */}
            <div className="flex-shrink-0">
              <LanguageSwitcher />
            </div>
          </div>
        </div>

        {/* MOBILE & TABLET INTERFACE ACTIONS (below 1024px) */}
        <div className="lg:hidden flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            className="flex items-center justify-center text-[var(--color-brand-primary)] p-1"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? t("close_menu") : t("open_menu")}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* MOBILE OVERLAY DRAWER (below 1024px) */}
      {isMenuOpen && (
        <>
          <div
            className="fixed inset-x-0 bottom-0 top-[70px] bg-black/20 z-[55] lg:hidden"
            onClick={() => setIsMenuOpen(false)}
          />
          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t("open_menu")}
            className="fixed right-0 bottom-0 top-[70px] z-[60] flex w-[88vw] max-w-[360px] flex-col overflow-y-auto overscroll-contain bg-white p-6 shadow-xl animate-in slide-in-from-right duration-300 lg:hidden"
          >
            {/* Mobile search */}
            <div className="mb-5">
              <div
                role="search"
                className="relative flex items-center rounded-full border border-slate-200 bg-slate-50 focus-within:border-[var(--color-brand-primary)] h-[44px]"
              >
                <div className="absolute left-0 top-0 bg-[var(--color-brand-primary)] rounded-l-full flex items-center justify-center text-white h-full w-[44px]">
                  <Search size={17} strokeWidth={2.5} />
                </div>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("search_placeholder")}
                  aria-label={t("search_placeholder")}
                  className={searchInputClass}
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                />
              </div>
              {searchQuery.trim() && (
                <div className="mt-2 max-h-[38vh] overflow-y-auto rounded-xl border border-gray-100 bg-white shadow-sm">
                  <SearchResults
                    groupedResults={groupedResults}
                    categoryIcon={categoryIcon}
                    categoryLabel={categoryLabel}
                    noResultsTitle={noResultsTitle}
                    noResultsHint={noResultsHint}
                    onSelect={() => {
                      setIsMenuOpen(false);
                      setSearchQuery("");
                    }}
                  />
                </div>
              )}
            </div>

            <ul
              className="flex flex-col gap-4 text-[16px] font-semibold text-[#555555] mb-6"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block py-2.5 border-b border-gray-100 transition-colors hover:text-[var(--color-brand-primary)] ${
                      isActive(link.href) ? "text-[var(--color-brand-primary-dark)]" : ""
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  aria-expanded={isServicesOpen}
                  className="flex items-center justify-between w-full py-2.5 border-b border-gray-100 transition-colors hover:text-[var(--color-brand-primary)] cursor-pointer"
                >
                  {t("services")}
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${isServicesOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isServicesOpen && (
                  <div className="pl-4">
                    {services.map((service) => {
                      if (service.slug === "free-consultation") {
                        return (
                          <button
                            key={service.slug}
                            type="button"
                            onClick={() => {
                              setIsServicesOpen(false);
                              setIsMenuOpen(false);
                              window.dispatchEvent(new CustomEvent("open-consultation-modal"));
                            }}
                            className="block w-full text-left py-2.5 border-b border-gray-50 transition-colors hover:text-[var(--color-brand-primary)] cursor-pointer"
                          >
                            {service.label}
                          </button>
                        );
                      }
                      return (
                        <Link
                          key={service.slug}
                          href={`/${service.slug}`}
                          onClick={() => {
                            setIsServicesOpen(false);
                            setIsMenuOpen(false);
                          }}
                          className="block py-2.5 border-b border-gray-50 transition-colors hover:text-[var(--color-brand-primary)]"
                        >
                          {service.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </li>
            </ul>
            <div className="mt-auto pt-6 space-y-3">
              <div className="flex justify-center pb-1">
                <LanguageSwitcher />
              </div>
              {SITE_CONFIG.contact.verified && (
                <>
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="flex items-center justify-center gap-2 rounded-full border border-[var(--color-brand-border)] bg-[var(--color-brand-surface)] px-4 py-3 text-[var(--color-brand-primary-dark)] font-bold"
                  >
                    <Phone size={17} />
                    <span>
                      {c("call_now")}: {SITE_CONFIG.contact.displayPhone}
                    </span>
                  </a>
                  <a
                    href={whatsappHrefFor(locale)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full border border-[var(--color-brand-border)] px-4 py-3 text-[var(--color-brand-accent)] font-bold"
                  >
                    <MessageCircle size={18} />
                    {c("whatsapp")}
                  </a>
                </>
              )}
              <button
                type="button"
                className="w-full flex items-center justify-center py-3.5 rounded-xl bg-[var(--color-brand-accent)] text-white font-bold gap-3 cursor-pointer border-none"
                onClick={() => {
                  setIsMenuOpen(false);
                  window.dispatchEvent(new CustomEvent("open-consultation-modal"));
                }}
              >
                <Phone size={18} fill="currentColor" stroke="none" />
                {t("request_call")}
              </button>
              <Link
                href="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="w-full flex items-center justify-center py-3.5 rounded-xl bg-[var(--color-brand-primary-dark)] text-white font-bold gap-3 transition-colors hover:bg-[var(--color-brand-primary)]"
              >
                {t("get_consultation")}
              </Link>
            </div>
          </div>
        </>
      )}
    </header>
  );
}

function SearchResults({
  groupedResults,
  categoryIcon,
  categoryLabel,
  noResultsTitle,
  noResultsHint,
  onSelect,
}: {
  groupedResults: { category: SearchItem["category"]; items: SearchItem[] }[];
  categoryIcon: Record<SearchItem["category"], typeof Stethoscope>;
  categoryLabel: Record<SearchItem["category"], string>;
  noResultsTitle: string;
  noResultsHint: string;
  onSelect: () => void;
}) {
  return groupedResults.length > 0 ? (
    <>
      {groupedResults.map((group) => {
        const Icon = categoryIcon[group.category];
        return (
          <div key={group.category}>
            <div className="px-4 py-2 text-[11px] font-bold text-[#A0A0A0] uppercase tracking-wider flex items-center gap-1.5">
              <Icon size={12} />
              {categoryLabel[group.category]}
            </div>
            {group.items.slice(0, 5).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onSelect}
                className="flex items-start gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-[var(--color-brand-primary)]/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon size={14} className="text-[var(--color-brand-primary)]" />
                </div>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-[#0F172A] truncate">{item.label}</p>
                  <p className="text-[12px] text-[#A0A0A0] truncate">{item.description}</p>
                </div>
              </Link>
            ))}
          </div>
        );
      })}
    </>
  ) : (
    <div className="px-4 py-8 text-center">
      <p className="text-[#334155] font-medium">{noResultsTitle}</p>
      <p className="text-[#A0A0A0] text-[13px] mt-1">{noResultsHint}</p>
    </div>
  );
}
