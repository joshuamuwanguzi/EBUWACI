import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="relative py-40 px-6 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

      <motion.div style={{ y, opacity }} className="max-w-5xl mx-auto text-center relative">
        <div className="text-xs uppercase tracking-[0.3em] text-[var(--text-muted)] mb-8">Our Manifesto</div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-[1.05]">
          <span className="text-[var(--text)]">A budget is </span>
          <span className="font-serif italic font-light text-[var(--text-muted)]">not</span>
          <span className="text-[var(--text)]"> a spreadsheet.</span>
          <br />
          <span className="gradient-text">It's a moral document.</span>
        </h2>
        <p className="mt-10 text-lg sm:text-xl text-[var(--text-muted)] leading-relaxed max-w-3xl mx-auto text-pretty">
          Every line item is a choice. Every allocation is a value statement.
          And behind every number is a child who deserves schools, a mother who deserves health,
          a family that deserves dignity.
        </p>
        <p className="mt-6 text-base text-[var(--text-subtle)] max-w-2xl mx-auto text-pretty">
          We exist to make those choices visible — and to make sure the people most affected
          have a voice in the rooms where those choices are made.
        </p>
      </motion.div>
    </section>
  );
}
