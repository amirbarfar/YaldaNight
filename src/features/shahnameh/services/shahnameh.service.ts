import type { ShahnamehStoryTab, ShahnamehTale } from "../types/shahnameh.types";

export const SHAHNAMEH_SHORT_TITLES: Record<string, string> = {
  kaveh: "کاوه آهنگر",
  "zal-simorgh": "زال و سیمرغ",
  rostam: "هفت‌خوان رستم",
  sohrab: "رستم و سهراب",
  siavash: "سیاوش",
  jamshid: "نوروز جمشید",
  rakhsh: "برگزیدن رخش",
  arash: "آرش کمانگیر",
};

export function getUniqueStoryTabs(tales: ShahnamehTale[]): ShahnamehStoryTab[] {
  const seen = new Set<string>();
  const tabs: ShahnamehStoryTab[] = [];

  tales.forEach((tale, index) => {
    if (seen.has(tale.storyId)) return;
    seen.add(tale.storyId);
    tabs.push({
      storyId: tale.storyId,
      label: SHAHNAMEH_SHORT_TITLES[tale.storyId] ?? tale.storyLabel,
      startIndex: index,
    });
  });

  return tabs;
}
