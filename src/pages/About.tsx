import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Heart, Shield, Users, Lightbulb } from "lucide-react";
import { Reveal, Stagger } from "../hooks/useReveal";
import { GlassCard } from "../components/ui/Glass";
import { TEAM } from "../data/content";

const VALUES = [
  { icon: Heart, title: "Compassion First", desc: "Every policy decision passes through the lens of lived experience — especially of women and children at the margins.", color: "from-pink-500 to-rose-500" },
  { icon: Shield, title: "Fiscal Integrity", desc: "We believe public money is a public trust. We track it, question it, and demand it serves the people who need it most.", color: "from-violet-500 to-fuchsia-500" },
  { icon: Users, title: "Grassroots Power", desc: "Real change starts at the community level. We invest in local leaders, mothers, and youth to lead the conversation.", color: "from-cyan-500 to-blue-500" },
  { icon: Lightbulb, title: "Evidence & Action", desc: "Data drives our advocacy. Stories drive our urgency. Together, they shape budgets that work for everyone.", color: "from-amber-500 to-orange-500" },
];

const TIMELINE = [
  { year: "2014", title: "Founded in Kampala", desc: "EBUWACI emerges from a coalition of women activists, researchers, and policy advocates." },
  { year: "2017", title: "First Gender Budget Audit", desc: "Pioneered Uganda's first district-level gender-responsive budget analysis." },
  { year: "2020", title: "National Coalition", desc: "Convened 40+ CSOs to advance child-centered fiscal policy at the national level." },
  { year: "2023", title: "Youth Parliament", desc: "Launched a national youth program training 500+ young advocates in budget literacy." },
  { year: "2025", title: "Policy Wins", desc: "Influenced 3 major budget allocations for maternal health and education across 12 districts." },
];

export function AboutPage() {
  useEffect(() => {
    document.title = "About — EBUWACI";
  }, []);

  return (
    <div className="relative pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-violet-400 mb-6 transition">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to home
          </Link>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="inline-flex items-center gap-2 glass-card !rounded-full px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-500" /> Our Story
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-balance">
                We are the <span className="font-serif italic font-light text-[var(--text-muted)]">voice</span> in the room
                <span className="gradient-text-static"> where money is decided.</span>
              </h1>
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
                <div className="glass-card !p-5">
                  <div className="text-3xl font-bold gradient-text-static">2.4M+</div>
                  <div className="text-xs text-[var(--text-muted)] mt-1">Children impacted</div>
                </div>
                <div className="glass-card !p-5">
                  <div className="text-3xl font-bold gradient-text-static">18</div>
                  <div className="text-xs text-[var(--text-muted)] mt-1">Policy reforms</div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <Stagger className="grid sm:grid-cols-2 gap-4" stagger={0.08}>
              {VALUES.map((v, i) => (
                <GlassCard key={i} tilt className="!p-7">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${v.color} shadow-lg`}>
                    <v.icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{v.title}</h3>
                  <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">{v.desc}</p>
                </GlassCard>
              ))}
            </Stagger>

            <Reveal delay={0.2}>
              <div className="glass-card !p-8">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-semibold">Our Journey</h3>
                  <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider">2014 → Today</span>
                </div>
                <div className="space-y-1">
                  {TIMELINE.map((t, i) => (
                    <div key={i} className="grid grid-cols-[80px_1fr] gap-4 group">
                      <div className="relative pt-3">
                        <div className="text-2xl font-bold gradient-text-static">{t.year}</div>
                        <div className="absolute top-12 left-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 to-transparent group-last:hidden" />
                      </div>
                      <div className="border-b border-[var(--border)] pb-5 group-last:border-0">
                        <div className="text-sm font-semibold">{t.title}</div>
                        <div className="text-sm text-[var(--text-muted)] mt-1">{t.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Team */}
        <Reveal delay={0.3}>
          <div className="mt-24">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <div className="text-xs uppercase tracking-widest text-[var(--text-muted)]">Our team</div>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">People behind the work</h2>
              </div>
              <Link to="/team" className="text-sm font-semibold text-violet-400 hover:underline hidden sm:inline">View all →</Link>
            </div>
            <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" stagger={0.06}>
              {TEAM.map(t => (
                <GlassCard key={t.id} tilt className="!p-6">
                  <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${t.color} grid place-items-center text-white text-lg font-bold shadow-lg`}>
                    {t.initials}
                  </div>
                  <h3 className="mt-4 text-base font-bold">{t.name}</h3>
                  <div className="text-xs text-[var(--text-muted)]">{t.role}</div>
                </GlassCard>
              ))}
            </Stagger>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
