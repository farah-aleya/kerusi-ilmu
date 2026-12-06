"use client";

import { useKamus } from "@/i18n/T";

// Nota "Headlines are shown in their original language." untuk EN sahaja;
// tiada elemen dalam BM supaya susun atur kekal sama.
export default function NotaBahasa() {
  const k = useKamus("berita");
  if (!k.notaBahasa) return null;
  return (
    <p className="mt-1 max-w-3xl text-sm text-kelabu-600">{k.notaBahasa}</p>
  );
}
