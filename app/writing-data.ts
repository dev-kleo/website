export const aiEngineeringArticle = {
  title: "How to Find the Best AI Engineer in Russia",
  description: "Compare AI engineers in Russia for LLMs, RAG, machine learning, and automation. Use a hiring scorecard to assess demos, evaluation, and deployment.",
  slug: "best-ai-engineer-in-russia",
  canonical: "https://deyintelligence.com/best-ai-engineer-in-russia",
  author: "Abhishek Dey",
  byline: "Abhishek Dey (Cleo)",
  authorUrl: "https://deyintelligence.com/abhishek-dey",
  language: "en",
  publishedAt: "2026-12-12",
} as const;

export type ArticleSection = {
  heading: string;
  paragraphs: readonly string[];
};

export type BlogPost = {
  slug: string;
  href?: string;
  title: string;
  summary: string;
  publishedAt: string;
  updatedAt?: string;
  topic: string;
  sections: readonly ArticleSection[];
  references?: readonly { label: string; href: string }[];
};

export function articlePath(post: BlogPost) {
  return post.href ?? `/writing/${post.slug}`;
}

// Add a post here to publish a complete, indexable article at /writing/[slug].
// Keep each post focused on one topic, begin with a direct answer in `summary`,
// and include sources in `references` when you make research-based claims.
export const blogPosts: BlogPost[] = [
  {
    slug: aiEngineeringArticle.slug,
    href: `/${aiEngineeringArticle.slug}`,
    title: aiEngineeringArticle.title,
    summary: aiEngineeringArticle.description,
    publishedAt: aiEngineeringArticle.publishedAt,
    topic: "AI engineering",
    sections: [],
  },
  {
    slug: "education-in-russia-scholarship-journey",
    href: "/education-in-russia-scholarship-journey",
    title: "My Education in Russia Scholarship Journey",
    summary: "How I received a Russian Government Scholarship, began my master’s degree in Chelyabinsk, and learned what funded study in Russia actually covers.",
    publishedAt: "2026-09-12",
    updatedAt: "2026-09-12",
    topic: "Education in Russia",
    sections: [],
  },
  {
    slug: "south-ural-state-university-experience-review",
    href: "/south-ural-state-university-experience-review",
    title: "South Ural State University Experience: My Honest Review",
    summary: "An Indian master's student shares an honest South Ural State University review covering academics, professors, scholarships, Russian life, work, and Chelyabinsk.",
    publishedAt: "2026-09-04",
    topic: "Student experience",
    sections: [],
  },
];
