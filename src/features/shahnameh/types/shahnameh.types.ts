export type StoryArtKey =
  | "kaveh"
  | "zal"
  | "rostam"
  | "arash"
  | "siavash"
  | "jamshid"
  | "rakhsh";

export interface ShahnamehTale {
  id: string;
  title: string;
  subtitle: string;
  artKey: StoryArtKey;
  coupletFirst: string;
  coupletSecond: string;
  paragraphs: string[];
  moral: string;
}

export type FlipDirection = "next" | "prev";

export interface FlipState {
  direction: FlipDirection;
  targetIndex: number;
  mode: "auto" | "drag";
}
