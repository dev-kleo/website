import { organization, pageMetadata, person } from "../../academic-seo";
import { researcher, researcherPath } from "../../researcher";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { SiteFooter } from "../../SiteFooter";
import { SiteHeader } from "../../SiteHeader";
import { profile } from "../../site-config";
import { blogPosts } from "../../writing-data";

type PageProps = { params: Promise<{ slug: string }> };

function getPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

function displayDate(value: string) {
  return new Intl.DateTimeFormat("en", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const path = post.href ?? `/writing/${post.slug}`;
  const metadata = pageMetadata(path, `${post.title} — Dey Intelligence`, post.summary, "article");
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: "article", publishedTime: post.publishedAt, modifiedTime: post.updatedAt },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  if (post.href) redirect(post.href);
  const url = `${profile.siteUrl}/writing/${post.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.summary,
    datePublished: post.publishedAt,
    ...(post.updatedAt ? { dateModified: post.updatedAt } : {}),
    mainEntityOfPage: url,
    author: { ...person, "@type": "Person", name: profile.name, url: researcher.canonicalProfileUrl },
    publisher: { ...organization, "@type": "ResearchOrganization", name: researcher.organization, url: researcher.domain },
  };
  return <div className="site-shell"><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader active="writing & research" />
    <main className="page-content" id="main-content"><article className="writing-article"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /><Link className="back-link" href="/writing">← Writing &amp; research</Link><header><p className="eyebrow">{post.topic}</p><h1>{post.title}</h1><p className="article-summary">{post.summary}</p><p className="article-byline">By <Link href={researcherPath}>{profile.name}</Link> · <time dateTime={post.publishedAt}>{displayDate(post.publishedAt)}</time>{post.updatedAt && <> · Updated <time dateTime={post.updatedAt}>{displayDate(post.updatedAt)}</time></>}</p></header><div className="article-body">{post.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}</div>{post.references && post.references.length > 0 && <section className="article-references"><h2>Sources</h2><ul>{post.references.map((reference) => <li key={reference.href}><a href={reference.href}>{reference.label} <span aria-hidden="true">↗</span></a></li>)}</ul></section>}</article><SiteFooter /></main>
  </div>;
}
