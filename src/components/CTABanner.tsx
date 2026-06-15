import { ArrowRight, Heart, Users, Handshake } from "lucide-react";
import { Reveal } from "../hooks/useReveal";
import { MagneticButton } from "./ui/Glass";
import { useEngagement } from "../hooks/useEngagement";

const CTAS: { icon: any; title: string; desc: string; color: string; role: "donor" | "volunteer" | "partner" }[] = [
  { icon: Heart, title: "Donate", desc: "Fund policy work that protects women & children", color: "from-pink-500 to-rose-500", role: "donor" },
  { icon: Users, title: "Volunteer", desc: "Give your time, your voice, your skills", color: "from-violet-500 to-fuchsia-500", role: "volunteer" },
  { icon: Handshake, title: "Partner", desc: "Build with us — at scale, with impact", color: "from-cyan-500 to-blue-500", role: "partner" },
];

export function CTABanner() {
  const { openQuestionnaire } = useEngagement();
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl glass-card !p-0">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/30 via-fuchsia-600/20 to-cyan-500/30" />
            <div className="absolute inset-0 grid-bg opacity-40" />
            <div className="aurora w-[500px] h-[500px] -top-40 -right-40 opacity-50" style={{ background: "radial-gradient(circle, var(--glow-1), transparent 70%)" }} />

            <div className="relative p-8 sm:p-12 md:p-16">
              <div className="max-w-3xl">
                <div className="text-xs uppercase tracking-widest text-[var(--text-muted)]">Join us</div>
                <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-balance">
                  Every budget tells a <span className="gradient-text-static">story.</span>
                  <br />
                  <span className="font-serif italic font-light text-[var(--text-muted)]">Help us rewrite it.</span>
                </h2>
                <p className="mt-6 text-lg text-[var(--text-muted)] leading-relaxed max-w-2xl text-pretty">
                  Whether you have 5 minutes, 5 hours, or 5 million — there's a place for you in this movement.
                </p>
              </div>

              <div className="mt-10 grid sm:grid-cols-3 gap-3">
                {CTAS.map((c, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => openQuestionnaire({ role: c.role })}
                    className="group relative glass-card !p-6 hover:!border-violet-400/40 transition-all text-left"
                  >
                    <div className={`h-11 w-11 rounded-2xl bg-gradient-to-br ${c.color} grid place-items-center shadow-lg`}>
                      <c.icon className="h-5 w-5 text-white" />
                    </div>
                    <div className="mt-4 text-lg font-semibold tracking-tight">{c.title}</div>
                    <div className="text-sm text-[var(--text-muted)] mt-1">{c.desc}</div>
                    <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold gradient-text-static group-hover:gap-2 transition-all">
                      Get started <ArrowRight className="h-3 w-3" />
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-10 flex flex-col sm:flex-row items-center gap-3">
                <MagneticButton onClick={() => openQuestionnaire()}>
                  Start today <ArrowRight className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton variant="secondary" onClick={() => document.getElementById("quiz")?.scrollIntoView({ behavior: "smooth" })}>
                  Find your role
                </MagneticButton>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
