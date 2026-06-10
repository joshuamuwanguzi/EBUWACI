import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  X,
  Check,
  Heart,
  Users,
  Briefcase,
  GraduationCap,
  Megaphone,
  Sparkles,
  MessageCircle,
  ChevronDown,
} from "lucide-react";
import { useQuestionnaire, InvolvementStep } from "./QuestionnaireProvider";

const roles = [
  { value: "volunteer", label: "Volunteer", desc: "Give your time and skills to field teams, mentorship, and digital support.", icon: Users },
  { value: "partner", label: "Partner organization", desc: "Institutional collaboration, CSR, and co-designed programs.", icon: Briefcase },
  { value: "donor", label: "Donor / Supporter", desc: "Fund scholarships, wells, and health outreach that reach the field directly.", icon: Heart },
  { value: "intern", label: "Intern / Researcher", desc: "Learn, research, and contribute to our evidence-based interventions.", icon: GraduationCap },
];

const interests = [
  { value: "education", label: "Education", icon: GraduationCap },
  { value: "health", label: "Health", icon: Heart },
  { value: "youth", label: "Youth empowerment", icon: Users },
  { value: "advocacy", label: "Policy / Advocacy", icon: Megaphone },
  { value: "water", label: "Clean water", icon: Sparkles },
  { value: "other", label: "Other", icon: ChevronDown },
];

const involvementTypes = [
  { value: "field", label: "Field work", desc: "In-person with communities" },
  { value: "remote", label: "Remote support", desc: "Digital, design, admin, research" },
  { value: "funding", label: "Funding / Support", desc: "One-time or recurring giving" },
  { value: "collab", label: "Collaboration", desc: "Organizational partnership" },
];

const availability = [
  { value: "immediate", label: "Immediate", desc: "Ready to start now" },
  { value: "weekly", label: "Weekly", desc: "A few hours each week" },
  { value: "monthly", label: "Monthly", desc: "Once a month or less" },
  { value: "flexible", label: "Flexible", desc: "As opportunities arise" },
];

const steps: { key: InvolvementStep; label: string }[] = [
  { key: "role", label: "Your role" },
  { key: "info", label: "Your details" },
  { key: "interest", label: "Your interests" },
  { key: "type", label: "How you'll help" },
  { key: "availability", label: "Availability" },
  { key: "success", label: "Done!" },
];

function stepIndex(step: InvolvementStep) {
  return steps.findIndex((s) => s.key === step);
}

function buildWhatsAppLink(data: ReturnType<typeof useQuestionnaire>["data"], context: string) {
  const lines = [
    "Hello EBUWACI team! 👋",
    "",
    context ? `I'm reaching out from: ${context}` : "I'd like to get involved.",
    "",
    `*Role:* ${data.role || "Not specified"}`,
    `*Name:* ${data.name}`,
    `*Email:* ${data.email}`,
    `*WhatsApp:* ${data.whatsapp || "—"}`,
    `*Interests:* ${data.interests.join(", ") || "—"}`,
    `*Involvement type:* ${data.involvementType || "—"}`,
    `*Availability:* ${data.availability || "—"}`,
    data.message ? `*Message:* ${data.message}` : "",
    "",
    "Looking forward to hearing from you!",
  ].filter(Boolean);
  return `https://wa.me/2348000000000?text=${encodeURIComponent(lines.join("\n"))}`;
}

export default function QuestionnaireModal() {
  const { open, close, data, update, startStep, contextLabel, reset } = useQuestionnaire();
  const [step, setStep] = useState<InvolvementStep>("role");

  useEffect(() => {
    if (open) setStep(startStep);
  }, [open, startStep]);

  const closeAll = () => {
    close();
    setTimeout(reset, 400);
  };

  const next = () => {
    const i = stepIndex(step);
    if (i < steps.length - 1) setStep(steps[i + 1].key);
  };
  const prev = () => {
    const i = stepIndex(step);
    if (i > 0) setStep(steps[i - 1].key);
  };

  const progress = ((stepIndex(step) + 1) / (steps.length - 1)) * 100;

  const canProceed = () => {
    switch (step) {
      case "role":
        return !!data.role;
      case "info":
        return data.name.trim().length > 1 && /\S+@\S+\.\S+/.test(data.email);
      case "interest":
        return data.interests.length > 0;
      case "type":
        return !!data.involvementType;
      case "availability":
        return !!data.availability;
      default:
        return true;
    }
  };

  const toggleInterest = (v: string) => {
    update({
      interests: data.interests.includes(v)
        ? data.interests.filter((i) => i !== v)
        : [...data.interests, v],
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAll}
            className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="fixed inset-x-4 top-[5vh] bottom-[5vh] sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:top-[6vh] sm:bottom-auto sm:w-[720px] sm:max-w-[92vw] sm:max-h-[88vh] z-[81] glass-strong rounded-[2rem] overflow-hidden flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 md:p-6 border-b border-slate-200/60 dark:border-white/5">
              <div>
                <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-indigo-600 dark:text-indigo-400">
                  {contextLabel || "Get Involved"}
                </div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                  {steps.find((s) => s.key === step)?.label}
                </div>
              </div>
              <button
                onClick={closeAll}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-600 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Progress */}
            <div className="h-1 bg-slate-200 dark:bg-slate-700/40">
              <motion.div
                className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            {/* Step indicator */}
            <div className="flex items-center gap-1 px-5 md:px-6 py-3 border-b border-slate-200/40 dark:border-white/5 overflow-x-auto">
              {steps.slice(0, -1).map((s, i) => (
                <div key={s.key} className="flex items-center gap-1 flex-shrink-0">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-colors ${
                      stepIndex(step) > i
                        ? "bg-emerald-500 text-white"
                        : stepIndex(step) === i
                        ? "bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {stepIndex(step) > i ? <Check className="w-3 h-3" /> : i + 1}
                  </div>
                  {i < steps.length - 2 && (
                    <div
                      className={`w-6 h-0.5 rounded-full ${
                        stepIndex(step) > i ? "bg-emerald-500" : "bg-slate-200 dark:bg-slate-700"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 md:p-8">
              <AnimatePresence mode="wait">
                {/* Step 1: Role */}
                {step === "role" && (
                  <motion.div
                    key="role"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.35 }}
                  >
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2">
                      How would you like to join us?
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 mb-6">
                      Pick the role that best describes you. You can change this later.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {roles.map((r) => (
                        <motion.button
                          key={r.value}
                          whileHover={{ scale: 1.02, y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => update({ role: r.value })}
                          className={`text-left p-4 rounded-2xl border transition-all ${
                            data.role === r.value
                              ? "bg-gradient-to-br from-indigo-500/10 to-fuchsia-500/10 border-indigo-500"
                              : "bg-white/60 dark:bg-white/5 border-slate-200 dark:border-white/10 hover:border-indigo-400"
                          }`}
                        >
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                              data.role === r.value
                                ? "bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white"
                                : "bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300"
                            }`}
                          >
                            <r.icon className="w-4 h-4" />
                          </div>
                          <div className="font-semibold text-slate-900 dark:text-white mb-1">
                            {r.label}
                          </div>
                          <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                            {r.desc}
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Info */}
                {step === "info" && (
                  <motion.div
                    key="info"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.35 }}
                  >
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2">
                      Tell us about you
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 mb-6">
                      So we can reach you with the right opportunities.
                    </p>
                    <div className="space-y-4">
                      <div>
                        <label className="text-xs font-bold tracking-widest uppercase text-slate-600 dark:text-slate-300 mb-2 block">
                          Full name *
                        </label>
                        <input
                          type="text"
                          value={data.name}
                          onChange={(e) => update({ name: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 transition-colors"
                          placeholder="Jane Doe"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold tracking-widest uppercase text-slate-600 dark:text-slate-300 mb-2 block">
                          Email address *
                        </label>
                        <input
                          type="email"
                          value={data.email}
                          onChange={(e) => update({ email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 transition-colors"
                          placeholder="jane@example.com"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold tracking-widest uppercase text-slate-600 dark:text-slate-300 mb-2 block">
                          WhatsApp (optional)
                        </label>
                        <input
                          type="tel"
                          value={data.whatsapp}
                          onChange={(e) => update({ whatsapp: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 transition-colors"
                          placeholder="+234 800 000 0000"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Interests */}
                {step === "interest" && (
                  <motion.div
                    key="interest"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.35 }}
                  >
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2">
                      What speaks to you?
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 mb-6">
                      Select all that resonate — we'll match you to the right programs.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {interests.map((it) => {
                        const active = data.interests.includes(it.value);
                        return (
                          <motion.button
                            key={it.value}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => toggleInterest(it.value)}
                            className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition-all ${
                              active
                                ? "bg-gradient-to-br from-indigo-500/10 to-fuchsia-500/10 border-indigo-500"
                                : "bg-white/60 dark:bg-white/5 border-slate-200 dark:border-white/10 hover:border-indigo-400"
                            }`}
                          >
                            <div
                              className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                                active
                                  ? "bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white"
                                  : "bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300"
                              }`}
                            >
                              {active ? <Check className="w-4 h-4" /> : <it.icon className="w-4 h-4" />}
                            </div>
                            <span className="font-semibold text-slate-900 dark:text-white">{it.label}</span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Involvement type */}
                {step === "type" && (
                  <motion.div
                    key="type"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.35 }}
                  >
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2">
                      How do you want to contribute?
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 mb-6">
                      Choose the style of involvement that fits your life.
                    </p>
                    <div className="space-y-3">
                      {involvementTypes.map((t) => (
                        <motion.button
                          key={t.value}
                          whileHover={{ scale: 1.01, x: 4 }}
                          whileTap={{ scale: 0.99 }}
                          onClick={() => update({ involvementType: t.value })}
                          className={`w-full flex items-center justify-between p-4 rounded-2xl border text-left transition-all ${
                            data.involvementType === t.value
                              ? "bg-gradient-to-br from-indigo-500/10 to-fuchsia-500/10 border-indigo-500"
                              : "bg-white/60 dark:bg-white/5 border-slate-200 dark:border-white/10 hover:border-indigo-400"
                          }`}
                        >
                          <div>
                            <div className="font-semibold text-slate-900 dark:text-white">{t.label}</div>
                            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{t.desc}</div>
                          </div>
                          {data.involvementType === t.value && <Check className="w-5 h-5 text-indigo-500" />}
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 5: Availability */}
                {step === "availability" && (
                  <motion.div
                    key="availability"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.35 }}
                  >
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2">
                      When are you available?
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 mb-6">
                      We work around your life — not the other way around.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {availability.map((a) => (
                        <motion.button
                          key={a.value}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => update({ availability: a.value })}
                          className={`text-left p-4 rounded-2xl border transition-all ${
                            data.availability === a.value
                              ? "bg-gradient-to-br from-indigo-500/10 to-fuchsia-500/10 border-indigo-500"
                              : "bg-white/60 dark:bg-white/5 border-slate-200 dark:border-white/10 hover:border-indigo-400"
                          }`}
                        >
                          <div className="font-semibold text-slate-900 dark:text-white">{a.label}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{a.desc}</div>
                        </motion.button>
                      ))}
                    </div>
                    <div className="mt-5">
                      <label className="text-xs font-bold tracking-widest uppercase text-slate-600 dark:text-slate-300 mb-2 block">
                        Anything else? (optional)
                      </label>
                      <textarea
                        value={data.message}
                        onChange={(e) => update({ message: e.target.value })}
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                        placeholder="Tell us more about your goals, experience, or questions..."
                      />
                    </div>
                  </motion.div>
                )}

                {/* Step 6: Success */}
                {step === "success" && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center justify-center text-center py-4 relative"
                  >
                    <Confetti />
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
                      className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 flex items-center justify-center shadow-2xl shadow-emerald-500/30 mb-6"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5 }}
                      >
                        <Check className="w-10 h-10 text-white" strokeWidth={3} />
                      </motion.div>
                    </motion.div>
                    <h3 className="text-3xl font-black gradient-text mb-3">Thank you, {data.name.split(" ")[0]}! 🎉</h3>
                    <p className="text-lg text-slate-700 dark:text-slate-200 mb-2 max-w-md">
                      We will get back to you soon.
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 max-w-md">
                      Your interest in <span className="font-semibold">{(data.interests[0] || "our work")}</span> has been
                      received. A team member will reach out within 48 hours.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={buildWhatsAppLink(data, contextLabel)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-3 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white font-semibold shadow-lg shadow-emerald-500/30 hover:scale-[1.03] transition-all flex items-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4" fill="currentColor" />
                        Send via WhatsApp
                      </a>
                      <button
                        onClick={closeAll}
                        className="px-5 py-3 rounded-full glass-strong font-semibold text-slate-800 dark:text-white hover:scale-[1.03] transition-all"
                      >
                        Done
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {step !== "success" && (
              <div className="p-5 md:p-6 border-t border-slate-200/60 dark:border-white/5 flex items-center justify-between gap-3 bg-white/30 dark:bg-black/20">
                <button
                  onClick={prev}
                  disabled={stepIndex(step) === 0}
                  className="px-4 py-2.5 rounded-full text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1.5 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back
                </button>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-medium hidden sm:block">
                  Step {stepIndex(step) + 1} of {steps.length - 1}
                </div>
                <motion.button
                  whileHover={canProceed() ? { scale: 1.03 } : {}}
                  whileTap={canProceed() ? { scale: 0.97 } : {}}
                  onClick={next}
                  disabled={!canProceed()}
                  className="px-5 py-2.5 rounded-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white font-semibold shadow-lg shadow-indigo-500/30 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5"
                >
                  {step === "availability" ? "Submit" : "Next"}
                  <ArrowRight className="w-3.5 h-3.5" />
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function Confetti() {
  const pieces = Array.from({ length: 30 });
  const colors = ["#10b981", "#6366f1", "#ec4899", "#f59e0b", "#22d3ee"];
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
      {pieces.map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -20, x: `${50 + (Math.random() - 0.5) * 80}%`, opacity: 1, rotate: 0 }}
          animate={{
            y: "400px",
            x: `${50 + (Math.random() - 0.5) * 140}%`,
            rotate: Math.random() * 720,
            opacity: [1, 1, 0],
          }}
          transition={{ duration: 2.5 + Math.random() * 1.5, delay: Math.random() * 0.6, ease: "easeIn" }}
          style={{
            position: "absolute",
            top: 0,
            width: 6,
            height: 12,
            background: colors[i % colors.length],
            borderRadius: 2,
          }}
        />
      ))}
    </div>
  );
}
