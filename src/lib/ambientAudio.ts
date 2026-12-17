class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOsc: OscillatorNode | null = null;
  private intervalId: ReturnType<typeof setInterval> | null = null;
  private isPlaying = false;

  private scaleFrequencies = [146.83, 155.56, 185.0, 196.0, 220.0, 233.08, 293.66, 311.13, 370.0];

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public start(): void {
    if (this.isPlaying || typeof window === "undefined") return;

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }

    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.001, now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.18, now + 1.5);
    this.masterGain.connect(this.ctx.destination);

    this.droneOsc = this.ctx.createOscillator();
    const droneGain = this.ctx.createGain();
    this.droneOsc.type = "sine";
    this.droneOsc.frequency.setValueAtTime(73.42, now);
    droneGain.gain.setValueAtTime(0.22, now);
    this.droneOsc.connect(droneGain);
    droneGain.connect(this.masterGain);
    this.droneOsc.start(now);

    this.playPluck(293.66);
    this.intervalId = setInterval(() => {
      const note =
        this.scaleFrequencies[
          Math.floor(Math.random() * this.scaleFrequencies.length)
        ];
      this.playPluck(note);
    }, 2400);

    this.isPlaying = true;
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
    noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 2.8);

    osc.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 2.9);
  }

  public stop(): void {
    if (!this.isPlaying) return;

    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    }

    const droneToStop = this.droneOsc;
    this.droneOsc = null;
    setTimeout(() => {
      try {
        droneToStop?.stop();
        droneToStop?.disconnect();
      } catch {
      }
    }, 650);

    this.isPlaying = false;
  }
}

export const ambientAudio = new AmbientAudioEngine();
