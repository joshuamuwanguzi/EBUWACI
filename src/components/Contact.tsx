import { useState, FormEvent, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, Phone, Send, MessageCircle, Check, Loader2, Sparkles } from "lucide-react";
import { Reveal } from "../hooks/useReveal";
import { GlassCard } from "./ui/Glass";
import { MagneticButton } from "./ui/Glass";
import { useEngagement } from "../hooks/useEngagement";

const ROLES = ["General inquiry", "Volunteer", "Partner / Collaborate", "Donate / Support", "Press / Media"];
const TOPICS = ["Gender-responsive budgeting", "Youth programs", "Community advocacy", "Research & data", "Other"];

export function Contact() {
  const { openQuestionnaire } = useEngagement();
  const [form, setForm] = useState({ name: "", email: "", role: ROLES[0], topic: TOPICS[0], message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const emailValid = useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email), [form.email]);
  const formValid = form.name.trim().length > 1 && emailValid && form.message.trim().length > 5;

  const waSummary = useMemo(() => {
    return [
      `*EBUWACI Contact*`,
      ``,
      `*Name:* ${form.name || "-"}`,
      `*Email:* ${form.email || "-"}`,
      `*Purpose:* ${form.role}`,
      `*Topic:* ${form.topic}`,
      ``,
      `${form.message}`,
    ].join("\n");
  }, [form]);
  const waLink = `https://wa.me/256700000000?text=${encodeURIComponent(waSummary)}`;

  const routeToFlow = () => {
    if (form.role === "Volunteer") openQuestionnaire({ role: "volunteer" });
    else if (form.role === "Partner / Collaborate") openQuestionnaire({ role: "partner" });
    else if (form.role === "Donate / Support") openQuestionnaire({ role: "donor" });
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!formValid) return;
    setStatus("sending");
    setTimeout(() => {
      // Persist contact submission
      try {
        const existing = JSON.parse(localStorage.getItem("ebu-contacts") || "[]");
        existing.push({ ...form, submittedAt: new Date().toISOString() });
        localStorage.setItem("ebu-contacts", JSON.stringify(existing));
      } catch {}
      setStatus("sent");
      setTimeout(() => setStatus("idle"), 5000);
    }, 1100);
  };

  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 dot-bg opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="aurora w-[600px] h-[600px] -bottom-40 -right-40 opacity-30" style={{ background: "radial-gradient(circle, var(--glow-1), transparent 70%)" }} />
      <div className="aurora w-[600px] h-[600px] -top-40 -left-40 opacity-30" style={{ background: "radial-gradient(circle, var(--glow-2), transparent 70%)" }} />

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center max-w-2xl mx-auto">
          <Reveal>
            <div className="inline-flex items-center gap-2 glass-card !rounded-full px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
              <Sparkles className="h-3 w-3 text-cyan-400" /> Get Involved
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-balance">
              Let's build the <span className="gradient-text-static">next chapter</span> together.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-lg text-[var(--text-muted)] leading-relaxed text-pretty">
              Whether you want to volunteer, partner, donate, or simply learn — we read every message and respond within 48 hours.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid lg:grid-cols-5 gap-6">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-4">
            <Reveal>
              <GlassCard className="!p-6">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 grid place-items-center border border-white/10">
                    <MapPin className="h-4 w-4 text-violet-300" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Headquarters</div>
                    <div className="text-sm text-[var(--text-muted)] mt-1">Plot 42, Kira Road<br />Kampala, Uganda</div>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
            <Reveal delay={0.05}>
              <GlassCard className="!p-6">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 grid place-items-center border border-white/10">
                    <Mail className="h-4 w-4 text-violet-300" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Email</div>
                    <a href="mailto:hello@ebuwaci.com" className="text-sm text-[var(--text-muted)] mt-1 hover:text-violet-400 transition">hello@ebuwaci.com</a>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
            <Reveal delay={0.1}>
              <GlassCard className="!p-6">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 grid place-items-center border border-white/10">
                    <Phone className="h-4 w-4 text-violet-300" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Phone & WhatsApp</div>
                    <a href="tel:+256700000000" className="text-sm text-[var(--text-muted)] mt-1 hover:text-violet-400 transition">+256 700 000 000</a>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
            <Reveal delay={0.15}>
              <a
                href="https://wa.me/256700000000"
                target="_blank"
                rel="noreferrer"
                className="glass-card !p-6 flex items-center gap-4 group hover:border-emerald-400/40"
              >
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-500 grid place-items-center text-white">
                  <MessageCircle className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold">WhatsApp Direct</div>
                  <div className="text-xs text-[var(--text-muted)]">Chat with our team in real-time</div>
                </div>
                <div className="text-xs font-semibold text-emerald-400 group-hover:translate-x-1 transition-transform">→</div>
              </a>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.2} className="lg:col-span-3">
            <GlassCard className="!p-6 sm:!p-10">
              <form onSubmit={submit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field
                    label="Your name"
                    value={form.name}
                    onChange={(v) => setForm(f => ({ ...f, name: v }))}
                    placeholder="Achieng Otieno"
                    required
                  />
                  <Field
                    type="email"
                    label="Email"
                    value={form.email}
                    onChange={(v) => setForm(f => ({ ...f, email: v }))}
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <SelectField label="I want to" value={form.role} onChange={(v) => setForm(f => ({ ...f, role: v }))} options={ROLES} />
                  <SelectField label="Topic" value={form.topic} onChange={(v) => setForm(f => ({ ...f, topic: v }))} options={TOPICS} />
                </div>

                <div>
                  <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">Message</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm(f => ({ ...f, message: e.target.value }))}
                    rows={5}
                    required
                    placeholder="Tell us a bit about what brought you here…"
                    className="mt-2 w-full rounded-2xl bg-white/[0.03] border border-[var(--border)] focus:border-violet-400/50 focus:ring-2 focus:ring-violet-400/20 outline-none p-4 text-sm resize-none transition-all"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 flex-wrap">
                  <div className="text-xs text-[var(--text-subtle)] max-w-xs">
                    By submitting, you agree to our privacy policy. We never share your info.
                    {!emailValid && form.email.length > 0 && (
                      <span className="block mt-1 text-rose-400">Please enter a valid email address.</span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-emerald-500 to-green-500 px-4 py-2.5 text-xs font-semibold text-white shadow hover:scale-105 transition"
                    >
                      <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                    </a>
                    {(["Volunteer", "Partner / Collaborate", "Donate / Support"] as const).includes(form.role as any) && (
                      <button
                        type="button"
                        onClick={routeToFlow}
                        className="inline-flex items-center gap-2 rounded-full glass-card !px-4 !py-2.5 text-xs font-semibold hover:border-violet-400/40"
                      >
                        Use guided form →
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <MagneticButton type="submit" disabled={status !== "idle" || !formValid}>
                    <AnimatePresence mode="wait">
                      {status === "idle" && (
                        <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                          Send message <Send className="h-4 w-4" />
                        </motion.span>
                      )}
                      {status === "sending" && (
                        <motion.span key="sending" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                          <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                        </motion.span>
                      )}
                      {status === "sent" && (
                        <motion.span key="sent" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                          <Check className="h-4 w-4" /> Sent!
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </MagneticButton>
                </div>
              </form>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

interface FieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}

function Field({ label, value, onChange, placeholder, type = "text", required }: FieldProps) {
  return (
    <div>
      <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">{label}</label>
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

function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <div>
      <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-2xl bg-white/[0.03] border border-[var(--border)] focus:border-violet-400/50 focus:ring-2 focus:ring-violet-400/20 outline-none p-3.5 text-sm transition-all appearance-none cursor-pointer"
        style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23a1a1aa' stroke-width='2'><polyline points='6 9 12 15 18 9'/></svg>\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center", backgroundSize: "16px", paddingRight: "40px" }}
      >
        {options.map(o => <option key={o} value={o} className="bg-zinc-900">{o}</option>)}
      </select>
    </div>
  );
}
