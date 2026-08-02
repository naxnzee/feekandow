import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Journey from "@/components/sections/Journey";
import BrandStory from "@/components/sections/BrandStory";
import TechStack from "@/components/sections/TechStack";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import Story from "@/components/sections/Story";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <FeaturedProjects />
        <Journey />
        <BrandStory />
        <TechStack />
        <Contact />
      </main>

      <Footer />
    </>
  );
}