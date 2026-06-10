import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, MapPin, Phone, Send, Check, Loader2, MessageCircle } from "lucide-react";
import { Reveal } from "./ui";
import { useQuestionnaire } from "./QuestionnaireProvider";

const purposes = [
  { value: "volunteer", label: "I want to volunteer" },
  { value: "donate", label: "I'd like to donate or sponsor" },
  { value: "partner", label: "I represent an organization seeking partnership" },
  { value: "media", label: "Media / press inquiry" },
  { value: "program", label: "I want to join a specific program" },
  { value: "other", label: "Something else" },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    purpose: "volunteer",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const { openQuestionnaire } = useQuestionnaire();

  const validate = () => {
    const e: Record<string, string> = {};
    if (form.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Please enter a valid email.";
    if (form.message.trim().length < 10) e.message = "Please share a bit more (at least 10 characters).";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    setTimeout(() => {
      setStatus("sent");
      setForm({ name: "", email: "", purpose: "volunteer", message: "" });
      setTimeout(() => setStatus("idle"), 4500);
    }, 1400);
  };

  const items = [
    { icon: Mail, label: "Email", value: "hello@ebuwaci.com", href: "mailto:hello@ebuwaci.com" },
    { icon: Phone, label: "Phone", value: "+234 800 EBUWACI", href: "tel:+2348000000" },
    { icon: MapPin, label: "HQ", value: "Lagos · Nairobi · Accra", href: "#contact" },
  ];

  const buildWhatsAppLink = () => {
    const lines = [
      "Hello EBUWACI 👋",
      form.name && `Name: ${form.name}`,
      form.purpose && `Purpose: ${purposes.find((p) => p.value === form.purpose)?.label}`,
      form.message && `Message: ${form.message}`,
    ].filter(Boolean);
    return `https://wa.me/2348000000000?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <Reveal>
              <span className="text-xs font-bold tracking-[0.3em] uppercase text-indigo-600 dark:text-indigo-400">
                Get In Touch
              </span>
              <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] text-slate-900 dark:text-white">
                Let's build
                <br />
                <span className="gradient-text">something lasting.</span>
              </h2>
              <p className="mt-6 text-slate-600 dark:text-slate-300 leading-relaxed">
                Ready to take the next step? Start with our guided questionnaire
                — or reach out directly. Either way, we'll listen.
              </p>
              <button
                onClick={() => openQuestionnaire()}
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:scale-[1.03] transition-all"
              >
                Start the guided questionnaire →
              </button>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 space-y-3">
                {items.map((it, i) => (
                  <a
                    key={i}
                    href={it.href}
                    className="flex items-center gap-4 glass-strong rounded-2xl p-4 hover:scale-[1.02] transition-transform group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:shadow-fuchsia-500/40 transition-shadow">
                      <it.icon className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold tracking-widest uppercase text-slate-500 dark:text-slate-400">
                        {it.label}
                      </div>
                      <div className="text-slate-900 dark:text-white font-medium">
                        {it.value}
                      </div>
                    </div>
                  </a>
                ))}
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 glass-strong rounded-2xl p-4 hover:scale-[1.02] transition-transform group border-l-4 border-emerald-500"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                    <MessageCircle className="w-4 h-4 text-white" fill="currentColor" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold tracking-widest uppercase text-slate-500 dark:text-slate-400">
                      WhatsApp (fastest)
                    </div>
                    <div className="text-slate-900 dark:text-white font-medium">
                      Send pre-filled message →
                    </div>
                  </div>
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="lg:col-span-3">
            <form
              onSubmit={submit}
              className="glass-strong rounded-3xl p-6 md:p-8 relative overflow-hidden"
            >
              <div className="absolute -top-16 -right-16 w-56 h-56 bg-gradient-to-br from-indigo-400/20 to-fuchsia-400/20 rounded-full blur-3xl" />

              <div className="relative grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold tracking-widest uppercase text-slate-600 dark:text-slate-300 mb-2 block">
                    Your name *
                  </label>
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-white/5 border ${
                      errors.name ? "border-rose-500" : "border-slate-200 dark:border-white/10"
                    } text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 transition-colors`}
                    placeholder="Jane Doe"
                  />
                  {errors.name && <div className="text-xs text-rose-500 mt-1">{errors.name}</div>}
                </div>
                <div>
                  <label className="text-xs font-bold tracking-widest uppercase text-slate-600 dark:text-slate-300 mb-2 block">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-white/5 border ${
                      errors.email ? "border-rose-500" : "border-slate-200 dark:border-white/10"
                    } text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 transition-colors`}
                    placeholder="you@example.com"
                  />
                  {errors.email && <div className="text-xs text-rose-500 mt-1">{errors.email}</div>}
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-bold tracking-widest uppercase text-slate-600 dark:text-slate-300 mb-2 block">
                    Purpose *
                  </label>
                  <select
                    value={form.purpose}
                    onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 transition-colors"
                  >
                    {purposes.map((p) => (
                      <option key={p.value} value={p.value}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                    We'll route your message to the right team automatically.
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-bold tracking-widest uppercase text-slate-600 dark:text-slate-300 mb-2 block">
                    Message *
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={4}
                    className={`w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-white/5 border ${
                      errors.message ? "border-rose-500" : "border-slate-200 dark:border-white/10"
                    } text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 transition-colors resize-none`}
                    placeholder="Tell us what's on your heart..."
                  />
                  {errors.message && <div className="text-xs text-rose-500 mt-1">{errors.message}</div>}
                </div>
                <div className="sm:col-span-2 flex flex-col sm:flex-row gap-3">
                  <motion.button
                    type="submit"
                    disabled={status !== "idle"}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 px-6 py-4 rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-fuchsia-500/40 transition-all flex items-center justify-center gap-2 disabled:opacity-80"
                  >
                    {status === "idle" && (
                      <>
                        Send message <Send className="w-4 h-4" />
                      </>
                    )}
                    {status === "sending" && (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                      </>
                    )}
                    {status === "sent" && (
                      <>
                        <Check className="w-4 h-4" /> Message received!
                      </>
                    )}
                  </motion.button>
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-4 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white font-semibold shadow-lg shadow-emerald-500/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" fill="currentColor" />
                    Or WhatsApp
                  </a>
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
