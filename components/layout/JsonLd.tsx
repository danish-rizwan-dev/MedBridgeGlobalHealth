
import {useTranslations, useLocale} from 'next-intl';
import { SITE_CONFIG } from "@/lib/site.config";

const SITE_URL = SITE_CONFIG.url;

export default function JsonLd() {
  const t = useTranslations();
  const locale = useLocale();

  const title = t('Metadata.title');
  const description = t('Metadata.description');

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      // ── 1. WebSite ──────────────────
      {
        "@type": "WebSite",
        "@id": `https://medbridgeglobalhealth.com/${locale}/#website`,
        "name": title,
        "alternateName": ["MedBridge Global", "MedBridge Global Health", "MedBridgeGlobal"],
        "url": `https://medbridgeglobalhealth.com/${locale}`,
        "description": description,
        "inLanguage": locale === 'en' ? 'en-US' : 'ru-RU',
      },

      // ── 2. MedicalOrganization ─────────────────
      {
        "@type": "MedicalOrganization",
        "@id": `${SITE_URL}/${locale}/#organization`,
        "name": title,
        "alternateName": ["MedBridge Global", "MedBridge Global Health"],
        "legalName": "MedBridge Global Health",
        "url": `${SITE_URL}/${locale}`,
        "logo": {
          "@type": "ImageObject",
          "url": `${SITE_URL}${SITE_CONFIG.logo}`,
          "width": 1600,
          "height": 409,
          "caption": SITE_CONFIG.name
        },
        "image": `${SITE_URL}/images/sections/hero/doctor.png`,
        "description": description,
        ...(SITE_CONFIG.contact.verified ? { "telephone": SITE_CONFIG.contact.telephone } : {}),
        "founder": {
          "@type": "Person",
          "name": SITE_CONFIG.founder.name,
          "jobTitle": t('Leadership.members.abdul-malik-khan.designation'),
          "description": t('Leadership.members.abdul-malik-khan.biography'),
          "image": `${SITE_URL}${encodeURI(SITE_CONFIG.founder.image)}`
        },
        "medicalSpecialty": [
          t('Footer.links.cardiac'), 
          t('Footer.links.cancer'), 
          t('Footer.links.neuro'), 
          t('Footer.links.ortho'),
          t('Footer.links.renal'),
          t('Footer.links.liver'),
          t('Footer.links.lung')
        ],
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "New Delhi",
          "addressCountry": "IN"
        },
        "contactPoint": SITE_CONFIG.contact.verified
          ? [
              {
                "@type": "ContactPoint",
                "contactType": "customer service",
                "telephone": SITE_CONFIG.contact.telephone,
                "url": SITE_CONFIG.contact.whatsappHref,
                "areaServed": ["IN", "US", "GB", "AE", "SA", "NG", "KE", "UZ", "RU"],
                "availableLanguage": ["English", "Russian"]
              }
            ]
          : [],
        "sameAs": [
          "https://facebook.com/medbridgeglobalhealth",
          "https://twitter.com/medbridgeglobalhealth",
          "https://instagram.com/medbridgeglobalhealth",
          "https://linkedin.com/company/medbridgeglobalhealth"
        ]
      },

      // ── 3. WebPage ─────────────────────────────────────────────────
      {
        "@type": "WebPage",
        "@id": `https://medbridgeglobalhealth.com/${locale}/#webpage`,
        "url": `https://medbridgeglobalhealth.com/${locale}`,
        "name": title,
        "isPartOf": { "@id": `https://medbridgeglobalhealth.com/${locale}/#website` },
        "about": { "@id": `https://medbridgeglobalhealth.com/${locale}/#organization` },
        "description": description,
        "inLanguage": locale === 'en' ? 'en-US' : 'ru-RU'
      },

      // ── 4. BreadcrumbList ──────────────────────────────────────────
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": t('Navbar.home'),
            "item": `${SITE_URL}/${locale}`
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": t('Navbar.speciality'),
            "item": `${SITE_URL}/${locale}/speciality`
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": t('Navbar.contact'),
            "item": `${SITE_URL}/${locale}/contact`
          }
        ]
      },

      // ── 5. FAQPage ─────────────────────────────────────────────────
      {
        "@type": "FAQPage",
        "@id": `https://medbridgeglobalhealth.com/${locale}/#faq`,
        "mainEntity": [
          {
            "@type": "Question",
            "name": t('FAQ.q1'),
            "acceptedAnswer": {
              "@type": "Answer",
              "text": t('FAQ.a1')
            }
          },
          {
            "@type": "Question",
            "name": t('FAQ.q2'),
            "acceptedAnswer": {
              "@type": "Answer",
              "text": t('FAQ.a2')
            }
          },
          {
            "@type": "Question",
            "name": t('FAQ.q3'),
            "acceptedAnswer": {
              "@type": "Answer",
              "text": t('FAQ.a3')
            }
          },
          {
            "@type": "Question",
            "name": t('FAQ.q4'),
            "acceptedAnswer": {
              "@type": "Answer",
              "text": t('FAQ.a4')
            }
          },
          {
            "@type": "Question",
            "name": t('FAQ.q5'),
            "acceptedAnswer": {
              "@type": "Answer",
              "text": t('FAQ.a5')
            }
          }
        ]
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
