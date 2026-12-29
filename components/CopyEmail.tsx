"use client";

import { type MouseEvent, useEffect, useRef, useState } from "react";

/** Click to copy. Without JavaScript, or if copying is not allowed, it opens the mail app. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (event: MouseEvent) => {
    if (!navigator.clipboard) return;
    event.preventDefault();
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      location.href = `mailto:${email}`;
    }
  };

  return (
    <a href={`mailto:${email}`} onClick={copy} title="Copy the address">
      <span aria-live="polite">{copied ? "Address copied" : email}</span>
    </a>
  );
}
