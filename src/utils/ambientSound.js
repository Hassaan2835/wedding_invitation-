// Self-contained Web Audio API ambient royal chime & gentle tanpura-like drone
// Zero external MP3 dependencies — works reliably offline and on any host.

class RoyalAmbientAudio {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.intervalId = null;
    this.oscillators = [];
    this.step = 0;
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);
  }

  playBellNote(freq, duration = 3.2, volume = 0.08) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const subOsc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    // Warm plucked santoor/harp timbre
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + duration);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(volume, now + 0.06);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.25, now);

    osc.connect(filter);
    subOsc.connect(subGain);
    subGain.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    subOsc.start(now);
    osc.stop(now + duration + 0.05);
    subOsc.stop(now + duration + 0.05);
  }

  playWaxSealChime() {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.masterGain.gain.setTargetAtTime(0.6, this.ctx.currentTime, 0.1);
    // Warm Yaman-inspired pentatonic flourish: Sa Ga Pa Ni Sa'
    const flourish = [261.63, 329.63, 392.0, 493.88, 523.25];
    flourish.forEach((f, idx) => {
      setTimeout(() => {
        this.playBellNote(f, 2.8, 0.09);
      }, idx * 140);
    });
  }

  start() {
    this.init();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    if (this.isPlaying) return true;

    this.isPlaying = true;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.55, now + 1.4);

    // Soft warm drone pad (C3 & G3)
    const droneFreqs = [130.81, 196.0];
    this.oscillators = droneFreqs.map((f, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(340, now);
      gain.gain.setValueAtTime(i === 0 ? 0.045 : 0.025, now);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      return { osc, gain };
    });

    // Gentle Raag Yaman / Royal harp arpeggio motif
    const melody = [
      261.63, 329.63, 392.0, 493.88,
      440.0, 392.0, 329.63, 293.66,
      261.63, 392.0, 523.25, 493.88,
      392.0, 329.63, 293.66, 261.63,
    ];

    this.playBellNote(melody[this.step % melody.length], 3.4, 0.065);
    this.step += 1;

    this.intervalId = setInterval(() => {
      if (!this.isPlaying) return;
      const note = melody[this.step % melody.length];
      this.playBellNote(note, 3.6, 0.06);
      this.step += 1;
    }, 1500);

    return true;
  }

  stop() {
    if (!this.ctx || !this.isPlaying) return;
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.8);

    const oscs = [...this.oscillators];
    this.oscillators = [];
    setTimeout(() => {
      oscs.forEach(({ osc }) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // already stopped
        }
      });
    }, 900);
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }
}

export const royalAudio = new RoyalAmbientAudio();
