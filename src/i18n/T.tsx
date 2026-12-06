"use client";

import { kamus, type Bahasa } from "./kamus";
import { useLanguage } from "./LanguageProvider";

function kamusBahasa(ns: keyof typeof kamus, lang: Bahasa) {
  return kamus[ns][lang];
}

// <T ns="utama" k="heroTajuk" /> memaparkan rentetan untuk bahasa semasa.
// Bahagian kecil ini klien supaya komponen pelayan kekal komponen pelayan.
export function T({ ns, k }: { ns: keyof typeof kamus; k: string }) {
  const { lang } = useLanguage();
  return <>{kamusBahasa(ns, lang)[k]}</>;
}

// Objek kamus untuk bahasa semasa; untuk atribut seperti alt, aria-label
// dan placeholder yang tidak boleh guna <T> sebagai elemen.
export function useKamus(ns: keyof typeof kamus) {
  const { lang } = useLanguage();
  return kamusBahasa(ns, lang);
}
