import type { ReactNode } from "react";

interface SectionHeaderProps {
  number: string;
  label: string;
  title: ReactNode;
  subtitle?: string;
}

export function SectionHeader({ number, label, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="relative">
      <span
        className="pointer-events-none absolute -left-1 -top-4 select-none font-mono text-[3.5rem] font-bold leading-none text-file-border/30 sm:-left-2 sm:-top-8 sm:text-[5rem] md:-top-12 md:text-[7rem]"
        aria-hidden="true"
      >
        {number}
      </span>
      <p className="dossier-label">{label}</p>
      <h2 className="mt-2 font-serif text-2xl leading-[1.15] tracking-tight sm:mt-3 sm:text-4xl md:text-5xl text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-3xl text-base text-ink-muted sm:mt-4 sm:text-xl">{subtitle}</p>
      )}
      <div className="section-rule mt-5 max-w-xs sm:mt-8" />
    </div>
  );
}
