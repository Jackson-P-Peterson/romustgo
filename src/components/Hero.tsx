"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, FileText } from "lucide-react";
import { DONATE_URL } from "@/lib/constants";

interface HeroProps {
  onSignPetition: () => void;
}

export function Hero({ onSignPetition }: HeroProps) {
  const scrollToEvidence = () => {
    document.querySelector("#trades")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-0 flex-col justify-center overflow-hidden pt-20 pb-8 md:min-h-screen md:pt-24 md:pb-0">
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Classified header strip */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex flex-wrap items-center gap-3 border border-file-border bg-file/80 px-4 py-3 backdrop-blur-sm md:mb-10 md:gap-4 md:px-6"
        >
          <span className="stamp-badge">Opposition Research</span>
          <span className="font-mono text-xs text-ink-faint">REF: CA-17 / KHANNA-RMG-2026</span>
          <span className="hidden font-mono text-xs text-crimson sm:inline">● LIVE DOSSIER</span>
        </motion.div>

        {/* Subject evidence — CNBC congressional stock trading segment */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 md:mb-10"
        >
          <div className="relative w-full overflow-hidden border border-file-border shadow-dossier">
            <div className="absolute left-0 right-0 top-0 z-10 h-1 bg-crimson" />
            <div className="relative aspect-[1024/575] w-full overflow-hidden">
              <Image
                src="/ro-khanna.png"
                alt="Ro Khanna on CNBC — Congressional Stock Trading: Should Rules Be Stricter?"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1280px) 100vw, 1280px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/40 via-transparent to-transparent" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-file-border bg-file px-4 py-3">
              <span className="font-mono text-[10px] uppercase tracking-widest text-ink-faint">
                CNBC Squawk Box · Congressional Stock Trading
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-crimson">
                Exhibit A · File Open
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="font-serif text-[clamp(3rem,10vw,7.5rem)] font-normal leading-[0.92] tracking-tight text-balance">
            Ro Khanna
            <br />
            <span className="text-crimson">Must Go</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-3xl border-l-2 border-crimson/60 pl-4 md:mt-10 md:pl-8"
        >
          <p className="text-lg leading-relaxed text-ink-muted sm:text-xl md:text-2xl md:leading-relaxed">
            The progressive champion who built a{" "}
            <strong className="font-semibold text-ink">$27 million fortune</strong> trading nuclear
            weapons components, fossil fuels, and defense contractors — while publicly crusading
            against the exact same industries.
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 font-mono text-sm uppercase tracking-widest text-ink sm:text-base"
        >
          This is not leadership.{" "}
          <span className="text-crimson">This is elite impunity.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch md:mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={onSignPetition}
            className="btn-primary text-sm sm:text-base"
          >
            Sign the Petition — Demand Resignation
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={scrollToEvidence}
            className="btn-secondary text-sm sm:text-base"
          >
            <FileText className="h-4 w-4" />
            Read the Full Dossier
          </motion.button>
          <motion.a
            href={DONATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="inline-flex items-center justify-center border border-stamp/50 bg-stamp/10 px-8 py-4 font-semibold text-stamp transition-colors hover:border-stamp hover:bg-stamp/20 text-sm sm:text-base"
          >
            Donate
          </motion.a>
        </motion.div>

        {/* Evidence preview strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-10 grid grid-cols-2 gap-px border border-file-border bg-file-border sm:grid-cols-4 md:mt-16"
        >
          {[
            { stat: "$55.7M", label: "Trades in 2025" },
            { stat: "#3", label: "Most active in Congress" },
            { stat: "$27M", label: "Household fortune" },
            { stat: "10K+", label: "Stolen donor records" },
          ].map((item) => (
            <div key={item.label} className="bg-file px-4 py-5 md:px-6 md:py-6">
              <p className="font-serif text-2xl text-crimson md:text-3xl">{item.stat}</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-ink-faint">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="relative mx-auto mt-10 w-full max-w-7xl px-4 pb-8 sm:px-6 md:mt-16 md:pb-12 lg:px-8">
        <div className="section-rule" />
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="mt-10 flex justify-center"
        >
          <ArrowDown className="h-4 w-4 text-ink-faint" />
        </motion.div>
      </div>
    </section>
  );
}
