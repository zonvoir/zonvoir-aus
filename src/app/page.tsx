import { ZonvoirLanding } from "@/components/ZonvoirLanding";
import { FAQ_COLUMNS, SERVICES, SITE_URLS, SOCIAL_LINKS } from "@/data/site-data";
import {
  SITE_DEFAULT_DESCRIPTION,
  SITE_NAME,
  SITE_SHORT_NAME,
  SITE_URL,
} from "@/lib/seo";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_SHORT_NAME,
      description: SITE_DEFAULT_DESCRIPTION,
      inLanguage: "en-AU",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URLS.home,
      logo: `${SITE_URL}/images/zonvoir-logo.png`,
      email: SITE_URLS.emailLabel,
      sameAs: SOCIAL_LINKS.map((s) => s.href),
      address: {
        "@type": "PostalAddress",
        streetAddress: "2 King St, Fortitude Valley",
        addressRegion: "QLD",
        postalCode: "4006",
        addressCountry: "AU",
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: `${SITE_SHORT_NAME} — Web Development Australia`,
      url: SITE_URL,
      image: `${SITE_URL}/images/dashboard-mockup.webp`,
      description: SITE_DEFAULT_DESCRIPTION,
      email: SITE_URLS.emailLabel,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: [
        { "@type": "Country", name: "Australia" },
        { "@type": "City", name: "Sydney" },
        { "@type": "City", name: "Melbourne" },
        { "@type": "City", name: "Brisbane" },
        { "@type": "City", name: "Perth" },
        { "@type": "City", name: "Adelaide" },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "2 King St, Fortitude Valley",
        addressRegion: "QLD",
        postalCode: "4006",
        addressCountry: "AU",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5.0",
        reviewCount: "14",
        bestRating: "5",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Web Design & Development Services",
        itemListElement: SERVICES.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
          },
        })),
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQ_COLUMNS.flat().map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ZonvoirLanding />
    </>
  );
}
