import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Download, FileType, FileText, Database, PlayCircle, Search, X, Filter, BookOpen, FileBarChart, Wrench, BookText, Film, BarChart3 } from "lucide-react";
import { RESOURCES, Resource } from "../data/content";
import { Reveal, Stagger } from "../hooks/useReveal";
import { GlassCard } from "../components/ui/Glass";
import { useApp } from "../hooks/useApp";

const TYPES: { id: Resource["type"] | "All"; label: string; icon: any }[] = [
  { id: "All", label: "All", icon: Filter },
  { id: "Report", label: "Reports", icon: FileBarChart },
  { id: "Brief", label: "Briefs", icon: FileText },
  { id: "Guide", label: "Guides", icon: BookText },
  { id: "Toolkit", label: "Toolkits", icon: Wrench },
  { id: "Dataset", label: "Datasets", icon: Database },
  { id: "Video", label: "Videos", icon: Film },
];

export function ResourcesPage() {
  const { toast, addNotification } = useApp();
  const [type, setType] = useState<typeof TYPES[number]["id"]>("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    document.title = "Resources — EBUWACI";
  }, []);

  const filtered = useMemo(() => {
    return RESOURCES.filter(r => {
      if (type !== "All" && r.type !== type) return false;
      if (query) {
        const q = query.toLowerCase();
        return r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q) || r.category.toLowerCase().includes(q);
      }
      return true;
    });
  }, [type, query]);

  const handleDownload = (r: Resource) => {
    // In a real system this would fetch a signed URL. Here we simulate and persist.
    try {
      const log = JSON.parse(localStorage.getItem("ebu-downloads") || "[]");
      log.push({ id: r.id, title: r.title, at: new Date().toISOString() });
      localStorage.setItem("ebu-downloads", JSON.stringify(log));
    } catch {}
    addNotification({
      title: "Download started",
      message: `${r.title} (${r.size})`,
      type: "success",
      href: "#",
    });
    toast({ title: "Download started", message: r.title, type: "success" });
  };

  return (
    <div className="relative pt-32 pb-24 px-6 min-h-screen">
      <div className="absolute inset-0 dot-bg opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)] pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        <Reveal>
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-violet-400 mb-6 transition">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to home
          </Link>
          <div className="inline-flex items-center gap-2 glass-card !rounded-full px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
            <BookOpen className="h-3 w-3 text-cyan-400" /> Resource Center
          </div>
          <h1 className="mt-6 text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-balance">
            Knowledge, <span className="gradient-text-static">open to all.</span>
          </h1>
          <p className="mt-6 text-lg text-[var(--text-muted)] max-w-2xl text-pretty">
            Reports, briefs, toolkits, datasets, and videos — everything we publish, free to use and adapt under Creative Commons.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {TYPES.map(t => (
                <button
                  key={t.id}
                  onClick={() => setType(t.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                    type === t.id
                      ? "bg-gradient-to-br from-violet-600 to-cyan-500 text-white shadow"
                      : "glass-card !rounded-full hover:border-violet-400/40"
                  }`}
                >
                  <t.icon className="h-3.5 w-3.5" /> {t.label}
                </button>
              ))}
            </div>
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)] pointer-events-none" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search resources…"
                aria-label="Search resources"
                className="pl-10 pr-4 py-2.5 rounded-full glass-card bg-transparent text-sm outline-none focus:border-violet-400/40 w-full lg:w-72"
              />
              {query && (
                <button onClick={() => setQuery("")} aria-label="Clear" className="absolute right-3 top-1/2 -translate-y-1/2 h-6 w-6 grid place-items-center rounded-full hover:bg-white/10">
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {filtered.length === 0 ? (
          <div className="mt-20 text-center glass-card !p-12">
            <div className="text-lg font-semibold">No resources found</div>
            <p className="text-sm text-[var(--text-muted)] mt-2">Try a different filter or search term.</p>
          </div>
        ) : (
          <Stagger className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5" stagger={0.06}>
            {filtered.map(r => <ResourceCard key={r.id} resource={r} onDownload={() => handleDownload(r)} />)}
          </Stagger>
        )}
      </div>
    </div>
  );
}

function ResourceCard({ resource, onDownload }: { resource: Resource; onDownload: () => void }) {
  const Icon = resource.type === "Video" ? PlayCircle : resource.type === "Dataset" ? Database : resource.type === "Report" ? BarChart3 : FileType;
  return (
    <GlassCard tilt className="!p-6 flex flex-col h-full">
      <div className="flex items-start justify-between gap-3">
        <div className="h-10 w-10 grid place-items-center rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-white/10">
          <Icon className="h-4 w-4 text-violet-300" />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-subtle)]">{resource.type}</span>
      </div>
      <h3 className="mt-4 text-lg font-semibold tracking-tight text-balance">{resource.title}</h3>
      <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed flex-1">{resource.description}</p>
      <div className="mt-4 flex items-center gap-3 text-xs text-[var(--text-subtle)]">
        <span>{resource.year}</span>
        <span className="h-1 w-1 rounded-full bg-current opacity-40" />
        <span>{resource.size}</span>
        <span className="h-1 w-1 rounded-full bg-current opacity-40" />
        <span>{resource.downloads.toLocaleString()} downloads</span>
      </div>
      <button
        onClick={onDownload}
        className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-violet-600 via-fuchsia-600 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white shadow hover:shadow-[0_0_30px_-5px_rgba(167,139,250,0.6)] transition-all"
      >
        <Download className="h-4 w-4" /> Download
      </button>
    </GlassCard>
  );
}
