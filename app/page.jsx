import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import Process from "@/components/Process";
import CTABanner from "@/components/CTABanner";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Products />
      <Process />
      <CTABanner />
      <Contact />
    </>
  );
}
