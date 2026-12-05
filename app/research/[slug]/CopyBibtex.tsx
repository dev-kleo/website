"use client";

import { useState } from "react";

export function CopyBibtex({ citation }: { citation: string }) {
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(citation);
      setMessage("BibTeX copied.");
    } catch {
      setMessage("Clipboard unavailable. Select and copy the citation below.");
    }
  }

  return (
    <>
      <button type="button" className="pub-link" onClick={copy}>Copy BibTeX</button>
      <span className="research-copy-status" role="status">{message}</span>
      <pre className="research-citation" tabIndex={0}><code>{citation}</code></pre>
    </>
  );
}
