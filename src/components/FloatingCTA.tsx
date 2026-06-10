import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, Heart } from "lucide-react";
import { useState } from "react";
import { useQuestionnaire } from "./QuestionnaireProvider";

export default function FloatingCTA() {
  const [open, setOpen] = useState(false);
  const { openQuestionnaire } = useQuestionnaire();

  const quickActions = [
    { label: "Volunteer", role: "volunteer", icon: Heart },
    { label: "Donate", role: "donor", icon: Heart },
    { label: "Partner", role: "partner", icon: Heart },
    { label: "Full questionnaire", role: "", icon: Heart },
  ];

  const handle = (role: string) => {
    setOpen(false);
    setTimeout(
      () => openQuestionnaire(role ? { prefill: { role } } : undefined),
      250
    );
  };

  return (
    <>
      <motion.button
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 200, damping: 15 }}
        onClick={() => setOpen(true)}
        className="fixed bottom-6 left-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-2xl shadow-emerald-500/40 hover:scale-110 transition-transform pulse-glow"
        aria-label="Quick contact"
      >
        <MessageCircle className="w-5 h-5" fill="currentColor" />
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="fixed bottom-24 left-6 z-50 w-[calc(100vw-3rem)] sm:w-80 glass-strong rounded-3xl p-6 shadow-2xl"
            >
              <button
                onClick={() => setOpen(false)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full glass flex items-center justify-center text-slate-700 dark:text-slate-200"
                aria-label="Close"
              >
                <X className="w-3.5 h-3.5" />
              </button>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/30 mb-4">
                <MessageCircle className="w-5 h-5 text-white" fill="currentColor" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-1">
                Quick ways to join
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
                Pick a path — we'll tailor the questionnaire to you.
              </p>
              <div className="space-y-2 mb-4">
                {quickActions.map((a, i) => (
                  <button
                    key={i}
                    onClick={() => handle(a.role)}
                    className="w-full text-left px-4 py-2.5 rounded-xl glass hover:bg-white/80 dark:hover:bg-white/10 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors flex items-center justify-between group"
                  >
                    <span>{a.label}</span>
                    <span className="text-indigo-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                      →
                    </span>
                  </button>
                ))}
              </div>
              <div className="pt-4 border-t border-slate-200/60 dark:border-white/5">
                <a
                  href="https://wa.me/2348000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white text-sm font-semibold shadow-lg shadow-emerald-500/30 hover:scale-[1.03] transition-all"
                >
                  <MessageCircle className="w-4 h-4" fill="currentColor" />
                  Chat on WhatsApp
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
