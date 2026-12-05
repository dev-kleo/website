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

// Add a post here to publish a complete, indexable article at /writing/[slug].
// Keep each post focused on one topic, begin with a direct answer in `summary`,
// and include sources in `references` when you make research-based claims.
export const blogPosts: BlogPost[] = [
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
