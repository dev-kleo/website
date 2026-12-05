import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import "./research.css";

export default function ResearchLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader active="research" />
      <main className="page-content" id="main-content">
        {children}
        <SiteFooter compact />
      </main>
    </div>
  );
}
