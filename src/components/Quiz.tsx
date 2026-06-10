import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Heart, Sparkles, ArrowRight, ArrowLeft, Check, X, Users, Briefcase } from "lucide-react";
import { Reveal } from "./ui";

const questions = [
  {
    q: "What matters most to you about social impact?",
    options: [
      { label: "Changing a specific life — a child, a mother", value: "individual" },
      { label: "Systemic change through policy and advocacy", value: "systemic" },
      { label: "Hands-on community work", value: "community" },
      { label: "Scaling solutions through partnership", value: "scale" },
    ],
  },
  {
    q: "How much time can you offer right now?",
    options: [
      { label: "A few hours a week", value: "weekly" },
      { label: "Occasionally when needed", value: "occasional" },
      { label: "Monthly financial support", value: "monthly" },
      { label: "Organizational resources", value: "org" },
    ],
  },
  {
    q: "Which of these resonates with you?",
    options: [
      { label: "Teaching, mentoring, or coaching", value: "mentor" },
      { label: "Fundraising and awareness", value: "fundraise" },
      { label: "Professional skills (legal, medical, tech)", value: "skills" },
      { label: "Corporate partnership or CSR", value: "corporate" },
    ],
  },
  {
    q: "What's your preferred style of contribution?",
    options: [
      { label: "In-person fieldwork", value: "field" },
      { label: "Remote digital support", value: "remote" },
      { label: "Financial backing", value: "financial" },
      { label: "Strategic collaboration", value: "strategic" },
    ],
  },
];

type Result = {
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  actions: { label: string; href: string; variant: "primary" | "secondary" }[];
  description: string;
};

function getResult(answers: string[]): Result {
  const score = { volunteer: 0, donor: 0, partner: 0 };
  answers.forEach((a) => {
    if (["weekly", "occasional", "mentor", "field", "remote", "community"].includes(a)) score.volunteer += 2;
    if (["monthly", "financial", "fundraise", "individual"].includes(a)) score.donor += 2;
    if (["org", "corporate", "strategic", "scale", "skills", "systemic"].includes(a)) score.partner += 2;
  });
  const top = Object.entries(score).sort((a, b) => b[1] - a[1])[0][0];

  if (top === "volunteer") {
    return {
      title: "You're a Changemaker Volunteer",
      subtitle: "Your hands, your time, your heart — that's where transformation begins.",
      icon: Users,
      color: "from-rose-500 via-pink-500 to-fuchsia-500",
      description:
        "You thrive when you're directly in community. Join our field teams, mentorship networks, or digital volunteer corps. Even a few hours can redirect a life.",
      actions: [
        { label: "Apply as volunteer", href: "#contact", variant: "primary" },
        { label: "See programs", href: "#programs", variant: "secondary" },
      ],
    };
  }
  if (top === "donor") {
    return {
      title: "You're an Impact Supporter",
      subtitle: "Your generosity fuels scholarships, clinics, and safe homes.",
      icon: Heart,
      color: "from-amber-500 via-orange-500 to-rose-500",
      description:
        "Every gift — monthly or one-time — goes directly to communities. 92¢ of every dollar reaches the field. You can sponsor a child, fund a well, or back a program.",
      actions: [
        { label: "Support our work", href: "#contact", variant: "primary" },
        { label: "See impact", href: "#impact", variant: "secondary" },
      ],
    };
  }
  return {
    title: "You're a Strategic Partner",
    subtitle: "Let's scale impact together through institutional collaboration.",
    icon: Briefcase,
    color: "from-indigo-500 via-violet-500 to-fuchsia-500",
    description:
      "Corporations, foundations, and institutions: co-design programs, CSR initiatives, and advocacy campaigns with measurable outcomes and transparent reporting.",
    actions: [
      { label: "Start a partnership", href: "#contact", variant: "primary" },
      { label: "Read our story", href: "#mission", variant: "secondary" },
    ],
  };
}

function Confetti() {
  const pieces = Array.from({ length: 40 });
  const colors = ["#6366f1", "#a855f7", "#ec4899", "#f59e0b", "#10b981"];
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {pieces.map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -20, x: "50%", opacity: 1, rotate: 0 }}
          animate={{
            y: "110vh",
            x: `${Math.random() * 100}%`,
            rotate: Math.random() * 720,
            opacity: [1, 1, 0],
          }}
          transition={{ duration: 3 + Math.random() * 2, delay: Math.random() * 0.8, ease: "easeIn" }}
          style={{
            position: "absolute",
            top: 0,
            left: `${Math.random() * 100}%`,
            width: 8,
            height: 14,
            background: colors[i % colors.length],
            borderRadius: 2,
          }}
        />
      ))}
    </div>
  );
}

export default function Quiz() {
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  const start = () => setStep(0);
  const restart = () => {
    setStep(-1);
    setAnswers([]);
    setDone(false);
  };

  const select = (value: string) => {
    const next = [...answers, value];
    setAnswers(next);
    if (next.length === questions.length) {
      setDone(true);
    } else {
      setStep(step + 1);
    }
  };

  const back = () => {
    if (step > 0) {
      setStep(step - 1);
      setAnswers(answers.slice(0, -1));
    }
  };

  const progress = step === -1 ? 0 : done ? 100 : ((step + 1) / questions.length) * 100;
  const result = done ? getResult(answers) : null;

  return (
    <section id="quiz" className="relative py-24 md:py-32 px-4">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-indigo-600 dark:text-indigo-400">
              Find Your Path
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-slate-900 dark:text-white">
              How will <span className="gradient-text">you</span> join?
            </h2>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Take our 60-second quiz and discover the role that matches your
              values, skills, and lifestyle.
            </p>
          </div>
        </Reveal>

        <motion.div
          layout
          className="glass-strong rounded-[2rem] p-8 md:p-12 relative overflow-hidden min-h-[480px] flex flex-col"
        >
          {/* Progress bar */}
          <div className="h-1 bg-slate-200 dark:bg-slate-700/40 rounded-full overflow-hidden mb-8">
            <motion.div
              className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <AnimatePresence mode="wait">
            {/* Start screen */}
            {step === -1 && !done && (
              <motion.div
                key="start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="flex-1 flex flex-col items-center justify-center text-center"
              >
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 flex items-center justify-center shadow-2xl shadow-indigo-500/30 mb-6">
                  <Sparkles className="w-9 h-9 text-white" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-3">
                  Ready to discover your impact?
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mb-8 max-w-md">
                  Four simple questions. One personalized recommendation.
                </p>
                <button
                  onClick={start}
                  className="px-8 py-4 rounded-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white font-semibold shadow-xl shadow-indigo-500/30 hover:shadow-2xl hover:shadow-fuchsia-500/40 hover:scale-[1.03] transition-all flex items-center gap-2"
                >
                  Start the Quiz
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {/* Question screen */}
            {step >= 0 && !done && (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                className="flex-1 flex flex-col"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold tracking-widest uppercase text-indigo-600 dark:text-indigo-400">
                    Question {step + 1} of {questions.length}
                  </span>
                  {step > 0 && (
                    <button
                      onClick={back}
                      className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1 transition-colors"
                    >
                      <ArrowLeft className="w-3 h-3" />
                      Back
                    </button>
                  )}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-8">
                  {questions[step].q}
                </h3>
                <div className="grid gap-3 flex-1">
                  {questions[step].options.map((o, i) => (
                    <motion.button
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06 }}
                      whileHover={{ scale: 1.01, x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => select(o.value)}
                      className="group text-left p-5 rounded-2xl bg-white/60 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-indigo-400 dark:hover:border-indigo-400 hover:bg-white dark:hover:bg-white/10 transition-all flex items-center justify-between"
                    >
                      <span className="font-medium text-slate-800 dark:text-slate-100">
                        {o.label}
                      </span>
                      <span className="text-indigo-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Result screen */}
            {done && result && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex-1 flex flex-col items-center justify-center text-center relative"
              >
                <Confetti />
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
                  className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${result.color} flex items-center justify-center shadow-2xl mb-6 relative`}
                >
                  <div className="absolute inset-0 rounded-3xl animate-ping bg-gradient-to-br from-indigo-500/30 to-fuchsia-500/30" />
                  <result.icon className="w-10 h-10 text-white relative" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="flex items-center gap-2 justify-center mb-3">
                    <Check className="w-4 h-4 text-emerald-500" />
                    <span className="text-xs font-bold tracking-widest uppercase text-emerald-600 dark:text-emerald-400">
                      Your personalized match
                    </span>
                  </div>
                  <h3 className={`text-3xl md:text-4xl font-black gradient-text mb-3`}>
                    {result.title}
                  </h3>
                  <p className="text-lg text-slate-700 dark:text-slate-200 font-medium mb-4">
                    {result.subtitle}
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 max-w-xl mx-auto mb-8 leading-relaxed">
                    {result.description}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {result.actions.map((a, i) => (
                      <a
                        key={i}
                        href={a.href}
                        className={
                          a.variant === "primary"
                            ? "px-6 py-3 rounded-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white font-semibold shadow-lg shadow-indigo-500/30 hover:scale-[1.03] transition-all"
                            : "px-6 py-3 rounded-full glass-strong font-semibold text-slate-800 dark:text-white hover:scale-[1.03] transition-all"
                        }
                      >
                        {a.label} →
                      </a>
                    ))}
                    <button
                      onClick={restart}
                      className="px-4 py-3 rounded-full text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1"
                    >
                      <X className="w-3.5 h-3.5" />
                      Retake
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
