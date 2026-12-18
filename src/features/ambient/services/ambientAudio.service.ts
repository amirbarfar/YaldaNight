import { AmbientTrack } from "../types/ambient.types";

const TRACKS: AmbientTrack[] = [
  {
    id: "setar-segah",
    name: "سه‌تار • دستگاه سه‌گاه",
    url: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/27/Segah-Setar.ogg/Segah-Setar.ogg.mp3",
  },
  {
    id: "santur-dehlavi",
    name: "سنتور • حسین دهلوی",
    url: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/df/Sadeghi-Dehlavi-Concertino_for_Santur_Full.ogg/Sadeghi-Dehlavi-Concertino_for_Santur_Full.ogg.mp3",
  },
  {
    id: "kamancheh-kalhor",
    name: "کمانچه • کیهان کلهر",
    url: "https://upload.wikimedia.org/wikipedia/en/transcoded/e/ef/Kamancheh_Improvisation_Played_by_Kayhan_Kalhor.ogg/Kamancheh_Improvisation_Played_by_Kayhan_Kalhor.ogg.mp3",
  },
  {
    id: "mahoor-samaey",
    name: "سنتور و آواز • دستگاه ماهور",
    url: "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/35/Mahoor_Paravaneh.ogg/Mahoor_Paravaneh.ogg.mp3",
  },
  {
    id: "dashti-selim",
    name: "آواز دشتی • ابوسعید ابوالخیر",
    url: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1f/Dachti_II_Selim_Khan.ogg/Dachti_II_Selim_Khan.ogg.mp3",
  },
  {
    id: "oud-improvisation",
    name: "عود (بربط) • بداهه‌نوازی",
    url: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/03/OUD.ogg/OUD.ogg.mp3",
  },
];

type Listener = () => void;

class AmbientAudioService {
  private audio: HTMLAudioElement | null = null;
  private isPlaying = false;
  private isStarting = false;
  private userMuted = false;
  private trackIndex = 0;
  private listeners = new Set<Listener>();

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    this.listeners.forEach((listener) => listener());
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public isMutedByUser(): boolean {
    return this.userMuted;
  }

  public getCurrentTrack(): AmbientTrack {
    return TRACKS[this.trackIndex];
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.userMuted = true;
      this.stop();
      return false;
    }
    this.userMuted = false;
    return this.start();
  }

  public nextTrack(): AmbientTrack {
    this.trackIndex = (this.trackIndex + 1) % TRACKS.length;
    if (this.isPlaying) {
      this.stop(false);
      void this.start();
    } else {
      this.notify();
    }
    return TRACKS[this.trackIndex];
  }

  public async tryAutoStart(): Promise<boolean> {
    if (this.userMuted || this.isPlaying || this.isStarting) {
      return this.isPlaying;
    }
    return this.start();
  }

  public async start(): Promise<boolean> {
    if (this.isPlaying || this.isStarting || typeof window === "undefined") {
      return this.isPlaying;
    }

    this.isStarting = true;
    const track = TRACKS[this.trackIndex];

    if (!this.audio) {
      this.audio = new Audio();
      this.audio.loop = true;
      this.audio.volume = 0.45;
      this.audio.preload = "auto";
    }

    if (this.audio.src !== track.url) {
      this.audio.src = track.url;
    }

    try {
      await this.audio.play();
      this.isPlaying = true;
      this.notify();
      return true;
    } catch {
      this.isPlaying = false;
      this.notify();
      return false;
    } finally {
      this.isStarting = false;
    }
  }

  public stop(notifyListeners = true): void {
    if (this.audio) {
      this.audio.pause();
    }
    this.isPlaying = false;
    this.isStarting = false;
    if (notifyListeners) {
      this.notify();
    }
  }
}

export const ambientAudioService = new AmbientAudioService();
