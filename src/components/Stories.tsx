import { motion } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import { useScroll, useTransform } from "framer-motion";
import { Reveal } from "./ui";
import { useQuestionnaire } from "./QuestionnaireProvider";

const stories = [
  {
    name: "Amina K.",
    role: "Scholarship Recipient · Nigeria",
    initials: "AK",
    color: "from-rose-400 to-pink-500",
    quote:
      "I was about to drop out of school at 14. EBUWACI's scholarship gave me a future. Today, I'm studying medicine and mentoring other girls in my village.",
  },
  {
    name: "Grace M.",
    role: "Microfinance Beneficiary · Uganda",
    initials: "GM",
    color: "from-indigo-400 to-violet-500",
    quote:
      "With a small loan and training, I started a tailoring business. Now I employ three women from my community. We're not waiting for rescue — we're rescuing each other.",
  },
  {
    name: "David & Family",
    role: "Clean Water Recipient · Kenya",
    initials: "DF",
    color: "from-cyan-400 to-blue-500",
    quote:
      "My daughters used to walk 6 kilometers for water every morning. The borehole changed everything — they now go to school instead. It is life itself.",
  },
  {
    name: "Esther O.",
    role: "Community Health Volunteer · Ghana",
    initials: "EO",
    color: "from-amber-400 to-orange-500",
    quote:
      "EBUWACI trained me in maternal health. In two years, our village has seen no deaths during childbirth. That's a miracle we built together.",
  },
];

export default function Stories() {
  const [idx, setIdx] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const { openQuestionnaire } = useQuestionnaire();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const next = () => setIdx((i) => (i + 1) % stories.length);
  const prev = () => setIdx((i) => (i - 1 + stories.length) % stories.length);

  return (
    <section id="stories" ref={ref} className="relative py-24 md:py-32 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-indigo-600 dark:text-indigo-400">
              Voices of Change
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-slate-900 dark:text-white">
              Stories that move
              <br />
              <span className="gradient-text">mountains</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-5 gap-8 items-center">
          <motion.div
            style={{ x }}
            className="lg:col-span-2 text-8xl md:text-9xl opacity-10 font-black tracking-tighter text-slate-900 dark:text-white select-none"
          >
            STORIES
          </motion.div>

          <div className="lg:col-span-3">
            <div className="relative glass-strong rounded-3xl p-8 md:p-12 min-h-[400px] flex flex-col justify-between overflow-hidden">
              <div className="absolute -top-20 -left-20 w-80 h-80 bg-gradient-to-br from-indigo-400/20 via-fuchsia-400/10 to-transparent rounded-full blur-3xl" />

              <Quote className="w-12 h-12 text-indigo-500/40 mb-6" />

              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-xl md:text-2xl font-medium text-slate-800 dark:text-slate-100 leading-snug italic relative z-10"
              >
                "{stories[idx].quote}"
              </motion.p>

              <motion.div
                key={`author-${idx}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="mt-8 flex items-center gap-4"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stories[idx].color} flex items-center justify-center text-white text-xl font-bold shadow-lg`}>
                  {stories[idx].initials}
                </div>
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">
                    {stories[idx].name}
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    {stories[idx].role}
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <div className="flex gap-2 flex-1">
                {stories.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIdx(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === idx
                        ? "w-8 bg-gradient-to-r from-indigo-500 to-fuchsia-500"
                        : "w-1.5 bg-slate-300 dark:bg-slate-700"
                    }`}
                    aria-label={`Story ${i + 1}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={prev}
                  className="w-11 h-11 rounded-full glass-strong flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  aria-label="Previous"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={next}
                  className="w-11 h-11 rounded-full bg-gradient-to-br from-indigo-600 to-fuchsia-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30"
                  aria-label="Next"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <motion.button
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              onClick={() => openQuestionnaire({ contextLabel: "Inspired by stories" })}
              className="mt-6 w-full glass-strong rounded-2xl p-5 text-left group hover:border-indigo-400 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold tracking-widest uppercase text-indigo-600 dark:text-indigo-400 mb-1">
                    Become the next story
                  </div>
                  <div className="text-slate-900 dark:text-white font-semibold">
                    Your chapter starts with one step →
                  </div>
                </div>
                <span className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 flex items-center justify-center text-white group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
