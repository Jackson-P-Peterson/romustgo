import { DONATE_URL, OG_IMAGE_PATH, OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH, SITE_URL } from "@/lib/constants";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Ro Must Go",
      description:
        "Opposition research demanding Ro Khanna resign from California's 17th Congressional District (CA-17).",
      inLanguage: "en-US",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Americans for Opportunity",
      url: DONATE_URL.replace("/donate", ""),
      logo: `${SITE_URL}${OG_IMAGE_PATH}`,
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: "Ro Must Go | Demand Ro Khanna Resign from CA-17",
      description:
        "Ro Khanna built a $27 million fortune trading nuclear weapons, fossil fuels, and defense contractors while publicly crusading against them.",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: {
        "@type": "Person",
        name: "Ro Khanna",
        jobTitle: "U.S. Representative",
        worksFor: {
          "@type": "Organization",
          name: "United States House of Representatives",
        },
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE_URL}${OG_IMAGE_PATH}`,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
        caption: "Ro Khanna on CNBC — Congressional Stock Trading: Should Rules Be Stricter?",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "What is RoMustGo.com?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "RoMustGo.com is an opposition research site calling for U.S. Representative Ro Khanna to resign or face a primary challenge in CA-17, based on congressional financial disclosures, Periodic Transaction Reports, and public records.",
          },
        },
        {
          "@type": "Question",
          name: "Why is Ro Khanna being asked to resign?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The site documents alleged hypocrisy including $55.7 million in household stock trades in 2025, post-pledge purchases of defense and fossil fuel stocks, campaign ethics scandals, and contradictions between public rhetoric and disclosed financial activity.",
          },
        },
      ],
    },
  ],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
