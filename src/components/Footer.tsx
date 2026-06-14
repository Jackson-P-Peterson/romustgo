export function Footer() {
  return (
    <footer className="relative z-10 border-t border-file-border bg-void-deep py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-sm font-bold tracking-tight">
              RO MUST GO<span className="text-ink-faint">.com</span>
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-faint">
              Facts drawn from congressional financial disclosures, Periodic Transaction Reports,
              court records, and public reporting.
            </p>
          </div>
          <a
            href="/Khanna Dossier.pdf"
            download
            className="font-mono text-xs uppercase tracking-wider text-crimson transition-colors hover:text-crimson-glow"
          >
            Download Full Dossier →
          </a>
        </div>
        <div className="section-rule mt-10 max-w-full opacity-30" />
        <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-ink-faint/60">
          © {new Date().getFullYear()} RoMustGo.com · Paid for by Americans for Opportunity
        </p>
      </div>
    </footer>
  );
}
