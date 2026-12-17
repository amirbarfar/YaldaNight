export type TimelineIconKey = "mithra" | "cheleh" | "sofreh" | "gathering";

export interface TimelineStation {
  id: string;
  era: string;
  title: string;
  subtitle: string;
  narrative: string;
  highlight: string;
  iconKey: TimelineIconKey;
}

export type FactEmblemKey = "pomegranate" | "sun" | "candle" | "star";

export interface YaldaFact {
  id: string;
  title: string;
  question: string;
  fact: string;
  emblemKey: FactEmblemKey;
}

export interface HafezPoem {
  id: number;
  ghazalNumber: number;
  firstHemistich: string;
  secondHemistich: string;
  interpretation: string;
  mood: string;
}

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isYaldaPassed: boolean;
}
