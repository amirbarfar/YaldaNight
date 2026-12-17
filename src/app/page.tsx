import { HeroSection } from "@/features/hero/HeroSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-main text-primary">
      <HeroSection />
      <div id="timeline" className="h-px" aria-hidden="true" />
    </main>
  );
}
