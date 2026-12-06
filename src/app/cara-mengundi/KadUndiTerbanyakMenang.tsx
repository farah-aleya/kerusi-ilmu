"use client";

import { useKamus, useTemplat } from "@/i18n/T";

// Nama calon rekaan dikekalkan dalam kedua-dua bahasa; kunci kamus dipilih
// mengikut kedudukan supaya nama kekal "Calon A/B/C" tanpa menyalin BM.
const calonContoh = [
  { nama: "calonContohA", undi: 4200, peratus: 42, barClass: "bg-jalur-biru" },
  { nama: "calonContohB", undi: 3900, peratus: 39, barClass: "bg-jalur-kuning" },
  { nama: "calonContohC", undi: 1900, peratus: 19, barClass: "bg-jalur-merah" },
];

// Kad contoh first-past-the-post; komponen klien kerana teksnya bergantung
// pada data (jumlah undi dan aria-label bar).
export default function KadUndiTerbanyakMenang() {
  const k = useKamus("caraMengundi");
  const t = useTemplat();

  return (
    <div className="border border-kelabu-200 bg-putih p-6 shadow-[6px_6px_0_0_#E5E7EB] sm:p-8">
      <h3 className="text-lg font-bold text-jalur-biru sm:text-xl">
        {k.fptpTajuk}
      </h3>
      <p className="mt-3 text-base leading-relaxed text-kelabu-600 sm:text-lg">
        {k.fptpTeks}
      </p>

      <div className="mt-6 border border-kelabu-200 bg-kelabu-50 p-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-jalur-merah">
          {k.contohRekaan}
        </p>
        <div className="mt-4 space-y-4">
          {calonContoh.map((calon) => (
            <div key={calon.nama}>
              <div className="flex items-baseline justify-between text-base">
                <span className="font-semibold text-jalur-biru">
                  {k[calon.nama]}
                </span>
                <span className="text-kelabu-600">
                  {t("undiCalon", calon.undi)}
                </span>
              </div>
              <div className="mt-1.5 h-6 w-full bg-kelabu-200">
                <div
                  className={`h-full ${calon.barClass}`}
                  style={{ width: `${calon.peratus}%` }}
                  role="img"
                  aria-label={`${k[calon.nama]}: ${calon.undi} (${calon.peratus}%)`}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-base font-semibold text-jalur-biru">
          {k.calonMenang}
        </p>
      </div>
    </div>
  );
}
