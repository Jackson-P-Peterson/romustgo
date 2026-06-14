"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";

interface PetitionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string; email: string; zip: string }) => void;
}

export function PetitionModal({ isOpen, onClose, onSubmit }: PetitionModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [zip, setZip] = useState("");

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !zip.trim()) return;
    onSubmit({ name: name.trim(), email: email.trim(), zip: zip.trim() });
    setName("");
    setEmail("");
    setZip("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-void/90 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="petition-modal-title"
          >
            <div
              className="relative w-full max-w-md border border-file-border bg-file-raised p-6 shadow-dossier sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={onClose}
                className="absolute right-4 top-4 p-1.5 text-ink-faint transition-colors hover:text-ink"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              <p className="dossier-label">Official Record</p>
              <h2
                id="petition-modal-title"
                className="mt-2 font-serif text-3xl"
              >
                Sign the Petition
              </h2>
              <p className="mb-6 mt-2 text-sm text-ink-muted">
                Demand Ro Khanna resign or face a real primary challenge in CA-17.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="petition-name" className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-ink-faint">
                    Full Name
                  </label>
                  <input
                    id="petition-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-file-border bg-void px-4 py-3 text-ink placeholder:text-ink-faint/50 focus:border-crimson focus:outline-none focus:ring-1 focus:ring-crimson"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label htmlFor="petition-email" className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-ink-faint">
                    Email
                  </label>
                  <input
                    id="petition-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-file-border bg-void px-4 py-3 text-ink placeholder:text-ink-faint/50 focus:border-crimson focus:outline-none focus:ring-1 focus:ring-crimson"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="petition-zip" className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-ink-faint">
                    ZIP Code (California)
                  </label>
                  <input
                    id="petition-zip"
                    type="text"
                    required
                    pattern="[0-9]{5}"
                    maxLength={5}
                    value={zip}
                    onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))}
                    className="w-full border border-file-border bg-void px-4 py-3 text-ink placeholder:text-ink-faint/50 focus:border-crimson focus:outline-none focus:ring-1 focus:ring-crimson"
                    placeholder="95110"
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="btn-primary w-full text-sm"
                >
                  Add My Name
                </motion.button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
