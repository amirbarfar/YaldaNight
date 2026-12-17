export type FactEmblemKey = "pomegranate" | "sun" | "candle" | "star";

export interface FactDetailItem {
  label: string;
  text: string;
}

export interface YaldaFact {
  id: string;
  title: string;
  eraTag: string;
  question: string;
  fact: string;
  deepDive: string;
  todayEcho: string;
  details: FactDetailItem[];
  emblemKey: FactEmblemKey;
  image: string;
  imageAlt: string;
  imageCaption: string;
}
