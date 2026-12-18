export type StoryArtKey =
  | "kaveh"
  | "zal"
  | "rostam"
  | "sohrab"
  | "arash"
  | "siavash"
  | "jamshid"
  | "rakhsh";

export interface ShahnamehTale {
  id: string;
  storyId: string;
  storyLabel: string;
  pageInStory: number;
  totalStoryPages: number;
  title: string;
  subtitle: string;
  artKey: StoryArtKey;
  coupletFirst: string;
  coupletSecond: string;
  sourceLabel: string;
  paragraphs: string[];
  moral: string;
}

export interface ShahnamehStoryTab {
  storyId: string;
  label: string;
  startIndex: number;
}

export type FlipDirection = "next" | "prev";

export interface FlipState {
  direction: FlipDirection;
  targetIndex: number;
  mode: "auto" | "drag";
}
