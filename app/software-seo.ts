import { organization, person } from "./academic-seo";
import { getProject, type Project } from "./projects-data";
import { researcher } from "./researcher";

const platforms = {
  "openhighlights": { applicationCategory: "BrowserApplication", operatingSystem: "Chrome" },
  "ozon-price-tracker": { applicationCategory: "BrowserApplication", operatingSystem: "Chrome" },
  "save-image-as": { applicationCategory: "BrowserApplication", operatingSystem: "Chrome" },
  "uniassist": { applicationCategory: "EducationalApplication", softwareRequirements: "Telegram" },
  "flappy-bird": { applicationCategory: "GameApplication", operatingSystem: "Android" },
} satisfies Record<Project["slug"], object>;

export function softwareSchema(slug: Project["slug"]) {
  const project = getProject(slug)!;
  const url = new URL(project.href ?? `/projects/${slug}`, researcher.domain).href;
  return {
    "@type": "SoftwareApplication",
    "@id": `${url}#software`,
    name: project.name,
    description: project.summary,
    url,
    ...platforms[slug],
    author: { ...person, "@type": "Person", name: researcher.name },
    publisher: { ...organization, "@type": "Organization", name: researcher.organization },
    ...(project.links?.live && { installUrl: project.links.live, sameAs: [project.links.live] }),
  };
}
