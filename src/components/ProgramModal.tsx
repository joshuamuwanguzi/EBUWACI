import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { X, ArrowRight, Wallet, GraduationCap, Megaphone, FileSearch, HeartHandshake, BarChart3, LucideIcon, Check, Clock, MapPin, Users } from "lucide-react";
import { useEngagement } from "../hooks/useEngagement";

export interface ProgramDetail {
  id: string;
  title: string;
  tag: string;
  desc: string;
  long: string;
  icon: LucideIcon;
  color: string;
  stats: string[];
  activities: string[];
  duration: string;
  location: string;
  cohort: string;
  outcomes: string[];
}

export const PROGRAMS_DETAIL: ProgramDetail[] = [
  {
    id: "gender-budgeting",
    title: "Gender-Responsive Budgeting",
    tag: "Policy",
    desc: "We work directly with ministries and district governments to integrate gender analysis into every line item of public spending.",
    long: "Our flagship policy program partners with Uganda's Ministry of Finance and 12 district local governments to embed gender analysis into public budgeting. We train civil servants, publish district-level budget audits, and convene multi-stakeholder review forums to ensure public money responds to the lived realities of women and children.",
    icon: Wallet,
    color: "from-violet-500 to-fuchsia-500",
    stats: ["12 districts engaged", "3 national policies influenced"],
    activities: ["District budget audits", "Civil servant training", "Public expenditure reviews", "Parliamentary briefings"],
    duration: "Ongoing (multi-year)",
    location: "Kampala + 12 districts",
    cohort: "Open to institutional partners",
    outcomes: [
      "22% increase in maternal health allocation",
      "Gender audit law passed in 3 districts",
      "120+ civil servants trained",
    ],
  },
  {
    id: "youth-academy",
    title: "Youth Budget Academy",
    tag: "Education",
    desc: "A fellowship program that trains young Ugandans to read, analyze, and advocate for equitable public budgets in their communities.",
    long: "A 12-week fellowship for Ugandans aged 18–30. Fellows learn budget literacy, policy analysis, advocacy, and communications — then deploy skills in real campaigns. Alumni become district-level budget monitors, civic educators, and policy fellows.",
    icon: GraduationCap,
    color: "from-cyan-500 to-blue-500",
    stats: ["500+ fellows trained", "40+ schools reached"],
    activities: ["12-week training", "Mentorship pairing", "Community projects", "Annual policy summit"],
    duration: "12 weeks (cohorts twice yearly)",
    location: "Hybrid (Kampala + remote)",
    cohort: "Open applications (next intake: March)",
    outcomes: [
      "200M UGX redirected to school feeding",
      "Fellows placed in 8 district offices",
      "40 youth-led budget campaigns",
    ],
  },
  {
    id: "voice-network",
    title: "Community Voice Network",
    tag: "Advocacy",
    desc: "A grassroots network of women, mothers, and youth leaders who surface local priorities and bring them into national fiscal debates.",
    long: "Community Voice is EBUWACI's permanent listening infrastructure. Sixty listening circles across 12 districts meet monthly to surface the priorities of women, mothers, and youth. Their priorities are compiled into a quarterly 'Voices of Equity' report that goes directly to district planners, MPs, and the Ministry of Finance.",
    icon: Megaphone,
    color: "from-pink-500 to-rose-500",
    stats: ["1,200 community advocates", "60 listening circles"],
    activities: ["Monthly listening circles", "Quarterly reports", "Delegate program", "Community media"],
    duration: "Ongoing",
    location: "12 districts across Uganda",
    cohort: "Open — join a local circle",
    outcomes: [
      "First 20,000L clean water tank (Mbale)",
      "Quarterly Voices of Equity report",
      "1,200 active community advocates",
    ],
  },
  {
    id: "fiscal-lab",
    title: "Fiscal Accountability Lab",
    tag: "Research",
    desc: "Original research and budget tracking that exposes gaps between government commitments and actual spending on women and children.",
    long: "The Lab produces independent, evidence-based research on public finance in Uganda. Our work includes sector budget analyses, gender audit tools, district-level expenditure reviews, and an open data dashboard. We publish in plain language so anyone can engage with the numbers.",
    icon: FileSearch,
    color: "from-amber-500 to-orange-500",
    stats: ["18 published reports", "Quarterly budget briefs"],
    activities: ["Sector analyses", "Data dashboard", "Public reports", "Methodology training"],
    duration: "Continuous research cycle",
    location: "Kampala (national scope)",
    cohort: "Researchers + data fellows",
    outcomes: [
      "18 reports cited in parliament",
      "Open data dashboard launched",
      "Methodology adopted by 3 CSOs",
    ],
  },
  {
    id: "child-investment",
    title: "Child-Centered Investment",
    tag: "Protection",
    desc: "We advocate for increased public investment in child protection, education, and nutrition — starting from the first 1,000 days of life.",
    long: "Child-Centered Investment focuses on the earliest and most consequential years. We work with the Ministry of Health, Ministry of Education, and district teams to ensure public investment in nutrition, early childhood, and primary education reaches the children who need it most. Our policy focus is on establishing a minimum investment floor per child.",
    icon: HeartHandshake,
    color: "from-emerald-500 to-teal-500",
    stats: ["5 policy reforms", "2 million children reached"],
    activities: ["Policy briefs", "Investment floor model", "District pilots", "Nutrition tracking"],
    duration: "5-year strategic plan",
    location: "National + 5 pilot districts",
    cohort: "Coalition partners welcome",
    outcomes: [
      "5 policy reforms passed",
      "2M children in nutrition programs",
      "Minimum investment floor piloted",
    ],
  },
  {
    id: "data-transparency",
    title: "Data & Transparency",
    tag: "Tools",
    desc: "Open-source dashboards and tools that make public budget data accessible, understandable, and actionable for everyday citizens.",
    long: "Our Data & Transparency team builds open tools that turn dense budget documents into interactive visualizations. The flagship public dashboard tracks national and district-level allocations for gender, children, health, and education in real time — free for everyone.",
    icon: BarChart3,
    color: "from-indigo-500 to-purple-500",
    stats: ["Real-time tracking", "Public dashboard live"],
    activities: ["Open dashboard", "Data APIs", "Visualization library", "Citizen training"],
    duration: "Continuous",
    location: "Online / open to all",
    cohort: "Developers + data contributors",
    outcomes: [
      "Dashboard with 50K+ monthly users",
      "API serving 12 partner organizations",
      "Citizen training in 8 districts",
    ],
  },
];

export function ProgramModal() {
  const { activeProgram, closeProgram, openQuestionnaire } = useEngagement();
  const program = PROGRAMS_DETAIL.find(p => p.id === activeProgram);

  useEffect(() => {
    if (activeProgram) {
      document.body.style.overflow = "hidden";
      const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeProgram(); };
      window.addEventListener("keydown", onKey);
      return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
    }
  }, [activeProgram, closeProgram]);

  return (
    <AnimatePresence>
      {activeProgram && program && (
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
            onClick={closeProgram}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-strong rounded-3xl shadow-2xl"
          >
            <div className="sticky top-0 z-10 glass-strong border-b border-[var(--border)] p-5 sm:p-6 flex items-start justify-between gap-3 rounded-t-3xl">
              <div className="flex items-start gap-4">
                <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${program.color} grid place-items-center text-white shadow-lg`}>
                  <program.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-[var(--text-muted)] font-bold">{program.tag}</div>
                  <div className="text-lg sm:text-xl font-bold tracking-tight mt-0.5">{program.title}</div>
                </div>
              </div>
              <button
                onClick={closeProgram}
                aria-label="Close"
                className="h-9 w-9 grid place-items-center rounded-full glass-card !p-0 hover:scale-105 transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 sm:p-8 space-y-7">
              <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed text-pretty">{program.long}</p>

              <div className="grid sm:grid-cols-3 gap-3">
                <Meta icon={Clock} label="Duration" value={program.duration} />
                <Meta icon={MapPin} label="Location" value={program.location} />
                <Meta icon={Users} label="Cohort" value={program.cohort} />
              </div>

              <div>
                <div className="text-xs uppercase tracking-widest text-[var(--text-muted)] font-semibold mb-3">What we do</div>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {program.activities.map((a, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-sm">
                      <span className="h-6 w-6 rounded-md bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-white/10 grid place-items-center text-violet-300">
                        <Check className="h-3 w-3" />
                      </span>
                      {a}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-xs uppercase tracking-widest text-[var(--text-muted)] font-semibold mb-3">Outcomes to date</div>
                <div className="grid sm:grid-cols-3 gap-3">
                  {program.outcomes.map((o, i) => (
                    <div key={i} className="glass-card !p-4 text-sm">
                      <div className="text-xs text-[var(--text-muted)] mb-1">#{i + 1}</div>
                      <div className="font-medium leading-snug">{o}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={() => { closeProgram(); setTimeout(() => openQuestionnaire({ program: program.id }), 250); }}
                  className="group flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-violet-600 via-fuchsia-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg hover:shadow-[0_0_40px_-5px_rgba(167,139,250,0.6)] transition-all"
                >
                  Join this program <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
                <a
                  href="#contact"
                  onClick={closeProgram}
                  className="inline-flex items-center justify-center gap-2 rounded-full glass-card !px-6 !py-3.5 text-sm font-semibold hover:border-violet-400/40"
                >
                  Ask a question
                </a>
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
