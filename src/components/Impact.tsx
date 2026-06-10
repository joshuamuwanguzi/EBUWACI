import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Reveal } from "./ui";
import { useImpactStory, impactStories } from "./ImpactStoryProvider";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const duration = 2200;
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setDisplay(Math.floor(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

const statsData = [
  { id: "lives", value: 50, suffix: "K+", label: "Lives Transformed", sub: "Since 2014", display: "50K+" },
  { id: "communities", value: 150, suffix: "+", label: "Communities Served", sub: "Across 12 regions", display: "150+" },
  { id: "programs", value: 25, suffix: "", label: "Active Programs", sub: "Running simultaneously", display: "25" },
  { id: "girls", value: 8500, suffix: "+", label: "Girls Educated", sub: "Through scholarships", display: "8,500+" },
  { id: "wells", value: 62, suffix: "", label: "Clean Water Wells", sub: "Still operational", display: "62" },
  { id: "partners", value: 40, suffix: "+", label: "Partner Organizations", sub: "Global network", display: "40+" },
];

export default function Impact() {
  const { openStory } = useImpactStory();

  return (
    <section id="impact" className="relative py-24 md:py-32 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-50/40 dark:via-indigo-950/20 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-indigo-600 dark:text-indigo-400">
              Measurable Impact
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-slate-900 dark:text-white">
              Numbers tell stories
              <br />
              <span className="gradient-text">of real change</span>
            </h2>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-300">
              Hover for insights. Click any stat to discover the story behind
              the number and the people who made it possible.
            </p>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {statsData.map((s, i) => {
            const story = impactStories.find((st) => st.id === s.id);
            return (
              <motion.button
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, scale: 1.02 }}
                onClick={() => story && openStory(story)}
                className="glass-strong rounded-3xl p-8 relative overflow-hidden group cursor-pointer text-left"
              >
                <div className="absolute -top-16 -right-16 w-40 h-40 bg-gradient-to-br from-indigo-400/30 to-fuchsia-400/30 rounded-full blur-3xl opacity-50 group-hover:opacity-80 transition-opacity" />
                <div className="relative">
                  <div className="text-5xl md:text-6xl font-black gradient-text tracking-tight leading-none mb-3">
                    <Counter value={s.value} suffix={s.suffix} />
                  </div>
                  <div className="text-base font-semibold text-slate-900 dark:text-white mb-1">
                    {s.label}
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400 mb-3">
                    {s.sub}
                  </div>
                  <div className="flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-1 transition-all">
                    Read the story
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
