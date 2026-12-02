import Footer from "@/components/common/footer";
import Header from "@/components/common/header";
import Hero from "@/components/landing/sections/Hero";
import HowItWorksSection from "@/components/landing/sections/how-it-works-section";
// import SecuritySection from "@/components/landing/sections/SecuritySection";
import Services from "@/components/landing/sections/Services";
import TestimonialsSection from "@/components/landing/sections/TestimonialsSection";
import TestimonialsSectionBold from "@/components/testimonials-section";

export default function Page() {
  return (
    <main>
      <Header />
      <Hero />
      <Services />
      <TestimonialsSection />
      <HowItWorksSection />

      {/* <SecuritySection/> */}
      <Footer />
    </main>
  );
}
