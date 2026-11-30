const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://medbridgeglobalhealth.com";

export const SITE_CONFIG = {
  name: "MedBridge Global Health",
  url: SITE_URL,
  logo: "/images/medbridgeglobalhealth_logo.png",
  contact: {
    displayPhone: "+91 8421224985",
    telephone: "+918421224985",
    phoneHref: "tel:+918421224985",
    whatsappHref: "https://wa.me/918421224985",
    // The supplied email was invalid. Do not publish an address until confirmed.
    email: null as string | null,
  },
  founder: {
    name: "Mr. Abdul Malik Khan",
    image: "/Picture/Abdul Malik Khan.png",
    experienceYears: 8,
  },
} as const;
