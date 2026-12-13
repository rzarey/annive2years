const TRACK_URL = '/audio/komang-raim-laode.mp3';

type PlaybackListener = (playing: boolean) => void;

class Soundtrack {
  private audio: HTMLAudioElement | null = null;
  private playing = false;
  private listeners = new Set<PlaybackListener>();

  private setPlaying(next: boolean): void {
    if (this.playing === next) return;
    this.playing = next;
    this.listeners.forEach((listener) => listener(next));
  }

  private ensureAudio(): HTMLAudioElement {
    if (!this.audio) {
      const audio = new Audio(TRACK_URL);
      audio.loop = true;
      audio.preload = 'auto';
      audio.addEventListener('play', () => this.setPlaying(true));
      audio.addEventListener('pause', () => this.setPlaying(false));
      audio.addEventListener('ended', () => this.setPlaying(false));
      this.audio = audio;
    }
    return this.audio;
  }

  public subscribe(listener: PlaybackListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public async start(): Promise<boolean> {
    if (this.playing) return true;
    try {
      const audio = this.ensureAudio();
      await audio.play();
      this.setPlaying(true);
      return true;
    } catch {
      this.setPlaying(false);
      return false;
    }
  }

  public stop(): void {
    this.audio?.pause();
    this.setPlaying(false);
  }

  public isPlaying(): boolean {
    return this.playing;
  }
}

export const soundtrack = new Soundtrack();

let bellAudioCtx: AudioContext | null = null;

function getBellAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!bellAudioCtx) {
    bellAudioCtx = new AudioCtx();
  }
  if (bellAudioCtx.state === 'suspended') {
    void bellAudioCtx.resume();
  }
  return bellAudioCtx;
}

const BELL_PARTIALS: ReadonlyArray<{ freq: number; amp: number; decay: number }> = [
  { freq: 1760, amp: 0.42, decay: 1.65 },
  { freq: 3542, amp: 0.26, decay: 1.15 },
  { freq: 5280, amp: 0.14, decay: 0.72 },
  { freq: 7190, amp: 0.08, decay: 0.38 },
];

export function playDeskBellChime(): void {
  try {
    const ctx = getBellAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.55, now);
    masterGain.connect(ctx.destination);

    // Overtone bel kuningan realistis
    for (const partial of BELL_PARTIALS) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(partial.freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(partial.amp, now + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + partial.decay);

      osc.connect(gain);
      gain.connect(masterGain);

      osc.start(now);
      osc.stop(now + partial.decay + 0.02);
    }

    // Strike transient singkat (hentakan plunger ke kubah logam)
    const strikeOsc = ctx.createOscillator();
    const strikeGain = ctx.createGain();
    strikeOsc.type = 'triangle';
    strikeOsc.frequency.setValueAtTime(2950, now);
    strikeOsc.frequency.exponentialRampToValueAtTime(1100, now + 0.03);

    strikeGain.gain.setValueAtTime(0.28, now);
    strikeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);

    strikeOsc.connect(strikeGain);
    strikeGain.connect(masterGain);

    strikeOsc.start(now);
    strikeOsc.stop(now + 0.035);
  } catch {
    // Abaikan jika peramban membatasi Web Audio API
  }
}
