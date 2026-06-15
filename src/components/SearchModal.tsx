import { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight, FileText, BookOpen, Download, Users, HelpCircle, Home, Sparkles, X } from "lucide-react";
import { useApp } from "../hooks/useApp";
import { SEARCH_INDEX, SearchItem } from "../data/content";
import { useNavigate } from "react-router-dom";

const ICONS: Record<string, any> = {
  page: Home,
  program: Sparkles,
  blog: BookOpen,
  resource: Download,
  faq: HelpCircle,
  team: Users,
};

const TYPE_LABELS: Record<string, string> = {
  page: "Page",
  program: "Program",
  blog: "Blog",
  resource: "Resource",
  faq: "FAQ",
  team: "Team",
};

export function SearchModal() {
  const { searchOpen, setSearchOpen } = useApp();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [searchOpen]);

  const results = useMemo<SearchItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SEARCH_INDEX.slice(0, 8);
    return SEARCH_INDEX
      .map(item => {
        const hay = (item.title + " " + (item.subtitle || "") + " " + item.keywords).toLowerCase();
        let score = 0;
        if (item.title.toLowerCase().includes(q)) score += 10;
        if (hay.includes(q)) score += 5;
        if (item.keywords.toLowerCase().includes(q)) score += 3;
        return { item, score };
      })
      .filter(r => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12)
      .map(r => r.item);
  }, [query]);

  const go = (href: string) => {
    setSearchOpen(false);
    if (href.startsWith("/") && !href.startsWith("/#")) {
      navigate(href);
    } else if (href.startsWith("/#")) {
      navigate("/");
      setTimeout(() => {
        const id = href.replace("/#", "");
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      window.location.href = href;
    }
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-start justify-center pt-[8vh] sm:pt-[15vh] px-4"
          aria-modal="true"
          role="dialog"
          aria-label="Search"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-2xl glass-strong rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--border)]">
              <Search className="h-5 w-5 text-[var(--text-muted)] shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search programs, resources, blog, FAQ…"
                className="flex-1 bg-transparent outline-none text-base placeholder:text-[var(--text-subtle)]"
                aria-label="Search query"
              />
              <kbd className="hidden sm:inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-[var(--text-subtle)] bg-white/5 px-2 py-1 rounded">
                Esc
              </kbd>
              <button
                onClick={() => setSearchOpen(false)}
                className="sm:hidden h-8 w-8 grid place-items-center rounded-full glass-card !p-0"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <div className="p-12 text-center">
                  <Search className="h-8 w-8 text-[var(--text-subtle)] mx-auto mb-3" />
                  <div className="text-sm font-medium">No results for "{query}"</div>
                  <div className="text-xs text-[var(--text-muted)] mt-1">Try a different keyword or browse all programs.</div>
                </div>
              ) : (
                <ul className="space-y-1">
                  {results.map((r, i) => {
                    const Icon = ICONS[r.type] || FileText;
                    return (
                      <li key={i}>
                        <button
                          onClick={() => go(r.href)}
                          className="group w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-white/5 text-left transition"
                        >
                          <div className="h-10 w-10 grid place-items-center rounded-xl bg-gradient-to-br from-violet-500/15 to-cyan-500/15 border border-white/10 shrink-0">
                            <Icon className="h-4 w-4 text-violet-300" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold tracking-tight truncate">{r.title}</div>
                            {r.subtitle && <div className="text-xs text-[var(--text-muted)] truncate">{r.subtitle}</div>}
                          </div>
                          <span className="text-[10px] uppercase tracking-widest text-[var(--text-subtle)] group-hover:text-violet-400 transition shrink-0">
                            {TYPE_LABELS[r.type]}
                          </span>
                          <ArrowRight className="h-4 w-4 text-[var(--text-subtle)] group-hover:text-violet-400 group-hover:translate-x-0.5 transition shrink-0" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="px-5 py-3 border-t border-[var(--border)] text-xs text-[var(--text-subtle)] flex items-center justify-between gap-3 flex-wrap">
              <span>Press <kbd className="bg-white/5 px-1.5 py-0.5 rounded text-[10px]">⌘K</kbd> anytime to search</span>
              <span>{results.length} {results.length === 1 ? "result" : "results"}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
