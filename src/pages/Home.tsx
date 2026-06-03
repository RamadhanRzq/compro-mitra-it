import { Helmet } from "react-helmet-async";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import Hero from "../components/sections/Hero";
import Stats from "../components/sections/Stats";
import Services from "../components/sections/Services";
import Portfolio from "../components/sections/Portfolio";
import Pricing from "../components/sections/Pricing";
import Testimonials from "../components/sections/Testimonials";
import Technologies from "../components/sections/Technologies";
import FAQ from "../components/sections/FAQ";
import Contact from "../components/sections/Contact";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Mitra Digital Indonesia</title>
      </Helmet>

      <Navbar />

      <Hero />
      <Stats />
      <Services />
      <Portfolio />
      <Pricing />
      <Testimonials />
      <Technologies />
      <FAQ />
      <Contact />

      <Footer />
    </>
  );
}