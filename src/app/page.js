import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import CaseStudies from "@/components/CaseStudies/CaseStudies";
import About from "@/components/About/About";
import Credentials from "@/components/Credentials/Credentials";
import Contact from "@/components/Contact/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CaseStudies />
        <About />
        <Credentials />
        <Contact />
      </main>
    </>
  );
}
