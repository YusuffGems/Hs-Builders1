"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { AppLocale, dictionary } from "./dictionary";

interface LanguageContextValue {
  locale: AppLocale;
  setLocale: (locale: AppLocale) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<AppLocale>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem("hs-locale") as AppLocale | null;
    if (stored && (stored === "en" || stored === "ta")) {
      setLocaleState(stored);
    }
  }, []);

  const setLocale = (next: AppLocale) => {
    setLocaleState(next);
    window.localStorage.setItem("hs-locale", next);
  };

  const t = (key: string) => dictionary[locale][key] ?? dictionary.en[key] ?? key;

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
