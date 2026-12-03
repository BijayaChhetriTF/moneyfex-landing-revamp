import Header from "@/components/common/header";

import Footer from "@/components/common/footer";
import FAQ from "@/components/landing/sections/faq";
import HowItWorks from "@/components/landing/sections/how-it-works";
import Testimonials from "@/components/landing/sections/testimonials";
// import SecuritySection from "@/components/landing/sections/SecuritySection";
import Services from "@/components/landing/sections/Services";
import Hero from "@/components/landing/sections/Hero";
import TestimonialsSectionBold from "@/components/testimonials-section";
import HowItWorksSection from "@/components/landing/sections/how-it-works-sticky";

export default function Page() {
  return (
    <main>
      <Header />
      <Hero />
      <Services />
      {/* <Testimonials /> */}
      <TestimonialsSectionBold />
      {/* <HowItWorks /> */}
      <HowItWorksSection />
      <FAQ />

      {/* <SecuritySection/> */}
      <Footer />
    </main>
  );
}
