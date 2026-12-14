import type { MetadataRoute } from "next";
import { projects } from "./projects-data";
import { paperPath, publications, publicationsPath } from "./publications-data";
import { researcher, researcherPath } from "./researcher";
import { articlesPath } from "./site-config";
import { articlePath, blogPosts } from "./writing-data";

export const dynamic = "force-static";

// Update these dates when the corresponding page content or metadata changes.
const datedRoutes = [
  ["/", "2026-12-14"],
  ["/research", "2026-12-14"],
  [researcherPath, "2026-12-06"],
  ["/projects", "2026-12-06"],
  ["/openhighlights", "2026-12-06"],
  ["/ozon-price-tracker", "2026-12-06"],
  ["/ru/ozon-price-tracker", "2026-12-14"],
  ["/uniassist", "2026-12-14"],
  ["/save-image-as", "2026-12-06"],
  ["/flappy-bird", "2026-12-06"],
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const undatedRoutes = [
    publicationsPath,
    articlesPath,
    "/reading",
    ...projects.filter((project) => !project.href).map((project) => `/projects/${project.slug}`),
  ];
  const papers = publications.map(({ slug, datePublished, dateOnline }) => ({
    url: `${researcher.domain}${paperPath(slug)}`,
    // This unpublished listing's summary was updated in commit c8f3bdd.
    lastModified: datePublished ?? (slug === "exchange-rate-pass-through-russia" ? "2026-12-06" : dateOnline),
  }));
  const articles = blogPosts.map((post) => ({
    url: `${researcher.domain}${articlePath(post)}`,
    lastModified: new Date(post.updatedAt ?? post.publishedAt),
  }));

  return [
    ...datedRoutes.map(([path, lastModified]) => ({ url: `${researcher.domain}${path}`, lastModified })),
    ...undatedRoutes.map((path) => ({ url: `${researcher.domain}${path}` })),
    ...papers,
    ...articles,
  ];
}
