import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail } from "lucide-react";
import { TEAM, SITE_CONFIG } from "../data/content";
import { Reveal, Stagger } from "../hooks/useReveal";
import { GlassCard } from "../components/ui/Glass";
import { useApp } from "../hooks/useApp";

export function TeamPage() {
  const { setSearchOpen } = useApp();

  // Set page title for SEO
  useEffect(() => {
    document.title = "Our Team — EBUWACI";
  }, []);

  return (
    <div className="relative pt-32 pb-24 px-6 min-h-screen">
      <div className="absolute inset-0 dot-bg opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)] pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        <Reveal>
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-violet-400 mb-6 transition">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to home
          </Link>
          <div className="inline-flex items-center gap-2 glass-card !rounded-full px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
            Our team
          </div>
          <h1 className="mt-6 text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-balance">
            People behind the <span className="gradient-text-static">mission.</span>
          </h1>
          <p className="mt-6 text-lg text-[var(--text-muted)] max-w-2xl text-pretty">
            Researchers, organizers, technologists, and storytellers — united by a belief that budgets should serve the people.
          </p>
        </Reveal>

        <Stagger className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5" stagger={0.06}>
          {TEAM.map(t => (
            <GlassCard key={t.id} tilt id={t.id} className="!p-7 h-full">
              <div className={`h-20 w-20 rounded-2xl bg-gradient-to-br ${t.color} grid place-items-center text-white text-2xl font-bold shadow-lg`}>
                {t.initials}
              </div>
              <h2 className="mt-5 text-xl font-bold tracking-tight">{t.name}</h2>
              <div className="text-sm text-[var(--text-muted)] mt-0.5">{t.role}</div>
              <p className="mt-4 text-sm text-[var(--text-muted)] leading-relaxed">{t.bio}</p>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-400 hover:gap-2 transition-all"
              >
                <Mail className="h-3.5 w-3.5" /> Get in touch
              </a>
            </GlassCard>
          ))}
        </Stagger>

        <Reveal delay={0.3}>
          <div className="mt-16 text-center">
            <button
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 rounded-full glass-card !px-5 !py-2.5 text-sm font-semibold hover:border-violet-400/40"
            >
              <kbd className="bg-white/10 px-1.5 rounded text-[10px]">⌘K</kbd> Search the team
            </button>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
