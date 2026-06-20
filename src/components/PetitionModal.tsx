"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import type { PetitionSubmission } from "@/lib/constants";

interface PetitionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: PetitionSubmission) => void | Promise<void>;
}

export function PetitionModal({ isOpen, onClose, onSubmit }: PetitionModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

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
      if (e.key === "Escape" && !submitting) onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose, submitting]);

  useEffect(() => {
    if (!isOpen) {
      setError("");
      setSubmitting(false);
    }
  }, [isOpen]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedPhone || !trimmedEmail) {
      setError("Name, phone, and email are required.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/petition", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone: trimmedPhone,
          email: trimmedEmail,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Submission failed.");
      }

      await onSubmit({
        name: trimmedName,
        phone: trimmedPhone,
        email: trimmedEmail,
      });

      setName("");
      setPhone("");
      setEmail("");
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to submit. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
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
            onClick={submitting ? undefined : onClose}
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
                disabled={submitting}
                className="absolute right-4 top-4 p-1.5 text-ink-faint transition-colors hover:text-ink disabled:opacity-40"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              <p className="dossier-label">Official Record</p>
              <h2 id="petition-modal-title" className="mt-2 font-serif text-3xl">
                Sign the Petition
              </h2>
              <p className="mb-6 mt-2 text-sm text-ink-muted">
                Demand Ro Khanna resign or face a real primary challenge in CA-17.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="petition-name"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-ink-faint"
                  >
                    Name
                  </label>
                  <input
                    id="petition-name"
                    type="text"
                    required
                    disabled={submitting}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-file-border bg-void px-4 py-3 text-ink placeholder:text-ink-faint/50 focus:border-crimson focus:outline-none focus:ring-1 focus:ring-crimson disabled:opacity-60"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label
                    htmlFor="petition-phone"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-ink-faint"
                  >
                    Phone
                  </label>
                  <input
                    id="petition-phone"
                    type="tel"
                    required
                    disabled={submitting}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full border border-file-border bg-void px-4 py-3 text-ink placeholder:text-ink-faint/50 focus:border-crimson focus:outline-none focus:ring-1 focus:ring-crimson disabled:opacity-60"
                    placeholder="(408) 555-0123"
                  />
                </div>
                <div>
                  <label
                    htmlFor="petition-email"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-ink-faint"
                  >
                    Email
                  </label>
                  <input
                    id="petition-email"
                    type="email"
                    required
                    disabled={submitting}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-file-border bg-void px-4 py-3 text-ink placeholder:text-ink-faint/50 focus:border-crimson focus:outline-none focus:ring-1 focus:ring-crimson disabled:opacity-60"
                    placeholder="you@example.com"
                  />
                </div>

                {error && (
                  <p className="font-mono text-xs text-crimson" role="alert">
                    {error}
                  </p>
                )}

                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={submitting ? undefined : { scale: 1.01 }}
                  whileTap={submitting ? undefined : { scale: 0.99 }}
                  className="btn-primary w-full text-sm disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? "Submitting…" : "Add My Name"}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
