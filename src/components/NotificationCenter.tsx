import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, Check, Trash2, Award, Info, AlertCircle, Sparkles } from "lucide-react";
import { useApp } from "../hooks/useApp";

const ICONS = { success: Check, info: Info, warning: AlertCircle, achievement: Award };
const COLORS = { success: "text-emerald-400 bg-emerald-500/10", info: "text-cyan-400 bg-cyan-500/10", warning: "text-amber-400 bg-amber-500/10", achievement: "text-violet-400 bg-violet-500/10" };

export function NotificationCenter() {
  const { notifications, unreadCount, markAllRead, clearNotifications } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => { setOpen(!open); if (!open) markAllRead(); }}
        aria-label={`Notifications (${unreadCount} unread)`}
        className="relative h-10 w-10 grid place-items-center rounded-full glass-card !p-0 hover:scale-105 transition-transform"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 h-5 min-w-5 px-1 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 text-white text-[10px] font-bold grid place-items-center shadow-lg">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-2 w-80 sm:w-96 glass-strong rounded-2xl shadow-2xl overflow-hidden z-50"
            role="menu"
          >
            <div className="p-4 border-b border-[var(--border)] flex items-center justify-between gap-2">
              <div>
                <div className="text-sm font-semibold">Notifications</div>
                <div className="text-xs text-[var(--text-muted)]">{notifications.length === 0 ? "You're all caught up" : `${notifications.length} total`}</div>
              </div>
              {notifications.length > 0 && (
                <button
                  onClick={clearNotifications}
                  aria-label="Clear all"
                  className="text-xs text-[var(--text-muted)] hover:text-rose-400 transition inline-flex items-center gap-1"
                >
                  <Trash2 className="h-3 w-3" /> Clear
                </button>
              )}
            </div>
            <div className="max-h-96 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-10 text-center">
                  <div className="mx-auto h-12 w-12 rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 grid place-items-center mb-3">
                    <Sparkles className="h-5 w-5 text-violet-400" />
                  </div>
                  <div className="text-sm font-medium">Nothing here yet</div>
                  <div className="text-xs text-[var(--text-muted)] mt-1">Your activity updates will show up here.</div>
                </div>
              ) : (
                <ul>
                  {notifications.map(n => {
                    const Icon = ICONS[n.type] || Info;
                    return (
                      <li key={n.id} className="border-b border-[var(--border)] last:border-0">
                        <div className="p-4 flex gap-3 hover:bg-white/5 transition">
                          <div className={`h-9 w-9 grid place-items-center rounded-xl shrink-0 ${COLORS[n.type] || COLORS.info}`}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <div className="text-sm font-semibold truncate">{n.title}</div>
                              {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shrink-0" />}
                            </div>
                            <div className="text-xs text-[var(--text-muted)] mt-0.5 leading-relaxed">{n.message}</div>
                            <div className="text-[10px] text-[var(--text-subtle)] mt-1.5 uppercase tracking-wider">
                              {new Date(n.createdAt).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
