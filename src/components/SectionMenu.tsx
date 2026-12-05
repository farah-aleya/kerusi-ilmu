"use client";

import { useEffect, useState } from "react";

const seksyen = [
  { id: "kerja-mp", label: "1 Kerja MP" },
  { id: "mp-vs-adun", label: "2 MP vs ADUN" },
  { id: "kertas-undi", label: "3 Kertas undi" },
  { id: "isu-rekod", label: "4 Isu dan rekod" },
  { id: "bandingkan-calon", label: "5 Bandingkan calon" },
];

export default function SectionMenu() {
  const [aktif, setAktif] = useState(seksyen[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setAktif(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -70% 0px" }
    );
    for (const s of seksyen) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Navigasi seksyen"
      className="sticky top-16 z-20 border-b border-kelabu-200 bg-putih"
    >
      <ul className="mx-auto flex w-full max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {seksyen.map((s) => {
          const dipilih = aktif === s.id;
          return (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                aria-current={dipilih ? "true" : undefined}
                className={`inline-block border px-3 py-1.5 text-sm font-semibold transition-colors ${
                  dipilih
                    ? "border-jalur-biru bg-jalur-biru text-putih"
                    : "border-kelabu-200 text-jalur-biru"
                }`}
              >
                {s.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
