"use client";

import { useState } from "react";

/** Button that copies a colour value and confirms for a moment. */
export default function CopyHex({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      /* Clipboard can be blocked; the value is still visible to select by hand. */
    }
  }

  return (
    <button type="button" className="copy-hex" onClick={copy} aria-label={`Copy ${value}`}>
      {copied ? "Copied" : value}
    </button>
  );
}
