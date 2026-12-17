export interface AmbientTrack {
  id: string;
  name: string;
  url: string;
}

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
];

type Listener = () => void;

class AmbientAudioEngine {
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

export const ambientAudio = new AmbientAudioEngine();
