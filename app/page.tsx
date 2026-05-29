import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ROI } from "@/components/sections/ROI";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { MobileCtaBar } from "@/components/ui/MobileCtaBar";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#05080F]">
      <Navbar />
      <Hero />
      <Problem />
      <HowItWorks />
      <ROI />
      <CaseStudy />
      <FAQ />
      <FinalCTA />
      <MobileCtaBar />
    </main>
  );
}
