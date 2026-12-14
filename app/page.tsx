import FAQ from "@/components/landing/sections/faq";
import Testimonials from "@/components/landing/sections/testimonials";
import Hero from "@/components/landing/sections/Hero";
import HowItWorksSection from "@/components/landing/sections/how-it-works-sticky";
import Trusted from "@/components/landing/sections/Trusted";
// import ServiceScroll from "@/components/landing/sections/ServiceScroll";

export default function Page() {
  return (
    <main>
      <Hero />
      <Trusted />
      <Testimonials />
      <HowItWorksSection />
      {/* <ServiceScroll/> */}

      <FAQ />
    </main>
  );
}
