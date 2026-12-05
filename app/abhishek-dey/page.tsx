import Link from "next/link";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { identitySchema, pageMetadata, structuredData } from "../academic-seo";
import { publicationsPath } from "../publications-data";
import { researcher, researcherBackground, researcherBio, researcherSubtitle } from "../researcher";

export const metadata = { ...pageMetadata(
  researcher.canonicalProfileUrl,
  "Abhishek Dey — AI & Computational Economics Researcher | DeyIntelligence",
  "Read Abhishek Dey’s biography, research interests in RAG evaluation and agentic AI, and work on local-first software and browser extensions at DeyIntelligence.",
  "profile",
), other: structuredData(identitySchema(true)) };

export default function ResearcherPage() {
  const { name, alternateNames, topics, profiles } = researcher;

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader active="researcher" />
      <main className="page-content about-content" id="main-content">
        <header className="about-hero">
          <p className="eyebrow">{researcher.organization}</p>
          <h1>{name}</h1>
          <p>{researcherSubtitle}</p>
          <p lang="ru">{alternateNames[0]}</p>
        </header>
        <section className="about-section">
          <h2>Academic biography</h2>
          <p>{researcherBio}</p>
          <p>{researcherBackground}</p>
        </section>
        <section className="about-section">
          <h2>Research areas</h2>
          <ul>{[...topics, "Computational Economics", "Higher Education Technology"].map((topic) => <li key={topic}>{topic}</li>)}</ul>
          <Link className="back-link" href={publicationsPath}>Explore papers and preprints →</Link>
        </section>
        <section className="about-section">
          <h2>Researcher profiles</h2>
          <div className="contact-links">
            <a href={profiles.orcid}>ORCID</a>
            <a href={profiles.scholar}>Google Scholar</a>
            <a href={profiles.osf}>OSF</a>
            <a href={profiles.github}>GitHub</a>
          </div>
        </section>
        <SiteFooter compact />
      </main>
    </div>
  );
}
