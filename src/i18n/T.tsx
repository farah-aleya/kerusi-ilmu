"use client";

import {
  kamus,
  templat,
  type Bahasa,
  type RencanaKamus,
  type TemplatKunci,
} from "./kamus";
import { useLanguage } from "./LanguageProvider";

function kamusBahasa(ns: keyof typeof kamus, lang: Bahasa): RencanaKamus {
  return kamus[ns][lang];
}

// <T ns="utama" k="heroTajuk" /> memaparkan rentetan untuk bahasa semasa.
// Bahagian kecil ini klien supaya komponen pelayar kekal komponen pelayar.
export function T({ ns, k }: { ns: keyof typeof kamus; k: string }) {
  const { lang } = useLanguage();
  return <>{kamusBahasa(ns, lang)[k]}</>;
}

// Objek kamus untuk bahasa semasa; untuk atribut seperti alt, aria-label
// dan placeholder yang tidak boleh guna <T> sebagai elemen. Ditaip string
// untuk kebanyakan kunci; senarai pilihan jawapan kuiz diambil dengan
// usePilihan yang bawah.
export function useKamus(ns: keyof typeof kamus) {
  const { lang } = useLanguage();
  return kamusBahasa(ns, lang) as Record<string, string>;
}

// Senarai pilihan jawapan kuiz untuk bahasa semasa (kunci berakhiran
// "Pilihan" dalam namespace "kuiz").
export function usePilihan(ns: keyof typeof kamus) {
  const { lang } = useLanguage();
  return (kunci: string): string[] => {
    const nilai = kamusBahasa(ns, lang)[kunci];
    return Array.isArray(nilai) ? nilai : [];
  };
}

// Templat ayat untuk bahasa semasa, untuk rentetan dengan nombor/teks data:
// const t = useTemplat(); t("kiraKerusi", 3)
export function useTemplat() {
  const { lang } = useLanguage();
  return <K extends TemplatKunci>(
    kunci: K,
    ...hujah: Parameters<(typeof templat)[K]["bm"]>
  ): string =>
    (templat[kunci][lang] as (...h: Parameters<(typeof templat)[K]["bm"]>) => string)(
      ...hujah
    );
}

