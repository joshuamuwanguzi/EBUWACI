import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { Reveal } from "../hooks/useReveal";
import { GlassCard } from "./ui/Glass";

const STORIES = [
  {
    name: "Achieng Otieno",
    role: "Mother & Community Organizer",
    location: "Kampala, Uganda",
    quote: "Before EBUWACI came to our district, I didn't know what a 'budget' was. Now I sit on the local planning committee, and our women asked for water — and we got it. The first 20,000-litre tank. That changed everything.",
    impact: "Led a 60-woman listening circle that secured clean water access for 3 villages.",
    color: "from-violet-500 to-fuchsia-500",
  },
  {
    name: "David Ssemanda",
    role: "Youth Fellow, Class of 2024",
    location: "Gulu District",
    quote: "I was 19 and angry about the state of our schools. The Youth Academy taught me how to read a budget. I wrote a brief. The district allocated 200 million shillings more for primary school feeding. I cried when I read the line item.",
    impact: "Authored a budget brief that redirected 200M UGX to school feeding programs.",
    color: "from-cyan-500 to-blue-500",
  },
  {
    name: "Hon. Beatrice Amongi",
    role: "District Councillor",
    location: "Lira District",
    quote: "EBUWACI's audit was the first time our budget was read back to us by the people it was meant to serve. It changed how I read proposals. It changed how I vote. I am a more accountable leader because of it.",
    impact: "Sponsoring a new gender-responsive budgeting ordinance for the district council.",
    color: "from-pink-500 to-rose-500",
  },
  {
    name: "Grace Nakimuli",
    role: "Teacher & Advocate",
    location: "Mbale",
    quote: "I used to think advocacy was for lawyers in Kampala. Then I attended a budget literacy session in a church hall. Now I run trainings for fellow teachers. We are the budget. We are the people it serves.",
    impact: "Trained 80+ teachers in budget literacy across 4 schools.",
    color: "from-emerald-500 to-teal-500",
  },
];

export function Stories() {
  const [i, setI] = useState(0);
  const s = STORIES[i];
  const next = () => setI((i + 1) % STORIES.length);
  const prev = () => setI((i - 1 + STORIES.length) % STORIES.length);

  return (
    <section id="stories" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 dot-bg opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="inline-flex items-center gap-2 glass-card !rounded-full px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                <Quote className="h-3 w-3 text-pink-400" /> Voices of Equity
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-balance">
                Real people. <span className="font-serif italic font-light text-[var(--text-muted)]">Real budgets.</span>
                <span className="block gradient-text-static mt-2">Real change.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-lg text-[var(--text-muted)] leading-relaxed text-pretty">
                Behind every budget line is a life. These are the voices of the people
                we work alongside — and the change they are leading.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-10 flex items-center gap-3">
                <button
                  onClick={prev}
                  className="h-12 w-12 grid place-items-center rounded-full glass-card !p-0 hover:scale-110 transition-transform"
                  aria-label="Previous story"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={next}
                  className="h-12 w-12 grid place-items-center rounded-full glass-card !p-0 hover:scale-110 transition-transform"
                  aria-label="Next story"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <div className="ml-2 text-sm text-[var(--text-muted)] font-mono">
                  {String(i + 1).padStart(2, "0")} <span className="opacity-50">/ {String(STORIES.length).padStart(2, "0")}</span>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.2}>
              <div className="relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.98 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <GlassCard className="!p-8 md:!p-12 relative">
                      <Quote className={`absolute top-6 right-6 h-16 w-16 opacity-10 bg-gradient-to-br ${s.color} bg-clip-text`} style={{ color: "currentColor" }} />
                      <div className={`inline-block text-xs uppercase tracking-widest bg-gradient-to-r ${s.color} bg-clip-text text-transparent font-bold`}>
                        Featured Story
                      </div>
                      <blockquote className="mt-6 text-xl sm:text-2xl md:text-3xl font-medium leading-relaxed text-balance">
                        "{s.quote}"
                      </blockquote>
                      <div className="mt-8 pt-6 border-t border-[var(--border)]">
                        <div className="flex items-center gap-4">
                          <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${s.color} grid place-items-center text-white text-xl font-bold shadow-lg`}>
                            {s.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-semibold tracking-tight">{s.name}</div>
                            <div className="text-sm text-[var(--text-muted)]">{s.role}</div>
                            <div className="text-xs text-[var(--text-subtle)] flex items-center gap-1 mt-0.5">
                              <MapPin className="h-3 w-3" /> {s.location}
                            </div>
                          </div>
                        </div>
                        <div className="mt-5 glass-card !p-4 !rounded-xl">
                          <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-1">Impact</div>
                          <div className="text-sm font-medium">{s.impact}</div>
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                </AnimatePresence>

                {/* Pagination dots */}
                <div className="mt-6 flex items-center justify-center gap-1.5">
                  {STORIES.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setI(idx)}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === i
                          ? `w-8 bg-gradient-to-r ${s.color}`
                          : "w-1.5 bg-white/20 hover:bg-white/40"
                      }`}
                      aria-label={`Go to story ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
