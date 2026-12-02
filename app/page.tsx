import Header from "@/components/common/header";

import Footer from "@/components/common/footer";
import FAQ from "@/components/landing/sections/faq";
import HowItWorks from "@/components/landing/sections/how-it-works";
import Testimonials from "@/components/landing/sections/testimonials";
// import SecuritySection from "@/components/landing/sections/SecuritySection";
import Services from "@/components/landing/sections/Services";
import Hero from "@/components/landing/sections/Hero";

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
