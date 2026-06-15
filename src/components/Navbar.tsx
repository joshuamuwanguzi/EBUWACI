import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, Search, MessageCircle } from "lucide-react";
import { useTheme } from "../hooks/useTheme";
import { MagneticButton } from "./ui/Glass";
import { useEngagement } from "../hooks/useEngagement";
import { useApp } from "../hooks/useApp";
import { NotificationCenter } from "./NotificationCenter";
import { UserMenu } from "./UserMenu";
import { AuthModal } from "./AuthModal";
import { cn } from "../utils/cn";

const NAV = [
  { label: "About", to: "/about" },
  { label: "Programs", to: "/#programs" },
  { label: "Impact", to: "/#impact" },
  { label: "Stories", to: "/#stories" },
  { label: "Resources", to: "/resources" },
  { label: "Blog", to: "/blog" },
  { label: "FAQ", to: "/faq" },
];

export function Navbar() {
  const { theme, toggle } = useTheme();
  const { openQuestionnaire } = useEngagement();
  const { user, setSearchOpen } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setOpen(false); }, [location.pathname, location.hash]);

  const go = (to: string) => {
    setOpen(false);
    if (to.startsWith("/#")) {
      const id = to.replace("/#", "");
      if (location.pathname !== "/") navigate("/");
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 80);
    } else {
      navigate(to);
    }
  };

  const openAuth = (mode: "login" | "register") => {
    setAuthMode(mode);
    setAuthOpen(true);
  };

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled ? "py-3" : "py-5"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav className={cn(
            "flex items-center justify-between rounded-full px-3 py-2.5 transition-all duration-500",
            scrolled ? "glass-strong shadow-2xl shadow-black/5" : "bg-transparent"
          )}>
            <Link to="/" className="group flex items-center gap-2.5 pl-2" aria-label="EBUWACI Home">
              <div className="relative h-9 w-9 shrink-0">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400" />
                <div className="absolute inset-[1.5px] rounded-[10px] bg-[var(--bg)] flex items-center justify-center">
                  <span className="gradient-text-static text-sm font-black">E</span>
                </div>
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-sm font-bold tracking-tight">EBUWACI</div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--text-subtle)]">Equitable Budgets</div>
              </div>
            </Link>

            <ul className="hidden lg:flex items-center gap-1">
              {NAV.map(item => {
                const isActive = location.pathname === item.to || (item.to === "/#programs" && location.hash === "#programs");
                return (
                  <li key={item.to}>
                    <button
                      onClick={() => go(item.to)}
                      className={cn(
                        "relative px-4 py-2 text-sm font-medium transition-colors",
                        isActive ? "text-[var(--text)]" : "text-[var(--text-muted)] hover:text-[var(--text)]"
                      )}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full bg-white/10"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span className="relative">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search (⌘K)"
                className="hidden md:inline-flex h-10 items-center gap-2 px-3 rounded-full glass-card hover:scale-105 transition-transform text-sm"
              >
                <Search className="h-3.5 w-3.5" />
                <span className="text-[var(--text-subtle)] text-xs">Search</span>
                <kbd className="hidden xl:inline bg-white/10 text-[10px] px-1.5 py-0.5 rounded">⌘K</kbd>
              </button>

              <button
                onClick={toggle}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                className="h-10 w-10 grid place-items-center rounded-full glass-card !p-0 hover:scale-105 transition-transform"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute"
                  >
                    {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  </motion.span>
                </AnimatePresence>
              </button>

              <NotificationCenter />

              {user ? (
                <UserMenu />
              ) : (
                <>
                  <button
                    onClick={() => openAuth("login")}
                    className="hidden md:inline-flex h-10 items-center px-4 rounded-full glass-card hover:scale-105 transition-transform text-sm font-medium"
                  >
                    Sign in
                  </button>
                </>
              )}

              <MagneticButton
                onClick={() => { setOpen(false); openQuestionnaire(); }}
                className="hidden md:inline-flex !px-5 !py-2.5 !text-xs"
              >
                Get Involved
              </MagneticButton>

              <button
                onClick={() => setOpen(!open)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="lg:hidden h-10 w-10 grid place-items-center rounded-full glass-card !p-0"
              >
                {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="absolute top-24 left-4 right-4 glass-strong rounded-3xl p-6 shadow-2xl max-h-[80vh] overflow-y-auto"
              role="menu"
            >
              <ul className="space-y-1">
                {NAV.map((item, i) => (
                  <motion.li
                    key={item.to}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <button
                      onClick={() => go(item.to)}
                      className="w-full text-left px-4 py-3.5 rounded-2xl hover:bg-white/10 transition text-base font-medium"
                      role="menuitem"
                    >
                      {item.label}
                    </button>
                  </motion.li>
                ))}
                <motion.li
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: NAV.length * 0.05 }}
                >
                  <button
                    onClick={() => { setOpen(false); setSearchOpen(true); }}
                    className="w-full text-left px-4 py-3.5 rounded-2xl hover:bg-white/10 transition text-base font-medium inline-flex items-center gap-2"
                  >
                    <Search className="h-4 w-4" /> Search
                  </button>
                </motion.li>
              </ul>
              <div className="mt-4 flex gap-2 pt-4 border-t border-white/10">
                {user ? (
                  <div className="flex-1 glass-card !p-3 flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 grid place-items-center text-white text-sm font-bold">
                      {user.avatar}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">{user.name}</div>
                      <div className="text-xs text-[var(--text-muted)] truncate">{user.email}</div>
                    </div>
                  </div>
                ) : (
                  <>
                    <button
                      onClick={() => { setOpen(false); openAuth("login"); }}
                      className="flex-1 rounded-full glass-card !px-4 !py-3 text-sm font-semibold"
                    >
                      Sign in
                    </button>
                    <button
                      onClick={() => { setOpen(false); openAuth("register"); }}
                      className="flex-1 rounded-full glass-card !px-4 !py-3 text-sm font-semibold"
                    >
                      Sign up
                    </button>
                  </>
                )}
              </div>
              <div className="mt-2">
                <MagneticButton
                  onClick={() => { setOpen(false); openQuestionnaire(); }}
                  className="w-full !text-sm"
                >
                  <MessageCircle className="h-4 w-4" /> Get Involved
                </MagneticButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} defaultMode={authMode} />
    </>
  );
}
