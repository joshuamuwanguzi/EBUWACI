import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, Heart, Sparkles, Globe2 } from "lucide-react";
import { MagneticButton, TextReveal, useMouseParallax } from "./ui";
import { useQuestionnaire } from "./QuestionnaireProvider";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { openQuestionnaire } = useQuestionnaire();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  const parallax = useMouseParallax(30);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 px-4"
    >
      <motion.div
        style={{ opacity, scale }}
        className="relative z-10 max-w-6xl mx-auto text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-fuchsia-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-fuchsia-500" />
          </span>
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 tracking-wide uppercase">
            Transforming Communities Across Africa
          </span>
          <Sparkles className="w-3.5 h-3.5 text-fuchsia-500" />
        </motion.div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.05] mb-6">
          <span className="block text-slate-900 dark:text-white">
            <TextReveal text="Empowering" />
          </span>
          <span className="block gradient-text">
            <TextReveal text="Lives." delay={0.15} />
          </span>
          <span className="block text-slate-900 dark:text-white">
            <TextReveal text="Building Futures." delay={0.3} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          EBUWACI is a humanitarian movement championing education, advocacy,
          and sustainable development for women and children — one community at a time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton size="lg" variant="primary" onClick={() => openQuestionnaire()}>
            <span className="flex items-center gap-2">
              <Heart className="w-4 h-4" fill="currentColor" />
              Get Involved
            </span>
          </MagneticButton>
          <MagneticButton size="lg" variant="secondary" onClick={() => scrollTo("impact")}>
            Explore Our Impact
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          style={{ x: parallax.x, y: parallax.y }}
          className="mt-20 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 max-w-3xl mx-auto"
        >
          {[
            { label: "Communities Reached", value: "150+", icon: Globe2, id: "communities" },
            { label: "Lives Transformed", value: "50K+", icon: Heart, id: "lives" },
            { label: "Active Programs", value: "25", icon: Sparkles, id: "programs" },
          ].map((s) => (
            <motion.button
              key={s.id}
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              onClick={() => scrollTo("impact")}
              className="glass-strong rounded-2xl p-4 md:p-5 text-left relative overflow-hidden group cursor-pointer"
            >
              <div className="absolute -right-4 -top-4 w-20 h-20 bg-gradient-to-br from-indigo-400/20 to-fuchsia-400/20 rounded-full blur-2xl group-hover:from-indigo-400/40 group-hover:to-fuchsia-400/40 transition-all" />
              <s.icon className="w-4 h-4 text-indigo-500 mb-2 relative z-10" />
              <div className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white relative z-10">
                {s.value}
              </div>
              <div className="text-xs md:text-sm text-slate-600 dark:text-slate-400 relative z-10">
                {s.label}
              </div>
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          style={{ y: y1 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 dark:text-slate-400"
        >
          <span className="text-xs tracking-[0.3em] uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        style={{ y: y2 }}
        className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-indigo-400/20 blur-3xl"
      />
      <motion.div
        style={{ y: y1 }}
        className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-fuchsia-400/20 blur-3xl"
      />
    </section>
  );
}
