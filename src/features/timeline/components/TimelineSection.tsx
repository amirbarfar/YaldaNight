"use client";

import { ScrollFadeSection } from "@/components/ui/ScrollFadeSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ChapterCheleh } from "./ChapterCheleh";
import { ChapterGathering } from "./ChapterGathering";
import { ChapterMithra } from "./ChapterMithra";
import { ChapterSofreh } from "./ChapterSofreh";
import { ShajarianAudioCard } from "./ShajarianAudioCard";
import { WinterCycleBridge } from "./WinterCycleBridge";

export function TimelineSection() {
  return (
    <section
      id="timeline"
      className="relative py-20 sm:py-28 px-5 sm:px-8 max-w-6xl mx-auto overflow-x-clip"
    >
      <ScrollFadeSection>
        <SectionHeader
          title="داستانِ شب یلدا"
          subtitle="چهار پرده از یک آیین چند هزار ساله؛ از رصدخانه‌های باستان تا کرسیِ امشب"
          titleClassName="text-4xl sm:text-6xl text-primary"
          className="max-w-xl mb-20 sm:mb-28"
        />
      </ScrollFadeSection>

      <div className="flex flex-col gap-28 sm:gap-36">
        <ScrollFadeSection>
          <ChapterMithra />
        </ScrollFadeSection>
        <ScrollFadeSection>
          <ChapterCheleh />
        </ScrollFadeSection>
        <ScrollFadeSection>
          <WinterCycleBridge />
        </ScrollFadeSection>
        <ScrollFadeSection>
          <ChapterSofreh />
        </ScrollFadeSection>
        <ScrollFadeSection>
          <ChapterGathering />
        </ScrollFadeSection>
      </div>

      <ScrollFadeSection>
        <ShajarianAudioCard />
      </ScrollFadeSection>
    </section>
  );
}
