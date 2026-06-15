import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Sparkles, ChevronDown } from "lucide-react";
import { MagneticButton } from "./ui/Glass";
import { useEngagement } from "../hooks/useEngagement";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { openQuestionnaire } = useEngagement();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.6], [1, 0.95]);

  const openGetInvolved = () => openQuestionnaire();
  const scrollToImpact = () => document.getElementById("impact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section ref={ref} id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-20">
      {/* Aurora layers */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 pointer-events-none">
        <div className="aurora w-[600px] h-[600px] -top-40 -left-40" style={{ background: "radial-gradient(circle, var(--glow-1), transparent 70%)" }} />
        <div className="aurora w-[700px] h-[700px] top-1/4 -right-40" style={{ background: "radial-gradient(circle, var(--glow-2), transparent 70%)" }} />
        <div className="aurora w-[500px] h-[500px] bottom-0 left-1/3" style={{ background: "radial-gradient(circle, var(--glow-3), transparent 70%)" }} />
      </motion.div>

      {/* Grid */}
      <div className="absolute inset-0 grid-bg opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      {/* Orbital ring */}
      <motion.div
        style={{ y: y2, rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none opacity-30"
      >
        <div className="absolute inset-0 rounded-full border border-dashed border-violet-500/30" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-violet-400 shadow-[0_0_20px_rgba(167,139,250,0.8)]" />
      </motion.div>

      <motion.div style={{ opacity, scale }} className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Pill */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex"
        >
          <div className="glass-card !rounded-full px-4 py-2 flex items-center gap-2 text-xs font-medium">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-[var(--text-muted)]">Advocating for fiscal justice in Uganda</span>
            <Sparkles className="h-3 w-3 text-violet-400" />
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          style={{ y: y3 }}
          className="mt-8 font-bold tracking-tight text-balance"
        >
          <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95]">
            {"Budgets that".split(" ").map((w, i) => (
              <motion.span
                key={i}
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block mr-3"
              >
                {w}
              </motion.span>
            ))}
          </span>
          <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] mt-2">
            <span className="font-serif italic font-light text-[var(--text-muted)]">see </span>
            <span className="gradient-text">women & children.</span>
          </span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-8 max-w-2xl mx-auto text-lg sm:text-xl text-[var(--text-muted)] text-pretty leading-relaxed"
        >
          EBUWACI influences fiscal policy, amplifies marginalized voices, and holds leaders accountable —
          so every shilling spent reflects the lives of those it touches.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <MagneticButton onClick={openGetInvolved}>
            Get Involved <ArrowRight className="h-4 w-4" />
          </MagneticButton>
          <MagneticButton variant="secondary" onClick={scrollToImpact}>
            Explore Impact
          </MagneticButton>
        </motion.div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-20 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-xs uppercase tracking-[0.2em] text-[var(--text-subtle)]"
        >
          <span>Policy Reform</span>
          <span className="h-1 w-1 rounded-full bg-current opacity-40" />
          <span>Grassroots Voice</span>
          <span className="h-1 w-1 rounded-full bg-current opacity-40" />
          <span>Fiscal Accountability</span>
          <span className="h-1 w-1 rounded-full bg-current opacity-40" />
          <span>Gender Equity</span>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToImpact}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 glass-card !rounded-full !p-3 hover:scale-110 transition-transform"
        aria-label="Scroll down"
      >
        <ChevronDown className="h-4 w-4" />
      </motion.button>
    </section>
  );
}
