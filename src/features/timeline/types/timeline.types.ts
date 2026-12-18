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

export interface WinterMilestone {
  id: string;
  date: string;
  title: string;
  note: string;
}

export interface SofrehSymbol {
  name: string;
  meaning: string;
  accent: string;
}

export interface GatheringPillar {
  title: string;
  detail: string;
}

export type AudioShowcaseItem =
  | {
      kind: "iframe";
      id: string;
      tabLabel: string;
      title: string;
      subtitle: string;
      iframeTitle: string;
      embedUrl: string;
    }
  | {
      kind: "audio";
      id: string;
      tabLabel: string;
      title: string;
      subtitle: string;
      episodeTitle: string;
      channelName: string;
      audioUrl: string;
      coverImage: string;
      externalUrl: string;
      externalLabel: string;
    };
