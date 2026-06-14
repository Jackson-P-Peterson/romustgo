"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle } from "lucide-react";

interface ToastProps {
  message: string;
  subtext?: string;
  isVisible: boolean;
  onClose: () => void;
}

export function Toast({
  message,
  subtext = "Thank you. Your voice matters. Share this with 3 friends.",
  isVisible,
  onClose,
}: ToastProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 50, x: "-50%" }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 left-1/2 z-[200] flex max-w-md items-start gap-3 border border-file-border bg-file-raised px-5 py-4 shadow-dossier"
          role="alert"
        >
          <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-crimson" />
          <div>
            <p className="font-semibold text-ink">{message}</p>
            <p className="mt-1 text-sm text-ink-muted">{subtext}</p>
          </div>
          <button
            onClick={onClose}
            className="ml-2 shrink-0 font-mono text-[10px] uppercase tracking-wider text-ink-faint hover:text-ink"
          >
            Dismiss
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
