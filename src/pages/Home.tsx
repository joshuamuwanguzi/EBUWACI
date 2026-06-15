import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Hero } from "../components/Hero";
import { Manifesto } from "../components/Manifesto";
import { About } from "../components/About";
import { Programs } from "../components/Programs";
import { Impact } from "../components/Impact";
import { Quiz } from "../components/Quiz";
import { Stories } from "../components/Stories";
import { Advocacy } from "../components/Advocacy";
import { Contact } from "../components/Contact";
import { CTABanner } from "../components/CTABanner";

export function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [hash]);

  return (
    <main id="main">
      <Hero />
      <Manifesto />
      <About />
      <Programs />
      <Impact />
      <Quiz />
      <Stories />
      <Advocacy />
      <Contact />
      <CTABanner />
    </main>
  );
}
