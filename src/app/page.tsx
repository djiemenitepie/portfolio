import Nav from "@/components/Nav";
import Marquee from "@/components/Marquee";
import Hero from "@/components/Hero";
import FeaturedWork from "@/components/FeaturedWork";
import About from "@/components/About";
import Skills from "@/components/Skills";
import GitHubActivity from "@/components/GitHubActivity";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Nav />
      <Marquee />
      <main className="flex-1">
        <Hero />
        <FeaturedWork />
        <About />
        <Skills />
        <GitHubActivity />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
