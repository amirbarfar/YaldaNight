import { toPng } from "html-to-image";
import hafezData from "@/data/hafez.json";
import { toPersianDigits } from "@/lib/persian";
import { HafezPoem, StoryTheme, StoryThemeId } from "../types/fal.types";

const POEMS = hafezData as HafezPoem[];

export const STORY_THEMES: StoryTheme[] = [
  {
    id: "parchment",
    label: "کاغذ شیری",
    bg: "#FAF6EE",
    text: "#1F1A17",
    muted: "#5C534A",
    accent: "#9B1B30",
    gold: "#A67C26",
    surface: "#F2EADF",
    border: "rgba(166, 124, 38, 0.35)",
  },
  {
    id: "midnight",
    label: "شبِ چله",
    bg: "#0F121C",
    text: "#F4F1EA",
    muted: "#A6AAB8",
    accent: "#E06C75",
    gold: "#D4AF37",
    surface: "#181C2B",
    border: "rgba(212, 175, 55, 0.35)",
  },
  {
    id: "pomegranate",
    label: "انارِ یاقوتی",
    bg: "#230B12",
    text: "#FAF6EE",
    muted: "#D6BCC2",
    accent: "#F3D37A",
    gold: "#D4AF37",
    surface: "#33121C",
    border: "rgba(212, 175, 55, 0.35)",
  },
];

export function pickRandomPoem(): HafezPoem {
  return POEMS[Math.floor(Math.random() * POEMS.length)];
}

export function getStoryTheme(themeId: StoryThemeId): StoryTheme {
  return STORY_THEMES.find((item) => item.id === themeId) ?? STORY_THEMES[0];
}

export function formatPoemShareText(poem: HafezPoem): string {
  return `فال شب یلدا (غزل ${toPersianDigits(poem.ghazalNumber)} حافظ):\n\n${
    poem.firstHemistich
  }\n${poem.secondHemistich}\n\nتعبیر: ${poem.interpretation}`;
}

export async function exportStoryCardPng(
  node: HTMLElement,
  themeId: StoryThemeId,
  ghazalNumber?: number
): Promise<void> {
  const activeTheme = getStoryTheme(themeId);
  const dataUrl = await toPng(node, {
    cacheBust: true,
    pixelRatio: 3,
    backgroundColor: activeTheme.bg,
  });

  const link = document.createElement("a");
  link.download = `yalda-hafez-${ghazalNumber ?? "fal"}.png`;
  link.href = dataUrl;
  link.click();
}
