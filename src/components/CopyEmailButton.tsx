"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  email: string;
  label: string;
  copiedLabel: string;
  copiedStatus: string;
};

export default function CopyEmailButton({ email, label, copiedLabel, copiedStatus }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Fallback para navegadores sem Clipboard API
      const area = document.createElement("textarea");
      area.value = email;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <>
      <button type="button" className="btn plate__btn" onClick={copy}>
        <span aria-hidden="true" className="plate__bracket">[</span>
        <span className="plate__btn-label">{copied ? copiedLabel : label}</span>
        <span aria-hidden="true" className="plate__bracket">]</span>
      </button>
      <p className="mono plate__status" aria-live="polite">
        {copied ? copiedStatus : ""}
      </p>
    </>
  );
}
