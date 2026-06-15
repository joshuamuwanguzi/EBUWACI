import { useState, FormEvent, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, User as UserIcon, Loader2, LogIn, UserPlus, Eye, EyeOff, Check } from "lucide-react";
import { useApp } from "../hooks/useApp";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  defaultMode?: "login" | "register";
}

export function AuthModal({ open, onClose, defaultMode = "login" }: AuthModalProps) {
  const { login, register, toast } = useApp();
  const [mode, setMode] = useState<"login" | "register" | "reset">(defaultMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [resetSent, setResetSent] = useState(false);

  useEffect(() => {
    if (open) {
      setMode(defaultMode);
      setName(""); setEmail(""); setPassword(""); setError(""); setResetSent(false);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open, defaultMode]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.includes("@")) { setError("Please enter a valid email."); return; }
    if (password.length < 4) { setError("Password must be at least 4 characters."); return; }
    setBusy(true);
    const ok = await login(email, password);
    setBusy(false);
    if (ok) {
      toast({ title: "Welcome back!", message: "You're now signed in.", type: "success" });
      onClose();
    } else {
      setError("Sign in failed. Please check your credentials.");
    }
  };

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (name.trim().length < 2) { setError("Please enter your name."); return; }
    if (!email.includes("@")) { setError("Please enter a valid email."); return; }
    if (password.length < 4) { setError("Password must be at least 4 characters."); return; }
    setBusy(true);
    const ok = await register(name, email, password);
    setBusy(false);
    if (ok) {
      toast({ title: "Welcome!", message: "Your account has been created.", type: "success" });
      onClose();
    } else {
      setError("Registration failed. Please try again.");
    }
  };

  const handleReset = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.includes("@")) { setError("Please enter a valid email."); return; }
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setResetSent(true);
      toast({ title: "Reset link sent", message: `Check ${email} for instructions.`, type: "success" });
    }, 800);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          aria-modal="true"
          role="dialog"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md glass-strong rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between p-5 border-b border-[var(--border)]">
              <div className="flex items-center gap-2">
                {mode === "login" ? <LogIn className="h-4 w-4 text-violet-400" /> : mode === "register" ? <UserPlus className="h-4 w-4 text-violet-400" /> : <Mail className="h-4 w-4 text-violet-400" />}
                <span className="text-sm font-semibold tracking-tight">
                  {mode === "login" ? "Sign in" : mode === "register" ? "Create account" : "Reset password"}
                </span>
              </div>
              <button
                onClick={onClose}
                aria-label="Close"
                className="h-8 w-8 grid place-items-center rounded-full glass-card !p-0 hover:scale-105 transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              {resetSent ? (
                <div className="text-center py-2">
                  <div className="mx-auto h-14 w-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-500 grid place-items-center mb-4">
                    <Check className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold">Check your inbox</h3>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">
                    We've sent a password reset link to <span className="text-[var(--text)] font-medium">{email}</span>.
                  </p>
                  <button
                    onClick={() => { setMode("login"); setResetSent(false); }}
                    className="mt-6 text-sm font-semibold gradient-text-static"
                  >
                    Back to sign in
                  </button>
                </div>
              ) : (
                <form onSubmit={mode === "login" ? handleLogin : mode === "register" ? handleRegister : handleReset} className="space-y-4">
                  {mode === "register" && (
                    <Field icon={UserIcon} label="Full name" type="text" value={name} onChange={setName} placeholder="Achieng Otieno" required />
                  )}
                  <Field icon={Mail} label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" required />
                  {mode !== "reset" && (
                    <div>
                      <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">Password</label>
                      <div className="mt-2 relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)] pointer-events-none" />
                        <input
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                          minLength={4}
                          placeholder="At least 4 characters"
                          className="w-full pl-11 pr-11 py-3.5 rounded-2xl bg-white/[0.03] border border-[var(--border)] focus:border-violet-400/50 focus:ring-2 focus:ring-violet-400/20 outline-none text-sm transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(s => !s)}
                          aria-label={showPassword ? "Hide password" : "Show password"}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 h-7 w-7 grid place-items-center rounded-full hover:bg-white/10"
                        >
                          {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                        </button>
                      </div>
                    </div>
                  )}

                  {error && (
                    <div className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl px-3 py-2">{error}</div>
                  )}

                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-violet-600 via-fuchsia-600 to-cyan-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg disabled:opacity-50 disabled:pointer-events-none hover:shadow-[0_0_40px_-5px_rgba(167,139,250,0.6)] transition-all"
                  >
                    {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Please wait…</> :
                      mode === "login" ? <>Sign in <LogIn className="h-4 w-4" /></> :
                      mode === "register" ? <>Create account <UserPlus className="h-4 w-4" /></> :
                      <>Send reset link <Mail className="h-4 w-4" /></>
                    }
                  </button>

                  <div className="text-center text-xs text-[var(--text-muted)] pt-1 space-y-1">
                    {mode === "login" && (
                      <>
                        <button type="button" onClick={() => setMode("reset")} className="hover:text-violet-400 transition">Forgot password?</button>
                        <div>
                          New here?{" "}
                          <button type="button" onClick={() => setMode("register")} className="text-violet-400 hover:underline font-medium">Create an account</button>
                        </div>
                      </>
                    )}
                    {mode === "register" && (
                      <div>
                        Already have an account?{" "}
                        <button type="button" onClick={() => setMode("login")} className="text-violet-400 hover:underline font-medium">Sign in</button>
                      </div>
                    )}
                    {mode === "reset" && (
                      <button type="button" onClick={() => setMode("login")} className="hover:text-violet-400 transition">Back to sign in</button>
                    )}
                  </div>
                </form>
              )}
            </div>

            <div className="px-6 pb-5 text-[10px] text-[var(--text-subtle)] text-center">
              Protected by EBUWACI's privacy-first auth. Your data is never shared.
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({ icon: Icon, label, type, value, onChange, placeholder, required }: {
  icon: any; label: string; type: string; value: string; onChange: (v: string) => void; placeholder?: string; required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">{label}</label>
      <div className="mt-2 relative">
        <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)] pointer-events-none" />
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white/[0.03] border border-[var(--border)] focus:border-violet-400/50 focus:ring-2 focus:ring-violet-400/20 outline-none text-sm transition-all"
        />
      </div>
    </div>
  );
}
