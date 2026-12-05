import type { MetadataRoute } from "next";
import { projects } from "./projects-data";
import { paperPath, publications, researchPath } from "./publications-data";
import { researcher, researcherPath } from "./researcher";
import { blogPosts } from "./writing-data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", researcherPath, researchPath, ...publications.map(({ slug }) => paperPath(slug)), "/projects", "/about", "/publications", "/reading", "/openhighlights", "/ozon-price-tracker", "/ru/ozon-price-tracker", "/uniassist", "/save-image-as", "/save-image-as/privacy", "/flappy-bird", "/flappy-bird/privacy", "/flappy-bird/privacy/ru", ...projects.filter((project) => !project.href).map((project) => `/projects/${project.slug}`)];
  const articles = blogPosts.map((post) => ({ url: `${researcher.domain}${post.href ?? `/writing/${post.slug}`}`, lastModified: new Date(post.updatedAt ?? post.publishedAt) }));
  return [...staticRoutes.map((route) => ({ url: `${researcher.domain}${route}` })), ...articles];
}
