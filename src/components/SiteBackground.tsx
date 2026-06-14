"use client";

import { motion } from "framer-motion";

export function SiteBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-void-deep via-void to-[#0a0810]" />

      {/* Crosshatch danger zone */}
      <div className="absolute inset-0 bg-crosshatch opacity-60" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.7)_100%)]" />

      {/* Left dossier spine */}
      <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-crimson/0 via-crimson/40 to-crimson/0 md:w-1.5" />

      {/* Ambient red glow — hero zone only */}
      <motion.div
        animate={{ opacity: [0.04, 0.08, 0.04] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-32 top-0 h-[70vh] w-[70vw] rounded-full bg-crimson blur-[160px]"
      />

      {/* Film grain */}
      <div className="grain absolute inset-0" />

      {/* Scan lines overlay */}
      <div className="absolute inset-0 bg-scan-lines opacity-[0.04]" />

      {/* Moving scan beam */}
      <motion.div
        animate={{ y: ["-10%", "110%"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 right-0 h-32 bg-gradient-to-b from-transparent via-crimson/[0.03] to-transparent"
      />

      {/* Vertical margin guides */}
      <div className="absolute left-4 top-0 hidden h-full w-px bg-file-border/30 md:block lg:left-[calc((100%-80rem)/2)]" />
      <div className="absolute right-4 top-0 hidden h-full w-px bg-file-border/30 md:block lg:right-[calc((100%-80rem)/2)]" />
    </div>
  );
}
