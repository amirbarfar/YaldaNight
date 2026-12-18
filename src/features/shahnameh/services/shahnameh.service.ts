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
  const counts = new Map<string, number>();
  const labels = new Map<string, string>();
  const order: string[] = [];

  for (const tale of tales) {
    if (!counts.has(tale.storyId)) {
      order.push(tale.storyId);
      labels.set(
        tale.storyId,
        SHAHNAMEH_SHORT_TITLES[tale.storyId] ?? tale.storyLabel
      );
    }
    counts.set(tale.storyId, (counts.get(tale.storyId) ?? 0) + 1);
  }

  return order.map((storyId) => ({
    storyId,
    label: labels.get(storyId) ?? storyId,
    pageCount: counts.get(storyId) ?? 0,
  }));
}

export function getStoryPages(
  tales: ShahnamehTale[],
  storyId: string
): ShahnamehTale[] {
  const filtered = tales.filter((tale) => tale.storyId === storyId);
  const total = filtered.length;
  return filtered.map((tale, index) => ({
    ...tale,
    pageInStory: index + 1,
    totalStoryPages: total,
  }));
}
