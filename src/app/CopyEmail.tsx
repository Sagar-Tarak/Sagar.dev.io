"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy address");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Copied");
    } catch {
      setLabel("Copy failed, use the link");
    }
    setTimeout(() => setLabel("Copy address"), 2000);
  }

  return (
    <button type="button" onClick={copy} className="link">
      <span aria-live="polite">{label}</span>
    </button>
  );
}
