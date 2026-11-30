const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://medbridgeglobalhealth.com";

export const SITE_CONFIG = {
  name: "MedBridge Global Health",
  url: SITE_URL,
  logo: "/images/medbridgeglobalhealth.png",
  contact: {
    displayPhone: "+91 00000 00000",
    telephone: "+910000000000",
    phoneHref: "tel:+910000000000",
    whatsappHref: "https://wa.me/910000000000",
    // The supplied email was invalid. Do not publish an address until confirmed.
    email: null as string | null,
  },
  founder: {
    name: "Mr. Abdul Malik Khan",
    image: "/Picture/Abdul Malik Khan.png",
    experienceYears: 8,
  },
} as const;
