import Header from "@/components/common/header";

import Testimonials from "@/components/landing/sections/testimonials";
import HowItWorks from "@/components/landing/sections/how-it-works";
import FAQ from "@/components/landing/sections/faq";
import Footer from "@/components/common/footer";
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
