import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import StitchDivider from "@/components/StitchDivider";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Shop from "@/components/Shop";
import CustomOrder from "@/components/CustomOrder";
import Testimonials from "@/components/Testimonials";
import Blog from "@/components/Blog";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import Floaters from "@/components/Floaters";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <StitchDivider />
        <Services />
        <Gallery />
        <Shop />
        <CustomOrder />
        <StitchDivider />
        <Testimonials />
        <Blog />
        <FAQ />
        <Contact />
        <Newsletter />
      </main>
      <Footer />
      <Floaters />
    </>
  );
}
