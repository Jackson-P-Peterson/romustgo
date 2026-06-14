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
        className="pointer-events-none absolute -left-2 -top-8 select-none font-mono text-[5rem] font-bold leading-none text-file-border/40 sm:-top-12 sm:text-[7rem] md:-left-4"
        aria-hidden="true"
      >
        {number}
      </span>
      <p className="dossier-label">{label}</p>
      <h2 className="mt-3 font-serif text-3xl leading-[1.1] tracking-tight sm:text-4xl md:text-5xl text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-3xl text-lg text-ink-muted sm:text-xl">{subtitle}</p>
      )}
      <div className="section-rule mt-8 max-w-xs" />
    </div>
  );
}
