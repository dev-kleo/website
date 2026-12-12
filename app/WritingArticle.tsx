import type { ReactNode } from "react";
import Link from "next/link";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { articlesPath } from "./site-config";

type WritingArticleProps = {
  title: string;
  byline: ReactNode;
  topic?: string;
  summary?: string;
  children: ReactNode;
  references?: readonly { label: string; href: string }[];
};

export function WritingArticle({ title, byline, topic, summary, children, references }: WritingArticleProps) {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader active="articles" />
      <main className="page-content" id="main-content">
        <article className="writing-article">
          <Link className="back-link" href={articlesPath}>← Articles</Link>
          <header>
            {topic && <p className="eyebrow">{topic}</p>}
            <h1>{title}</h1>
            {summary && <p className="article-summary">{summary}</p>}
            <p className="article-byline">{byline}</p>
          </header>
          <div className="article-body">{children}</div>
          {references && references.length > 0 && (
            <section className="article-references">
              <h2>Sources</h2>
              <ul>
                {references.map(({ href, label }) => (
                  <li key={href}><a href={href}>{label} <span aria-hidden="true">↗</span></a></li>
                ))}
              </ul>
            </section>
          )}
        </article>
        <SiteFooter />
      </main>
    </div>
  );
}
