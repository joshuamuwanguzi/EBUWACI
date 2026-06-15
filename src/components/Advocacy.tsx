import { ShieldCheck, Building2, Globe2, Award } from "lucide-react";
import { Reveal } from "../hooks/useReveal";
import { GlassCard } from "./ui/Glass";

const PARTNERS = [
  "UNICEF Uganda", "UN Women", "Open Government Partnership",
  "CIVICUS", "AWID", "Ford Foundation", "Oxfam",
  "Government of Uganda — MoFPED", "National Planning Authority",
  "Uganda National NGO Forum", "Women's Democracy Network", "ActionAid",
];

const POLICY_WINS = [
  { year: "2024", title: "Maternal Health Budget Increase", desc: "Influenced a 22% increase in national maternal health allocation." },
  { year: "2023", title: "Gender Equity Audit Law", desc: "Co-drafted a parliamentary brief adopted into 3 districts." },
  { year: "2023", title: "Child Nutrition Floor", desc: "Established minimum nutrition spending floor in 2 regions." },
  { year: "2022", title: "Open Budget Resolution", desc: "Civil society coalition that passed open budget transparency rules." },
];

const CRED = [
  { icon: ShieldCheck, label: "Registered NGO", sub: "Uganda NGO Board" },
  { icon: Building2, label: "Coalition Member", sub: "40+ CSOs" },
  { icon: Globe2, label: "OGP Partner", sub: "Open Gov. Partnership" },
  { icon: Award, label: "Award-winning", sub: "Civil Society Champion 2023" },
];

export function Advocacy() {
  return (
    <section id="advocacy" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl">
          <Reveal>
            <div className="inline-flex items-center gap-2 glass-card !rounded-full px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-pink-500" /> Advocacy & Trust
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-balance">
              Influence at the <span className="font-serif italic font-light text-[var(--text-muted)]">national level.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-lg text-[var(--text-muted)] leading-relaxed text-pretty">
              We work alongside governments, multilateral institutions, and civil society
              to translate community priorities into binding fiscal commitments.
            </p>
          </Reveal>
        </div>

        {/* Policy wins timeline */}
        <Reveal delay={0.3}>
          <div className="mt-14 grid lg:grid-cols-2 gap-5">
            {POLICY_WINS.map((w, i) => (
              <GlassCard key={i} tilt className="!p-7 group">
                <div className="flex items-start gap-5">
                  <div className="text-3xl font-bold gradient-text-static shrink-0">{w.year}</div>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight">{w.title}</h3>
                    <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">{w.desc}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </Reveal>

        {/* Credibility badges */}
        <Reveal delay={0.2}>
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-3">
            {CRED.map((c, i) => (
              <div key={i} className="glass-card !p-5 text-center">
                <c.icon className="h-6 w-6 mx-auto text-violet-400" />
                <div className="mt-3 text-sm font-semibold">{c.label}</div>
                <div className="text-xs text-[var(--text-muted)] mt-0.5">{c.sub}</div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Marquee partners */}
        <Reveal delay={0.3}>
          <div className="mt-20">
            <div className="text-center text-xs uppercase tracking-widest text-[var(--text-muted)]">
              In coalition with
            </div>
            <div className="mt-8 relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
              <div className="marquee-track flex gap-12 whitespace-nowrap">
                {[...PARTNERS, ...PARTNERS].map((p, i) => (
                  <div key={i} className="text-xl sm:text-2xl font-semibold text-[var(--text-subtle)] hover:text-[var(--text)] transition-colors">
                    {p}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
