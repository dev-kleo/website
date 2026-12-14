import Link from "next/link";
import { pageMetadata, person, schemaContext, structuredData } from "../academic-seo";
import { paperPath, publications, publicationsPath } from "../publications-data";
import { researcher } from "../researcher";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";

const title = "RAG Evaluation and Agentic AI Research | Abhishek Dey";
const description = "Explore Abhishek Dey’s independent research on RAG evaluation, agentic AI oversight in higher education, and computational economics at DeyIntelligence.";

export const metadata = {
  ...pageMetadata("/research", title, description),
  other: structuredData({
    "@context": schemaContext,
    "@type": "CollectionPage",
    url: `${researcher.domain}/research`,
    name: title,
    description,
    author: { ...person, "@type": "Person", name: researcher.name },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: publications.map((paper, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@id": `${researcher.domain}${paperPath(paper.slug)}#article` },
      })),
    },
  }),
};

export default function ResearchPage() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader active="publications" />
      <main className="page-content about-content" id="main-content">
        <article>
          <header className="about-hero"><h1>Research</h1></header>
          <section className="about-section">
            <h2>What does Abhishek Dey research?</h2>
            <p>Abhishek Dey studies how to evaluate retrieval-augmented generation (RAG) systems and oversee agentic AI in higher education. His work examines which metrics, test sets, and failure modes researchers report, and what evidence can justify giving an AI system more autonomy. He also studies computational economics, including exchange rates and food inflation.</p>
            <p><Link href="/uniassist">UniAssist</Link> applies retrieval-augmented generation to university questions from international students. It is currently being tested in Telegram.</p>
          </section>
          <section className="about-section">
            <h2>Where can I read Abhishek Dey’s research?</h2>
            <p>DeyIntelligence’s publications catalog lists Abhishek Dey’s papers, preprints, and working papers. Each paper page gives a study overview or abstract and a BibTeX citation. The pages also link to DOI records, public PDFs, or code when available, so readers can trace the findings back to the source.</p>
            <Link className="back-link" href={publicationsPath}>Browse all publications →</Link>
            <ul>{publications.map((paper) => <li key={paper.slug}><Link href={paperPath(paper.slug)}>{paper.title}</Link></li>)}</ul>
          </section>
        </article>
        <SiteFooter compact />
      </main>
    </div>
  );
}
