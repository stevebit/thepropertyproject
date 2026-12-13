"use client";

import { useEffect, useState } from "react";

export function ShareListing({ title }: { title: string }) {
  const [pageUrl, setPageUrl] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setPageUrl(window.location.href);
  }, []);

  const encodedUrl = encodeURIComponent(pageUrl);
  const encodedTitle = encodeURIComponent(title);

  async function copyLink() {
    if (!pageUrl) return;
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
    } catch {
      window.prompt("Copy this link", pageUrl);
    }
  }

  return (
    <div className="share-row">
      <p className="badge">Share</p>
      <a className="share-link" href={pageUrl ? `mailto:?subject=${encodedTitle}&body=${encodedUrl}` : undefined}>
        Email
      </a>
      <a
        className="share-link"
        href={pageUrl ? `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` : undefined}
        target="_blank"
        rel="noopener noreferrer"
      >
        Facebook
      </a>
      <a
        className="share-link"
        href={pageUrl ? `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}` : undefined}
        target="_blank"
        rel="noopener noreferrer"
      >
        X
      </a>
      <a
        className="share-link"
        href={pageUrl ? `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` : undefined}
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn
      </a>
      <button className="share-link" type="button" onClick={copyLink}>
        {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}
