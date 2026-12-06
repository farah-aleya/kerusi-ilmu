"use client";

import { useTemplat } from "@/i18n/T";

// Kicker "Bahagian {n} daripada 6" untuk setiap seksyen halaman Belajar.
export default function Bahagian({ n }: { n: number }) {
  const t = useTemplat();
  return (
    <p className="text-xs font-bold uppercase tracking-widest text-jalur-merah">
      {t("bahagian", n, 6)}
    </p>
  );
}
