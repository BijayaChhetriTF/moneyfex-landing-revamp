import Header from "@/components/common/header";
import Hero from "@/components/landing/sections/Hero";
// import SecuritySection from "@/components/landing/sections/SecuritySection";
import Services from "@/components/landing/sections/Services";
import TestimonialsSection from "@/components/landing/sections/TestimonialsSection";

export default function Page() {
  return (
    <main>
      <Header />
      <Hero />
      <Services />
      {/* <SecuritySection/> */}
      <TestimonialsSection />
    </main>
  );
}
