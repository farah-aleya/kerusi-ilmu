import { useLanguage } from "./LanguageProvider";

// { lang, setLang } daripada LanguageProvider, untuk komponen klien.
export function useBahasa() {
  return useLanguage();
}
