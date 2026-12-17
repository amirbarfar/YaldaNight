export interface AmbientTrack {
  id: string;
  name: string;
  droneFreq: number;
  scale: number[];
  tempoMs: number;
}

const TRACKS: AmbientTrack[] = [
  {
    id: "esfahan",
    name: "نوای اصفهان",
    droneFreq: 73.42,
    scale: [146.83, 155.56, 185.0, 196.0, 220.0, 233.08, 293.66, 311.13, 370.0],
    tempoMs: 2200,
  },
  {
    id: "homayoun",
    name: "آوای همایون",
    droneFreq: 82.41,
    scale: [164.81, 174.61, 207.65, 220.0, 246.94, 261.63, 329.63, 349.23],
    tempoMs: 1900,
  },
  {
    id: "shour",
    name: "سپیده‌دم شور",
    droneFreq: 65.41,
    scale: [130.81, 142.0, 155.56, 174.61, 196.0, 207.65, 261.63, 293.66],
    tempoMs: 2500,
  },
];

type Listener = () => void;

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOsc: OscillatorNode | null = null;
  private intervalId: ReturnType<typeof setInterval> | null = null;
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
      setTimeout(() => {
        this.start();
      }, 120);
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

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }

    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }

    const track = TRACKS[this.trackIndex];
    const now = this.ctx.currentTime;
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.001, now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.18, now + 1.2);
    this.masterGain.connect(this.ctx.destination);

    this.droneOsc = this.ctx.createOscillator();
    const droneGain = this.ctx.createGain();
    this.droneOsc.type = "sine";
    this.droneOsc.frequency.setValueAtTime(track.droneFreq, now);
    droneGain.gain.setValueAtTime(0.22, now);
    this.droneOsc.connect(droneGain);
    droneGain.connect(this.masterGain);
    this.droneOsc.start(now);

    this.playPluck(track.scale[Math.floor(track.scale.length / 2)]);
    this.intervalId = setInterval(() => {
      const current = TRACKS[this.trackIndex];
      const note =
        current.scale[Math.floor(Math.random() * current.scale.length)];
      this.playPluck(note);
    }, track.tempoMs);

    this.isPlaying = true;
    this.notify();
  }

  private playPluck(freq: number): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    noteGain.gain.setValueAtTime(0.001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.14, now + 0.06);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 2.7);

    osc.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 2.8);
  }

  public stop(notifyListeners = true): void {
    if (!this.isPlaying) return;

    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    }

    const droneToStop = this.droneOsc;
    this.droneOsc = null;
    setTimeout(() => {
      try {
        droneToStop?.stop();
        droneToStop?.disconnect();
      } catch {
      }
    }, 450);

    this.isPlaying = false;
    if (notifyListeners) {
      this.notify();
    }
  }
}

export const ambientAudio = new AmbientAudioEngine();
