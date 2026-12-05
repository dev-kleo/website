import type { Metadata } from "next";
import { paperPath, type Publication } from "./publications-data";
import { labDescription, researcher } from "./researcher";

export const person = { "@id": `${researcher.canonicalProfileUrl}#person` };
export const organization = { "@id": `${researcher.domain}/#organization` };
export const schemaContext = "https://schema.org";

export function serializeJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function identitySchema(isProfile = false) {
  return {
    "@context": schemaContext,
    "@graph": [
      {
        "@type": "Person",
        ...person,
        name: researcher.name,
        alternateName: researcher.alternateNames,
        url: researcher.domain,
        email: researcher.email,
        jobTitle: researcher.role,
        disambiguatingDescription: "Independent researcher and software developer behind DeyIntelligence",
        knowsAbout: researcher.topics,
        affiliation: organization,
        sameAs: Object.values(researcher.profiles),
      },
      {
        "@type": "Organization",
        ...organization,
        name: researcher.organization,
        email: researcher.email,
        url: researcher.domain,
        description: labDescription,
        founder: person,
      },
      ...(isProfile ? [{
        "@type": "ProfilePage",
        "@id": `${researcher.canonicalProfileUrl}#profilepage`,
        url: researcher.canonicalProfileUrl,
        mainEntity: person,
      }] : []),
    ],
  };
}

export function paperSchema(paper: Publication) {
  const url = new URL(paperPath(paper.slug), researcher.domain).href;
  const doiUrl = paper.doi ? `https://doi.org/${paper.doi}` : undefined;
  const equivalents = [...new Set([doiUrl, paper.preprintUrl].filter(Boolean))];
  const authors = paper.authors.map((name) =>
    ({ "@type": "Person", name, ...(name === researcher.name && person) }),
  );
  return {
    "@type": "ScholarlyArticle",
    "@id": `${url}#article`,
    url,
    headline: paper.title,
    author: authors.length === 1 ? authors[0] : authors,
    publisher: { ...organization, "@type": "Organization", name: researcher.organization },
    abstract: paper.abstract ?? paper.summary,
    datePublished: paper.datePublished,
    ...(doiUrl && {
      identifier: { "@type": "PropertyValue", propertyID: "DOI", value: doiUrl },
    }),
    ...(equivalents.length > 0 && { sameAs: equivalents }),
    ...(paper.pdfLicense && { license: paper.pdfLicense }),
    ...(paper.pdfUrl && {
      encoding: {
        "@type": "MediaObject",
        encodingFormat: "application/pdf",
        contentUrl: new URL(paper.pdfUrl, researcher.domain).href,
      },
    }),
    ...(paper.codeUrl && {
      hasPart: { "@type": "SoftwareSourceCode", codeRepository: paper.codeUrl },
    }),
  };
}

export function pageMetadata(
  url: string,
  title: string,
  description: string,
  type: "website" | "article" | "profile" = "website",
): Metadata {
  url = new URL(url, researcher.domain).href;
  const image = { url: "/og-v2.png", width: 1731, height: 909, alt: "DeyIntelligence" };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type, url, title, description, siteName: researcher.organization, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export function citationMetadata(paper: Publication): NonNullable<Metadata["other"]> {
  const pageUrl = new URL(paperPath(paper.slug), researcher.domain);
  const pdfUrl = paper.pdfUrl ? new URL(paper.pdfUrl, pageUrl) : undefined;
  return {
    citation_title: paper.title,
    citation_author: paper.authors,
    ...(paper.datePublished
      ? { citation_publication_date: paper.datePublished.replaceAll("-", "/") }
      : paper.dateOnline && { citation_online_date: paper.dateOnline.replaceAll("-", "/") }),
    ...(paper.doi && { citation_doi: paper.doi }),
    // Scholar requires an abstract and its PDF to be served from the same directory.
    ...(pdfUrl && new URL(".", pdfUrl).href === new URL(".", pageUrl).href && { citation_pdf_url: pdfUrl.href }),
  };
}

// The static export turns this head metadata into a JSON-LD script.
export function structuredData(data: object): NonNullable<Metadata["other"]> {
  return { "deyintelligence-jsonld": Buffer.from(serializeJsonLd(data)).toString("base64") };
}

export function faqSchema(faqs: ReadonlyArray<readonly [string, string]>) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map(([name, text]) => ({
      "@type": "Question",
      name,
      acceptedAnswer: { "@type": "Answer", text },
    })),
  };
}
