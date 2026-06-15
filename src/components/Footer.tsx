import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useState, FormEvent } from "react";
import { Mail, MapPin, Heart, ArrowUp, Check, Loader2 } from "lucide-react";
import { useApp } from "../hooks/useApp";
import { SITE_CONFIG } from "../data/content";

const COLUMNS: { title: string; items: { label: string; to: string }[] }[] = [
  {
    title: "Our Work",
    items: [
      { label: "About us", to: "/about" },
      { label: "Programs", to: "/#programs" },
      { label: "Impact", to: "/#impact" },
      { label: "Stories", to: "/#stories" },
      { label: "Team", to: "/about" },
    ],
  },
  {
    title: "Resources",
    items: [
      { label: "Resource center", to: "/resources" },
      { label: "Blog", to: "/blog" },
      { label: "Reports", to: "/resources" },
      { label: "Datasets", to: "/resources" },
      { label: "FAQ", to: "/faq" },
    ],
  },
  {
    title: "Get Involved",
    items: [
      { label: "Volunteer", to: "/#contact" },
      { label: "Donate", to: "/#contact" },
      { label: "Partner", to: "/#contact" },
      { label: "Dashboard", to: "/dashboard" },
      { label: "Get Involved form", to: "/#contact" },
    ],
  },
];

const SOCIALS: { label: string; href: string; path: string }[] = [
  { label: "Twitter / X", href: SITE_CONFIG.social.twitter, path: "M22 5.92a8.42 8.42 0 0 1-2.36.64 4.13 4.13 0 0 0 1.8-2.27 8.27 8.27 0 0 1-2.6 1 4.13 4.13 0 0 0-7.03 3.76A11.7 11.7 0 0 1 3 4.79a4.13 4.13 0 0 0 1.28 5.5 4.1 4.1 0 0 1-1.87-.52v.05a4.12 4.12 0 0 0 3.3 4.04 4.14 4.14 0 0 1-1.86.07 4.13 4.13 0 0 0 3.85 2.86A8.28 8.28 0 0 1 2 18.4 11.68 11.68 0 0 0 8.29 20c7.55 0 11.68-6.25 11.68-11.68v-.53A8.3 8.3 0 0 0 22 5.92z" },
  { label: "LinkedIn", href: SITE_CONFIG.social.linkedin, path: "M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8 17v-7H5.5v7H8zM6.75 8.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM18.5 17v-3.5c0-2.21-1.79-3-2.5-3s-1.5.4-2 1v-1.5h-2.5v7H14v-3.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5V17h1.5z" },
  { label: "Facebook", href: SITE_CONFIG.social.facebook, path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
  { label: "Instagram", href: SITE_CONFIG.social.instagram, path: "M17 2H7a5 5 0 0 0-5 5v10a5 5 0 0 0 5 5h10a5 5 0 0 0 5-5V7a5 5 0 0 0-5-5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.5-3a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" },
  { label: "YouTube", href: SITE_CONFIG.social.youtube, path: "M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z" },
];

export function Footer() {
  const navigate = useNavigate();
  const { toast, addNotification } = useApp();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok">("idle");

  const go = (to: string) => {
    if (to.startsWith("/#")) {
      const id = to.replace("/#", "");
      if (window.location.pathname !== "/") navigate("/");
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 80);
    } else {
      navigate(to);
    }
  };

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      toast({ title: "Invalid email", message: "Please enter a valid email address.", type: "error" });
      return;
    }
    setStatus("loading");
    setTimeout(() => {
      try {
        const list = JSON.parse(localStorage.getItem("ebu-newsletter") || "[]");
        if (!list.includes(email)) list.push(email);
        localStorage.setItem("ebu-newsletter", JSON.stringify(list));
      } catch {}
      setStatus("ok");
      setEmail("");
      addNotification({ title: "Subscribed!", message: "You'll receive our next monthly brief.", type: "success" });
      toast({ title: "Subscribed!", message: "Welcome to the EBUWACI newsletter.", type: "success" });
      setTimeout(() => setStatus("idle"), 3000);
    }, 700);
  };

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative pt-24 pb-8 px-6 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />
      <div className="aurora w-[800px] h-[400px] top-0 left-1/2 -translate-x-1/2 opacity-25" style={{ background: "radial-gradient(circle, var(--glow-1), transparent 70%)" }} />

      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="flex items-center gap-3" aria-label="EBUWACI Home">
              <div className="relative h-11 w-11">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400" />
                <div className="absolute inset-[1.5px] rounded-[10px] bg-[var(--bg)] grid place-items-center">
                  <span className="gradient-text-static text-base font-black">E</span>
                </div>
              </div>
              <div>
                <div className="text-base font-bold tracking-tight">EBUWACI</div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--text-subtle)]">Equitable Budgets</div>
              </div>
            </Link>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-sm">
              Equitable Budgets for Women and Children. We influence fiscal policy, amplify marginalized voices,
              and hold leaders accountable — so every shilling reflects the lives it touches.
            </p>
            <div className="space-y-2 text-sm text-[var(--text-muted)]">
              <a href={`mailto:${SITE_CONFIG.email}`} className="flex items-center gap-2 hover:text-violet-400 transition">
                <Mail className="h-3.5 w-3.5" /> {SITE_CONFIG.email}
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5" /> {SITE_CONFIG.address}
              </div>
            </div>
            <div className="flex items-center gap-2">
              {SOCIALS.map((s, i) => (
                <motion.a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="h-9 w-9 grid place-items-center rounded-full glass-card !p-0 hover:border-violet-400/40"
                  aria-label={s.label}
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={s.path} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {COLUMNS.map((col, i) => (
              <div key={i}>
                <div className="text-xs uppercase tracking-widest text-[var(--text-muted)] font-semibold">{col.title}</div>
                <ul className="mt-4 space-y-2.5">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <button onClick={() => go(item.to)} className="text-sm text-[var(--text)] hover:text-violet-400 transition-colors text-left">
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <div className="text-xs uppercase tracking-widest text-[var(--text-muted)] font-semibold">Newsletter</div>
            <p className="mt-4 text-sm text-[var(--text-muted)] leading-relaxed">
              Monthly budget briefs. No spam.
            </p>
            <form onSubmit={subscribe} className="mt-4">
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  aria-label="Email for newsletter"
                  className="w-full rounded-full glass-card !p-3 !pr-12 text-sm bg-transparent focus:outline-none focus:border-violet-400/40"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  aria-label="Subscribe"
                  className="absolute right-1 top-1 h-9 w-9 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 grid place-items-center text-white hover:scale-105 transition-transform disabled:opacity-50"
                >
                  {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : status === "ok" ? <Check className="h-4 w-4" /> : "→"}
                </button>
              </div>
            </form>
            <div className="mt-6 text-xs text-[var(--text-subtle)]">
              <div className="font-semibold mb-1">Quick links</div>
              <div className="flex flex-col gap-1">
                <Link to="/sitemap" className="hover:text-violet-400 transition">Sitemap</Link>
                <Link to="/privacy" className="hover:text-violet-400 transition">Privacy policy</Link>
                <Link to="/terms" className="hover:text-violet-400 transition">Terms of service</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[var(--text-subtle)] flex items-center gap-1.5 flex-wrap justify-center">
            © {new Date().getFullYear()} EBUWACI. Crafted with <Heart className="h-3 w-3 text-pink-500 fill-pink-500" /> for equity.
          </div>
          <div className="flex items-center gap-5 text-xs text-[var(--text-subtle)]">
            <Link to="/privacy" className="hover:text-[var(--text)] transition">Privacy</Link>
            <Link to="/terms" className="hover:text-[var(--text)] transition">Terms</Link>
            <Link to="/faq" className="hover:text-[var(--text)] transition">FAQ</Link>
            <button onClick={scrollTop} className="hover:text-[var(--text)] transition inline-flex items-center gap-1">
              <ArrowUp className="h-3 w-3" /> Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
