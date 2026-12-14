import type { Metadata } from "next";
import Link from "next/link";
import { WritingArticle } from "../WritingArticle";
import { organization, pageMetadata, person, structuredData } from "../academic-seo";
import { researcher } from "../researcher";
import { aiEngineeringArticle as article } from "../writing-data";
import "./article.css";

const seo = pageMetadata(article.canonical, article.title, article.description, "article");

export const metadata: Metadata = {
  ...seo,
  authors: [{ name: article.author, url: article.authorUrl }],
  openGraph: {
    ...seo.openGraph,
    type: "article",
    authors: [article.authorUrl],
    publishedTime: article.publishedAt,
  },
  other: structuredData({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    inLanguage: article.language,
    datePublished: article.publishedAt,
    mainEntityOfPage: article.canonical,
    author: { ...person, "@type": "Person", name: article.author, url: article.authorUrl },
    publisher: { ...organization, "@type": "ResearchOrganization", name: researcher.organization, url: researcher.domain },
  }),
};

export default function AiEngineeringArticlePage() {
  return (
    <WritingArticle title={article.title} byline={<Link href={article.authorUrl}>{article.byline}</Link>}>
      <div className="article-introduction">
        <p>The best AI engineer in Russia for your project is the person who can show relevant work, explain how they tested it, and tell you what happens when the system fails. If you’re building an assistant that answers questions from company documents, start with a simple test. Give each candidate a document that answers one question clearly, a second question the document only partly answers, and a third question the document cannot answer. Watch how the system handles each case.</p>
        <p>That test tells you more about a document assistant than a demo built around questions the developer picked. For an image inspection system, a forecasting model, or a workflow automation project, the test will look different. Start with the work the system needs to perform.</p>
      </div>

      <section>
        <h2 id="which-type-of-ai-engineer-do-you-need">Which type of AI engineer do you need?</h2>
        <p>Job titles overlap. Use your project requirements to choose the skills you screen for.</p>
        <div className="article-table" role="region" aria-labelledby="which-type-of-ai-engineer-do-you-need" tabIndex={0}>
          <table>
            <thead>
              <tr>
                <th scope="col">Your project</th>
                <th scope="col">Specialist to look for</th>
                <th scope="col">Evidence to ask for</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Answer questions from internal policies, manuals, or PDFs</td>
                <td>RAG developer or LLM engineer</td>
                <td>A demo with source citations and tests for missing, outdated, and conflicting information</td>
              </tr>
              <tr>
                <td>Automate routine actions across existing software</td>
                <td>AI automation engineer</td>
                <td>A workflow showing tool permissions, approval steps, and recovery after a failed action</td>
              </tr>
              <tr>
                <td>Forecast demand, detect fraud, or classify records</td>
                <td>Machine learning engineer</td>
                <td>A baseline comparison and an evaluation on data held out from training</td>
              </tr>
              <tr>
                <td>Extract text from scans or inspect images</td>
                <td>Computer vision or OCR engineer</td>
                <td>Results on representative images, including low-quality inputs and common failure cases</td>
              </tr>
              <tr>
                <td>Run a model on your own hardware</td>
                <td>AI deployment or MLOps engineer</td>
                <td>Measured latency and memory use on comparable hardware, plus an explanation of what data leaves the system</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>For a pilot, one engineer may cover several of these responsibilities. For a production rollout, agree who owns the application, the data pipeline, and support after launch.</p>
      </section>

      <section>
        <h2 id="use-the-same-scorecard-for-each-candidate">Use the same scorecard for each candidate</h2>
        <p>Score each category from <strong>0 to 2</strong>. Give <strong>0</strong> when the candidate offers only a claim, <strong>1</strong> when they provide partial evidence, and <strong>2</strong> when they can demonstrate the result or explain how you can verify it.</p>
        <div className="article-table" role="region" aria-labelledby="use-the-same-scorecard-for-each-candidate" tabIndex={0}>
          <table>
            <thead>
              <tr>
                <th scope="col">Category</th>
                <th scope="col">What earns 2 points</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Relevant work</td>
                <td>They demonstrate a similar project and explain which parts they built.</td>
              </tr>
              <tr>
                <td>Evaluation</td>
                <td>They show the test inputs, expected outcomes, and how they recorded errors.</td>
              </tr>
              <tr>
                <td>Handling failures</td>
                <td>They demonstrate what happens when the data is missing, outdated, ambiguous, or inaccessible.</td>
              </tr>
              <tr>
                <td>Deployment</td>
                <td>They explain where the system runs, what it costs at the expected workload, and who maintains it.</td>
              </tr>
              <tr>
                <td>Fit for your users</td>
                <td>They test the languages, document formats, and working conditions your users will encounter.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>Use the total to compare candidates who meet your essential requirements. If documents must stay on company infrastructure, assess that requirement first. Check whether documents leave that infrastructure during indexing, inference, or logging.</p>
      </section>

      <section>
        <h2 id="a-practical-test-for-a-russian-language-rag-assistant">A practical test for a Russian-language RAG assistant</h2>
        <p>Retrieval-augmented generation, or <strong>RAG</strong>, combines document search with a language model that uses the retrieved material to answer a question. Searching well and answering accurately are separate skills. A system can find the right policy and still apply the wrong deadline or overlook an exception.</p>
        <p>For a short paid pilot, give the engineer a small, sanitized document set and agree on expected behavior in advance. If the users speak Russian, write the test prompts the way they would ask them at work. Include abbreviations, informal wording, and scanned PDFs if those are part of the workflow.</p>
        <div className="article-table" role="region" aria-labelledby="a-practical-test-for-a-russian-language-rag-assistant" tabIndex={0}>
          <table>
            <thead>
              <tr>
                <th scope="col">Test input</th>
                <th scope="col">What a good result looks like</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>A direct question with an answer in one policy</td>
                <td>The answer is correct and cites the passage that supports it.</td>
              </tr>
              <tr>
                <td>A question with an old and a current deadline in different documents</td>
                <td>The answer identifies the current source, or flags the conflict when the version cannot be established.</td>
              </tr>
              <tr>
                <td>A question about a process missing from the documents</td>
                <td>The assistant states that the available sources do not support an answer and gives a verified contact or route if one exists.</td>
              </tr>
              <tr>
                <td>A Russian question that uses team shorthand</td>
                <td>The assistant retrieves the right material or asks a focused clarifying question.</td>
              </tr>
              <tr>
                <td>A scanned PDF with a hard-to-read table</td>
                <td>The system extracts the relevant value correctly or flags the input for review.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>Keep a few prompts private until the final demo. Check whether the system found the right passage, whether that passage supports the answer, and whether the system withheld an answer when the evidence was insufficient. Scoring those separately helps you distinguish a search problem from a model problem.</p>
      </section>

      <section>
        <h2 id="what-to-check-before-hiring-a-remote-ai-engineer-in-russia">What to check before hiring a remote AI engineer in Russia</h2>
        <p>Agree on working hours, communication language, access to the code repository, and who will maintain the system after handover. For an LLM application, walk through the path a document takes from upload to storage, indexing, model inference, and logging. This gives you a concrete way to evaluate a claim like “runs locally.”</p>
        <p>A pilot brief can fit into one paragraph.</p>
        <blockquote>
          <p>Build a Russian-language assistant that answers questions from a small set of approved internal documents. Show the source passage behind each answer. Flag outdated or conflicting information and state when the documents provide insufficient evidence. Deliver a working demo, a record of the evaluation results, and instructions for running it in our environment.</p>
        </blockquote>
        <p>That brief gives each candidate a common task. You can compare the quality of the answers, the time the system takes, and the work needed to run it after delivery.</p>
      </section>

      <section>
        <h2 id="how-i-approach-ai-engineering-at-dey-intelligence">How I approach AI engineering at Dey Intelligence</h2>
        <p>I’m Abhishek Dey, also known as Cleo. I’m an AI engineer and economics researcher in Chelyabinsk, Russia. Through Dey Intelligence, I build local-first software and research how to evaluate RAG systems. I built <strong>UniAssist</strong>, an early-access Telegram assistant that uses RAG to help international students find university information. A question about a deadline can look straightforward until the answer depends on the student’s program, the academic year, or which version of a policy applies. That is the kind of case I would include in an evaluation before relying on an assistant for student guidance. <a href="https://deyintelligence.com/uniassist">UniAssist project</a> · <a href="https://deyintelligence.com/abhishek-dey">About Abhishek Dey</a></p>
        <p>In my systematic review preprint on higher-education RAG assistants, only 10 of the 59 included studies tested on real user questions, only three reported results by language, and none tested for outdated information. These findings are specific to the studies reviewed. For a similar assistant, I would ask a candidate to test real questions, score Russian and English separately when both matter, and include at least one case involving an outdated source. <a href="https://doi.org/10.5281/zenodo.23659588">Read the RAG evaluation preprint</a> · <Link href="/publications/rag-assistants-higher-education">Publication details and PDF</Link></p>
      </section>

      <section>
        <h2 id="frequently-asked-questions">Frequently asked questions</h2>
        <h3 id="what-is-the-difference-between-an-ai-engineer-and-an-ml-engineer">What is the difference between an AI engineer and an ML engineer?</h3>
        <p>An AI engineer often builds applications around existing models, such as document assistants, LLM integrations, and automation systems. A machine learning engineer often works on data pipelines, training, model evaluation, and deployment. The roles overlap. Use the job’s expected deliverables and the person’s past work to decide which background fits.</p>
        <h3 id="should-i-hire-an-llm-engineer-or-a-rag-developer">Should I hire an LLM engineer or a RAG developer?</h3>
        <p>Look for a RAG developer if users need answers supported by a specific collection of documents. Look for broader LLM engineering experience if the application also needs tool use, model serving, or multistep workflows. When one person covers both, ask them to demonstrate retrieval quality and application behavior separately.</p>
        <h3 id="how-can-i-assess-an-ai-engineer-whose-client-work-is-confidential">How can I assess an AI engineer whose client work is confidential?</h3>
        <p>Use a small paid pilot with synthetic or sanitized data. Ask for the working demo, expected and actual outputs, examples of failures, and a short handover document. This gives you work you can verify without asking the engineer to disclose another client’s information.</p>
      </section>
    </WritingArticle>
  );
}
