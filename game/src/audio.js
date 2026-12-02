// Tiny synthesised sounds: no audio files, just the Web Audio oscillator, so the game
// stays offline and self-contained. Every effect is one short envelope; the day jingle
// is three notes. Muted until the player first interacts (browsers block audio before
// a gesture), and toggled with M.

export function createAudio() {
  let ctx = null;
  let muted = false;

  function ensure() {
    if (ctx === null) {
      try {
        const AudioContext = window.AudioContext ?? window.webkitAudioContext;
        ctx = new AudioContext();
      } catch {
        ctx = false;
      }
    }
    if (ctx && ctx.state === 'suspended') void ctx.resume();
    return ctx || null;
  }

  function tone(freq, dur, type, gain, when = 0) {
    const audio = ensure();
    if (!audio || muted) return;
    const t0 = audio.currentTime + when;
    const osc = audio.createOscillator();
    const env = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(env).connect(audio.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  return {
    unlock() {
      ensure();
    },
    toggleMute() {
      muted = !muted;
      return muted;
    },
    get muted() {
      return muted;
    },
    plant() {
      tone(220, 0.12, 'sine', 0.12);
      tone(330, 0.1, 'sine', 0.08, 0.06);
    },
    water() {
      tone(520, 0.09, 'triangle', 0.07);
      tone(660, 0.09, 'triangle', 0.06, 0.07);
      tone(780, 0.12, 'triangle', 0.05, 0.14);
    },
    harvest() {
      tone(523, 0.12, 'sine', 0.12);
      tone(659, 0.12, 'sine', 0.12, 0.08);
      tone(784, 0.2, 'sine', 0.12, 0.16);
    },
    weed() {
      tone(180, 0.1, 'square', 0.05);
    },
    buy() {
      tone(880, 0.08, 'sine', 0.1);
      tone(1174, 0.12, 'sine', 0.08, 0.06);
    },
    fail() {
      tone(140, 0.12, 'square', 0.05);
    },
    day() {
      tone(392, 0.14, 'sine', 0.1);
      tone(523, 0.14, 'sine', 0.1, 0.12);
      tone(659, 0.22, 'sine', 0.1, 0.24);
    },
    season() {
      tone(523, 0.16, 'sine', 0.1);
      tone(659, 0.16, 'sine', 0.1, 0.14);
      tone(784, 0.16, 'sine', 0.1, 0.28);
      tone(1046, 0.3, 'sine', 0.1, 0.42);
    },
  };
}
