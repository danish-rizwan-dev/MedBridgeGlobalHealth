const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://medbridgeglobalhealth.com";

/**
 * Central contact configuration — the single source of truth for every
 * phone / WhatsApp / email reference on the site.
 *
 * Official number supplied by the client: +91 8421224985
 */
export const SITE_CONFIG = {
  name: "MedBridge Global Health",
  url: SITE_URL,
  logo: "/images/medbridgeglobalhealthlogo.png",
  contact: {
    displayPhone: "+91 8421224985",
    telephone: "+918421224985",
    phoneHref: "tel:+918421224985",
    whatsappHref: "https://wa.me/918421224985",
    verified: true,
    // Email not confirmed yet — the supplied text "infomedbridgeglobalhealth.com"
    // is missing "@". Do not publish until the client confirms it.
    // When confirmed: set email to the address and it will render site-wide.
    email: null as string | null,
  },
  founder: {
    name: "Abdul Malik Khan",
    image: "/images/leadership/abdul-malik-khan.webp",
    experienceYears: 7,
  },
} as const;

/**
 * Localized WhatsApp prefilled messages (URL-encoded on use).
 */
const WHATSAPP_MESSAGES: Record<string, string> = {
  en: "Hello MedBridge Global Health, I would like to enquire about medical treatment in India.",
  ru: "Здравствуйте, MedBridge Global Health! Я хотел(а) бы узнать о возможностях лечения в Индии.",
};

export function whatsappHrefFor(locale: string): string {
  const message = WHATSAPP_MESSAGES[locale] ?? WHATSAPP_MESSAGES.en;
  return `${SITE_CONFIG.contact.whatsappHref}?text=${encodeURIComponent(message)}`;
}
