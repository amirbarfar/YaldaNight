import { SideTimelineRail } from "@/components/ui/SideTimelineRail";
import { FloatingMarginOrnaments } from "@/components/ui/FloatingMarginOrnaments";
import { YaldaOrnamentDivider } from "@/components/ui/YaldaOrnamentDivider";
import { HeroSection } from "@/features/hero/HeroSection";
import { TimelineSection } from "@/features/timeline/TimelineSection";
import { SecretsProvider } from "@/features/facts/SecretsContext";
import { SecretsShowcaseSection } from "@/features/facts/SecretsShowcaseSection";
import { SecretModal } from "@/features/facts/SecretModal";
import { SecretCounter } from "@/features/facts/SecretCounter";
import { ShahnamehSection } from "@/features/shahnameh/ShahnamehSection";
import { FalSection } from "@/features/fal/FalSection";
import { AmbientToggle } from "@/features/ambient/AmbientToggle";
import { FooterSection } from "@/features/footer/FooterSection";

export default function Home() {
  return (
    <SecretsProvider>
      <main className="min-h-screen bg-main text-primary relative">
        <SideTimelineRail />
        <FloatingMarginOrnaments />
        <SecretCounter />
        <HeroSection />
        <YaldaOrnamentDivider variant="pomegranate" />
        <TimelineSection />
        <YaldaOrnamentDivider variant="crescent" />
        <SecretsShowcaseSection />
        <YaldaOrnamentDivider variant="feather" />
        <ShahnamehSection />
        <YaldaOrnamentDivider variant="crescent" />
        <FalSection />
        <FooterSection />
        <AmbientToggle />
        <SecretModal />
      </main>
    </SecretsProvider>
  );
}
