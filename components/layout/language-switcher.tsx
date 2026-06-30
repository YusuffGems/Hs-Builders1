"use client";

import { useState } from "react";
import { Globe, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/i18n/language-provider";

const options: { code: "en" | "ta"; label: string; native: string }[] = [
  { code: "en", label: "English", native: "EN" },
  { code: "ta", label: "தமிழ்", native: "TA" },
];

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        aria-label="Change language"
        className="flex h-10 items-center gap-1.5 rounded-full border border-secondary-200 px-3 text-xs font-semibold text-secondary-700 transition-colors hover:bg-secondary-100 dark:border-secondary-700 dark:text-secondary-200 dark:hover:bg-secondary-800"
      >
        <Globe className="h-4 w-4" />
        {options.find((o) => o.code === locale)?.native}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full z-50 mt-2 w-36 overflow-hidden rounded-xl border border-secondary-100 bg-white p-1.5 shadow-xl dark:border-secondary-800 dark:bg-secondary-900"
          >
            {options.map((opt) => (
              <button
                key={opt.code}
                onMouseDown={() => setLocale(opt.code)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-secondary-700 hover:bg-primary-50 hover:text-primary-700 dark:text-secondary-200 dark:hover:bg-secondary-800"
              >
                {opt.label}
                {locale === opt.code && <Check className="h-3.5 w-3.5 text-primary-600" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
