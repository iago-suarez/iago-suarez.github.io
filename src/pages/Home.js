import { useEffect } from "react";
import Navigation from "../components/home/Navigation";
import Hero from "../components/home/Hero";
import About from "../components/home/About";
import Publications from "../components/home/Publications";
import Education from "../components/home/Education";
import Teaching from "../components/home/Teaching";
import Presentations from "../components/home/Presentations";
import Awards from "../components/home/Awards";
import Projects from "../components/home/Projects";
import Contact from "../components/home/Contact";
import "../styles/home-fonts.css";
import "../styles/home-icons.css";
import "../styles/home-reference.css";
import "../styles/home.css";

export default function Home() {
  useEffect(() => {
    document.documentElement.classList.add("home-active");
    return () => document.documentElement.classList.remove("home-active");
  }, []);
  return (
    <div className="home-page min-h-screen bg-background-50">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navigation />
      <main id="main-content">
        <Hero />
        <About />
        <Publications />
        <Education />
        <Teaching />
        <Presentations />
        <Awards />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}
