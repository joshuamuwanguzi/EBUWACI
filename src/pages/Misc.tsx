import { Link } from "react-router-dom";
import { ArrowLeft, Map as MapIcon, FileText, Shield, Users, BookOpen } from "lucide-react";
import { Reveal } from "../hooks/useReveal";

export function SitemapPage() {
  const sections = [
    { title: "Main", icon: MapIcon, links: [
      { label: "Home", to: "/" },
      { label: "About / Team", to: "/about" },
      { label: "Programs", to: "/#programs" },
      { label: "Impact", to: "/#impact" },
      { label: "Stories", to: "/#stories" },
      { label: "Contact", to: "/#contact" },
    ]},
    { title: "Resources", icon: BookOpen, links: [
      { label: "Resource center", to: "/resources" },
      { label: "Blog", to: "/blog" },
      { label: "FAQ", to: "/faq" },
    ]},
    { title: "Account", icon: Users, links: [
      { label: "Dashboard", to: "/dashboard" },
      { label: "Sign in", to: "/dashboard" },
    ]},
    { title: "Legal", icon: Shield, links: [
      { label: "Privacy policy", to: "/privacy" },
      { label: "Terms of service", to: "/terms" },
    ]},
  ];
  return (
    <div className="relative pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-violet-400 mb-6 transition">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to home
          </Link>
          <div className="inline-flex items-center gap-2 glass-card !rounded-full px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
            <MapIcon className="h-3 w-3 text-violet-400" /> Sitemap
          </div>
          <h1 className="mt-6 text-5xl font-bold tracking-tight">All pages, <span className="gradient-text-static">one place.</span></h1>
        </Reveal>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sections.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="glass-card !p-6">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 grid place-items-center rounded-lg bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-white/10">
                    <s.icon className="h-4 w-4 text-violet-300" />
                  </div>
                  <h2 className="font-semibold tracking-tight">{s.title}</h2>
                </div>
                <ul className="mt-4 space-y-2">
                  {s.links.map(l => (
                    <li key={l.label}>
                      <Link to={l.to} className="text-sm text-[var(--text-muted)] hover:text-violet-400 transition">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PrivacyPage() {
  return (
    <div className="relative pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-violet-400 mb-6 transition">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to home
          </Link>
          <div className="inline-flex items-center gap-2 glass-card !rounded-full px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
            <Shield className="h-3 w-3 text-emerald-400" /> Privacy Policy
          </div>
          <h1 className="mt-6 text-5xl font-bold tracking-tight">Your privacy, <span className="gradient-text-static">our commitment.</span></h1>
          <div className="mt-2 text-sm text-[var(--text-muted)]">Last updated: January 2025</div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="prose prose-invert mt-10 max-w-none space-y-6 text-[var(--text-muted)]">
            <p>EBUWACI is committed to protecting your privacy. This policy explains what data we collect, why, and how we safeguard it.</p>
            <h2 className="text-2xl font-bold text-[var(--text)] pt-4">1. Information we collect</h2>
            <p>We collect information you voluntarily provide: name, email, phone, role, and content of messages. We also collect anonymized usage data to improve the site.</p>
            <h2 className="text-2xl font-bold text-[var(--text)] pt-4">2. How we use it</h2>
            <p>To respond to your inquiries, send newsletters (only with consent), improve our services, and fulfill our mission. We never sell your data.</p>
            <h2 className="text-2xl font-bold text-[var(--text)] pt-4">3. Storage & security</h2>
            <p>Data is stored on secure, encrypted infrastructure. Access is restricted to authorized personnel only. We retain data only as long as necessary.</p>
            <h2 className="text-2xl font-bold text-[var(--text)] pt-4">4. Your rights</h2>
            <p>You can request access, correction, or deletion of your data at any time. Email <a className="text-violet-400 hover:underline" href="mailto:privacy@ebuwaci.com">privacy@ebuwaci.com</a>.</p>
            <h2 className="text-2xl font-bold text-[var(--text)] pt-4">5. Cookies</h2>
            <p>We use minimal, first-party cookies for preferences (theme, language) and analytics. No third-party tracking.</p>
            <h2 className="text-2xl font-bold text-[var(--text)] pt-4">6. Contact</h2>
            <p>For any privacy questions, contact our Data Protection Officer at <a className="text-violet-400 hover:underline" href="mailto:privacy@ebuwaci.com">privacy@ebuwaci.com</a>.</p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="relative pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-violet-400 mb-6 transition">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to home
          </Link>
          <div className="inline-flex items-center gap-2 glass-card !rounded-full px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
            <FileText className="h-3 w-3 text-cyan-400" /> Terms of Service
          </div>
          <h1 className="mt-6 text-5xl font-bold tracking-tight">Terms of <span className="gradient-text-static">service.</span></h1>
          <div className="mt-2 text-sm text-[var(--text-muted)]">Last updated: January 2025</div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-10 space-y-6 text-[var(--text-muted)]">
            <p>By using ebuwaci.com, you agree to these terms. If you don't, please don't use the site.</p>
            <h2 className="text-2xl font-bold text-[var(--text)] pt-4">Use of the site</h2>
            <p>You agree to use the site for lawful purposes only and in a way that does not infringe on the rights of others or restrict their use of the site.</p>
            <h2 className="text-2xl font-bold text-[var(--text)] pt-4">Content</h2>
            <p>Our research and content are released under Creative Commons (CC BY-NC-SA 4.0) unless otherwise noted. You may use, adapt, and share with attribution for non-commercial purposes.</p>
            <h2 className="text-2xl font-bold text-[var(--text)] pt-4">Donations</h2>
            <p>Donations are processed securely. Refunds available within 30 days — contact <a className="text-violet-400 hover:underline" href="mailto:hello@ebuwaci.com">hello@ebuwaci.com</a>.</p>
            <h2 className="text-2xl font-bold text-[var(--text)] pt-4">Limitation of liability</h2>
            <p>The site is provided "as is." We do our best to keep it running and accurate, but we are not liable for damages arising from use of the site.</p>
            <h2 className="text-2xl font-bold text-[var(--text)] pt-4">Changes</h2>
            <p>We may update these terms from time to time. Continued use of the site after changes constitutes acceptance.</p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
