import Nav from "@/components/site/Nav";
import Hero from "./sections/Hero";
import YinYang from "./sections/YinYang";
import Features from "./sections/Features";
import Storytelling from "./sections/Storytelling";
import Testimonials from "./sections/Testimonials";
import FinalCTA from "./sections/FinalCTA";
import Footer from "@/components/site/Footer";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <YinYang />
        <Features />
        <Storytelling />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
