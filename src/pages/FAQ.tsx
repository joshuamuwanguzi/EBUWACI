import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronDown, Search, X, HelpCircle, MessageCircle, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQS, FAQ } from "../data/content";
import { Reveal } from "../hooks/useReveal";
import { useEngagement } from "../hooks/useEngagement";
import { useApp } from "../hooks/useApp";

const CATEGORIES = ["All", "About", "Donations", "Get Involved", "Partnerships", "Programs", "Research"];

export function FAQPage() {
  const { openQuestionnaire } = useEngagement();
  const { setSearchOpen } = useApp();
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    document.title = "FAQ — EBUWACI";
  }, []);

  const filtered = useMemo(() => {
    return FAQS.filter(f => {
      if (category !== "All" && f.category !== category) return false;
      if (query) {
        const q = query.toLowerCase();
        return f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q);
      }
      return true;
    });
  }, [category, query]);

  return (
    <div className="relative pt-32 pb-24 px-6 min-h-screen">
      <div className="absolute inset-0 dot-bg opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)] pointer-events-none" />
      <div className="max-w-4xl mx-auto relative">
        <Reveal>
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-violet-400 mb-6 transition">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to home
          </Link>
          <div className="inline-flex items-center gap-2 glass-card !rounded-full px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
            <HelpCircle className="h-3 w-3 text-pink-400" /> FAQ
          </div>
          <h1 className="mt-6 text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-balance">
            Questions, <span className="gradient-text-static">answered.</span>
          </h1>
          <p className="mt-6 text-lg text-[var(--text-muted)] text-pretty">
            Everything you need to know about our work, programs, and how to get involved. Can't find what you're looking for? Just ask.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col gap-3">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)] pointer-events-none" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions…"
                aria-label="Search FAQ"
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl glass-card bg-transparent text-sm outline-none focus:border-violet-400/40"
              />
              {query && (
                <button onClick={() => setQuery("")} aria-label="Clear" className="absolute right-3 top-1/2 -translate-y-1/2 h-7 w-7 grid place-items-center rounded-full hover:bg-white/10">
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(c => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                    category === c
                      ? "bg-gradient-to-br from-violet-600 to-cyan-500 text-white shadow"
                      : "glass-card !rounded-full hover:border-violet-400/40"
                  }`}
                >
                  {c}
                </button>
              ))}
              <button
                onClick={() => setSearchOpen(true)}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium glass-card !rounded-full hover:border-violet-400/40 inline-flex items-center gap-1.5"
              >
                <kbd className="bg-white/10 px-1 rounded text-[10px]">⌘K</kbd> Search all
              </button>
            </div>
          </div>
        </Reveal>

        {filtered.length === 0 ? (
          <div className="mt-10 text-center glass-card !p-12">
            <div className="text-lg font-semibold">No questions found</div>
            <p className="text-sm text-[var(--text-muted)] mt-2">Try a different search, or get in touch below.</p>
          </div>
        ) : (
          <div className="mt-10 space-y-3">
            {filtered.map((f, i) => (
              <Reveal key={f.id} delay={i * 0.04}>
                <FAQItem faq={f} open={open === f.id} onToggle={() => setOpen(open === f.id ? null : f.id)} />
              </Reveal>
            ))}
          </div>
        )}

        <Reveal delay={0.3}>
          <div className="mt-16 glass-card !p-8 sm:!p-10 text-center">
            <h3 className="text-2xl font-bold tracking-tight">Still have questions?</h3>
            <p className="mt-2 text-[var(--text-muted)]">We're here to help. Reach out however is easiest for you.</p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => openQuestionnaire()}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow"
              >
                <MessageCircle className="h-4 w-4" /> Get in touch
              </button>
              <a
                href="mailto:hello@ebuwaci.com"
                className="inline-flex items-center gap-2 rounded-full glass-card !px-5 !py-2.5 text-sm font-semibold hover:border-violet-400/40"
              >
                <Mail className="h-4 w-4" /> hello@ebuwaci.com
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function FAQItem({ faq, open, onToggle }: { faq: FAQ; open: boolean; onToggle: () => void }) {
  return (
    <div className="glass-card !p-0 overflow-hidden">
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="w-full flex items-center gap-4 p-5 text-left hover:bg-white/5 transition"
      >
        <div className="flex-1 min-w-0">
          <div className="text-[10px] uppercase tracking-widest text-violet-400 font-bold mb-1">{faq.category}</div>
          <div className="text-base sm:text-lg font-semibold tracking-tight">{faq.question}</div>
        </div>
        <ChevronDown className={`h-5 w-5 text-[var(--text-muted)] transition-transform shrink-0 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 text-[var(--text-muted)] leading-relaxed text-pretty">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
