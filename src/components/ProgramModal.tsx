import { createContext, useContext, useState, ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowRight, Check } from "lucide-react";
import { useQuestionnaire } from "./QuestionnaireProvider";

export type Program = {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  tag: string;
  color: string;
  short: string;
  description: string;
  goals: string[];
  impact: string;
  regions: string;
};

const programsData: Program[] = [
  {
    id: "girls-education",
    icon: () => null,
    title: "Girls' Education Initiative",
    tag: "Education",
    color: "from-indigo-500 to-violet-500",
    short: "Scholarships, school supplies, and mentorship for girls in rural communities.",
    description:
      "Our flagship program breaks the poverty cycle through learning. From primary school to university, we fund tuition, uniforms, books, and mentorship — so girls can dream bigger than their circumstances.",
    goals: [
      "Keep 10,000 girls in school by 2027",
      "Build 5 new girls' hostels in rural regions",
      "Train 400 female mentors across communities",
    ],
    impact: "8,500 girls currently enrolled with a 94% retention rate.",
    regions: "Nigeria · Uganda · Kenya · Ghana",
  },
  {
    id: "women-economic",
    icon: () => null,
    title: "Women's Economic Empowerment",
    tag: "Livelihood",
    color: "from-fuchsia-500 to-pink-500",
    short: "Microfinance, vocational training, and cooperative networks for women.",
    description:
      "We provide seed capital, business training, and cooperative structures so women can build sustainable livelihoods. Graduates go on to employ others, multiplying impact.",
    goals: [
      "Disburse $2M in micro-loans by 2026",
      "Train 5,000 women in digital skills",
      "Launch 200 women-led cooperatives",
    ],
    impact: "2,400 women have launched businesses; average income increase of 240%.",
    regions: "East & West Africa",
  },
  {
    id: "child-protection",
    icon: () => null,
    title: "Child Protection Program",
    tag: "Protection",
    color: "from-cyan-500 to-blue-500",
    short: "Safe spaces, legal aid, and psychosocial support for children.",
    description:
      "For children affected by conflict, abuse, and displacement, we provide safe houses, trauma counseling, legal representation, and reunification support.",
    goals: [
      "Reunite 500 displaced children with families",
      "Train 1,000 community child-protection agents",
      "Establish 30 new safe houses",
    ],
    impact: "3,200 children currently in our protection network.",
    regions: "Conflict-affected regions",
  },
  {
    id: "maternal-health",
    icon: () => null,
    title: "Maternal Health Outreach",
    tag: "Health",
    color: "from-rose-500 to-pink-500",
    short: "Mobile clinics, prenatal care, and nutrition support.",
    description:
      "Healthy mothers raise healthy communities. Our mobile clinics reach remote villages with prenatal care, safe delivery support, postnatal checkups, and nutrition programs.",
    goals: [
      "Reduce maternal mortality in partner communities by 50%",
      "Deploy 40 more mobile clinics",
      "Train 600 community health workers",
    ],
    impact: "15,000 consultations last year; zero maternal deaths in 12 clinics.",
    regions: "Rural Nigeria · Uganda · Malawi",
  },
  {
    id: "clean-water",
    icon: () => null,
    title: "Clean Water & Sanitation",
    tag: "WASH",
    color: "from-sky-500 to-cyan-500",
    short: "Boreholes, sanitation education, and hygiene kits.",
    description:
      "Access to clean water changes everything — health, education, dignity. We drill boreholes, install handpumps, and train communities to maintain them for decades.",
    goals: [
      "Drill 40 new wells by 2026",
      "Train 80 water committees",
      "Reach 100,000 more people with clean water",
    ],
    impact: "62 operational wells serving 180,000 people today.",
    regions: "Arid regions across Africa",
  },
  {
    id: "climate-agriculture",
    icon: () => null,
    title: "Climate-Smart Agriculture",
    tag: "Sustainability",
    color: "from-emerald-500 to-teal-500",
    short: "Regenerative techniques for women farmers.",
    description:
      "We train women farmers in regenerative agriculture, drought-resistant crops, and market access — feeding families while healing the land.",
    goals: [
      "Train 5,000 farmers in climate-smart techniques",
      "Restore 10,000 hectares of degraded land",
      "Double average crop yields in partner communities",
    ],
    impact: "1,800 farmers trained; average yield increase of 85%.",
    regions: "Sahel & East Africa",
  },
  {
    id: "youth-skills",
    icon: () => null,
    title: "Youth Skills & Entrepreneurship",
    tag: "Skills",
    color: "from-amber-500 to-orange-500",
    short: "Digital literacy, tailoring, carpentry, and business bootcamps.",
    description:
      "Young people need pathways to dignified work. Our bootcamps combine hard skills, soft skills, and startup capital to launch youth into sustainable careers.",
    goals: [
      "Graduate 4,000 youth by 2027",
      "Launch 100 youth-led startups",
      "Achieve 75% employment rate for graduates",
    ],
    impact: "1,500 youth have graduated; 68% in employment within 6 months.",
    regions: "Urban & peri-urban Africa",
  },
  {
    id: "peacebuilding",
    icon: () => null,
    title: "Community Peacebuilding",
    tag: "Advocacy",
    color: "from-violet-500 to-purple-500",
    short: "Dialogue circles and leadership training.",
    description:
      "We train local leaders in conflict resolution and community dialogue, turning tension into collaboration across ethnic, religious, and regional lines.",
    goals: [
      "Train 1,000 peace ambassadors",
      "Facilitate 200 community dialogues",
      "Establish 50 local peace committees",
    ],
    impact: "40 communities have seen measurable reductions in inter-group violence.",
    regions: "Post-conflict regions",
  },
];

export { programsData };

type Ctx = {
  openProgram: (p: Program) => void;
};
const ProgCtx = createContext<Ctx | undefined>(undefined);

export function ProgramProvider({ children }: { children: ReactNode }) {
  const [program, setProgram] = useState<Program | null>(null);
  const { openQuestionnaire } = useQuestionnaire();

  const openProgram = (p: Program) => setProgram(p);

  const close = () => setProgram(null);

  const handleJoin = () => {
    if (!program) return;
    const p = program;
    close();
    setTimeout(() => {
      openQuestionnaire({
        prefill: {
          interests: [p.tag.toLowerCase()],
        },
        contextLabel: `Joining: ${p.title}`,
      });
    }, 350);
  };

  return (
    <ProgCtx.Provider value={{ openProgram }}>
      {children}
      <AnimatePresence>
        {program && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
              className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className="fixed inset-x-4 top-[5vh] bottom-[5vh] sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:top-[6vh] sm:bottom-auto sm:w-[720px] sm:max-w-[92vw] sm:max-h-[88vh] z-[81] glass-strong rounded-[2rem] overflow-hidden flex flex-col shadow-2xl"
            >
              <div className={`relative h-36 bg-gradient-to-br ${program.color} flex-shrink-0`}>
                <button
                  onClick={close}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-80">
                    {program.tag}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold leading-tight">{program.title}</h3>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 md:p-8">
                <p className="text-base md:text-lg text-slate-700 dark:text-slate-200 leading-relaxed mb-6">
                  {program.description}
                </p>

                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <div className="glass rounded-2xl p-5">
                    <div className="text-[10px] font-bold tracking-widest uppercase text-indigo-600 dark:text-indigo-400 mb-2">
                      Impact to date
                    </div>
                    <div className="text-slate-900 dark:text-white font-semibold leading-snug">
                      {program.impact}
                    </div>
                  </div>
                  <div className="glass rounded-2xl p-5">
                    <div className="text-[10px] font-bold tracking-widest uppercase text-indigo-600 dark:text-indigo-400 mb-2">
                      Regions served
                    </div>
                    <div className="text-slate-900 dark:text-white font-semibold leading-snug">
                      {program.regions}
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="text-xs font-bold tracking-widest uppercase text-indigo-600 dark:text-indigo-400 mb-3">
                    Strategic goals
                  </div>
                  <ul className="space-y-2">
                    {program.goals.map((g, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.08 }}
                        className="flex items-start gap-3 text-slate-700 dark:text-slate-200"
                      >
                        <span className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{g}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-5 md:p-6 border-t border-slate-200/60 dark:border-white/5 flex items-center justify-between gap-3 bg-white/30 dark:bg-black/20">
                <button
                  onClick={close}
                  className="px-4 py-2.5 rounded-full text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={handleJoin}
                  className="px-5 py-2.5 rounded-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white font-semibold shadow-lg shadow-indigo-500/30 hover:scale-[1.03] transition-all flex items-center gap-1.5"
                >
                  Join this program
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </ProgCtx.Provider>
  );
}

export function useProgram() {
  const ctx = useContext(ProgCtx);
  if (!ctx) throw new Error("useProgram must be used within ProgramProvider");
  return ctx;
}
