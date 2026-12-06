"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Bahasa } from "./kamus";

export const BAHASA_KEY = "kerusi-bahasa";

type BahasaContext = {
  lang: Bahasa;
  setLang: (lang: Bahasa) => void;
};

const Context = createContext<BahasaContext>({ lang: "bm", setLang: () => {} });

const listeners = new Set<() => void>();
let bahasaSemasa: Bahasa = "bm";

function emit() {
  for (const listener of listeners) listener();
}

function bacaLocalStorage(): Bahasa | null {
  try {
    const nilai = window.localStorage.getItem(BAHASA_KEY);
    return nilai === "bm" || nilai === "en" ? nilai : null;
  } catch {
    return null;
  }
}

// "bm" semasa render pelayan dan hidrasi supaya HTML sepadan; nilai tersimpan
// hanya dibaca selepas hidrasi, seperti corak useSyncExternalStore KuizKesediaan.
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): Bahasa {
  return bahasaSemasa;
}

function getServerSnapshot(): Bahasa {
  return "bm";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const sedia = useRef(false);

  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Baca pilihan tersimpan sekali selepas hidrasi. Dijalankan di dalam
  // effect jadi render pertama pelayar masih sepadan dengan HTML pelayan.
  useEffect(() => {
    if (sedia.current) return;
    sedia.current = true;
    const tersimpan = bacaLocalStorage();
    if (tersimpan && tersimpan !== bahasaSemasa) {
      bahasaSemasa = tersimpan;
      emit();
    }
    // Sahkan attribute lang <html> selepas pilihan diketahui.
    try {
      document.documentElement.lang = bahasaSemasa === "en" ? "en" : "ms";
    } catch {}
  });

  const setLang = useCallback((bahasaBaharu: Bahasa) => {
    bahasaSemasa = bahasaBaharu;
    try {
      window.localStorage.setItem(BAHASA_KEY, bahasaBaharu);
    } catch {}
    try {
      document.documentElement.lang = bahasaBaharu === "en" ? "en" : "ms";
    } catch {}
    emit();
  }, []);

  const value = useMemo(
    () => ({ lang, setLang }),
    [lang, setLang],
  );

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useLanguage() {
  return useContext(Context);
}
