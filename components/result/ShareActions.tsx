"use client";

import { useState } from "react";

export default function ShareActions({ type }: { type: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const url = `${window.location.origin}/result/${type}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // no-op
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="w-full rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-4 text-center text-base font-bold text-white shadow-xl shadow-indigo-600/30 transition-all hover:scale-105 active:scale-95"
    >
      {copied ? "링크가 복사되었어요! ✅" : "결과 링크 복사하기 🔗"}
    </button>
  );
}
