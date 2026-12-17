export interface HafezPoem {
  id: number;
  ghazalNumber: number;
  firstHemistich: string;
  secondHemistich: string;
  interpretation: string;
  mood: string;
}

export type StoryThemeId = "parchment" | "midnight" | "pomegranate";

export interface StoryTheme {
  id: StoryThemeId;
  label: string;
  bg: string;
  text: string;
  muted: string;
  accent: string;
  gold: string;
  surface: string;
  border: string;
}
