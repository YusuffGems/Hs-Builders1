"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
import { navLinks } from "@/constants/site";

export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [openSection, setOpenSection] = useState<string | null>(null);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-secondary-950/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        >
          <motion.nav
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="ml-auto flex h-full w-[85%] max-w-sm flex-col bg-white p-6 dark:bg-secondary-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-8 flex items-center justify-between">
              <span className="font-heading text-lg font-bold text-secondary-900 dark:text-white">
                Menu
              </span>
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="rounded-full p-2 text-secondary-700 hover:bg-secondary-100 dark:text-white dark:hover:bg-secondary-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-col gap-1 overflow-y-auto">
              {navLinks.map((link) => (
                <div key={link.href}>
                  {link.children ? (
                    <button
                      className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left font-medium text-secondary-900 hover:bg-secondary-50 dark:text-white dark:hover:bg-secondary-800"
                      onClick={() =>
                        setOpenSection(openSection === link.label ? null : link.label)
                      }
                    >
                      {link.label}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          openSection === link.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="block rounded-lg px-3 py-3 font-medium text-secondary-900 hover:bg-secondary-50 dark:text-white dark:hover:bg-secondary-800"
                    >
                      {link.label}
                    </Link>
                  )}
                  <AnimatePresence>
                    {link.children && openSection === link.label && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden pl-4"
                      >
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={onClose}
                            className="block rounded-lg px-3 py-2 text-sm text-secondary-600 hover:bg-secondary-50 dark:text-secondary-300 dark:hover:bg-secondary-800"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
