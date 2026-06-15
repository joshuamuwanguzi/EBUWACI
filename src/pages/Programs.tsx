import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Reveal, Stagger } from "../hooks/useReveal";
import { GlassCard } from "../components/ui/Glass";
import { useEngagement } from "../hooks/useEngagement";
import { PROGRAMS_DETAIL } from "../components/ProgramModal";

export function ProgramsPage() {
  const { openProgram } = useEngagement();

  useEffect(() => {
    document.title = "Programs — EBUWACI";
  }, []);

  return (
    <div className="relative pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-violet-400 mb-6 transition">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to home
          </Link>
          <div className="inline-flex items-center gap-2 glass-card !rounded-full px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" /> What We Do
          </div>
          <h1 className="mt-6 text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-balance">
            Six programs. <span className="font-serif italic font-light text-[var(--text-muted)]">One mission.</span>
          </h1>
          <p className="mt-6 text-lg text-[var(--text-muted)] max-w-2xl text-pretty">
            We work across policy, community, and research to ensure public resources flow
            where they are needed most — and that those closest to the problem lead the solution.
          </p>
        </Reveal>

        <Stagger className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5" stagger={0.08}>
          {PROGRAMS_DETAIL.map((p) => (
            <button
              key={p.id}
              onClick={() => openProgram(p.id)}
              className="text-left group"
              aria-label={`Learn more about ${p.title}`}
            >
              <GlassCard tilt className="relative !p-7 h-full flex flex-col cursor-pointer">
                <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${p.color} opacity-60`} />
                <div className="flex items-start justify-between">
                  <div className={`h-12 w-12 grid place-items-center rounded-2xl bg-gradient-to-br ${p.color} shadow-lg`}>
                    <p.icon className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-subtle)]">{p.tag}</span>
                </div>
                <h2 className="mt-6 text-xl font-semibold tracking-tight">{p.title}</h2>
                <p className="mt-3 text-sm text-[var(--text-muted)] leading-relaxed flex-1">{p.desc}</p>
                <div className="mt-5 pt-5 border-t border-[var(--border)] space-y-1.5">
                  {p.stats.map((s, j) => (
                    <div key={j} className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                      <span className="h-1 w-1 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400" />
                      {s}
                    </div>
                  ))}
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold gradient-text-static opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity">
                  View program <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </GlassCard>
            </button>
          ))}
        </Stagger>
      </div>
    </div>
  );
}


