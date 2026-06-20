"use client";

import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { DONATE_URL } from "@/lib/constants";

const NAV_LINKS = [
  { label: "The Hypocrisy", href: "#hypocrisy" },
  { label: "The Trades", href: "#trades" },
  { label: "The Coalition", href: "#betrayal" },
  { label: "The Scandal", href: "#scandal" },
  { label: "Take Action", href: "#take-action" },
];

interface NavigationProps {
  onSignPetition: () => void;
}

export function Navigation({ onSignPetition }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-file-border bg-void/90 backdrop-blur-xl"
          : "bg-void/40 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="group shrink-0"
        >
          <span className="font-mono text-sm font-bold tracking-tight sm:text-base">
            RO MUST GO
            <span className="ml-0.5 text-[10px] font-normal text-ink-faint group-hover:text-crimson transition-colors">
              .com
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted transition-colors hover:text-ink"
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={DONATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden border border-stamp/50 px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-widest text-stamp transition-colors hover:border-stamp hover:bg-stamp/10 sm:inline-flex"
          >
            Donate
          </a>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onSignPetition}
            className="hidden bg-crimson px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-widest text-white transition-colors hover:bg-crimson-dark sm:inline-flex"
          >
            Sign Petition
          </motion.button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="border border-file-border p-2 text-ink-muted hover:border-ink/20 hover:text-ink lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="border-t border-file-border bg-void/98 backdrop-blur-xl lg:hidden"
        >
          <div className="flex flex-col px-4 py-3">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="border-b border-file-border/50 px-2 py-3 text-left font-mono text-xs uppercase tracking-wider text-ink-muted hover:text-ink"
              >
                {link.label}
              </button>
            ))}
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setMobileOpen(false);
                onSignPetition();
              }}
              className="mt-3 bg-crimson px-4 py-3 font-mono text-xs font-bold uppercase tracking-widest text-white"
            >
              Sign Petition
            </motion.button>
            <a
              href={DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 border border-stamp/50 px-4 py-3 text-center font-mono text-xs font-bold uppercase tracking-widest text-stamp hover:bg-stamp/10"
            >
              Donate
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
}
