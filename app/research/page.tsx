import Link from "next/link";
import { pageMetadata } from "../academic-seo";
import { paperPath, publications, researchPath } from "../publications-data";
import { researcher, researcherPath } from "../researcher";

export const metadata = pageMetadata(
  new URL(researchPath, researcher.domain).href,
  "Research & Preprints | DeyIntelligence",
  "Papers and preprints by Abhishek Dey on retrieval-augmented generation, agentic AI in higher education, and computational economics.",
);

export default function ResearchPage() {
  const papers = [...publications].sort((a, b) =>
    (b.datePublished ?? String(b.year)).localeCompare(a.datePublished ?? String(a.year)),
  );

  return (
    <div className="research">
      <header className="research-heading">
        <h1>Research</h1>
        <p>Papers and preprints by <Link href={researcherPath}>{researcher.name}</Link>.</p>
      </header>
      <ol className="research-list">
        {papers.map((paper) => (
          <li key={paper.slug}>
            <article>
              <h2><Link href={paperPath(paper.slug)}>{paper.title}</Link></h2>
              <p className="research-meta">
                {paper.datePublished
                  ? <time dateTime={paper.datePublished}>{paper.datePublished}</time>
                  : paper.year}
                {" · "}{paper.venue ?? paper.status}
                {paper.venue && ` · ${paper.status}`}
              </p>
              <p>{paper.summary}</p>
              {paper.abstract && (
                <details>
                  <summary>Abstract</summary>
                  {paper.abstract.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </details>
              )}
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
