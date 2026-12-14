import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { citationMetadata, pageMetadata, paperSchema, schemaContext, structuredData } from "../../academic-seo";
import { paperPath, publications, publicationsPath, RELATED_LINK_LABELS } from "../../publications-data";
import { researcher, researcherPath } from "../../researcher";
import { CopyBibtex } from "./CopyBibtex";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return publications.map(({ slug }) => ({ slug }));
}

async function getPaper(params: Props["params"]) {
  const { slug } = await params;
  return publications.find((paper) => paper.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const paper = await getPaper(params);
  return {
    ...pageMetadata(
      new URL(paperPath(paper.slug), researcher.domain).href,
      `${paper.title} | ${researcher.organization}`,
      paper.summary,
      "article",
    ),
    other: { ...citationMetadata(paper), ...structuredData({ "@context": schemaContext, ...paperSchema(paper) }) },
  };
}

export default async function PaperPage({ params }: Props) {
  const paper = await getPaper(params);

  return (
    <article className="research">
      <Link className="back-link" href={publicationsPath}>← All publications</Link>
      <header className="research-heading">
        <h1>{paper.title}</h1>
        <p className="research-authors">
          {paper.authors.map((author, index) => (
            <Fragment key={author}>
              {index > 0 && ", "}
              {author === researcher.name ? (
                <><Link href={researcherPath}>{author}</Link> (<span lang="ru">{researcher.alternateNames[0]}</span>)</>
              ) : author}
            </Fragment>
          ))}
        </p>
        <p className="research-meta">
          {paper.datePublished && <><time dateTime={paper.datePublished}>{paper.datePublished}</time>{" · "}</>}
          {paper.venue && <>{paper.venue}{" · "}</>}{paper.status}
          {paper.statusNote && ` · Submitted to ${paper.statusNote}`}
          {paper.dateOnline && !paper.datePublished && ` · Research listing online since ${paper.dateOnline}`}
        </p>
        <div className="research-links">
          {paper.doi && <a className="pub-badge" href={`https://doi.org/${paper.doi}`}>DOI {paper.doi}</a>}
          {paper.pdfUrl && <a href={paper.pdfUrl}>Download PDF</a>}
          {paper.preprintUrl && <a href={paper.preprintUrl}>Read preprint</a>}
          {paper.codeUrl && <a href={paper.codeUrl}>GitHub repository</a>}
          {(Object.keys(RELATED_LINK_LABELS) as (keyof typeof RELATED_LINK_LABELS)[]).map((key) => (
            paper.links[key] && <a key={key} href={paper.links[key]}>{RELATED_LINK_LABELS[key]}</a>
          ))}
        </div>
        {paper.pdfLicense && <p className="research-meta">PDF by {paper.authors.join(", ")} via {paper.venue}, licensed under <a href={paper.pdfLicense}>CC BY 4.0</a>.</p>}
      </header>
      <section>
        <h2>{paper.abstract ? "Abstract" : "Study overview"}</h2>
        {(paper.abstract ?? paper.summary).split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </section>
      <section>
        <h2>Citation</h2>
        <CopyBibtex citation={paper.bibtex} />
      </section>
    </article>
  );
}
