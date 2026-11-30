import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import LocalMenu from "@/components/LocalMenu";
import HowToOrder from "@/components/HowToOrder";
import Gallery from "@/components/Gallery";
import About from "@/components/About";
import InstagramFeed from "@/components/InstagramFeed";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Header />
      <main id="contenido">
        <Hero />
        <Marquee />
        <Services />
        <LocalMenu />
        <HowToOrder />
        <Gallery />
        <About />
        <InstagramFeed />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
