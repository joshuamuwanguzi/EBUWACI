import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  X, ArrowRight, ArrowLeft, Check, Users, Handshake, Heart, GraduationCap,
  Sparkles, PartyPopper, MessageCircle, Mail, Loader2, BookOpen, Stethoscope, Megaphone, Leaf
} from "lucide-react";
import { useEngagement, Role, Interest, Involvement, Availability, QuestionnaireData } from "../hooks/useEngagement";

const ROLES: { id: Role; label: string; desc: string; icon: any; color: string }[] = [
  { id: "volunteer", label: "Volunteer", desc: "Give your time on the ground", icon: Users, color: "from-violet-500 to-fuchsia-500" },
  { id: "partner", label: "Partner organization", desc: "Collaborate at institutional level", icon: Handshake, color: "from-cyan-500 to-blue-500" },
  { id: "donor", label: "Donor / Supporter", desc: "Fund our work, fuel our impact", icon: Heart, color: "from-pink-500 to-rose-500" },
  { id: "intern", label: "Intern / Researcher", desc: "Learn while contributing", icon: GraduationCap, color: "from-amber-500 to-orange-500" },
];

const INTERESTS: { id: Interest; label: string; icon: any; color: string }[] = [
  { id: "education", label: "Education", icon: BookOpen, color: "from-cyan-500 to-blue-500" },
  { id: "health", label: "Health", icon: Stethoscope, color: "from-pink-500 to-rose-500" },
  { id: "youth", label: "Youth empowerment", icon: Sparkles, color: "from-amber-500 to-orange-500" },
  { id: "policy", label: "Policy / advocacy", icon: Megaphone, color: "from-violet-500 to-fuchsia-500" },
  { id: "other", label: "Other", icon: Leaf, color: "from-emerald-500 to-teal-500" },
];

const INVOLVEMENTS: { id: Involvement; label: string; desc: string }[] = [
  { id: "field", label: "Field work", desc: "On-the-ground in communities" },
  { id: "remote", label: "Remote support", desc: "From anywhere with a laptop" },
  { id: "funding", label: "Funding / grants", desc: "Financial or in-kind support" },
  { id: "collab", label: "Collaboration", desc: "Joint programs and projects" },
];

const AVAILABILITIES: { id: Availability; label: string; desc: string }[] = [
  { id: "immediate", label: "Immediate", desc: "Ready to start now" },
  { id: "weekly", label: "Weekly", desc: "A few hours each week" },
  { id: "monthly", label: "Monthly", desc: "Periodic engagement" },
  { id: "flexible", label: "Flexible", desc: "As needed / project-based" },
];

const STEP_LABELS = ["Role", "About you", "Interests", "How", "When", "Done"];

function confettiPieces(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 0.5,
    duration: 1.4 + Math.random() * 1.2,
    color: ["#a78bfa", "#22d3ee", "#f472b6", "#fbbf24", "#34d399"][i % 5],
    rot: Math.random() * 360,
  }));
}

export function QuestionnaireModal() {
  const { questionnaireOpen, closeQuestionnaire } = useEngagement();
  return <QuestionnaireInner open={questionnaireOpen} onClose={closeQuestionnaire} />;
}

function QuestionnaireInner({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<QuestionnaireData>({
    role: "",
    name: "",
    contact: "",
    email: "",
    interests: [],
    involvement: "",
    availability: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [direction, setDirection] = useState(1);

  const TOTAL = 6;
  const progress = ((step + (submitted ? 1 : 0)) / TOTAL) * 100;

  useEffect(() => {
    if (open) {
      setStep(0);
      setSubmitted(false);
      setData({ role: "", name: "", contact: "", email: "", interests: [], involvement: "", availability: "" });
    }
  }, [open]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
      window.addEventListener("keydown", onKey);
      return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
    }
  }, [open, onClose]);

  const set = <K extends keyof QuestionnaireData>(k: K, v: QuestionnaireData[K]) => setData(d => ({ ...d, [k]: v }));

  const canProceed = useMemo(() => {
    switch (step) {
      case 0: return !!data.role;
      case 1: return data.name.trim().length > 1 && data.email.includes("@") && data.contact.trim().length > 3;
      case 2: return data.interests.length > 0;
      case 3: return !!data.involvement;
      case 4: return !!data.availability;
      default: return true;
    }
  }, [step, data]);

  const next = () => {
    if (step < TOTAL - 1) { setDirection(1); setStep(s => s + 1); }
    else submit();
  };
  const back = () => { if (step > 0) { setDirection(-1); setStep(s => s - 1); } };

  const submit = () => {
    setSubmitting(true);
    setTimeout(() => {
      const final: QuestionnaireData = { ...data, submittedAt: new Date().toISOString() };
      setData(final);
      try {
        const existing = JSON.parse(localStorage.getItem("ebu-submissions") || "[]");
        existing.push(final);
        localStorage.setItem("ebu-submissions", JSON.stringify(existing));
      } catch {}
      setSubmitting(false);
      setSubmitted(true);
    }, 1100);
  };

  const whatsappSummary = useMemo(() => {
    const lines = [
      `*EBUWACI Get-Involved Request*`,
      ``,
      `*Role:* ${data.role || "-"}`,
      `*Name:* ${data.name || "-"}`,
      `*Email:* ${data.email || "-"}`,
      `*WhatsApp:* ${data.contact || "-"}`,
      `*Interests:* ${data.interests.join(", ") || "-"}`,
      `*Involvement:* ${data.involvement || "-"}`,
      `*Availability:* ${data.availability || "-"}`,
    ];
    return lines.join("\n");
  }, [data]);

  const waLink = `https://wa.me/256700000000?text=${encodeURIComponent(whatsappSummary)}`;

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -60 : 60, opacity: 0 }),
  };

  return (
    <AnimatePresence>
      {open && (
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
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-strong rounded-3xl shadow-2xl"
          >
            <div className="sticky top-0 z-10 glass-strong border-b border-[var(--border)] p-5 sm:p-6 flex items-center justify-between rounded-t-3xl">
              <div>
                <div className="text-xs uppercase tracking-widest text-[var(--text-muted)]">Get Involved</div>
                <div className="text-base sm:text-lg font-bold tracking-tight mt-0.5">Let's find your place</div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close"
                className="h-9 w-9 grid place-items-center rounded-full glass-card !p-0 hover:scale-105 transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative h-1 bg-white/5">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <div className="p-5 sm:p-8 relative min-h-[420px]">
              <AnimatePresence mode="wait" custom={direction}>
                {!submitted ? (
                  <motion.div
                    key={step}
                    custom={direction}
                    variants={reduce ? undefined : variants}
                    initial={reduce ? { opacity: 0 } : "enter"}
                    animate="center"
                    exit={reduce ? { opacity: 0 } : "exit"}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-4">
                      <span className="font-mono">{String(step + 1).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}</span>
                      <span className="h-1 w-1 rounded-full bg-current opacity-40" />
                      <span className="uppercase tracking-widest">{STEP_LABELS[step]}</span>
                    </div>

                    {step === 0 && <StepRole data={data} setRole={(r) => set("role", r)} />}
                    {step === 1 && <StepAbout data={data} set={set} />}
                    {step === 2 && <StepInterests data={data} toggle={(i) => set("interests", data.interests.includes(i) ? data.interests.filter(x => x !== i) : [...data.interests, i])} />}
                    {step === 3 && <StepInvolvement data={data} set={(v) => set("involvement", v)} />}
                    {step === 4 && <StepAvailability data={data} set={(v) => set("availability", v)} />}
                    {step === 5 && <StepReview data={data} />}
                  </motion.div>
                ) : (
                  <SuccessScreen data={data} waLink={waLink} onClose={onClose} />
                )}
              </AnimatePresence>
            </div>

            {!submitted && (
              <div className="px-5 sm:px-8 pb-5 sm:pb-8 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
                <button
                  onClick={back}
                  disabled={step === 0}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)] disabled:opacity-30 disabled:pointer-events-none transition"
                >
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
                <button
                  onClick={next}
                  disabled={!canProceed || submitting}
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-violet-600 via-fuchsia-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg disabled:opacity-40 disabled:pointer-events-none transition-all hover:shadow-[0_0_40px_-5px_rgba(167,139,250,0.6)]"
                >
                  {submitting ? (
                    <><Loader2 className="h-4 w-4 animate-spin" /> Submitting…</>
                  ) : step === TOTAL - 1 ? (
                    <>Submit <Check className="h-4 w-4" /></>
                  ) : (
                    <>Continue <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" /></>
                  )}
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function StepRole({ data, setRole }: { data: QuestionnaireData; setRole: (r: Role) => void }) {
  return (
    <div>
      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">How do you want to engage?</h3>
      <p className="mt-2 text-sm text-[var(--text-muted)]">Choose the role that fits you best.</p>
      <div className="mt-6 grid sm:grid-cols-2 gap-3">
        {ROLES.map(r => {
          const sel = data.role === r.id;
          return (
            <motion.button
              key={r.id}
              type="button"
              onClick={() => setRole(r.id)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`relative text-left p-5 rounded-2xl border transition-all ${
                sel ? "border-violet-400/60 bg-violet-500/10 shadow-[0_0_30px_-5px_rgba(167,139,250,0.5)]" : "border-[var(--border)] hover:border-violet-400/30 bg-white/[0.02]"
              }`}
            >
              <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${r.color} grid place-items-center text-white shadow-lg`}>
                <r.icon className="h-4 w-4" />
              </div>
              <div className="mt-3 font-semibold tracking-tight">{r.label}</div>
              <div className="text-xs text-[var(--text-muted)] mt-1">{r.desc}</div>
              {sel && (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-3 right-3 h-6 w-6 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 grid place-items-center">
                  <Check className="h-3 w-3 text-white" />
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function StepAbout({ data, set }: { data: QuestionnaireData; set: <K extends keyof QuestionnaireData>(k: K, v: QuestionnaireData[K]) => void }) {
  return (
    <div>
      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">Tell us a bit about you</h3>
      <p className="mt-2 text-sm text-[var(--text-muted)]">We'll use this to follow up — no spam, ever.</p>
      <div className="mt-6 space-y-4">
        <FormField label="Full name" value={data.name} onChange={(v) => set("name", v)} placeholder="Achieng Otieno" required />
        <FormField label="Email" type="email" value={data.email} onChange={(v) => set("email", v)} placeholder="you@example.com" required />
        <FormField label="Phone or WhatsApp" value={data.contact} onChange={(v) => set("contact", v)} placeholder="+256 700 000 000" required />
      </div>
    </div>
  );
}

function StepInterests({ data, toggle }: { data: QuestionnaireData; toggle: (i: Interest) => void }) {
  return (
    <div>
      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">What issues do you care about?</h3>
      <p className="mt-2 text-sm text-[var(--text-muted)]">Select all that apply.</p>
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
        {INTERESTS.map(i => {
          const sel = data.interests.includes(i.id);
          return (
            <motion.button
              key={i.id}
              type="button"
              onClick={() => toggle(i.id)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className={`relative text-left p-4 rounded-2xl border transition-all ${
                sel ? "border-violet-400/60 bg-violet-500/10" : "border-[var(--border)] hover:border-violet-400/30 bg-white/[0.02]"
              }`}
            >
              <div className={`h-9 w-9 rounded-lg bg-gradient-to-br ${i.color} grid place-items-center text-white`}>
                <i.icon className="h-4 w-4" />
              </div>
              <div className="mt-2.5 text-sm font-semibold tracking-tight">{i.label}</div>
              {sel && (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-2 right-2 h-5 w-5 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 grid place-items-center">
                  <Check className="h-3 w-3 text-white" />
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function StepInvolvement({ data, set }: { data: QuestionnaireData; set: (v: Involvement) => void }) {
  return (
    <div>
      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">How do you want to contribute?</h3>
      <p className="mt-2 text-sm text-[var(--text-muted)]">Pick the form of involvement that suits you.</p>
      <div className="mt-6 grid sm:grid-cols-2 gap-3">
        {INVOLVEMENTS.map(i => {
          const sel = data.involvement === i.id;
          return (
            <motion.button
              key={i.id}
              type="button"
              onClick={() => set(i.id)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`text-left p-5 rounded-2xl border transition-all ${
                sel ? "border-violet-400/60 bg-violet-500/10 shadow-[0_0_30px_-5px_rgba(167,139,250,0.5)]" : "border-[var(--border)] hover:border-violet-400/30 bg-white/[0.02]"
              }`}
            >
              <div className="font-semibold tracking-tight">{i.label}</div>
              <div className="text-xs text-[var(--text-muted)] mt-1">{i.desc}</div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function StepAvailability({ data, set }: { data: QuestionnaireData; set: (v: Availability) => void }) {
  return (
    <div>
      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">When can you start?</h3>
      <p className="mt-2 text-sm text-[var(--text-muted)]">Be honest — every timeline is welcome.</p>
      <div className="mt-6 grid grid-cols-2 gap-3">
        {AVAILABILITIES.map(a => {
          const sel = data.availability === a.id;
          return (
            <motion.button
              key={a.id}
              type="button"
              onClick={() => set(a.id)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`text-left p-5 rounded-2xl border transition-all ${
                sel ? "border-violet-400/60 bg-violet-500/10 shadow-[0_0_30px_-5px_rgba(167,139,250,0.5)]" : "border-[var(--border)] hover:border-violet-400/30 bg-white/[0.02]"
              }`}
            >
              <div className="font-semibold tracking-tight">{a.label}</div>
              <div className="text-xs text-[var(--text-muted)] mt-1">{a.desc}</div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function StepReview({ data }: { data: QuestionnaireData }) {
  return (
    <div>
      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">Review your details</h3>
      <p className="mt-2 text-sm text-[var(--text-muted)]">Make sure everything looks good, then submit.</p>
      <div className="mt-6 glass-card !p-5 space-y-2 text-sm">
        <Row k="Role" v={data.role} />
        <Row k="Name" v={data.name} />
        <Row k="Email" v={data.email} />
        <Row k="Contact" v={data.contact} />
        <Row k="Interests" v={data.interests.join(", ")} />
        <Row k="Involvement" v={data.involvement} />
        <Row k="Availability" v={data.availability} />
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-24 shrink-0 text-[var(--text-muted)] text-xs uppercase tracking-wider pt-0.5">{k}</div>
      <div className="font-medium flex-1 break-words">{v || <span className="text-[var(--text-subtle)]">—</span>}</div>
    </div>
  );
}

function SuccessScreen({ data, waLink, onClose }: { data: QuestionnaireData; waLink: string; onClose: () => void }) {
  const pieces = useMemo(() => confettiPieces(28), []);
  return (
    <motion.div
      key="success"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative text-center py-4"
    >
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

      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
        className="mx-auto h-20 w-20 rounded-3xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-500 grid place-items-center shadow-2xl pulse-glow"
      >
        <PartyPopper className="h-9 w-9 text-white" />
      </motion.div>
      <h3 className="mt-6 text-3xl sm:text-4xl font-bold tracking-tight">You're in, <span className="gradient-text-static">{data.name.split(" ")[0] || "friend"}</span>!</h3>
      <p className="mt-3 text-[var(--text-muted)] max-w-md mx-auto text-pretty">
        Thank you. We've received your interest and a member of our team will reach out within 48 hours.
      </p>

      <div className="mt-6 grid grid-cols-3 gap-2 text-center">
        <Stat label="Reference" value={data.submittedAt ? new Date(data.submittedAt).getTime().toString().slice(-6) : "—"} />
        <Stat label="Role" value={data.role || "—"} />
        <Stat label="Interests" value={String(data.interests.length)} />
      </div>

      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
        <a
          href={waLink}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-emerald-500 to-green-500 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-105 transition"
        >
          <MessageCircle className="h-4 w-4" /> Continue on WhatsApp
        </a>
        <a
          href="mailto:hello@ebuwaci.com"
          className="inline-flex items-center gap-2 rounded-full glass-card !px-5 !py-3 text-sm font-semibold hover:border-violet-400/40"
        >
          <Mail className="h-4 w-4" /> Email us instead
        </a>
        <button
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-full glass-card !px-5 !py-3 text-sm font-semibold hover:border-violet-400/40"
        >
          Done
        </button>
      </div>
    </motion.div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass-card !p-3">
      <div className="text-[10px] uppercase tracking-widest text-[var(--text-muted)]">{label}</div>
      <div className="mt-1 text-sm font-bold gradient-text-static truncate">{value}</div>
    </div>
  );
}

function FormField({ label, value, onChange, placeholder, type = "text", required }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string; required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">{label}{required && " *"}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="mt-2 w-full rounded-2xl bg-white/[0.03] border border-[var(--border)] focus:border-violet-400/50 focus:ring-2 focus:ring-violet-400/20 outline-none p-3.5 text-sm transition-all"
      />
    </div>
  );
}
