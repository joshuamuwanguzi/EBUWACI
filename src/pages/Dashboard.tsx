import { useEffect, useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, User as UserIcon, Mail, Calendar, Download, Send, Activity, Heart, Trash2 } from "lucide-react";
import { useApp } from "../hooks/useApp";
import { useEngagement, QuestionnaireData } from "../hooks/useEngagement";
import { Reveal, Stagger } from "../hooks/useReveal";
import { GlassCard } from "../components/ui/Glass";
import { AuthModal } from "../components/AuthModal";
import { BLOG_POSTS } from "../data/content";

interface ContactRecord { name: string; email: string; role: string; topic: string; message: string; submittedAt: string }
interface DownloadRecord { id: string; title: string; at: string }

export function DashboardPage() {
  const { user, logout, toast } = useApp();
  const { openQuestionnaire } = useEngagement();
  const navigate = useNavigate();
  const [authOpen, setAuthOpen] = useState(false);
  const [submissions, setSubmissions] = useState<QuestionnaireData[]>([]);
  const [contacts, setContacts] = useState<ContactRecord[]>([]);
  const [downloads, setDownloads] = useState<DownloadRecord[]>([]);

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem("ebu-submissions") || "[]");
      setSubmissions(s);
    } catch {}
    try {
      const c = JSON.parse(localStorage.getItem("ebu-contacts") || "[]");
      setContacts(c);
    } catch {}
    try {
      const d = JSON.parse(localStorage.getItem("ebu-downloads") || "[]");
      setDownloads(d);
    } catch {}
  }, [user]);

  const stats = useMemo(() => ({
    submissions: submissions.length,
    contacts: contacts.length,
    downloads: downloads.length,
    daysActive: user ? Math.max(1, Math.ceil((Date.now() - new Date(user.joinedAt).getTime()) / 86400000)) : 0,
  }), [submissions, contacts, downloads, user]);

  const recentActivity = useMemo(() => {
    const events: { type: string; title: string; detail: string; date: string; icon: any; color: string }[] = [];
    submissions.forEach(s => events.push({
      type: "submission",
      title: `Get-Involved: ${s.role || "—"}`,
      detail: s.interests?.length ? `Interests: ${s.interests.join(", ")}` : "Form submitted",
      date: s.submittedAt || new Date().toISOString(),
      icon: Heart,
      color: "from-pink-500 to-rose-500",
    }));
    contacts.forEach(c => events.push({
      type: "contact",
      title: `Contact: ${c.role}`,
      detail: c.message?.slice(0, 60) + (c.message && c.message.length > 60 ? "…" : ""),
      date: c.submittedAt,
      icon: Send,
      color: "from-cyan-500 to-blue-500",
    }));
    downloads.forEach(d => events.push({
      type: "download",
      title: `Download: ${d.title}`,
      detail: "Resource downloaded",
      date: d.at,
      icon: Download,
      color: "from-amber-500 to-orange-500",
    }));
    return events.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 10);
  }, [submissions, contacts, downloads]);

  const clearData = () => {
    if (!confirm("Clear all local data (submissions, contacts, downloads)?")) return;
    localStorage.removeItem("ebu-submissions");
    localStorage.removeItem("ebu-contacts");
    localStorage.removeItem("ebu-downloads");
    setSubmissions([]); setContacts([]); setDownloads([]);
    toast({ title: "Data cleared", message: "Your local data has been reset.", type: "info" });
  };

  if (!user) {
    return (
      <div className="min-h-[80vh] grid place-items-center px-6 pt-32">
        <Reveal>
          <div className="text-center glass-card !p-12 max-w-md">
            <div className="mx-auto h-16 w-16 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 grid place-items-center mb-5">
              <UserIcon className="h-7 w-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Sign in to your dashboard</h1>
            <p className="mt-2 text-sm text-[var(--text-muted)]">Track your submissions, downloads, and engagement activity.</p>
            <button
              onClick={() => setAuthOpen(true)}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow"
            >
              Sign in
            </button>
            <div className="mt-3 text-xs text-[var(--text-muted)]">
              Or{" "}
              <button onClick={() => setAuthOpen(true)} className="text-violet-400 hover:underline">create an account</button>
            </div>
          </div>
        </Reveal>
        <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} defaultMode="login" />
      </div>
    );
  }

  return (
    <div className="relative pt-32 pb-24 px-6 min-h-screen">
      <div className="absolute inset-0 dot-bg opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)] pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        <Reveal>
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-violet-400 mb-6 transition">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to home
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 glass-card !rounded-full px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                <Activity className="h-3 w-3 text-emerald-400" /> Dashboard
              </div>
              <h1 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight">
                Welcome back, <span className="gradient-text-static">{user.name.split(" ")[0]}</span>
              </h1>
              <p className="mt-2 text-[var(--text-muted)]">Your activity, submissions, and engagement at a glance.</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => { logout(); toast({ title: "Signed out", message: "See you soon!", type: "info" }); navigate("/"); }}
                className="inline-flex items-center gap-2 rounded-full glass-card !px-4 !py-2.5 text-sm font-semibold hover:border-rose-400/40 hover:text-rose-400"
              >
                <UserIcon className="h-4 w-4" /> Sign out
              </button>
            </div>
          </div>
        </Reveal>

        {/* Stats */}
        <Stagger className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4" stagger={0.06}>
          <StatCard icon={Heart} label="Submissions" value={stats.submissions} gradient="from-pink-500 to-rose-500" />
          <StatCard icon={Send} label="Messages sent" value={stats.contacts} gradient="from-cyan-500 to-blue-500" />
          <StatCard icon={Download} label="Downloads" value={stats.downloads} gradient="from-amber-500 to-orange-500" />
          <StatCard icon={Calendar} label="Days active" value={stats.daysActive} gradient="from-violet-500 to-fuchsia-500" />
        </Stagger>

        <div className="mt-10 grid lg:grid-cols-3 gap-6">
          {/* Profile */}
          <Reveal delay={0.1}>
            <GlassCard className="!p-6 lg:col-span-1 h-full">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 grid place-items-center text-white text-2xl font-bold">
                  {user.avatar}
                </div>
                <div className="min-w-0">
                  <div className="text-lg font-bold truncate">{user.name}</div>
                  <div className="text-xs text-[var(--text-muted)] flex items-center gap-1 mt-0.5">
                    <Mail className="h-3 w-3" /> <span className="truncate">{user.email}</span>
                  </div>
                </div>
              </div>
              <div className="mt-5 pt-5 border-t border-[var(--border)] space-y-2 text-sm">
                <Row k="Role" v={user.role} />
                <Row k="Joined" v={new Date(user.joinedAt).toLocaleDateString()} />
                <Row k="User ID" v={user.id} />
              </div>
              <div className="mt-5 flex gap-2">
                <button
                  onClick={() => openQuestionnaire()}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 px-4 py-2.5 text-xs font-semibold text-white shadow"
                >
                  <Heart className="h-3.5 w-3.5" /> New submission
                </button>
              </div>
            </GlassCard>
          </Reveal>

          {/* Activity */}
          <Reveal delay={0.2}>
            <GlassCard className="!p-6 lg:col-span-2 h-full">
              <div className="flex items-center justify-between gap-3 mb-4">
                <h3 className="text-lg font-bold tracking-tight">Recent activity</h3>
                <button
                  onClick={clearData}
                  className="text-xs text-[var(--text-muted)] hover:text-rose-400 inline-flex items-center gap-1"
                >
                  <Trash2 className="h-3 w-3" /> Clear data
                </button>
              </div>
              {recentActivity.length === 0 ? (
                <div className="text-center py-10">
                  <div className="mx-auto h-12 w-12 rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 grid place-items-center mb-3">
                    <Activity className="h-5 w-5 text-violet-400" />
                  </div>
                  <div className="text-sm font-medium">No activity yet</div>
                  <p className="text-xs text-[var(--text-muted)] mt-1">Your interactions will show up here.</p>
                  <button
                    onClick={() => openQuestionnaire()}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white"
                  >
                    Get started
                  </button>
                </div>
              ) : (
                <ul className="space-y-2">
                  {recentActivity.map((e, i) => (
                    <li key={i} className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition">
                      <div className={`h-9 w-9 grid place-items-center rounded-xl bg-gradient-to-br ${e.color} text-white shrink-0`}>
                        <e.icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold">{e.title}</div>
                        <div className="text-xs text-[var(--text-muted)] mt-0.5">{e.detail}</div>
                      </div>
                      <div className="text-[10px] text-[var(--text-subtle)] uppercase tracking-wider shrink-0">
                        {new Date(e.date).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </GlassCard>
          </Reveal>
        </div>

        {/* Recommendations */}
        <Reveal delay={0.3}>
          <div className="mt-10">
            <h2 className="text-2xl font-bold tracking-tight">Recommended for you</h2>
            <p className="text-sm text-[var(--text-muted)] mt-1">Based on what's popular and recent on the platform.</p>
            <Stagger className="mt-6 grid md:grid-cols-3 gap-4" stagger={0.06}>
              {BLOG_POSTS.slice(0, 3).map(p => (
                <button
                  key={p.id}
                  onClick={() => navigate(`/blog/${p.slug}`)}
                  className="text-left group"
                >
                  <GlassCard className="!p-0 overflow-hidden h-full">
                    <div className={`h-32 bg-gradient-to-br ${p.image}`} />
                    <div className="p-5">
                      <div className="text-[10px] uppercase tracking-widest font-bold text-violet-400">{p.category}</div>
                      <h3 className="mt-1.5 text-sm font-semibold line-clamp-2">{p.title}</h3>
                      <div className="mt-2 text-xs text-[var(--text-muted)] line-clamp-2">{p.excerpt}</div>
                    </div>
                  </GlassCard>
                </button>
              ))}
            </Stagger>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, gradient }: { icon: any; label: string; value: number; gradient: string }) {
  return (
    <GlassCard className="!p-5">
      <div className={`inline-block h-10 w-10 rounded-xl bg-gradient-to-br ${gradient} grid place-items-center text-white`}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="mt-3 text-3xl font-bold tracking-tight">{value.toLocaleString()}</div>
      <div className="text-xs text-[var(--text-muted)] mt-0.5">{label}</div>
    </GlassCard>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider">{k}</span>
      <span className="text-sm font-medium text-right truncate">{v}</span>
    </div>
  );
}
