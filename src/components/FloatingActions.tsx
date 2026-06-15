import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Heart, Users, Handshake, ArrowUp } from "lucide-react";
import { useEngagement } from "../hooks/useEngagement";

export function FloatingActions() {
  const { openQuestionnaire } = useEngagement();
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const actions: { icon: any; label: string; color: string; action: () => void }[] = [
    { icon: Heart, label: "Donate", color: "from-pink-500 to-rose-500", action: () => openQuestionnaire({ role: "donor" }) },
    { icon: Users, label: "Volunteer", color: "from-violet-500 to-fuchsia-500", action: () => openQuestionnaire({ role: "volunteer" }) },
    { icon: Handshake, label: "Partner", color: "from-cyan-500 to-blue-500", action: () => openQuestionnaire({ role: "partner" }) },
  ];

  const handleAction = (act: () => void) => {
    setOpen(false);
    setTimeout(act, 200);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3"
        >
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 10 }}
                className="flex flex-col items-end gap-2"
              >
                {actions.map((a, i) => (
                  <motion.button
                    key={i}
                    type="button"
                    onClick={() => handleAction(a.action)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: i * 0.05 }}
                    className="group flex items-center gap-2"
                    aria-label={a.label}
                  >
                    <span className="glass-strong px-3 py-1.5 rounded-full text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      {a.label}
                    </span>
                    <div className={`h-11 w-11 grid place-items-center rounded-full bg-gradient-to-br ${a.color} text-white shadow-lg hover:scale-110 transition-transform`}>
                      <a.icon className="h-4 w-4" />
                    </div>
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex flex-col items-end gap-2">
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              whileHover={{ scale: 1.1 }}
              className="h-10 w-10 grid place-items-center rounded-full glass-card !p-0 text-[var(--text-muted)]"
              aria-label="Scroll to top"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.button>

            <motion.button
              onClick={() => setOpen(!open)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative h-14 w-14 grid place-items-center rounded-full text-white shadow-2xl transition-all ${
                open
                  ? "bg-zinc-700"
                  : "bg-gradient-to-br from-emerald-500 to-green-500 pulse-glow"
              }`}
              aria-label="Open quick actions"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={open ? "x" : "msg"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
