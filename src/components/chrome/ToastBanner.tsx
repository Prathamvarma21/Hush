"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useHushStore } from "@/store/useStore";

export function ToastBanner() {
  const toastMessage = useHushStore((s) => s.toastMessage);
  const clearToast = useHushStore((s) => s.clearToast);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(clearToast, 2600);
    return () => window.clearTimeout(t);
  }, [toastMessage, clearToast]);

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 left-1/2 z-[85] flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-[#F2B4C6] bg-white px-5 py-2.5 text-xs font-medium tracking-[0.06em] text-[#111111]"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#DB859F] text-white">
            <Check className="h-3 w-3" />
          </span>
          <span>{toastMessage}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
