import type { Metadata } from "next";

// Technical SEO foundations (Halm, 4 Aug 2026). Positioning is
// "Event Operations Platform" throughout, never "event management software".
export const SITE = "https://evenx.co.uk";
const OG_IMAGE = `${SITE}/og-image.png`;

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    metadataBase: new URL(SITE),
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: `${SITE}${path}`,
      type: "website",
      images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}

// FAQs and their FAQPage data are in lib/faqs.ts, used only where the questions are shown.

export const SOFTWARE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "EvenX",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "EvenX is the event operations platform for professional event teams. Coordinate vendors, track budgets, manage tasks and team coordination in one place with Eva AI working ahead of your team.",
  url: SITE,
  // No `offers`: the live plans are on /pricing and change under EVE-104/105.
  // A price here must match the visible live terms, so add one only with them.
  featureList: [
    "Task owners, due dates and status",
    "Supplier shortlists and quote requests",
    "Budget tracking and approvals",
    "Guest lists, invitations and public registration",
    "Run of show and speaker scheduling",
    "Oversight across several events",
    "Eva AI planning assistant, with people approving changes",
  ],
  publisher: {
    "@type": "Organization",
    name: "EvenX Ltd",
    url: SITE,
    logo: `${SITE}/logo.png`,
  },
};

export const ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "EvenX",
  legalName: "EvenX Ltd",
  url: SITE,
  logo: `${SITE}/logo.png`,
  // Companies House number, as in the footer.
  identifier: { "@type": "PropertyValue", propertyID: "Companies House", value: "16776145" },
  sameAs: [
    "https://www.linkedin.com/company/evenxuk/",
    "https://www.instagram.com/evenx_official",
    "https://www.tiktok.com/@evenx_official",
    "https://blog.evenx.co.uk/",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    email: "hello@evenx.co.uk",
    contactType: "customer support",
  },
  address: { "@type": "PostalAddress", addressCountry: "GB" },
};

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
