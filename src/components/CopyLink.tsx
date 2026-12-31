import { useState } from "react";

/** Copies the current page URL. Handy for phone visitors from the video who
    need to open the page on their Mac to actually install the app. */
export default function CopyLink({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked (rare); select-and-copy still works from the address bar.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`text-muted transition-colors hover:text-fg ${className}`}
    >
      {copied ? "Link copied" : "Copy link"}
    </button>
  );
}
