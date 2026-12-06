"use client";

import { ArrowUp } from "lucide-react";
import { useKamus } from "@/i18n/T";

export default function BackToTop() {
  const nav = useKamus("nav");

  return (
    <button
      type="button"
      aria-label={nav.keAtas}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center bg-jalur-kuning text-jalur-biru shadow-md transition-colors hover:bg-[#ffd633]"
    >
      <ArrowUp className="h-6 w-6" />
    </button>
  );
}
