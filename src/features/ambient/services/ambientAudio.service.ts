import { AmbientTrack } from "../types/ambient.types";

const TRACKS: AmbientTrack[] = [
  {
    id: "setar-segah",
    name: "سه‌تار • دستگاه سه‌گاه",
    url: "https://upload.wikimedia.org/wikipedia/commons/2/27/Segah-Setar.ogg",
  },
  {
    id: "santur-dehlavi",
    name: "سنتور • حسین دهلوی",
    url: "https://upload.wikimedia.org/wikipedia/commons/d/df/Sadeghi-Dehlavi-Concertino_for_Santur_Full.ogg",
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

  public getCurrentTrack(): AmbientTrack {
    return TRACKS[this.trackIndex];
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.userMuted = true;
      this.stop();
      return false;
    }
    this.userMuted = false;
    this.start();
    return true;
  }

  public nextTrack(): AmbientTrack {
    this.trackIndex = (this.trackIndex + 1) % TRACKS.length;
    if (this.isPlaying) {
      this.stop(false);
      this.start();
    } else {
      this.notify();
    }
    return TRACKS[this.trackIndex];
  }

  public tryAutoStart(): boolean {
    if (this.userMuted || this.isPlaying) return this.isPlaying;
    this.start();
    return this.isPlaying;
  }

  public start(): void {
    if (this.isPlaying || typeof window === "undefined") return;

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

    this.audio
      .play()
      .then(() => {
        this.isPlaying = true;
        this.notify();
      })
      .catch(() => {
        this.isPlaying = false;
        this.notify();
      });
  }

  public stop(notifyListeners = true): void {
    if (this.audio) {
      this.audio.pause();
    }
    this.isPlaying = false;
    if (notifyListeners) {
      this.notify();
    }
  }
}

export const ambientAudioService = new AmbientAudioService();
