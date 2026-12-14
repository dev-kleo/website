import { researcher } from "./researcher";

// Add papers here. Filter options, counts and JSON-LD are derived from this array.
// Leave unavailable publication facts undefined until they can be verified.
export type Status = "Preprint" | "Under review" | "In preparation" | "Published";
export const RELATED_LINK_LABELS = {
  zenodoVersions: "Zenodo (all versions)",
  zenodoEarlierVersion: "Zenodo (earlier version)",
  studyRegistration: "OSF study registration",
} as const;
export const LINK_LABELS = { ssrn: "SSRN", researchsquare: "Research Square", doi: "DOI", arxiv: "arXiv", paper: "View paper", pdf: "PDF", code: "Code", slides: "Slides", ...RELATED_LINK_LABELS } as const;

export type Publication = {
  slug: string;
  datePublished?: string;
  dateOnline?: string; // first public appearance of the landing page when the manuscript is unpublished
  doi?: string;
  pdfUrl?: string;
  pdfLicense?: string;
  preprintUrl?: string;
  preprintSource?: "ssrn" | "researchsquare" | "arxiv";
  codeUrl?: string;
  summary: string;
  year: number;
  title: string;
  authors: string[];
  venue?: string; // journal, series or repository; leave out for preprints without one
  venueUrl?: string;
  status: Status;
  statusNote?: string; // journal a submission is under review at; shown on the venue line
  applications: string[];
  domains: string[];
  methods: string[];
  abstract?: string; // full public abstract
  bibtex?: string; // enables the Cite button
  links?: Partial<Record<keyof typeof LINK_LABELS, string>>; // only keys with a real URL
};

/* TEMPLATE (not rendered): copy into the array below and fill with real data.
{
  slug: "short-unique-slug",
  year: 2026,
  summary: "",
  title: "",
  authors: ["First Author", "Abhishek Dey"],
  venue: "",
  venueUrl: "",
  status: "Preprint", // Preprint | Under review | In preparation | Published
  applications: [],
  domains: [],
  methods: [],
  datePublished: "", // ISO 8601 date for the public version
  doi: "",
  preprintUrl: "",
  pdfUrl: "",
  codeUrl: "",
  abstract: "",
  bibtex: "",
  links: { ssrn: "", researchsquare: "", doi: "", arxiv: "", paper: "", pdf: "", code: "", slides: "" },
},
*/
const publicationRecords: Publication[] = [
  {
    slug: "stack-overflow-after-chatgpt",
    datePublished: "2026-10-01",
    doi: "10.2139/ssrn.7555720",
    preprintUrl: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7555720",
    summary: "A review of how generative AI changed posting on Stack Overflow after ChatGPT and what the shift means for the upkeep of public programming knowledge.",
    abstract: "Stack Overflow lost roughly 95% of its monthly question volume between November 2022 and December 2025. This is a larger rate and drop than any digital service in the past twenty years, and it occurred while the platform was operating and solvent. In this paper I aggregate what the empirical literature has learned about why, read the 2025–2026 journalism against the peer-reviewed work that stops in early 2024, and argue that we should treat the shock as a case of demand substitution rather than the kind of free-riding problem the digital commons literature was built around. The empirical consensus is clear enough: generative AI drove a large, persistent drop in posting; the drop hit newcomers hardest and routine topics hardest; and what remains on the platform skews toward harder questions and longer code. The arguments that are still open whether we have reached a floor, whether agentic coding tools are a second shock in their own right, and what any of this does to the training data for the next generation of models are the ones worth working on. I compare the six studies on how they identify their effects, work through the Russian-language case because it carries most of the identification weight in the leading paper, and lay out a research agenda for anyone who wants to pick this up. The paper is a review and a position statement, not a new empirical contribution; all numbers I quote come from someone else's work and I say whose.",
    year: 2026,
    title: "Generative AI and the Public Programming Commons: What We Know About Stack Overflow After ChatGPT, 2023–2026",
    authors: [researcher.name],
    venue: "SSRN",
    status: "Preprint",
    applications: ["Digital knowledge commons"],
    domains: ["AI & Data Science"],
    methods: [], // TODO: method not stated in the abstract
    preprintSource: "ssrn",
  },
  {
    slug: "rag-assistants-higher-education",
    datePublished: "2026-10-26",
    doi: "10.5281/zenodo.23659588",
    preprintUrl: "https://zenodo.org/records/23659588",
    pdfUrl: "/publications/rag-assistants-higher-education.pdf",
    links: {
      zenodoVersions: "https://doi.org/10.5281/zenodo.23659256",
      zenodoEarlierVersion: "https://doi.org/10.5281/zenodo.23659257",
      studyRegistration: "https://doi.org/10.17605/osf.io/49w8p",
    },
    pdfLicense: "https://creativecommons.org/licenses/by/4.0/",
    summary: "A systematic review of 59 studies on university RAG assistants, with a checklist for reporting evaluation metrics, test sets, and failure modes.",
    abstract: "Background. Universities are increasingly adopting retrieval-augmented generation (RAG) assistants to answer student questions about admissions, regulations and services, but it is unclear how well the published evaluations support the accuracy these systems claim. Methods. We searched OpenAlex with five documented queries on 18 October 2026 (378 records, 310 after de-duplication), added 11 studies found by web search, screened 321 records and assessed 76 reports. Fifty-nine studies from 17 countries met the criteria. Screening and extraction were done with an AI assistant under the supervision of one author, and the review was registered retrospectively on OSF. Each study was coded on 13 fields and scored against an 11-item reporting checklist. Sixty-seven sought reports could not be retrieved. Results. Fifty-three of the 59 studies date from 2025 or 2026. Twenty-five name a retrieval metric and 23 a faithfulness or hallucination metric. Twenty-four of the 38 studies that report a test-set size use 100 questions or fewer, and 10 test on real user questions. Eighteen use an LLM-based judge, but only 3 report agreement between human raters. No study tests for outdated information, and only 3 report results by language. Reported faithfulness scores range from 0.19 to 0.96 across 12 studies. The median checklist score is 2 of 11 and the highest is 7. Conclusion. Retrieval clearly helps on questions about an institution’s own facts, but the evidence on how well these assistants work is thin and not comparable across studies. We offer the checklist as a minimum reporting standard.",
    year: 2026,
    title: "Evaluating Retrieval-Augmented Generation Assistants for Higher-Education Information Services: A Systematic Review of Metrics, Test Sets and Failure Modes",
    authors: [researcher.name],
    venue: "Zenodo",
    status: "Preprint",
    applications: ["Education & AI"],
    domains: ["AI & Data Science"],
    methods: ["Systematic review"],
  },
  {
    slug: "agent-labels-accountable-deployment",
    datePublished: "2026-10-26",
    doi: "10.21203/rs.3.rs-11020094/v1",
    preprintUrl: "https://www.researchsquare.com/article/rs-11020094/v1",
    pdfUrl: "/publications/agent-labels-accountable-deployment.pdf",
    pdfLicense: "https://creativecommons.org/licenses/by/4.0/",
    summary: "A critical review of evidence for agentic AI in higher education and a framework for deciding how much autonomy to delegate and when human oversight matters.",
    abstract: "Agentic artificial intelligence is entering higher education as systems progress from generating answers to planning and executing actions. This transition creates an ethical problem that aggregate accuracy cannot resolve: institutions may delegate consequential discretion before they possess evidence of durable benefit, fairness, or effective human control. This critical integrative review examines 15 peer-reviewed reviews, one recent preprint retained separately, and selected primary studies to determine what the evidence supports and what remains ethically unjustified. The literature is conceptually unstable, often conflating perceived agency, static generative AI, and systems with goal-directed execution. Evidence is strongest for bounded artifact quality and weakest for durable learning, equity, workload, and institution-level outcomes. Authentic deployments remain mostly short, single-site, and weakly connected to tested oversight arrangements. The article develops the Autonomy-Oversight-Evidence framework, comprising five autonomy levels, five oversight levels, and six stages of evidence maturity. Its normative principle is that delegated autonomy must not exceed either the maturity of the supporting evidence or the strength of accountable human oversight. This principle follows from duties to prevent avoidable harm, preserve learner autonomy, distribute risks fairly, maintain contestability, and keep institutional accountability with responsible persons. The framework converts these duties into reporting requirements, permission boundaries, approval checkpoints, logging, escalation, appeal, and rollback. Agentic AI may improve selected educational processes, but current evidence does not justify broad claims of sustained effectiveness or autonomous use in rights-affecting decisions.",
    year: 2026,
    title: "From Agent Labels to Accountable Deployment: Evidence Maturity and Meaningful Human Oversight for Agentic AI in Higher Education",
    authors: [researcher.name],
    venue: "Research Square",
    status: "Under review",
    statusNote: "Discover Education",
    applications: ["Education & AI"],
    domains: ["AI & Data Science"],
    methods: ["Critical integrative review"],
    preprintSource: "researchsquare",
  },
  {
    slug: "beyond-the-agent-label",
    datePublished: "2026-09-05",
    doi: "10.35542/osf.io/va5pz_v1",
    preprintUrl: "https://osf.io/preprints/edarxiv/va5pz_v1/",
    pdfUrl: "/publications/beyond-the-agent-label.pdf",
    pdfLicense: "https://creativecommons.org/licenses/by/4.0/",
    summary: "A review of evidence maturity, human monitoring, and governance for agentic AI in higher education, with a focus on assessing claims of system autonomy.",
    abstract: "The integration of agentic artificial intelligence (AI) into higher education is advancing more rapidly than the development of an evidence base sufficient to inform its governance. The term 'agentic AI' is applied inconsistently, with systems exhibiting planning, memory, tool use, action revision, or multi-agent coordination often grouped alongside static generative AI interfaces and traditional pedagogical agents. This review critically assesses the current state of knowledge on agentic AI in higher education, focusing on claims lacking adequate empirical support. Fifteen peer-reviewed reviews were systematically compared, with one recent preprint considered separately, and selected primary studies were analyzed to determine whether reported outcomes, deployment practices, and oversight mechanisms align with a strict behavioral definition of agentic AI. The analysis reveals that, although the literature on this topic is expanding rapidly, it remains conceptually fragmented. The strongest evidence concerns artifact-level outcomes, such as feedback accuracy and reductions in hallucination, while evidence for durable learning, equity, workload reduction, and institutional-level outcomes remains limited. Existing deployments of agentic AI are generally brief, restricted to single sites, and frequently lack clear connections to formal oversight structures. Additionally, perceptions of agency are often interpreted as evidence of actual system autonomy, despite limited empirical validation. To address these challenges, this article introduces the Autonomy–Oversight–Evidence (AOE) framework, which delineates five levels of autonomy, five levels of oversight, and six stages of evidence maturity. The framework incorporates a proportionality principle, asserting that system autonomy should not exceed the maturity of the supporting evidence or the strength of accountable human oversight. By translating a fragmented body of research into specific requirements for reporting and governance, the framework seeks to clarify standards for future work. In summary, while agentic AI demonstrates potential to enhance certain educational processes, the current evidence base does not support broad claims regarding sustained educational effectiveness or the safe delegation of institutional autonomy.",
    year: 2026,
    title: "Beyond the Agent Label: Evidence Maturity, Human Monitoring, and Governance of Agentic AI in Higher Education—A Critical Integrative Review",
    authors: [researcher.name],
    venue: "EdArXiv (OSF Preprints)",
    status: "Preprint",
    applications: ["Education & AI"],
    domains: ["AI & Data Science"],
    methods: ["Critical integrative review"],
  },
  {
    slug: "exchange-rate-pass-through-russia",
    dateOnline: "2026", // first public year of this research listing
    // TODO: Add the DOI and preprint URL when a public version is available.
    summary: "An empirical study using monthly macroeconomic data to examine how changes in exchange rates pass through to food prices and contribute to inflation in Russia.",
    year: 2026,
    title: "Exchange-Rate Pass-Through and Food Inflation in Russia: Evidence from Monthly Data", // full title taken from app/writing-data.ts
    authors: [researcher.name],
    status: "Under review",
    statusNote: "Post-Communist Economies",
    applications: ["Macroeconomics & inflation"],
    domains: ["Economics"],
    methods: [], // TODO: method not stated in the abstract
  },
];

export const publicationsPath = "/publications";

export function paperPath(slug: string) {
  return `${publicationsPath}/${slug}`;
}

function paperBibtex(paper: Publication) {
  if (paper.bibtex) return paper.bibtex;
  const entryType = paper.status === "Published" ? "article" : paper.datePublished ? "misc" : "unpublished";
  const title = paper.title.replace(/\b(?:AI|RAG|LLMs?)\b/g, (acronym) => `{${acronym}}`);
  const fields = [
    ["title", title],
    ["author", paper.authors.join(" and ")],
    ["year", String(paper.year)],
    [entryType === "article" ? "journal" : "howpublished", paper.venue],
    ["doi", paper.doi],
    ["url", paper.preprintUrl],
    ["note", entryType === "unpublished" ? `Unpublished manuscript (${paper.status.toLowerCase()})` : undefined],
  ];
  return `@${entryType}{${paper.slug},
${fields.filter(([, value]) => value).map(([field, value]) => `  ${field} = {${value}}`).join(",\n")}
}`;
}

export const publications = publicationRecords.map((paper) => ({
  ...paper,
  bibtex: paperBibtex(paper),
  links: {
    ...(paper.preprintUrl && { [paper.preprintSource ?? "paper"]: paper.preprintUrl }),
    ...(paper.doi && { doi: `https://doi.org/${paper.doi}` }),
    ...(paper.pdfUrl && { pdf: paper.pdfUrl }),
    ...(paper.codeUrl && { code: paper.codeUrl }),
    ...paper.links,
  },
}));
