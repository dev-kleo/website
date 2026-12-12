import Link from "next/link";
import { pageMetadata } from "../academic-seo";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { articlesPath } from "../site-config";
import { articlePath, blogPosts } from "../writing-data";

export const metadata = pageMetadata(
  articlesPath,
  "Articles | Abhishek Dey",
  "Read articles by Abhishek Dey on AI engineering, evaluating RAG systems, and his experience studying in Russia at South Ural State University in Chelyabinsk.",
);

const articleDate = new Intl.DateTimeFormat("en", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export default function ArticlesPage() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader active="articles" />
      <main className="page-content" id="main-content">
        <header className="writing-hero"><h1>Articles</h1></header>
        <div className="writing-section writing-list">
          {blogPosts.map((post) => (
            <article className="writing-entry" key={post.slug}>
              <div className="writing-entry-meta">
                <span>{post.topic}</span>
                <time dateTime={post.publishedAt}>{articleDate.format(new Date(post.publishedAt))}</time>
              </div>
              <h2><Link href={articlePath(post)}>{post.title}</Link></h2>
              <p>{post.summary}</p>
            </article>
          ))}
        </div>
        <SiteFooter compact />
      </main>
    </div>
  );
}
