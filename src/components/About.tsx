import { motion } from "framer-motion";
import { Heart, Shield, Users, Lightbulb, ArrowUpRight } from "lucide-react";
import { Reveal, Stagger } from "../hooks/useReveal";
import { GlassCard } from "./ui/Glass";

const VALUES = [
  {
    icon: Heart,
    title: "Compassion First",
    desc: "Every policy decision passes through the lens of lived experience — especially of women and children at the margins.",
  },
  {
    icon: Shield,
    title: "Fiscal Integrity",
    desc: "We believe public money is a public trust. We track it, question it, and demand it serves the people who need it most.",
  },
  {
    icon: Users,
    title: "Grassroots Power",
    desc: "Real change starts at the community level. We invest in local leaders, mothers, and youth to lead the conversation.",
  },
  {
    icon: Lightbulb,
    title: "Evidence & Action",
    desc: "Data drives our advocacy. Stories drive our urgency. Together, they shape budgets that work for everyone.",
  },
];

const TIMELINE = [
  { year: "2014", title: "Founded in Kampala", desc: "EBUWACI emerges from a coalition of women activists, researchers, and policy advocates." },
  { year: "2017", title: "First Gender Budget Audit", desc: "Pioneered Uganda's first district-level gender-responsive budget analysis." },
  { year: "2020", title: "National Coalition", desc: "Convened 40+ CSOs to advance child-centered fiscal policy at the national level." },
  { year: "2023", title: "Youth Parliament", desc: "Launched a national youth program training 500+ young advocates in budget literacy." },
  { year: "2025", title: "Policy Wins", desc: "Influenced 3 major budget allocations for maternal health and education across 12 districts." },
];

export function About() {
  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <Reveal>
              <div className="inline-flex items-center gap-2 glass-card !rounded-full px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-500" /> Our Story
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-balance">
                We are the <span className="font-serif italic font-light text-[var(--text-muted)]">voice</span> in the room
                <span className="gradient-text-static"> where money is decided.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-lg text-[var(--text-muted)] leading-relaxed text-pretty">
                EBUWACI is a Ugandan non-profit that works at the intersection of fiscal policy, gender justice, and child rights.
                For over a decade, we have been asking a simple but radical question:
                <span className="text-[var(--text)] font-semibold"> what if every budget reflected the lives of those it touches?</span>
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="glass-card !p-5">
                  <div className="text-3xl font-bold gradient-text-static">10+</div>
                  <div className="text-xs text-[var(--text-muted)] mt-1">Years of impact</div>
                </div>
                <div className="glass-card !p-5">
                  <div className="text-3xl font-bold gradient-text-static">12</div>
                  <div className="text-xs text-[var(--text-muted)] mt-1">Districts reached</div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <Stagger className="grid sm:grid-cols-2 gap-4">
              {VALUES.map((v, i) => (
                <GlassCard key={i} tilt className="!p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-white/10">
                    <v.icon className="h-5 w-5 text-violet-300" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{v.title}</h3>
                  <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">{v.desc}</p>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-violet-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <ArrowUpRight className="h-3 w-3" />
                  </div>
                </GlassCard>
              ))}
            </Stagger>

            <Reveal delay={0.2}>
              <div className="glass-card !p-8 mt-6">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-semibold">Our Journey</h3>
                  <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider">2014 → Today</span>
                </div>
                <div className="space-y-1">
                  {TIMELINE.map((t, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      className="grid grid-cols-[80px_1fr] gap-4 group"
                    >
                      <div className="relative pt-3">
                        <div className="text-2xl font-bold gradient-text-static">{t.year}</div>
                        <div className="absolute top-12 left-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 to-transparent group-last:hidden" />
                      </div>
                      <div className="border-b border-[var(--border)] pb-5 group-last:border-0">
                        <div className="text-sm font-semibold">{t.title}</div>
                        <div className="text-sm text-[var(--text-muted)] mt-1">{t.desc}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
