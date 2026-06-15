import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { TrendingUp, ArrowUpRight } from "lucide-react";
import { Reveal } from "../hooks/useReveal";
import { GlassCard } from "./ui/Glass";
import { useEngagement } from "../hooks/useEngagement";
import { IMPACT_STORIES } from "./ImpactStoryModal";

interface CounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  decimals?: number;
}

function Counter({ end, suffix = "", prefix = "", duration = 2000, decimals = 0 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start: number | null = null;
    const ease = (t: number) => 1 - Math.pow(1 - t, 4);
    const tick = (now: number) => {
      if (start === null) start = now;
      const elapsed = now - start;
      const p = Math.min(elapsed / duration, 1);
      setValue(end * ease(p));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, end, duration]);

  return <span ref={ref}>{prefix}{value.toFixed(decimals)}{suffix}</span>;
}

const STATS = [
  { value: 2.4, suffix: "M", prefix: "", label: "Children impacted through policy", accent: "from-violet-500 to-fuchsia-500", id: "2.4M" },
  { value: 12, suffix: "", prefix: "", label: "Districts with active programs", accent: "from-cyan-500 to-blue-500", id: "12" },
  { value: 500, suffix: "+", prefix: "", label: "Youth budget fellows trained", accent: "from-pink-500 to-rose-500", id: "500" },
  { value: 18, suffix: "", prefix: "", label: "Policy reforms influenced", accent: "from-amber-500 to-orange-500", id: "18" },
  { value: 1200, suffix: "+", prefix: "", label: "Community advocates in network", accent: "from-emerald-500 to-teal-500", id: "1200" },
  { value: 76, suffix: "%", prefix: "", label: "Funds reaching target beneficiaries", accent: "from-indigo-500-to-purple-500" as string, id: "76" },
];

// Fix: one of the gradients had a typo
STATS[5].accent = "from-indigo-500 to-purple-500";

const TARGETS = [
  { label: "By 2027", title: "30 districts with gender-responsive budgets", pct: 40 },
  { label: "By 2027", title: "1,000,000 children in early-childhood programs", pct: 60 },
  { label: "By 2030", title: "National gender budget framework adopted", pct: 25 },
  { label: "By 2030", title: "Universal child investment floor established", pct: 15 },
];

export function Impact() {
  const { openImpact } = useEngagement();
  return (
    <section id="impact" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <Reveal>
            <div className="inline-flex items-center gap-2 glass-card !rounded-full px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
              <TrendingUp className="h-3 w-3 text-emerald-400" /> Measurable Change
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-balance">
              Numbers that <span className="font-serif italic font-light text-[var(--text-muted)]">tell a story.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-lg text-[var(--text-muted)] leading-relaxed text-pretty">
              We measure success in changed policies, redirected budgets, and lives improved.
              <span className="text-[var(--text)] font-medium"> Tap any number to read the story behind it.</span>
            </p>
          </Reveal>
        </div>

        {/* Stats Grid */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {STATS.map((s, i) => {
            const hasStory = !!IMPACT_STORIES[s.id];
            return (
              <Reveal key={i} delay={i * 0.08}>
                <button
                  onClick={() => hasStory && openImpact(s.id)}
                  className="w-full text-left group"
                  aria-label={hasStory ? `Read story behind ${s.label}` : s.label}
                  disabled={!hasStory}
                >
                  <GlassCard className={`!p-7 h-full ${hasStory ? "cursor-pointer" : ""}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className={`inline-block text-5xl md:text-6xl font-bold bg-gradient-to-br ${s.accent} bg-clip-text text-transparent tracking-tight`}>
                        <Counter end={s.value} suffix={s.suffix} prefix={s.prefix} decimals={s.value % 1 ? 1 : 0} />
                      </div>
                      {hasStory && (
                        <div className="opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity mt-2 h-8 w-8 grid place-items-center rounded-full bg-white/5 border border-white/10">
                          <ArrowUpRight className="h-3.5 w-3.5 text-violet-300" />
                        </div>
                      )}
                    </div>
                    <div className="mt-3 text-sm text-[var(--text-muted)] leading-relaxed">{s.label}</div>
                    {hasStory && (
                      <div className="mt-4 text-[10px] uppercase tracking-widest text-[var(--text-subtle)] group-hover:text-violet-400 transition-colors">
                        Click to read story →
                      </div>
                    )}
                  </GlassCard>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Targets */}
        <Reveal delay={0.3}>
          <div className="mt-16 glass-card !p-8 md:!p-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <div className="text-xs uppercase tracking-widest text-[var(--text-muted)]">Roadmap</div>
                <h3 className="mt-2 text-2xl md:text-3xl font-bold tracking-tight">Where we're going next</h3>
              </div>
              <div className="text-xs text-[var(--text-muted)]">Progress toward 2030 goals</div>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {TARGETS.map((t, i) => (
                <div key={i}>
                  <div className="flex items-baseline justify-between mb-2">
                    <span className="text-[10px] uppercase tracking-widest text-[var(--text-muted)]">{t.label}</span>
                    <span className="text-sm font-bold gradient-text-static">{t.pct}%</span>
                  </div>
                  <div className="text-sm font-medium mb-3">{t.title}</div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${t.pct}%` }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 1.4, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
