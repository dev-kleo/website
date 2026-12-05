import Link from "next/link";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { identitySchema, pageMetadata, serializeJsonLd } from "../academic-seo";
import { researchPath } from "../publications-data";
import { researcher, researcherBio, researcherSubtitle } from "../researcher";

export const metadata = pageMetadata(
  researcher.canonicalProfileUrl,
  "Abhishek Dey — AI & Computational Economics Researcher | DeyIntelligence",
  "Academic profile of Abhishek Dey, founder and lead researcher at DeyIntelligence, working on RAG evaluation, agentic AI, and computational economics.",
  "profile",
);

export default function ResearcherPage() {
  const { name, alternateNames, topics, profiles } = researcher;

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader active="researcher" />
      <main className="page-content about-content" id="main-content">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(identitySchema(true)) }} />
        <header className="about-hero">
          <p className="eyebrow">{researcher.organization}</p>
          <h1>{name}</h1>
          <p>{researcherSubtitle}</p>
          <p lang="ru">{alternateNames[0]}</p>
        </header>
        <section className="about-section">
          <h2>Academic biography</h2>
          <p>{researcherBio}</p>
        </section>
        <section className="about-section">
          <h2>Research areas</h2>
          <ul>{topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
          <Link className="back-link" href={researchPath}>Explore papers and preprints →</Link>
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
