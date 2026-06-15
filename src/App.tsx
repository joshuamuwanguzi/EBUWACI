import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ThemeProvider } from "./hooks/useTheme";
import { EngagementProvider } from "./hooks/useEngagement";
import { AppProvider } from "./hooks/useApp";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { FloatingActions } from "./components/FloatingActions";
import { QuestionnaireModal } from "./components/QuestionnaireModal";
import { ProgramModal } from "./components/ProgramModal";
import { ImpactStoryModal } from "./components/ImpactStoryModal";
import { SearchModal } from "./components/SearchModal";
import { Toasts } from "./components/Toasts";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { HomePage } from "./pages/Home";
import { AboutPage } from "./pages/About";
import { ProgramsPage } from "./pages/Programs";
import { TeamPage } from "./pages/Team";
import { BlogIndex, BlogPostPage } from "./pages/Blog";
import { ResourcesPage } from "./pages/Resources";
import { FAQPage } from "./pages/FAQ";
import { DashboardPage } from "./pages/Dashboard";
import { SitemapPage, PrivacyPage, TermsPage } from "./pages/Misc";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AppProvider>
          <EngagementProvider>
            <BrowserRouter>
              <ScrollToTop />
              <div className="relative min-h-screen noise">
                <a href="#main" className="skip-link">Skip to main content</a>
                <Navbar />
                <div id="main">
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/programs" element={<ProgramsPage />} />
                    <Route path="/team" element={<TeamPage />} />
                    <Route path="/blog" element={<BlogIndex />} />
                    <Route path="/blog/:slug" element={<BlogPostPage />} />
                    <Route path="/resources" element={<ResourcesPage />} />
                    <Route path="/faq" element={<FAQPage />} />
                    <Route path="/dashboard" element={<DashboardPage />} />
                    <Route path="/sitemap" element={<SitemapPage />} />
                    <Route path="/privacy" element={<PrivacyPage />} />
                    <Route path="/terms" element={<TermsPage />} />
                    <Route path="*" element={
                      <div className="min-h-[70vh] grid place-items-center px-6 pt-32">
                        <div className="text-center glass-card !p-12 max-w-md">
                          <div className="text-7xl font-bold gradient-text-static">404</div>
                          <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
                          <p className="mt-2 text-sm text-[var(--text-muted)]">The page you're looking for doesn't exist or has been moved.</p>
                          <a href="/" className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow">
                            ← Back to home
                          </a>
                        </div>
                      </div>
                    } />
                  </Routes>
                </div>
                <Footer />
                <FloatingActions />
                <QuestionnaireModal />
                <ProgramModal />
                <ImpactStoryModal />
                <SearchModal />
                <Toasts />
              </div>
            </BrowserRouter>
          </EngagementProvider>
        </AppProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
