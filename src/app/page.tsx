import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Stylists } from "@/components/sections/stylists";
import { Features } from "@/components/sections/features";
import { Testimonials } from "@/components/sections/testimonials";
import { CTA } from "@/components/sections/cta";
import { Footer } from "@/components/sections/footer";
import { AIChatbot } from "@/components/ai-chatbot";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <Stylists />
        <Features />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
      <AIChatbot />
    </>
  );
}
