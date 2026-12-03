import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Features from "../components/sections/Features";
import Pipeline from "../components/sections/Pipeline";
import Gallery from "../components/sections/Gallery";
import Cta from "../components/sections/Cta";
import Contact from "../components/sections/Contact";

/** Public landing page composed of all marketing sections. */
export default function HomePage() {
  return (
    <div className="bg-cream">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Features />
        <Pipeline />
        <Gallery />
        <Cta />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
