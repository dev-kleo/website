import { SiteFooter } from "../../SiteFooter";
import { SiteHeader } from "../../SiteHeader";
import "./paper.css";

export default function PaperLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader active="publications" />
      <main className="page-content" id="main-content">
        {children}
        <SiteFooter compact />
      </main>
    </div>
  );
}
