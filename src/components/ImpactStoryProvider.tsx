import { createContext, useContext, useState, ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, TrendingUp } from "lucide-react";

export type ImpactStory = {
  id: string;
  value: string;
  label: string;
  sub: string;
  title: string;
  story: string;
  quote: string;
  author: string;
  timeline: { year: string; event: string }[];
};

export const impactStories: ImpactStory[] = [
  {
    id: "lives",
    value: "50K+",
    label: "Lives Transformed",
    sub: "Since 2014",
    title: "From one woman to fifty thousand lives",
    story:
      "EBUWACI began with a single community of 120 women. A decade later, through education, health, and livelihood interventions, we've directly impacted over 50,000 lives and indirectly reached over 200,000 family members.",
    quote:
      "I never thought a training could change my life. Today I employ three women. That's EBUWACI.",
    author: "Grace M., Uganda",
    timeline: [
      { year: "2014", event: "First 120 women trained" },
      { year: "2017", event: "Reached 5,000 lives" },
      { year: "2020", event: "Expanded to 8 countries" },
      { year: "2023", event: "25,000 milestone" },
      { year: "2025", event: "50,000 lives transformed" },
    ],
  },
  {
    id: "communities",
    value: "150+",
    label: "Communities Served",
    sub: "Across 12 regions",
    title: "A movement that crosses borders",
    story:
      "From Lagos to Nairobi, Accra to Kampala, our community-first approach has earned trust in 150+ communities. We never parachute in — we build with local leaders who know their context best.",
    quote:
      "EBUWACI listened first. That's why the work has lasted.",
    author: "Community elder, Kenya",
    timeline: [
      { year: "2014", event: "3 communities in Nigeria" },
      { year: "2016", event: "Expanded to East Africa" },
      { year: "2019", event: "50 communities" },
      { year: "2022", event: "100 communities" },
      { year: "2025", event: "150+ active communities" },
    ],
  },
  {
    id: "programs",
    value: "25",
    label: "Active Programs",
    sub: "Running simultaneously",
    title: "Eight pillars, many faces",
    story:
      "Our programs are interconnected — education feeds health outcomes, economic empowerment strengthens families, clean water unlocks school attendance. Twenty-five active initiatives weave together into one ecosystem of change.",
    quote:
      "You can't pull one thread. It's all connected.",
    author: "Program director, EBUWACI",
    timeline: [
      { year: "2014", event: "1 program (education)" },
      { year: "2017", event: "4 core programs" },
      { year: "2020", event: "8 pillar framework" },
      { year: "2025", event: "25 active initiatives" },
    ],
  },
  {
    id: "girls",
    value: "8,500+",
    label: "Girls Educated",
    sub: "Through scholarships",
    title: "Classrooms where dreams take root",
    story:
      "Every scholarship represents a girl who would have been pulled out of school. Every year of schooling increases her lifetime earnings by 10–20%. Our 94% retention rate is proof that when girls are supported, they soar.",
    quote:
      "I was told girls don't need books. EBUWACI believed I did. Now I'm studying medicine.",
    author: "Amina K., Nigeria",
    timeline: [
      { year: "2015", event: "First 40 scholarships" },
      { year: "2018", event: "1,000 girls enrolled" },
      { year: "2021", event: "5,000 girls" },
      { year: "2025", event: "8,500 girls in school" },
    ],
  },
  {
    id: "wells",
    value: "62",
    label: "Clean Water Wells",
    sub: "Still operational",
    title: "Water is the first miracle",
    story:
      "Our 97% well-operational rate is industry-leading. We don't just drill and leave — we train local water committees, supply spare parts, and monitor remotely. Water means girls go to school instead of walking 6km daily.",
    quote:
      "My daughters used to fetch water before school. Now they wake up and read.",
    author: "David, Kenya",
    timeline: [
      { year: "2016", event: "First 5 wells" },
      { year: "2019", event: "20 wells, committee model" },
      { year: "2022", event: "40 wells" },
      { year: "2025", event: "62 operational wells" },
    ],
  },
  {
    id: "partners",
    value: "40+",
    label: "Partner Organizations",
    sub: "Global network",
    title: "Collective impact at scale",
    story:
      "We can't do this alone. Our 40+ partners — from UN agencies to local NGOs to corporate foundations — bring expertise, funding, and advocacy power. Together, we multiply our reach tenfold.",
    quote:
      "EBUWACI is the rare partner that delivers and is honest about what's not working yet.",
    author: "Foundation partner",
    timeline: [
      { year: "2015", event: "First 3 partners" },
      { year: "2018", event: "UN agency partnership" },
      { year: "2021", event: "20 institutional partners" },
      { year: "2025", event: "40+ active partners" },
    ],
  },
];

type Ctx = {
  openStory: (s: ImpactStory) => void;
};
const StoryCtx = createContext<Ctx | undefined>(undefined);

export function ImpactStoryProvider({ children }: { children: ReactNode }) {
  const [story, setStory] = useState<ImpactStory | null>(null);

  return (
    <StoryCtx.Provider value={{ openStory: setStory }}>
      {children}
      <AnimatePresence>
        {story && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setStory(null)}
              className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className="fixed inset-x-4 top-[5vh] bottom-[5vh] sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:top-[6vh] sm:bottom-auto sm:w-[720px] sm:max-w-[92vw] sm:max-h-[88vh] z-[81] glass-strong rounded-[2rem] overflow-hidden flex flex-col shadow-2xl"
            >
              <div className="relative p-6 md:p-8 flex-shrink-0 border-b border-slate-200/60 dark:border-white/5">
                <button
                  onClick={() => setStory(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center text-slate-600 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-indigo-600 dark:text-indigo-400 mb-2">
                  Behind the number
                </div>
                <div className="text-5xl md:text-6xl font-black gradient-text leading-none mb-3">
                  {story.value}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
                  {story.title}
                </h3>
              </div>

              <div className="flex-1 overflow-y-auto p-6 md:p-8">
                <p className="text-base md:text-lg text-slate-700 dark:text-slate-200 leading-relaxed mb-6">
                  {story.story}
                </p>

                <div className="glass rounded-2xl p-5 md:p-6 mb-6 relative overflow-hidden">
                  <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-indigo-400/20 to-fuchsia-400/20 rounded-full blur-2xl" />
                  <div className="relative">
                    <div className="text-4xl text-indigo-500/40 font-serif leading-none mb-2">"</div>
                    <p className="text-slate-800 dark:text-slate-100 italic font-medium leading-snug mb-3">
                      {story.quote}
                    </p>
                    <div className="text-sm text-slate-500 dark:text-slate-400">— {story.author}</div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="w-4 h-4 text-indigo-500" />
                    <span className="text-xs font-bold tracking-widest uppercase text-slate-900 dark:text-white">
                      Progress timeline
                    </span>
                  </div>
                  <div className="relative pl-6">
                    <div className="absolute left-2 top-2 bottom-2 w-0.5 bg-gradient-to-b from-indigo-500 via-fuchsia-500 to-transparent" />
                    {story.timeline.map((t, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.08 }}
                        className="relative pb-4 last:pb-0"
                      >
                        <div className="absolute -left-4 top-1.5 w-3 h-3 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 shadow-lg shadow-indigo-500/30" />
                        <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400 mb-0.5">
                          {t.year}
                        </div>
                        <div className="text-sm text-slate-700 dark:text-slate-200">{t.event}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </StoryCtx.Provider>
  );
}

export function useImpactStory() {
  const ctx = useContext(StoryCtx);
  if (!ctx) throw new Error("useImpactStory must be used within ImpactStoryProvider");
  return ctx;
}
