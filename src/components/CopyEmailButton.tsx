"use client";

import { useEffect, useRef, useState } from "react";

interface CopyEmailButtonProps {
  email: string;
  targetId: string;
}

export default function CopyEmailButton({
  email,
  targetId,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function selectMailText() {
    const el = document.getElementById(targetId);
    if (!el) return;
    const range = document.createRange();
    range.selectNodeContents(el);
    const selection = window.getSelection();
    if (!selection) return;
    selection.removeAllRanges();
    selection.addRange(range);
  }

  function markCopied() {
    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
      timerRef.current = null;
    }, 1600);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      markCopied();
    } catch {
      selectMailText();
    }
  }

  return (
    <button
      className="copy"
      id="copyBtn"
      type="button"
      onClick={handleCopy}
      aria-live="polite"
    >
      {copied ? "copied!" : "copy"}
    </button>
  );
}
