import { motion } from "framer-motion";
import { Megaphone, FileText, Globe, Users } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./ui";

const advocacies = [
  {
    icon: FileText,
    title: "Policy Reform",
    text: "Advocating for gender-responsive budgets, child protection laws, and anti-trafficking frameworks at national and regional levels.",
  },
  {
    icon: Globe,
    title: "Global Coalitions",
    text: "Partnering with UN agencies, AU bodies, and grassroots networks to amplify African women's voices on the world stage.",
  },
  {
    icon: Users,
    title: "Community Mobilization",
    text: "Training local advocates and traditional leaders to champion women's rights within cultural contexts and belief systems.",
  },
  {
    icon: Megaphone,
    title: "Public Campaigns",
    text: "Year-round digital and on-the-ground campaigns on issues like ending child marriage and promoting menstrual equity.",
  },
];

export default function Advocacy() {
  return (
    <section id="advocacy" className="relative py-24 md:py-32 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Reveal>
              <span className="text-xs font-bold tracking-[0.3em] uppercase text-indigo-600 dark:text-indigo-400">
                Our Advocacy
              </span>
              <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-slate-900 dark:text-white">
                Speaking up
                <br />
                <span className="gradient-text">where it matters most.</span>
              </h2>
              <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                EBUWACI doesn't just deliver services — we shape the systems
                that determine whether those services are needed in the first
                place. Our advocacy work reaches parliaments, boardrooms, and
                village squares alike.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 glass-strong rounded-2xl p-6 border-l-4 border-indigo-500">
                <div className="text-xs font-bold tracking-widest uppercase text-indigo-600 dark:text-indigo-400 mb-2">
                  Recent Win · 2025
                </div>
                <p className="text-slate-800 dark:text-slate-100 font-medium">
                  Our coalition's two-year campaign resulted in three regional
                  governments adopting a comprehensive Child Protection Act.
                </p>
              </div>
            </Reveal>
          </div>

          <Stagger className="grid sm:grid-cols-2 gap-4">
            {advocacies.map((a, i) => (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="glass-strong rounded-3xl p-6 h-full relative overflow-hidden group"
                >
                  <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br from-indigo-400/20 to-fuchsia-400/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                  <div className="relative">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-indigo-500/30 mb-4">
                      <a.icon className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                      {a.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {a.text}
                    </p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
