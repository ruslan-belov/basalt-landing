import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { LogoWall } from "@/components/logo-wall";
import { Features } from "@/components/features";
import { HowItWorks } from "@/components/how-it-works";
import { Testimonial } from "@/components/testimonial";
import { CtaBand } from "@/components/cta-band";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <LogoWall />
        <Features />
        <HowItWorks />
        <Testimonial />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
