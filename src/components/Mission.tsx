import { motion } from "framer-motion";
import { Heart, Leaf, Users, BookOpen } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./ui";
import { useQuestionnaire } from "./QuestionnaireProvider";

const pillars = [
  {
    icon: BookOpen,
    title: "Education",
    text: "Scholarships, literacy programs, and vocational training that open doors for girls and women in underserved regions.",
  },
  {
    icon: Users,
    title: "Advocacy",
    text: "Amplifying voices for policy change, gender equity, and the protection of children's rights across the continent.",
  },
  {
    icon: Heart,
    title: "Care",
    text: "Emergency relief, trauma counseling, and healthcare outreach to communities facing crisis and displacement.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    text: "Climate-resilient agriculture, clean water access, and income-generating projects that endure beyond grants.",
  },
];

export default function Mission() {
  const { openQuestionnaire } = useQuestionnaire();

  return (
    <section
      id="mission"
      className="relative py-24 md:py-32 px-4 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <Reveal>
              <span className="text-xs font-bold tracking-[0.3em] uppercase text-indigo-600 dark:text-indigo-400">
                Our Mission
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-slate-900 dark:text-white">
                A continent rising,
                <br />
                <span className="gradient-text">one woman</span>,
                <br />
                one child at a time.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                Founded on the belief that every woman carries unbounded potential
                and every child deserves safety and opportunity, EBUWACI designs
                grassroots interventions with global standards. We walk alongside
                communities — not above them.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <button
                onClick={() => openQuestionnaire({ contextLabel: "Join the mission" })}
                className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white text-sm font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:scale-[1.03] transition-all"
              >
                <Heart className="w-3.5 h-3.5" fill="currentColor" />
                Join the mission
              </button>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Stagger className="grid sm:grid-cols-2 gap-5">
              {pillars.map((p, i) => (
                <StaggerItem key={i}>
                  <motion.div
                    whileHover={{ y: -8 }}
                    className="glass-strong rounded-3xl p-6 md:p-7 h-full relative overflow-hidden group"
                  >
                    <div className="absolute -top-16 -right-16 w-40 h-40 bg-gradient-to-br from-indigo-400/30 via-fuchsia-400/20 to-transparent rounded-full blur-3xl opacity-60 group-hover:opacity-100 transition-opacity" />
                    <div className="relative">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-indigo-500/30 mb-5">
                        <p.icon className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                        {p.title}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                        {p.text}
                      </p>
                    </div>
                  </motion.div>
                </StaggerItem>
              ))}
            </Stagger>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-5 glass-strong rounded-3xl p-8 md:p-10 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-fuchsia-500/5 to-transparent" />
              <div className="relative">
                <div className="text-xs font-bold tracking-[0.3em] uppercase text-indigo-600 dark:text-indigo-400 mb-3">
                  Founder's Note
                </div>
                <p className="text-xl md:text-2xl font-medium italic text-slate-800 dark:text-slate-100 leading-snug">
                  "When we lift one woman, we lift a family. When we educate a
                  child, we shape a generation. This is the heartbeat of EBUWACI."
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 flex items-center justify-center text-white font-bold">
                    EB
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">
                      Ebuwaci Leadership
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">
                      Since 2014 · Across 12 regions
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
