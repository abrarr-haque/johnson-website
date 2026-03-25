"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Results from "@/components/sections/Results";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import Insights from "@/components/sections/Insights";
import CTA from "@/components/sections/CTA";
import Contact from "@/components/sections/Contact";

export default function PageContent() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Results />
        <Process />
        <Testimonials />
        <Insights />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
