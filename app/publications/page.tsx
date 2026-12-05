import { preload } from "react-dom";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { paperSchema, schemaContext, structuredData, pageMetadata } from "../academic-seo";
import { publications } from "../publications-data";
import { PublicationsBrowser } from "./PublicationsBrowser";
import "./publications.css";

export const metadata = {
  ...pageMetadata(
    "/publications",
    "Research Publications and Preprints | Abhishek Dey",
    "Browse Abhishek Dey’s papers and preprints on RAG evaluation, agentic AI in higher education, programming knowledge, and exchange rates and inflation in Russia.",
  ),
  other: structuredData({ "@context": schemaContext, "@graph": publications.map(paperSchema) }),
};

export default function PublicationsPage() {
  preload("/fonts/source-serif-4-latin-wght.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return <div className="site-shell"><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader active="publications" />
    <main className="page-content" id="main-content">
      <div className="pub">
        <header className="pub-hero"><h1>Publications</h1><p>Economics, international business, and AI and data science.</p></header>
        <PublicationsBrowser />
      </div>
      <SiteFooter compact />
    </main>
  </div>;
}
