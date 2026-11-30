const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://medbridgeglobalhealth.com";

export const SEO_CONFIG = {
  defaultTitle: "MedBridge Global Health | Affordable Medical Treatment & World-Class Care in India",
  titleTemplate: "%s | MedBridge Global Health",
  description: "MedBridge Global Health helps international patients find affordable medical treatment in India. Connect with top hospitals, expert doctors, and get complete visa & travel support.",
  siteName: "MedBridge Global Health",
  url: SITE_URL,
  canonical: SITE_URL,
  twitterHandle: "@medbridgeglobalhealth",
  ogImage: "/images/sections/hero/doctor.png",
  keywords: [
    "MedBridge Global Health",
    "MedBridge Global",
    "MedBridge Global Health hospital",
    "MedBridge Global Health treatment",
    "Medical Tourism India",
    "Affordable Medical Treatment India",
    "Top Hospitals in India",
    "Surgery in India",
    "Medical Visa India",
    "Healthcare India",
    "Best Doctors India",
    "Medical Assistance India",
  ],
  authors: [{ name: "MedBridge Global Health", url: "https://medbridgeglobalhealth.com" }],
};
