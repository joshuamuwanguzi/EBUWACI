import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Info, XCircle, X } from "lucide-react";
import { useApp } from "../hooks/useApp";

export function Toasts() {
  const { toasts, dismissToast } = useApp();
  return (
    <div className="fixed top-5 right-5 z-[80] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map(t => {
          const Icon = t.type === "success" ? CheckCircle2 : t.type === "error" ? XCircle : Info;
          const color = t.type === "success" ? "text-emerald-400" : t.type === "error" ? "text-rose-400" : "text-cyan-400";
          return (
            <motion.div
              key={t.id}
              initial={{ x: 120, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 120, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="glass-strong rounded-2xl shadow-2xl p-4 flex items-start gap-3 pointer-events-auto"
              role="alert"
              aria-live="polite"
            >
              <Icon className={`h-5 w-5 ${color} shrink-0 mt-0.5`} />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold tracking-tight">{t.title}</div>
                {t.message && <div className="text-xs text-[var(--text-muted)] mt-0.5">{t.message}</div>}
              </div>
              <button
                onClick={() => dismissToast(t.id)}
                aria-label="Dismiss"
                className="h-7 w-7 grid place-items-center rounded-full hover:bg-white/10 transition shrink-0"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
