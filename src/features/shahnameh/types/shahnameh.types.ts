export type StoryArtKey =
  | "kaveh-1"
  | "kaveh-2"
  | "kaveh-3"
  | "kaveh-4"
  | "kaveh-5"
  | "kaveh-6"
  | "zal-1"
  | "zal-2"
  | "zal-3"
  | "zal-4"
  | "zal-5"
  | "zal-6"
  | "rostam-1"
  | "rostam-2"
  | "rostam-3"
  | "rostam-4"
  | "rostam-5"
  | "rostam-6"
  | "rostam-7"
  | "rostam-8"
  | "sohrab-1"
  | "sohrab-2"
  | "sohrab-3"
  | "sohrab-4"
  | "sohrab-5"
  | "sohrab-6"
  | "sohrab-7"
  | "siavash-1"
  | "siavash-2"
  | "siavash-3"
  | "siavash-4"
  | "siavash-5"
  | "jamshid-1"
  | "jamshid-2"
  | "jamshid-3"
  | "jamshid-4"
  | "jamshid-5"
  | "rakhsh-1"
  | "rakhsh-2"
  | "rakhsh-3"
  | "rakhsh-4"
  | "rakhsh-5"
  | "arash-1"
  | "arash-2"
  | "arash-3";

export interface ShahnamehCouplet {
  first: string;
  second: string;
}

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
  verses: ShahnamehCouplet[];
}

export interface ShahnamehStoryTab {
  storyId: string;
  label: string;
  pageCount: number;
}

export type FlipDirection = "next" | "prev";

export interface FlipState {
  direction: FlipDirection;
  targetIndex: number;
  mode: "auto" | "drag";
}
