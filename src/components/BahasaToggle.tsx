"use client";

import { useBahasa } from "@/i18n/useBahasa";

// Kawalan segmen BM | EN. Aktif: latar jalur biru; tidak aktif: putih.
export default function BahasaToggle() {
  const { lang, setLang } = useBahasa();

  const gayaButang = (aktif: boolean) =>
    `px-2.5 py-1 text-xs font-bold ${
      aktif
        ? "bg-jalur-biru text-putih"
        : "bg-putih text-jalur-biru hover:bg-kelabu-50"
    }`;

  return (
    <div
      role="group"
      aria-label="Bahasa / Language"
      className="inline-flex border border-kelabu-200"
    >
      <button
        type="button"
        aria-pressed={lang === "bm"}
        className={gayaButang(lang === "bm")}
        onClick={() => setLang("bm")}
      >
        BM
      </button>
      <button
        type="button"
        aria-pressed={lang === "en"}
        className={gayaButang(lang === "en")}
        onClick={() => setLang("en")}
      >
        EN
      </button>
    </div>
  );
}
