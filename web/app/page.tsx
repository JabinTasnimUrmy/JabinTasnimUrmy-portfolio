import BackgroundBlobs from "@/components/BackgroundBlobs";
import CommandPalette from "@/components/CommandPalette";
import Contact from "@/components/Contact";
import Effects from "@/components/Effects";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Projects from "@/components/Projects";
import TabBar from "@/components/TabBar";
import { About, Certifications, Education, Experience, Footer, Skills } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <BackgroundBlobs />
      <Effects />
      <Nav />
      <CommandPalette />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <TabBar />
    </>
  );
}
