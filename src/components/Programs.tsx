import { motion } from "framer-motion";
import { BookOpen, Droplet, Briefcase, HeartHandshake, Shield, Stethoscope, Sprout, Users } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./ui";
import { useProgram, programsData } from "./ProgramModal";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen,
  Droplet,
  Briefcase,
  HeartHandshake,
  Shield,
  Stethoscope,
  Sprout,
  Users,
};

const programs = programsData.map((p, i) => {
  const iconKeys = ["BookOpen", "HeartHandshake", "Shield", "Stethoscope", "Droplet", "Sprout", "Briefcase", "Users"];
  return {
    ...p,
    icon: iconMap[iconKeys[i]],
    desc: p.short,
    stat: p.impact.split(";")[0].split(".")[0],
  };
});

export default function Programs() {
  const { openProgram } = useProgram();

  return (
    <section id="programs" className="relative py-24 md:py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-indigo-600 dark:text-indigo-400">
              What We Do
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-slate-900 dark:text-white">
              Programs that create
              <br />
              <span className="gradient-text">lasting change</span>
            </h2>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-300">
              Eight interconnected initiatives — click any card to explore the
              story, goals, and join the program.
            </p>
          </div>
        </Reveal>

        <Stagger className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {programs.map((p, i) => {
            const Icon = p.icon;
            return (
              <StaggerItem key={p.id}>
                <motion.button
                  onClick={() => openProgram(programsData[i])}
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className="glass-strong rounded-3xl p-6 h-full relative overflow-hidden group cursor-pointer text-left w-full"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${p.color} opacity-0 group-hover:opacity-[0.08] transition-opacity duration-500`} />
                  <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${p.color} opacity-20 rounded-full blur-3xl group-hover:opacity-40 transition-opacity`} />
                  <div className="relative">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center shadow-lg mb-4`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500 dark:text-slate-400 mb-2">
                      {p.tag}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 leading-snug">
                      {p.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                      {p.desc}
                    </p>
                    <div className="pt-4 border-t border-slate-200/60 dark:border-white/10 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                        {p.stat}
                      </span>
                      <span className="text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
                        →
                      </span>
                    </div>
                  </div>
                </motion.button>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
