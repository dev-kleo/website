import { organization, pageMetadata, person, structuredData } from "../../academic-seo";
import { researcher, researcherPath } from "../../researcher";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { WritingArticle } from "../../WritingArticle";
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
  const metadata = pageMetadata(path, `${post.title} — DeyIntelligence`, post.summary, "article");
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
  return {
    ...metadata,
    other: structuredData(schema),
    openGraph: { ...metadata.openGraph, type: "article", publishedTime: post.publishedAt, modifiedTime: post.updatedAt },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  if (post.href) permanentRedirect(post.href);
  const byline = <>
    By <Link href={researcherPath}>{profile.name}</Link> ·{" "}
    <time dateTime={post.publishedAt}>{displayDate(post.publishedAt)}</time>
    {post.updatedAt && <> · Updated <time dateTime={post.updatedAt}>{displayDate(post.updatedAt)}</time></>}
  </>;

  return (
    <WritingArticle title={post.title} byline={byline} topic={post.topic} summary={post.summary} references={post.references}>
      {post.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>
      ))}
    </WritingArticle>
  );
}
