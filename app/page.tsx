import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import IdeaEngine from "./components/IdeaEngine";
import Experience from "./components/Experience";
import Writing from "./components/Writing";
import Framework from "./components/Framework";
import Awards from "./components/Awards";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <IdeaEngine />
      
      <Writing />
      <Framework />
      <Awards />
      <Contact />
    </main>
  );
}
