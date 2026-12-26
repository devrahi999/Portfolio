import Hero from "@/components/sections/Hero";
import TechMarquee from "@/components/sections/TechMarquee";
import ManifestoBand from "@/components/sections/ManifestoBand";
import SelectedWork from "@/components/sections/SelectedWork";
import Capabilities from "@/components/sections/Capabilities";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import About from "@/components/sections/About";
import HobbiesSection from "@/components/sections/HobbiesSection";
import StackMatrix from "@/components/sections/StackMatrix";
import FaqSection from "@/components/sections/FaqSection";
import Footer from "@/components/layout/Footer";
import { getHomeJsonLd } from "@/lib/schema";

export default function Home() {
  const jsonLd = getHomeJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <main id="main" className="relative z-20">
        <Hero />
        <TechMarquee />
        <ManifestoBand />
        <SelectedWork />
        <Capabilities />
        <ProcessTimeline />
        <About />
        <HobbiesSection />
        <StackMatrix />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
