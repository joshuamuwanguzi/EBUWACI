import { useState, useMemo, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowRight, ArrowLeft, Clock, Calendar, Tag, BookOpen, Search, X } from "lucide-react";
import { BLOG_POSTS, BlogPost } from "../data/content";
import { Reveal, Stagger } from "../hooks/useReveal";
import { GlassCard } from "../components/ui/Glass";

const CATEGORIES = ["All", "Policy", "Impact", "Stories", "Data", "Strategy"];

export function BlogIndex() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Blog — EBUWACI";
  }, []);

  const filtered = useMemo(() => {
    return BLOG_POSTS.filter(p => {
      if (category !== "All" && p.category !== category) return false;
      if (query) {
        const q = query.toLowerCase();
        return p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q));
      }
      return true;
    });
  }, [category, query]);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="relative pt-32 pb-24 px-6 min-h-screen">
      <div className="absolute inset-0 dot-bg opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)] pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        <Reveal>
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-violet-400 mb-6 transition">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to home
          </Link>
          <div className="inline-flex items-center gap-2 glass-card !rounded-full px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
            <BookOpen className="h-3 w-3 text-violet-400" /> Blog
          </div>
          <h1 className="mt-6 text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-balance">
            Insights from the <span className="gradient-text-static">field.</span>
          </h1>
          <p className="mt-6 text-lg text-[var(--text-muted)] max-w-2xl text-pretty">
            Plain-language analysis, stories from the community, and reflections on the work of fiscal justice in Uganda.
          </p>
        </Reveal>

        {/* Filters */}
        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(c => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                    category === c
                      ? "bg-gradient-to-br from-violet-600 to-cyan-500 text-white shadow"
                      : "glass-card !rounded-full hover:border-violet-400/40"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)] pointer-events-none" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search posts…"
                aria-label="Search blog posts"
                className="pl-10 pr-4 py-2.5 rounded-full glass-card bg-transparent text-sm outline-none focus:border-violet-400/40 w-full sm:w-64"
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
            <div className="text-lg font-semibold">No posts found</div>
            <p className="text-sm text-[var(--text-muted)] mt-2">Try a different category or search term.</p>
          </div>
        ) : (
          <>
            {featured && <FeaturedCard post={featured} onClick={() => navigate(`/blog/${featured.slug}`)} />}

            <Stagger className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5" stagger={0.06}>
              {rest.map(p => (
                <BlogCard key={p.id} post={p} onClick={() => navigate(`/blog/${p.slug}`)} />
              ))}
            </Stagger>
          </>
        )}
      </div>
    </div>
  );
}

function FeaturedCard({ post, onClick }: { post: BlogPost; onClick: () => void }) {
  return (
    <Reveal>
      <button onClick={onClick} className="w-full text-left group mt-10">
        <GlassCard className="!p-0 overflow-hidden grid md:grid-cols-2 gap-0">
          <div className={`relative h-64 md:h-auto bg-gradient-to-br ${post.image}`}>
            <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: "radial-gradient(circle at 30% 30%, white, transparent 50%)" }} />
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest">
                Featured
              </span>
            </div>
          </div>
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
              <span className="font-bold uppercase tracking-widest text-violet-400">{post.category}</span>
              <span className="h-1 w-1 rounded-full bg-current opacity-40" />
              <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime} min</span>
            </div>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-balance">{post.title}</h2>
            <p className="mt-3 text-[var(--text-muted)] leading-relaxed">{post.excerpt}</p>
            <div className="mt-5 flex items-center gap-3 text-sm">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 grid place-items-center text-white text-xs font-bold">
                {post.author.charAt(0)}
              </div>
              <div>
                <div className="font-medium text-sm">{post.author}</div>
                <div className="text-xs text-[var(--text-muted)]">{new Date(post.date).toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })}</div>
              </div>
            </div>
            <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold gradient-text-static group-hover:gap-2 transition-all">
              Read article <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </div>
        </GlassCard>
      </button>
    </Reveal>
  );
}

function BlogCard({ post, onClick }: { post: BlogPost; onClick: () => void }) {
  return (
    <button onClick={onClick} className="text-left group h-full">
      <GlassCard tilt className="!p-0 overflow-hidden h-full flex flex-col">
        <div className={`relative h-44 bg-gradient-to-br ${post.image}`}>
          <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: "radial-gradient(circle at 70% 30%, white, transparent 50%)" }} />
        </div>
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
            <span className="font-bold text-violet-400">{post.category}</span>
            <span className="h-1 w-1 rounded-full bg-current opacity-40" />
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime} min</span>
          </div>
          <h3 className="mt-2 text-lg font-bold tracking-tight text-balance">{post.title}</h3>
          <p className="mt-2 text-sm text-[var(--text-muted)] line-clamp-2 flex-1">{post.excerpt}</p>
          <div className="mt-3 text-xs text-[var(--text-muted)]">{post.author} · {new Date(post.date).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</div>
        </div>
      </GlassCard>
    </button>
  );
}

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const post = BLOG_POSTS.find(p => p.slug === slug);

  useEffect(() => {
    if (post) document.title = `${post.title} — EBUWACI`;
    else document.title = "Post not found — EBUWACI";
  }, [post]);

  if (!post) {
    return (
      <div className="min-h-[60vh] grid place-items-center px-6 pt-32">
        <div className="text-center glass-card !p-10 max-w-md">
          <h1 className="text-2xl font-bold">Post not found</h1>
          <p className="mt-2 text-sm text-[var(--text-muted)]">The article you're looking for doesn't exist.</p>
          <button onClick={() => navigate("/blog")} className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 px-4 py-2 text-sm font-semibold text-white">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to blog
          </button>
        </div>
      </div>
    );
  }

  const related = BLOG_POSTS.filter(p => p.id !== post.id && p.category === post.category).slice(0, 3);
  const paragraphs = post.body.split("\n\n").filter(Boolean);

  return (
    <article className="relative pt-32 pb-24 px-6 min-h-screen">
      <div className="absolute inset-0 dot-bg opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)] pointer-events-none" />
      <div className="max-w-3xl mx-auto relative">
        <Reveal>
          <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-violet-400 mb-6 transition">
            <ArrowLeft className="h-3.5 w-3.5" /> All articles
          </Link>
          <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
            <span className="font-bold uppercase tracking-widest text-violet-400">{post.category}</span>
            <span className="h-1 w-1 rounded-full bg-current opacity-40" />
            <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {new Date(post.date).toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })}</span>
            <span className="h-1 w-1 rounded-full bg-current opacity-40" />
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime} min read</span>
          </div>
          <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-balance leading-[1.05]">{post.title}</h1>
          <p className="mt-5 text-xl text-[var(--text-muted)] leading-relaxed text-pretty">{post.excerpt}</p>
          <div className="mt-8 flex items-center gap-3 pb-8 border-b border-[var(--border)]">
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 grid place-items-center text-white font-bold">
              {post.author.charAt(0)}
            </div>
            <div>
              <div className="font-semibold">{post.author}</div>
              <div className="text-xs text-[var(--text-muted)]">EBUWACI contributor</div>
            </div>
          </div>
        </Reveal>

        <div className={`mt-10 aspect-[16/7] rounded-3xl bg-gradient-to-br ${post.image} relative overflow-hidden`}>
          <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: "radial-gradient(circle at 30% 30%, white, transparent 50%)" }} />
        </div>

        <Reveal delay={0.2}>
          <div className="mt-12 space-y-6 text-lg leading-relaxed text-[var(--text)]">
            {paragraphs.map((p, i) => <p key={i} className="text-pretty">{p}</p>)}
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-12 flex flex-wrap gap-2">
            {post.tags.map(t => (
              <span key={t} className="inline-flex items-center gap-1 text-xs glass-card !rounded-full px-3 py-1.5">
                <Tag className="h-3 w-3" /> {t}
              </span>
            ))}
          </div>
        </Reveal>

        {related.length > 0 && (
          <Reveal delay={0.4}>
            <div className="mt-20">
              <div className="text-xs uppercase tracking-widest text-[var(--text-muted)]">Related reading</div>
              <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {related.map(r => (
                  <button key={r.id} onClick={() => navigate(`/blog/${r.slug}`)} className="text-left group">
                    <div className="glass-card !p-4 hover:border-violet-400/40">
                      <div className="text-[10px] uppercase tracking-widest text-violet-400 font-bold">{r.category}</div>
                      <div className="mt-1.5 text-sm font-semibold line-clamp-2">{r.title}</div>
                      <div className="mt-2 text-xs text-[var(--text-muted)]">{r.readTime} min</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </article>
  );
}
