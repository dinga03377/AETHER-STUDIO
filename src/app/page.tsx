import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import Story from "@/components/sections/Story";
import Marquee from "@/components/sections/Marquee";

export default function Home() {
  return (
    <main className="pt-24">
      <section id="home">
        <Hero />
      </section>

     <Marquee />
      
      <Story />
      
      <About />

      <Services />

      <Projects />

      <Testimonials />

      <Contact />
    </main>
  );
}