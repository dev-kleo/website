import { faqSchema, pageMetadata, schemaContext, structuredData } from "../academic-seo";
import { ProjectCard } from "../ProjectCard";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { projects } from "../projects-data";
import { softwareSchema } from "../software-seo";

const question = "What software does Abhishek Dey build?";
const answer = "Abhishek Dey builds local-first browser extensions and applied AI tools through DeyIntelligence. OpenHighlights keeps reading notes and PDF annotations on your device, Ozon Price Tracker stores price history locally, and Save Image As PNG converts images in the browser. UniAssist is a Telegram prototype that retrieves verified university information for international students.";

export const metadata = {
  ...pageMetadata(
    "/projects",
    "Local-First Software and AI Projects | DeyIntelligence",
    "Explore Abhishek Dey’s software projects, including local-first Chrome extensions for reading, price tracking, and image conversion, plus a RAG assistant.",
  ),
  other: structuredData({
    "@context": schemaContext,
    "@graph": [...projects.map(({ slug }) => softwareSchema(slug)), faqSchema([[question, answer]])],
  }),
};

export default function ProjectsPage() {
  return (
    <div className="site-shell projects-page">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader active="work" />
      <main className="page-content" id="main-content">
        <section className="projects-hero">
          <p className="eyebrow">Selected products</p>
          <h1>Projects</h1>
          <h2 id="project-overview">{question}</h2>
          <p>{answer}</p>
        </section>
        <section className="project-grid projects-grid-full" aria-labelledby="project-overview">
          {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </section>
        <SiteFooter />
      </main>
    </div>
  );
}
