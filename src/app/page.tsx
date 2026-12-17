import { SideTimelineRail } from "@/components/ui/SideTimelineRail";
import { HeroSection } from "@/features/hero/HeroSection";
import { TimelineSection } from "@/features/timeline/TimelineSection";
import { FactsSection } from "@/features/facts/FactsSection";
import { ShahnamehSection } from "@/features/shahnameh/ShahnamehSection";
import { FalSection } from "@/features/fal/FalSection";
import { AmbientToggle } from "@/features/ambient/AmbientToggle";
import { FooterSection } from "@/features/footer/FooterSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-main text-primary relative">
      <SideTimelineRail />
      <HeroSection />
      <TimelineSection />
      <FactsSection />
      <ShahnamehSection />
      <FalSection />
      <FooterSection />
      <AmbientToggle />
    </main>
  );
}
