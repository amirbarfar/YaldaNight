import { FloatingMarginOrnaments } from "@/components/ui/FloatingMarginOrnaments";
import { ScrollFadeSection } from "@/components/ui/ScrollFadeSection";
import { SideTimelineRail } from "@/components/ui/SideTimelineRail";
import { YaldaOrnamentDivider } from "@/components/ui/YaldaOrnamentDivider";
import { AmbientToggle, YaldaEntranceGate } from "@/features/ambient";
import { SecretsShowcaseSection } from "@/features/facts";
import { FalSection } from "@/features/fal";
import { FooterSection } from "@/features/footer";
import { HeroSection } from "@/features/hero";
import { ShahnamehSection } from "@/features/shahnameh";
import { TimelineSection } from "@/features/timeline";

export default function Home() {
  return (
    <main className="min-h-screen bg-main text-primary relative">
      <YaldaEntranceGate />
      <SideTimelineRail />
      <FloatingMarginOrnaments />
      <HeroSection />
      <YaldaOrnamentDivider variant="pomegranate" />
      <TimelineSection />
      <YaldaOrnamentDivider variant="crescent" />
      <ScrollFadeSection>
        <SecretsShowcaseSection />
      </ScrollFadeSection>
      <YaldaOrnamentDivider variant="feather" />
      <ScrollFadeSection>
        <ShahnamehSection />
      </ScrollFadeSection>
      <YaldaOrnamentDivider variant="crescent" />
      <ScrollFadeSection>
        <FalSection />
      </ScrollFadeSection>
      <FooterSection />
      <AmbientToggle />
    </main>
  );
}
