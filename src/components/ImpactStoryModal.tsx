import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { X, TrendingUp, MapPin, Users, Calendar } from "lucide-react";
import { useEngagement } from "../hooks/useEngagement";

export interface ImpactStory {
  id: string;
  metric: string;
  label: string;
  headline: string;
  story: string;
  location: string;
  date: string;
  people: number;
  color: string;
  tag: string;
}

export const IMPACT_STORIES: Record<string, ImpactStory> = {
  "2.4M": {
    id: "2.4M",
    metric: "2.4M",
    label: "Children impacted through policy",
    headline: "From line item to life changed",
    story: "In 2022, EBUWACI's policy team identified a 38% funding gap in Uganda's national child nutrition program. Working with the Ministry of Finance and 12 district health teams, we published a gap analysis that was cited in three parliamentary debates. By 2024, the budget allocation for child nutrition had grown by 41%, reaching an estimated 2.4 million children across Uganda — including 180,000 in our pilot districts who now receive fortified meals at school.",
    location: "12 districts, Uganda",
    date: "2022 – 2024",
    people: 2400000,
    color: "from-violet-500 to-fuchsia-500",
    tag: "Policy Win",
  },
  "12": {
    id: "12",
    metric: "12",
    label: "Districts with active programs",
    headline: "Twelve districts, one fiscal movement",
    story: "What started in Kampala is now a national conversation. From Gulu in the north to Kisoro in the southwest, 12 district governments have integrated EBUWACI's gender-responsive budget tools into their annual planning cycles. Each district has a local coordinator, a quarterly review forum, and a published budget brief. The result: budgets that reflect local priorities, written by the people who live them.",
    location: "Kampala, Gulu, Lira, Mbale, Kisoro + 7 more",
    date: "2018 – present",
    people: 12000,
    color: "from-cyan-500 to-blue-500",
    tag: "Reach",
  },
  "500": {
    id: "500",
    metric: "500+",
    label: "Youth budget fellows trained",
    headline: "Young people, real budgets, real power",
    story: "The Youth Budget Academy has trained over 500 young Ugandans aged 18–30. Fellows have authored 40+ budget briefs, led community listening campaigns, and been placed in 8 district planning offices. Our 2024 cohort alone secured 200M UGX in additional funding for primary school feeding programs — proving that when young people are given the tools and the platform, they shift the conversation.",
    location: "National + diaspora",
    date: "2020 – present",
    people: 500,
    color: "from-pink-500 to-rose-500",
    tag: "Education",
  },
  "18": {
    id: "18",
    metric: "18",
    label: "Policy reforms influenced",
    headline: "Eighteen reforms, one principle",
    story: "Each reform began with a question: 'who is this budget actually for?' Over the past decade, our research and advocacy have shaped 18 policy changes — from gender audit laws in 3 districts, to a national open budget transparency resolution, to minimum spending floors for child nutrition. Each was co-authored with the communities most affected.",
    location: "Parliament + 12 districts",
    date: "2014 – 2024",
    people: 2000000,
    color: "from-amber-500 to-orange-500",
    tag: "Policy",
  },
  "1200": {
    id: "1200",
    metric: "1,200+",
    label: "Community advocates in network",
    headline: "A network of voices that can't be ignored",
    story: "Our Community Voice Network is 1,200+ women, mothers, and youth leaders across 12 districts who meet monthly in listening circles. Their priorities are compiled into a quarterly 'Voices of Equity' report that is delivered directly to MPs, district planners, and the Ministry of Finance. When a community in Mbale asked for clean water, the network made it impossible to ignore — and 3 villages got their first water tank.",
    location: "12 districts",
    date: "Ongoing",
    people: 1200,
    color: "from-emerald-500 to-teal-500",
    tag: "Community",
  },
  "76": {
    id: "76",
    metric: "76%",
    label: "Funds reaching target beneficiaries",
    headline: "From budget line to actual delivery",
    story: "Public money is only useful when it reaches the people it was meant for. Our fiscal tracking shows 76% of allocated child-centered funds now reach their intended beneficiaries — up from 41% in 2018. We achieved this through a combination of budget tracking dashboards, community monitors, and quarterly public expenditure reviews that close the feedback loop between policy and reality.",
    location: "12 districts",
    date: "Tracked since 2018",
    people: 1800000,
    color: "from-indigo-500 to-purple-500",
    tag: "Accountability",
  },
};

export function ImpactStoryModal() {
  const { activeImpact, closeImpact, openQuestionnaire } = useEngagement();
  const story = activeImpact ? IMPACT_STORIES[activeImpact] : null;

  useEffect(() => {
    if (activeImpact) {
      document.body.style.overflow = "hidden";
      const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeImpact(); };
      window.addEventListener("keydown", onKey);
      return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
    }
  }, [activeImpact, closeImpact]);

  return (
    <AnimatePresence>
      {activeImpact && story && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6"
          aria-modal="true"
          role="dialog"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeImpact}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-strong rounded-3xl shadow-2xl"
          >
            <div className="sticky top-0 z-10 glass-strong border-b border-[var(--border)] p-5 sm:p-6 flex items-start justify-between gap-3 rounded-t-3xl">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[var(--text-muted)] font-bold">
                <TrendingUp className="h-3.5 w-3.5 text-emerald-400" /> Impact Story
              </div>
              <button
                onClick={closeImpact}
                aria-label="Close"
                className="h-9 w-9 grid place-items-center rounded-full glass-card !p-0 hover:scale-105 transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 sm:p-8 space-y-6">
              <div>
                <div className={`text-6xl sm:text-7xl font-bold bg-gradient-to-br ${story.color} bg-clip-text text-transparent tracking-tight`}>
                  {story.metric}
                </div>
                <div className="mt-2 text-base text-[var(--text-muted)]">{story.label}</div>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">{story.headline}</h3>

              <p className="text-base leading-relaxed text-[var(--text-muted)] text-pretty">{story.story}</p>

              <div className="grid sm:grid-cols-3 gap-3">
                <Meta icon={MapPin} label="Where" value={story.location} />
                <Meta icon={Calendar} label="When" value={story.date} />
                <Meta icon={Users} label="People" value={story.people.toLocaleString()} />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={() => { closeImpact(); setTimeout(() => openQuestionnaire(), 250); }}
                  className="group flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-violet-600 via-fuchsia-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg hover:shadow-[0_0_40px_-5px_rgba(167,139,250,0.6)] transition-all"
                >
                  Be part of the next story →
                </button>
                <button
                  onClick={closeImpact}
                  className="inline-flex items-center justify-center gap-2 rounded-full glass-card !px-6 !py-3.5 text-sm font-semibold hover:border-violet-400/40"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Meta({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="glass-card !p-3.5 flex items-start gap-2.5">
      <div className="h-8 w-8 grid place-items-center rounded-lg bg-white/5 shrink-0">
        <Icon className="h-3.5 w-3.5 text-violet-300" />
      </div>
      <div className="min-w-0">
        <div className="text-[10px] uppercase tracking-widest text-[var(--text-muted)] font-semibold">{label}</div>
        <div className="text-xs font-medium mt-0.5 leading-snug">{value}</div>
      </div>
    </div>
  );
}
