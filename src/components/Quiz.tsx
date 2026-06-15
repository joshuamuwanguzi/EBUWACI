import { useState, useMemo } from "react";
import type { ComponentType } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowLeft, Sparkles, Heart, Briefcase, PartyPopper, RotateCcw, Check, Megaphone } from "lucide-react";
import { GlassCard } from "./ui/Glass";
import { Reveal } from "../hooks/useReveal";

type Option = { id: string; label: string; desc?: string; icon?: string; score: Record<Personality, number> };
type Personality = "advocate" | "supporter" | "partner" | "learner";

const QUESTIONS: { q: string; subtitle: string; options: Option[] }[] = [
  {
    q: "What first drew you to EBUWACI's work?",
    subtitle: "Help us understand your starting point.",
    options: [
      { id: "policy", label: "Fiscal policy & budgets", desc: "I'm interested in how money shapes lives", score: { advocate: 3, supporter: 1, partner: 2, learner: 1 }, icon: "📊" },
      { id: "rights", label: "Women's & children's rights", desc: "I care about equity and dignity", score: { advocate: 2, supporter: 3, partner: 1, learner: 1 }, icon: "💜" },
      { id: "community", label: "Community & grassroots work", desc: "I want to support local change", score: { advocate: 1, supporter: 2, partner: 3, learner: 1 }, icon: "🤝" },
      { id: "learn", label: "I'm still learning", desc: "I want to understand more", score: { advocate: 1, supporter: 1, partner: 1, learner: 3 }, icon: "🌱" },
    ],
  },
  {
    q: "How do you prefer to make a difference?",
    subtitle: "Everyone contributes differently.",
    options: [
      { id: "voice", label: "Speaking up & mobilizing", desc: "Amplify messages, rally others", score: { advocate: 3, supporter: 1, partner: 2, learner: 1 }, icon: "📣" },
      { id: "fund", label: "Giving resources", desc: "Donate, fundraise, or invest", score: { advocate: 1, supporter: 3, partner: 2, learner: 1 }, icon: "💸" },
      { id: "build", label: "Building with us", desc: "Co-create programs, lend expertise", score: { advocate: 2, supporter: 1, partner: 3, learner: 1 }, icon: "🛠️" },
      { id: "explore", label: "Exploring & learning first", desc: "I want to understand before acting", score: { advocate: 1, supporter: 1, partner: 1, learner: 3 }, icon: "🔍" },
    ],
  },
  {
    q: "What outcome matters most to you?",
    subtitle: "Imagine 5 years from now.",
    options: [
      { id: "policy-change", label: "National policy reformed", desc: "Laws and budgets that protect women & children", score: { advocate: 3, supporter: 2, partner: 2, learner: 1 }, icon: "⚖️" },
      { id: "voices", label: "Marginalized voices heard", desc: "Communities leading their own change", score: { advocate: 2, supporter: 3, partner: 2, learner: 1 }, icon: "🎤" },
      { id: "systems", label: "Stronger organizations & networks", desc: "A movement, not just projects", score: { advocate: 2, supporter: 2, partner: 3, learner: 1 }, icon: "🌐" },
      { id: "knowledge", label: "Shared knowledge & tools", desc: "Open data, public resources", score: { advocate: 1, supporter: 1, partner: 2, learner: 3 }, icon: "📚" },
    ],
  },
  {
    q: "How much time can you give each month?",
    subtitle: "Be honest — every level matters.",
    options: [
      { id: "1h", label: "Less than 1 hour", desc: "Quick actions, share, sign", score: { advocate: 2, supporter: 3, partner: 1, learner: 3 }, icon: "⏱️" },
      { id: "few", label: "2–5 hours", desc: "Events, calls, content", score: { advocate: 3, supporter: 2, partner: 2, learner: 2 }, icon: "🕒" },
      { id: "many", label: "5–15 hours", desc: "Active volunteering", score: { advocate: 2, supporter: 1, partner: 3, learner: 1 }, icon: "⏳" },
      { id: "deep", label: "15+ hours", desc: "Deep collaboration", score: { advocate: 1, supporter: 1, partner: 3, learner: 1 }, icon: "🌊" },
    ],
  },
  {
    q: "What's your superpower?",
    subtitle: "We'll match you to what fits best.",
    options: [
      { id: "story", label: "Storytelling & media", desc: "Words, video, design, social", score: { advocate: 3, supporter: 2, partner: 2, learner: 1 }, icon: "✍️" },
      { id: "numbers", label: "Data & analysis", desc: "Research, finance, evaluation", score: { advocate: 2, supporter: 1, partner: 3, learner: 2 }, icon: "🔢" },
      { id: "people", label: "People & organizing", desc: "Mobilizing, training, listening", score: { advocate: 2, supporter: 3, partner: 2, learner: 1 }, icon: "🫂" },
      { id: "curious", label: "Curiosity & learning", desc: "Asking great questions", score: { advocate: 1, supporter: 1, partner: 1, learner: 3 }, icon: "🧠" },
    ],
  },
];

interface ResultType {
  title: string;
  icon: ComponentType<{ className?: string }>;
  tagline: string;
  description: string;
  route: string;
  actions: { label: string; desc: string; cta: string; href: string }[];
  color: string;
}

const RESULTS: Record<Personality, ResultType> = {
  advocate: {
    title: "The Advocate",
    icon: Megaphone,
    tagline: "Your voice is your superpower.",
    description: "You move people. You mobilize, amplify, and turn quiet issues into public conversations. EBUWACI's advocacy campaigns need voices like yours — locally, nationally, and online.",
    route: "Volunteer / Mobilize",
    color: "from-violet-500 to-fuchsia-500",
    actions: [
      { label: "Join our Advocacy Cohort", desc: "Quarterly campaign sprints with training", cta: "Apply now", href: "#contact" },
      { label: "Share your story", desc: "Featured in our Voices of Equity series", cta: "Submit story", href: "#contact" },
      { label: "Become a community organizer", desc: "Lead a local listening circle", cta: "Get started", href: "#contact" },
    ],
  },
  supporter: {
    title: "The Supporter",
    icon: Heart,
    tagline: "Resources meet impact through you.",
    description: "You understand that money is movement. Whether you give monthly, fundraise, or rally your network — you make our work possible. Every shilling, every share, every introduction matters.",
    route: "Donate / Support",
    color: "from-pink-500 to-rose-500",
    actions: [
      { label: "Monthly giving circle", desc: "Sustain our policy work year-round", cta: "Donate", href: "#contact" },
      { label: "Fundraise for EBUWACI", desc: "Birthdays, runs, events — your way", cta: "Start", href: "#contact" },
      { label: "In-kind & skills support", desc: "Pro-bono services welcome", cta: "Offer", href: "#contact" },
    ],
  },
  partner: {
    title: "The Builder",
    icon: Briefcase,
    tagline: "You don't just support — you co-create.",
    description: "You bring expertise, networks, or capacity that compounds our impact. From corporates to fellow NGOs, partners shape our strategy and help us scale what works.",
    route: "Partner / Collaborate",
    color: "from-cyan-500 to-blue-500",
    actions: [
      { label: "Institutional partnership", desc: "Multi-year strategic collaboration", cta: "Talk to us", href: "#contact" },
      { label: "Technical advisory", desc: "Lend your skills to specific programs", cta: "Propose", href: "#contact" },
      { label: "Coalition membership", desc: "Join 40+ aligned organizations", cta: "Join", href: "#contact" },
    ],
  },
  learner: {
    title: "The Explorer",
    icon: Sparkles,
    tagline: "Curiosity is the first step of change.",
    description: "You're not sure where you fit yet — and that's powerful. Start by learning how budgets shape lives, then find your moment. We'll meet you where you are.",
    route: "Learn / Engage",
    color: "from-amber-500 to-orange-500",
    actions: [
      { label: "Newsletter & Briefs", desc: "Monthly budget breakdowns, no jargon", cta: "Subscribe", href: "#contact" },
      { label: "Budget Literacy 101", desc: "Free 4-week email course", cta: "Enroll", href: "#contact" },
      { label: "Visit our Data Lab", desc: "Explore public dashboards", cta: "Explore", href: "#contact" },
    ],
  },
};

function Confetti() {
  const pieces = useMemo(() => Array.from({ length: 28 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 0.4,
    duration: 1.4 + Math.random() * 1.2,
    color: ["#a78bfa", "#22d3ee", "#f472b6", "#fbbf24", "#34d399"][i % 5],
    rot: Math.random() * 360,
  })), []);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map(p => (
        <motion.span
          key={p.id}
          initial={{ y: -20, opacity: 1, rotate: 0 }}
          animate={{ y: 200, opacity: 0, rotate: p.rot + 720, x: p.x - 50 }}
          transition={{ duration: p.duration, delay: p.delay, ease: "easeIn" }}
          className="absolute top-0 left-1/2 h-2 w-1.5 rounded-sm"
          style={{ background: p.color, boxShadow: `0 0 8px ${p.color}` }}
        />
      ))}
    </div>
  );
}

export function Quiz() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [done, setDone] = useState(false);
  const [direction, setDirection] = useState(1);

  const total = QUESTIONS.length;
  const progress = done ? 100 : ((step) / total) * 100;
  const current = QUESTIONS[step];
  const selected = answers[step];

  const result = useMemo<Personality>(() => {
    const scores: Record<Personality, number> = { advocate: 0, supporter: 0, partner: 0, learner: 0 };
    QUESTIONS.forEach((q, qi) => {
      const ans = q.options.find(o => o.id === answers[qi]);
      if (ans) (Object.keys(ans.score) as Personality[]).forEach(k => { scores[k] += ans.score[k]; });
    });
    return (Object.keys(scores) as Personality[]).reduce((a, b) => scores[a] > scores[b] ? a : b);
  }, [answers]);

  const handleSelect = (id: string) => {
    setAnswers(a => ({ ...a, [step]: id }));
  };

  const next = () => {
    setDirection(1);
    if (step < total - 1) setStep(s => s + 1);
    else setDone(true);
  };
  const back = () => {
    setDirection(-1);
    if (done) setDone(false);
    else if (step > 0) setStep(s => s - 1);
  };
  const reset = () => { setAnswers({}); setStep(0); setDone(false); };

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -60 : 60, opacity: 0 }),
  };

  return (
    <section id="quiz" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
      <div className="absolute inset-0 dot-bg opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

      <div className="max-w-5xl mx-auto relative">
        <div className="text-center max-w-2xl mx-auto">
          <Reveal>
            <div className="inline-flex items-center gap-2 glass-card !rounded-full px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
              <Sparkles className="h-3 w-3 text-violet-400" /> Interactive
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-balance">
              Find your <span className="gradient-text-static">role in the movement.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-lg text-[var(--text-muted)] leading-relaxed text-pretty">
              A 60-second quiz to match your strengths with the part of our work where you'll have the most impact.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.3}>
          <GlassCard className="!p-0 mt-14 overflow-hidden">
            <div className="relative h-1 bg-white/5">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <div className="p-6 sm:p-10 md:p-14 min-h-[460px] relative">
              <AnimatePresence mode="wait" custom={direction}>
                {!done ? (
                  <motion.div
                    key={step}
                    custom={direction}
                    variants={reduce ? undefined : variants}
                    initial={reduce ? { opacity: 0 } : "enter"}
                    animate="center"
                    exit={reduce ? { opacity: 0 } : "exit"}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
                      <span className="font-mono">{String(step + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
                      <span className="h-1 w-1 rounded-full bg-current opacity-40" />
                      <span className="uppercase tracking-widest">Question</span>
                    </div>
                    <h3 className="mt-4 text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-balance">
                      {current.q}
                    </h3>
                    <p className="mt-2 text-[var(--text-muted)]">{current.subtitle}</p>

                    <div className="mt-8 grid sm:grid-cols-2 gap-3">
                      {current.options.map((opt) => {
                        const isSel = selected === opt.id;
                        return (
                          <motion.button
                            key={opt.id}
                            onClick={() => handleSelect(opt.id)}
                            whileHover={{ y: -2, scale: 1.01 }}
                            whileTap={{ scale: 0.98 }}
                            className={`relative text-left p-5 rounded-2xl border transition-all duration-300 ${
                              isSel
                                ? "border-violet-400/60 bg-violet-500/10 shadow-[0_0_30px_-5px_rgba(167,139,250,0.5)]"
                                : "border-[var(--border)] hover:border-violet-400/30 bg-white/[0.02]"
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <span className="text-2xl">{opt.icon}</span>
                              <div className="flex-1 min-w-0">
                                <div className="font-semibold tracking-tight">{opt.label}</div>
                                {opt.desc && <div className="text-xs text-[var(--text-muted)] mt-0.5">{opt.desc}</div>}
                              </div>
                              {isSel && (
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  className="h-6 w-6 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 grid place-items-center"
                                >
                                  <Check className="h-3 w-3 text-white" />
                                </motion.div>
                              )}
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="relative"
                  >
                    <Confetti />
                    <div className="text-center">
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                        className={`mx-auto h-20 w-20 rounded-3xl bg-gradient-to-br ${RESULTS[result].color} grid place-items-center shadow-2xl`}
                      >
                        <PartyPopper className="h-9 w-9 text-white" />
                      </motion.div>
                      <div className="mt-6 text-xs uppercase tracking-widest text-[var(--text-muted)]">You are</div>
                      <h3 className="mt-2 text-4xl sm:text-5xl font-bold tracking-tight">
                        {RESULTS[result].title.split(" ").map((w, i) => (
                          <motion.span
                            key={i}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3 + i * 0.08 }}
                            className="inline-block mr-2"
                          >
                            {i === 1 ? <span className="gradient-text-static">{w}</span> : w}
                          </motion.span>
                        ))}
                      </h3>
                      <p className="mt-3 text-lg text-[var(--text-muted)] italic font-serif">{RESULTS[result].tagline}</p>
                      <p className="mt-6 max-w-xl mx-auto text-[var(--text-muted)] leading-relaxed">
                        {RESULTS[result].description}
                      </p>
                    </div>

                    <div className="mt-10">
                      <div className="text-xs uppercase tracking-widest text-[var(--text-muted)] mb-4 text-center">
                        Your recommended path: <span className="text-[var(--text)] font-semibold">{RESULTS[result].route}</span>
                      </div>
                      <div className="grid md:grid-cols-3 gap-3">
                        {RESULTS[result].actions.map((a, i) => (
                          <motion.a
                            key={i}
                            href={a.href}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.6 + i * 0.1 }}
                            className="glass-card !p-5 group block hover:border-violet-400/40"
                          >
                            <div className="font-semibold tracking-tight text-sm">{a.label}</div>
                            <div className="text-xs text-[var(--text-muted)] mt-1.5 leading-relaxed">{a.desc}</div>
                            <div className="mt-3 text-xs font-semibold inline-flex items-center gap-1 gradient-text-static group-hover:gap-2 transition-all">
                              {a.cta} <ArrowRight className="h-3 w-3" />
                            </div>
                          </motion.a>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="px-6 sm:px-10 md:px-14 pb-6 sm:pb-10 flex items-center justify-between gap-3">
              <button
                onClick={back}
                disabled={step === 0 && !done}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)] disabled:opacity-30 disabled:pointer-events-none transition"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <div className="flex items-center gap-3">
                {done && (
                  <button onClick={reset} className="text-sm text-[var(--text-muted)] hover:text-[var(--text)] inline-flex items-center gap-1.5 transition">
                    <RotateCcw className="h-3.5 w-3.5" /> Retake
                  </button>
                )}
                {!done && (
                  <button
                    onClick={next}
                    disabled={!selected}
                    className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-violet-600 via-fuchsia-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg disabled:opacity-40 disabled:pointer-events-none transition-all hover:shadow-[0_0_40px_-5px_rgba(167,139,250,0.6)]"
                  >
                    {step === total - 1 ? "See my result" : "Continue"}
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                )}
              </div>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
