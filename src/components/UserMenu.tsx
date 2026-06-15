import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { LogOut, User as UserIcon, LayoutDashboard, ChevronDown } from "lucide-react";
import { useApp } from "../hooks/useApp";

export function UserMenu() {
  const { user, logout, toast } = useApp();
  const navigate = useNavigate();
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

  if (!user) return null;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="h-10 pl-1.5 pr-3 rounded-full glass-card flex items-center gap-2 hover:scale-105 transition"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <div className="h-7 w-7 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 grid place-items-center text-white text-xs font-bold">
          {user.avatar}
        </div>
        <span className="hidden sm:inline text-sm font-medium truncate max-w-[100px]">{user.name.split(" ")[0]}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-2 w-64 glass-strong rounded-2xl shadow-2xl overflow-hidden z-50"
            role="menu"
          >
            <div className="p-4 border-b border-[var(--border)]">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 grid place-items-center text-white font-bold">
                  {user.avatar}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold truncate">{user.name}</div>
                  <div className="text-xs text-[var(--text-muted)] truncate">{user.email}</div>
                </div>
              </div>
            </div>
            <div className="p-2">
              <MenuItem
                icon={LayoutDashboard}
                label="Dashboard"
                onClick={() => { navigate("/dashboard"); setOpen(false); }}
              />
              <MenuItem
                icon={UserIcon}
                label="Profile settings"
                onClick={() => { navigate("/dashboard"); setOpen(false); }}
              />
              <div className="my-1 h-px bg-[var(--border)]" />
              <MenuItem
                icon={LogOut}
                label="Sign out"
                onClick={() => {
                  logout();
                  setOpen(false);
                  toast({ title: "Signed out", message: "You have been securely signed out.", type: "info" });
                }}
                danger
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MenuItem({ icon: Icon, label, onClick, danger }: { icon: any; label: string; onClick: () => void; danger?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition ${
        danger ? "hover:bg-rose-500/10 text-rose-400" : "hover:bg-white/5"
      }`}
      role="menuitem"
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  );
}
