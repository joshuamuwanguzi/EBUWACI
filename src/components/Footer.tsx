import { Heart, Mail, ArrowUp } from "lucide-react";
import { useQuestionnaire } from "./QuestionnaireProvider";

const linkGroups = [
  {
    title: "Organization",
    items: [
      { label: "Mission", href: "#mission" },
      { label: "Programs", href: "#programs" },
      { label: "Impact", href: "#impact" },
      { label: "Advocacy", href: "#advocacy" },
    ],
  },
  {
    title: "Get Involved",
    actions: [
      { label: "Volunteer", role: "volunteer" },
      { label: "Donate", role: "donor" },
      { label: "Partner", role: "partner" },
      { label: "Intern / Research", role: "intern" },
    ],
  },
  {
    title: "Connect",
    items: [
      { label: "Contact", href: "#contact" },
      { label: "Stories", href: "#stories" },
      { label: "Press", href: "#contact" },
      { label: "Privacy", href: "#" },
    ],
  },
];

export default function Footer() {
  const { openQuestionnaire } = useQuestionnaire();

  return (
    <footer className="relative mt-16 pt-20 pb-8 px-4 border-t border-slate-200/60 dark:border-white/5">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent" />
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-5 gap-10 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <Heart className="w-4 h-4 text-white fill-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">
                EBU<span className="gradient-text">WACI</span>
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 max-w-sm leading-relaxed mb-6">
              Empowering women and children across Africa through education,
              advocacy, and community development — because every life matters.
            </p>
            <form
              className="flex gap-2 max-w-sm"
              onSubmit={(e) => {
                e.preventDefault();
                openQuestionnaire({ contextLabel: "Newsletter signup" });
              }}
            >
              <div className="flex-1 glass-strong rounded-full flex items-center px-4">
                <Mail className="w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  placeholder="Join our newsletter"
                  className="flex-1 bg-transparent px-3 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white text-sm font-semibold shadow-lg shadow-indigo-500/30 hover:scale-[1.03] transition-all"
              >
                Subscribe
              </button>
            </form>
          </div>

          {linkGroups.map((l, i) => (
            <div key={i}>
              <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-slate-900 dark:text-white mb-4">
                {l.title}
              </h4>
              <ul className="space-y-3">
                {"items" in l && l.items
                  ? l.items.map((it, j) => (
                      <li key={j}>
                        <a
                          href={it.href}
                          className="text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                        >
                          {it.label}
                        </a>
                      </li>
                    ))
                  : null}
                {"actions" in l && l.actions
                  ? l.actions.map((a, j) => (
                      <li key={j}>
                        <button
                          onClick={() =>
                            openQuestionnaire({
                              prefill: { role: a.role },
                              contextLabel: `Join as ${a.label}`,
                            })
                          }
                          className="text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-left"
                        >
                          {a.label}
                        </button>
                      </li>
                    ))
                  : null}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-slate-200/60 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} EBUWACI · Built with purpose.
          </p>
          <div className="flex items-center gap-6 text-xs text-slate-500 dark:text-slate-400">
            <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              Transparency Report
            </a>
          </div>
        </div>
      </div>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 w-11 h-11 rounded-full glass-strong flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 hover:scale-110 transition-all shadow-lg z-40"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </footer>
  );
}
