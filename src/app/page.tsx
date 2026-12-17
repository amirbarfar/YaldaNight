import { FloatingMarginOrnaments } from "@/components/ui/FloatingMarginOrnaments";
import { ScrollFadeSection } from "@/components/ui/ScrollFadeSection";
import { SideTimelineRail } from "@/components/ui/SideTimelineRail";
import { YaldaOrnamentDivider } from "@/components/ui/YaldaOrnamentDivider";
import { AmbientToggle } from "@/features/ambient";
import { SecretsShowcaseSection } from "@/features/facts";
import { FalSection } from "@/features/fal";
import { FooterSection } from "@/features/footer";
import { HeroSection } from "@/features/hero";
import { ShahnamehSection } from "@/features/shahnameh";
import { TimelineSection } from "@/features/timeline";

export default function Home() {
  return (
    <main className="min-h-screen bg-main text-primary relative">
      <SideTimelineRail />
      <FloatingMarginOrnaments />
      <HeroSection />
      <YaldaOrnamentDivider variant="pomegranate" />
      <ScrollFadeSection>
        <TimelineSection />
      </ScrollFadeSection>
      <YaldaOrnamentDivider variant="crescent" />
      <SecretsShowcaseSection />
      <YaldaOrnamentDivider variant="feather" />
      <ScrollFadeSection>
        <ShahnamehSection />
      </ScrollFadeSection>
      <YaldaOrnamentDivider variant="crescent" />
      <ScrollFadeSection>
        <FalSection />
      </ScrollFadeSection>
      <ScrollFadeSection>
        <FooterSection />
      </ScrollFadeSection>
      <AmbientToggle />
    </main>
  );
}
