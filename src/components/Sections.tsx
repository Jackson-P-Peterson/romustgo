"use client";

import { AnimatedSection, FadeIn } from "./AnimatedSection";
import { SectionHeader } from "./SectionHeader";
import {
  Bomb,
  Fuel,
  Rocket,
  Shield,
  Zap,
  Globe,
  Database,
  Scale,
  AlertTriangle,
  Copy,
  Download,
  Share2,
} from "lucide-react";
import { motion } from "framer-motion";
import { DONATE_URL } from "@/lib/constants";

interface SectionsProps {
  petitionCount: number;
  onSignPetition: () => void;
  onCopyLink: () => void;
}

const TRADE_CARDS = [
  {
    icon: Shield,
    exhibit: "A",
    company: "Honeywell",
    details: ["Nuclear weapons supply chain", "Minuteman III", "GBSD"],
    trades: ["Post-pledge purchases", "$15,001–$50,000"],
  },
  {
    icon: Bomb,
    exhibit: "B",
    company: "Leidos / Dynetics",
    details: ["MOAB bomb", "Hypersonic weapons systems"],
    trades: ["Continued trading after divestment promise", "$50,001–$100,000"],
  },
  {
    icon: Rocket,
    exhibit: "C",
    company: "General Dynamics",
    details: ["Nuclear submarines", "Major DoD prime contractor"],
    trades: ["Multiple transactions", "$100,001–$250,000"],
  },
  {
    icon: Fuel,
    exhibit: "D",
    company: "Phillips 66",
    details: ["Refining", "Fossil fuel infrastructure"],
    trades: ["Bought after fossil fuel divestment pledge", "$15,001–$50,000"],
  },
  {
    icon: Zap,
    exhibit: "E",
    company: "Coterra Energy",
    details: ["Fracking operations", "Natural gas extraction"],
    trades: ["Active trading throughout 2024–2025", "$50,001–$100,000"],
  },
  {
    icon: Zap,
    exhibit: "F",
    company: "Xcel Energy",
    details: ["Coal-fired power plants", "Utility fossil portfolio"],
    trades: ["Post-pledge acquisition", "$15,001–$50,000"],
  },
];

const CONTRADICTIONS = [
  {
    says: "“I don’t take PAC money.”",
    does: "Relied on Silicon Valley bundlers who raised millions — then attacked them with a wealth tax endorsement.",
  },
  {
    says: "“We must divest from weapons manufacturers.”",
    does: "Household traded Honeywell, Leidos, General Dynamics after the pledge.",
  },
  {
    says: "“Stop the military-industrial complex.”",
    does: "$55.7M in trades in 2025 — 3rd most active household in Congress.",
  },
  {
    says: "“End fossil fuel dependence.”",
    does: "Bought Phillips 66, Coterra, Xcel Energy after promising divestment.",
  },
  {
    says: "“Stand with Code Pink against war profiteering.”",
    does: "Pushed CAATSA waiver letting India buy Russia’s S-400 missile system.",
  },
  {
    says: "“Corporate PACs corrupt our democracy.”",
    does: "Stole 10,000+ donor records from Rep. Mike Honda’s campaign.",
  },
];

export function Sections({ petitionCount, onSignPetition, onCopyLink }: SectionsProps) {
  const shareOnX = () => {
    const text = encodeURIComponent(
      "Ro Khanna built a $27M fortune trading nuclear weapons & fossil fuels while preaching against them. Sign the petition: "
    );
    const url = encodeURIComponent(
      typeof window !== "undefined" ? window.location.href : "https://www.romustgo.com"
    );
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, "_blank");
  };

  return (
    <>
      <AnimatedSection id="hypocrisy" className="section-padding border-t border-file-border">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <SectionHeader
              number="01"
              label="The Core Contradiction"
              title={
                <>
                  While Khanna Attacks Wall Street and the{" "}
                  <span className="text-crimson">Military-Industrial Complex</span>…
                </>
              }
              subtitle="His household quietly became one of the most active stock traders in Congress."
            />
          </FadeIn>

          <FadeIn delay={0.1} className="section-stack">
            <div className="stat-block py-6 md:py-12">
              <p className="font-serif text-[clamp(2.5rem,8vw,5.5rem)] leading-none text-crimson">
                $55.7 MILLION
              </p>
              <p className="mt-5 max-w-3xl text-lg font-medium text-ink sm:text-xl md:text-2xl">
                in trades in 2025 alone — 3rd most active household in the entire United States
                Congress.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} className="mt-6 max-w-4xl md:mt-10">
            <p className="text-lg leading-relaxed text-ink-muted">
              As co-chair of the Congressional Progressive Caucus, Khanna rails against corporate greed
              and Wall Street landlords. He co-sponsored the{" "}
              <strong className="text-ink">Stop Wall Street Landlords Act</strong> while his family
              executed a trading volume that would embarrass a hedge fund. He lectures America about
              corruption. His household runs a high-frequency trading operation from the same address
              where he sleeps.
            </p>
          </FadeIn>
        </div>
      </AnimatedSection>

      <AnimatedSection id="trades" className="section-padding bg-file/60">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <SectionHeader
              number="02"
              label="The Divestment Lie"
              title={
                <>
                  He Promised to Divest From Defense and Fossil Fuels.{" "}
                  <span className="text-crimson">Then He Bought More.</span>
                </>
              }
            />
          </FadeIn>

          <div className="section-stack grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {TRADE_CARDS.map((card, i) => (
              <FadeIn key={card.company} delay={i * 0.05}>
                <motion.div whileHover={{ y: -3 }} className="exhibit-card h-full p-5 md:p-7">
                  <div className="flex items-center justify-between">
                    <card.icon className="h-6 w-6 text-crimson sm:h-7 sm:w-7" strokeWidth={1.5} />
                    <span className="font-mono text-[10px] uppercase tracking-widest text-ink-faint">
                      Exhibit {card.exhibit}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-xl sm:mt-5 sm:text-2xl">{card.company}</h3>
                  <ul className="exhibit-list text-ink-muted">
                    {card.details.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <ul className="exhibit-list exhibit-list-trade mt-3 border-t border-file-border pt-3">
                    {card.trades.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </motion.div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.3} className="mt-8 md:mt-12">
            <blockquote className="pull-quote">
              &ldquo;Code Pink celebrated that the Khannas had &lsquo;no investments in weapons
              manufacturers.&rsquo; The trades continued anyway.&rdquo;
            </blockquote>
          </FadeIn>
        </div>
      </AnimatedSection>

      <AnimatedSection id="betrayal" className="section-padding">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <SectionHeader
              number="03"
              label="The Broken Alliance"
              title={
                <>
                  The Leaders Who Built His Career{" "}
                  <span className="text-crimson">Stopped Funding the Act</span>
                </>
              }
            />
          </FadeIn>

          <FadeIn delay={0.1} className="section-stack max-w-4xl space-y-4 md:space-y-5">
            <p className="text-lg leading-relaxed text-ink-muted">
              Khanna endorsed a <strong className="text-ink">5% wealth tax</strong> on the same
              innovators who bundled millions, opened doors, and put him in Congress. He didn&apos;t
              challenge Wall Street — he turned on the people who actually built his career.
            </p>
            <div className="grid gap-px border border-file-border bg-file-border sm:grid-cols-2">
              {[
                {
                  name: "Sergey Brin",
                  detail: "$20M+ supporting reform-minded candidates across California",
                },
                {
                  name: "Schmidt · Thiel · Tan · Conway",
                  detail: "Backing competitive primaries and real accountability in CA-17",
                },
              ].map((item) => (
                <div key={item.name} className="bg-file-raised px-5 py-4">
                  <p className="font-semibold text-ink">{item.name}</p>
                  <p className="mt-1 text-sm text-ink-muted">{item.detail}</p>
                </div>
              ))}
            </div>
            <p className="text-lg leading-relaxed text-ink-muted">
              Support shifted to{" "}
              <strong className="text-ink">&ldquo;Building a Better California&rdquo;</strong> and
              the <strong className="text-ink">Ethan Agarwal</strong> primary challenge — not because
              Khanna&apos;s opponents are villains, but because Khanna&apos;s performative populism
              finally collided with the record. The coalition that elevated him is now investing in
              an alternative who can win.
            </p>
            <p className="font-mono text-sm uppercase tracking-widest text-crimson">
              He burned the bridge. CA-17 gets a real choice.
            </p>
          </FadeIn>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-padding bg-file/60">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <div className="flex items-start gap-5">
              <Globe className="mt-2 h-8 w-8 shrink-0 text-crimson" strokeWidth={1.5} />
              <SectionHeader
                number="04"
                label="Geopolitical Subversion"
                title={
                  <>
                    He Helped Send Billions to{" "}
                    <span className="text-crimson">Russia&apos;s Military-Industrial Complex</span>
                  </>
                }
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="section-stack max-w-4xl space-y-4 md:space-y-5">
            <p className="text-lg leading-relaxed text-ink-muted">
              Khanna aggressively pushed for a <strong className="text-ink">CAATSA waiver</strong>{" "}
              allowing India to purchase Russia&apos;s S-400 missile defense system — a $5.4 billion
              deal that directly funded Moscow&apos;s defense industry.
            </p>
            <p className="text-lg leading-relaxed text-ink-muted">
              Turkey was punished with sanctions for the exact same purchase. Khanna argued India
              deserved a pass. He framed it as anti-war pragmatism while aligning with Code Pink&apos;s
              anti-imperial rhetoric — but the waiver sent billions to the same Russian
              military-industrial complex he claims to oppose.
            </p>
            <p className="border-l-2 border-stamp/60 pl-5 font-medium text-ink">
              He doesn&apos;t get to be anti-war and pro-Russian arms deals at the same time.
            </p>
          </FadeIn>
        </div>
      </AnimatedSection>

      <AnimatedSection id="scandal" className="section-padding">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <div className="flex items-start gap-5">
              <Database className="mt-2 h-8 w-8 shrink-0 text-crimson" strokeWidth={1.5} />
              <SectionHeader
                number="05"
                label="Campaign Ethics Scandals"
                title={
                  <>
                    The &lsquo;Anti-PAC&rsquo; Crusader Who{" "}
                    <span className="text-crimson">Stole Donor Data</span>
                  </>
                }
              />
            </div>
          </FadeIn>

          <div className="section-stack grid gap-3 md:grid-cols-2 md:gap-4">
            <FadeIn delay={0.1}>
              <div className="exhibit-card p-6 md:p-8">
                <AlertTriangle className="h-7 w-7 text-crimson" strokeWidth={1.5} />
                <h3 className="mt-5 font-serif text-2xl">The Honda Data Theft</h3>
                <p className="mt-3 leading-relaxed text-ink-muted">
                  Khanna&apos;s campaign stole{" "}
                  <strong className="text-ink">10,000+ donor records</strong> from Rep. Mike
                  Honda&apos;s re-election operation. A federal lawsuit followed. Khanna dismissed it
                  as an &ldquo;error of judgment&rdquo; — the same phrase corrupt politicians use when
                  they get caught.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="exhibit-card p-6 md:p-8">
                <Scale className="h-7 w-7 text-crimson" strokeWidth={1.5} />
                <h3 className="mt-5 font-serif text-2xl">The Anti-PAC Fraud</h3>
                <p className="mt-3 leading-relaxed text-ink-muted">
                  Khanna built his brand rejecting corporate PAC money — while relying on Silicon
                  Valley bundlers who raised millions from the same network that elevated him. That
                  support has moved on. The hypocrisy remains.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-padding bg-file/60">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <SectionHeader
              number="06"
              label="Evidence Summary"
              title="What Khanna Says vs. What His Household Does"
            />
          </FadeIn>

          <FadeIn delay={0.1} className="section-stack overflow-x-auto">
            <div className="min-w-[640px] border border-file-border">
              <div className="grid grid-cols-2 border-b border-file-border bg-file-raised font-mono text-[10px] uppercase tracking-widest">
                <div className="border-r border-file-border px-4 py-3 text-ink-faint sm:px-6 sm:py-4">
                  What Khanna Says
                </div>
                <div className="px-4 py-3 text-crimson sm:px-6 sm:py-4">What His Household Does</div>
              </div>
              {CONTRADICTIONS.map((row, i) => (
                <div
                  key={i}
                  className={`grid grid-cols-2 border-b border-file-border last:border-b-0 ${
                    i % 2 === 0 ? "bg-void" : "bg-file/80"
                  }`}
                >
                  <div className="border-r border-file-border px-4 py-3 text-sm text-ink-muted sm:px-6 sm:py-5 sm:text-base">
                    {row.says}
                  </div>
                  <div className="px-4 py-3 text-sm font-medium text-ink sm:px-6 sm:py-5 sm:text-base">
                    {row.does}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-padding">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <SectionHeader
              number="07"
              label="The Demand"
              title={
                <>
                  Ro Khanna Has Forfeited the Right to Represent{" "}
                  <span className="text-crimson">CA-17</span>
                </>
              }
            />
          </FadeIn>

          <FadeIn delay={0.1} className="section-stack max-w-4xl space-y-4 md:space-y-6">
            <p className="text-lg leading-relaxed text-ink-muted sm:text-xl">
              This is not a disagreement on policy. This is a congressman who built a personal fortune
              trading the very industries he publicly demonizes — nuclear weapons, fossil fuels, defense
              contractors — while lecturing working Americans about corruption and corporate greed.
            </p>
            <p className="text-lg leading-relaxed text-ink-muted sm:text-xl">
              Performative progressivism backed by elite impunity is not representation. It is fraud
              with a press release. Khanna stole donor data, broke divestment pledges, and ran a trading
              operation that would make a hedge fund blush — all while co-chairing the Progressive
              Caucus.
            </p>
            <p className="font-serif text-2xl leading-snug text-ink sm:text-3xl">
              He doesn&apos;t get to lecture America about corruption while his family runs a
              high-frequency trading operation from his household.{" "}
              <span className="text-crimson">Resignation — or a serious primary defeat — is the only acceptable outcome.</span>
            </p>
          </FadeIn>
        </div>
      </AnimatedSection>

      <AnimatedSection id="take-action" className="section-padding pb-16 md:pb-28">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <div className="relative overflow-hidden border border-crimson/40 bg-gradient-to-br from-crimson-dark via-crimson to-[#9f1239] p-8 md:p-14">
              <div className="absolute inset-0 bg-crosshatch opacity-30" />
              <div className="relative">
                <p className="dossier-label text-white/70">Take Action</p>
                <h2 className="mt-2 font-serif text-4xl text-white sm:text-5xl md:text-6xl">
                  Sign the Petition
                </h2>
                <p className="mt-4 max-w-2xl text-lg text-white/85 sm:text-xl">
                  Add your name to the growing list of Californians demanding Ro Khanna resign or face
                  a real primary challenge.
                </p>

                <div className="mt-10 flex items-end gap-4 border-b border-white/20 pb-8">
                  <motion.span
                    key={petitionCount}
                    initial={{ scale: 1.08, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="font-serif text-6xl tabular-nums leading-none text-white sm:text-7xl md:text-8xl"
                  >
                    {petitionCount.toLocaleString()}
                  </motion.span>
                  <span className="pb-2 font-mono text-xs uppercase tracking-widest text-white/70">
                    signatures
                  </span>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={onSignPetition}
                    className="bg-void px-8 py-4 font-mono text-xs font-bold uppercase tracking-widest text-ink transition-colors hover:bg-void-deep"
                  >
                    Add My Name
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={shareOnX}
                    className="inline-flex items-center justify-center gap-2 border border-white/30 px-8 py-4 font-mono text-xs font-bold uppercase tracking-widest text-white hover:bg-white/10"
                  >
                    <Share2 className="h-4 w-4" />
                    Share on X
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={onCopyLink}
                    className="inline-flex items-center justify-center gap-2 border border-white/30 px-8 py-4 font-mono text-xs font-bold uppercase tracking-widest text-white hover:bg-white/10"
                  >
                    <Copy className="h-4 w-4" />
                    Copy Link
                  </motion.button>
                  <a
                    href={DONATE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center border border-stamp/60 bg-stamp/20 px-8 py-4 font-mono text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-stamp/30"
                  >
                    Donate
                  </a>
                </div>

                <a
                  href="/Khanna Dossier.pdf"
                  download
                  className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-white/90 underline-offset-4 hover:text-white hover:underline"
                >
                  <Download className="h-4 w-4" />
                  Download the Full 17-Page Opposition Research Dossier
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </AnimatedSection>
    </>
  );
}
