import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import CaseStudies from "@/components/CaseStudies/CaseStudies";
import About from "@/components/About/About";
import Credentials from "@/components/Credentials/Credentials";
import Contact from "@/components/Contact/Contact";
import Motion from "@/components/Motion/Motion";

export default function Home() {
  return (
    <>
      <Motion />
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
