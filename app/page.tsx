import Header from "@/components/common/header";

import Hero from "@/components/landing/sections/hero";
import Services from "@/components/landing/sections/services";
import Testimonials from "@/components/landing/sections/testimonials";
import HowItWorks from "@/components/landing/sections/how-it-works";
import FAQ from "@/components/landing/sections/faq";
import Footer from "@/components/common/footer";
// import SecuritySection from "@/components/landing/sections/SecuritySection";
<<<<<<< HEAD
import Services from "@/components/landing/sections/Services";
import TestimonialsSection from "@/components/landing/sections/TestimonialsSection";
import TestimonialsSectionBold from "@/components/testimonials-section";
=======
>>>>>>> 344fc10 (refactor: replace HowItWorksSection with HowItWorks component and enhance animations)

export default function Page() {
  return (
    <main>
      <Header />
      <Hero />
      <Services />
      <Testimonials />
      <HowItWorks />
      <FAQ />

      {/* <SecuritySection/> */}
      <Footer />
    </main>
  );
}
