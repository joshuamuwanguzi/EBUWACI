import { ThemeProvider } from "./components/ThemeProvider";
import { QuestionnaireProvider } from "./components/QuestionnaireProvider";
import { ProgramProvider } from "./components/ProgramModal";
import { ImpactStoryProvider } from "./components/ImpactStoryProvider";
import CosmicBackground from "./components/CosmicBackground";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Mission from "./components/Mission";
import Programs from "./components/Programs";
import Impact from "./components/Impact";
import Stories from "./components/Stories";
import Advocacy from "./components/Advocacy";
import Partners from "./components/Partners";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingCTA from "./components/FloatingCTA";
import QuestionnaireModal from "./components/QuestionnaireModal";

export default function App() {
  return (
    <ThemeProvider>
      <QuestionnaireProvider>
        <ProgramProvider>
          <ImpactStoryProvider>
            <CosmicBackground />
            <ScrollProgress />
            <div className="relative z-10">
              <Navbar />
              <main>
                <Hero />
                <Mission />
                <Programs />
                <Impact />
                <Stories />
                <Advocacy />
                <Partners />
                <Contact />
              </main>
              <Footer />
              <FloatingCTA />
            </div>
            <QuestionnaireModal />
          </ImpactStoryProvider>
        </ProgramProvider>
      </QuestionnaireProvider>
    </ThemeProvider>
  );
}
