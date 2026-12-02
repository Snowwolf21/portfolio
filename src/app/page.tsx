import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/hero/Hero";

// Below-the-fold sections load as separate chunks.
const About = dynamic(() => import("@/components/about/About"));
const Projects = dynamic(() => import("@/components/projects/Projects"));
const Experience = dynamic(() => import("@/components/experience/Experience"));
const StackSection = dynamic(() => import("@/components/stack/StackSection"));
const Contact = dynamic(() => import("@/components/contact/Contact"));
const Footer = dynamic(() => import("@/components/layout/Footer"));

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <StackSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
