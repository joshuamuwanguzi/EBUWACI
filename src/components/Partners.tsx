import { Reveal } from "./ui";

const partners = [
  "United Nations",
  "African Union",
  "UNICEF",
  "USAID",
  "World Vision",
  "Global Fund for Women",
  "Rotary International",
  "Oxfam",
  "Save the Children",
  "ActionAid",
  "CARE International",
  "Plan International",
];

export default function Partners() {
  const doubled = [...partners, ...partners];
  return (
    <section id="partners" className="relative py-24 md:py-32 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-indigo-600 dark:text-indigo-400">
              Trusted by
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-slate-900 dark:text-white">
              Partners in
              <br />
              <span className="gradient-text">collective impact</span>
            </h2>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-300">
              We collaborate with governments, foundations, and global NGOs who
              share our belief in the power of African women and youth.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="relative mask-fade-b">
        <div className="flex gap-4 marquee">
          {doubled.map((p, i) => (
            <div
              key={i}
              className="flex-shrink-0 glass-strong rounded-2xl px-8 py-5 text-lg md:text-xl font-bold text-slate-700 dark:text-slate-200 whitespace-nowrap hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              {p}
            </div>
          ))}
        </div>
      </div>

      <Reveal delay={0.3}>
        <div className="max-w-4xl mx-auto mt-16 glass-strong rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-fuchsia-500/5 to-transparent" />
          <div className="relative">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-4">
              Become a partner
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-6 max-w-xl mx-auto">
              Corporations, foundations, and institutions — join our coalition
              to scale impact across the continent.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:scale-[1.03] transition-all"
            >
              Partner with us →
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
