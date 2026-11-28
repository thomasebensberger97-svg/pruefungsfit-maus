// Klaenge und leise Hintergrundmusik, komplett im Browser erzeugt (keine Audiodateien).
// Standard: Ton aus.

export function createAudio(initiallyOn = false) {
  let ctx = null;
  let master = null;
  let on = initiallyOn;
  let musicOn = false;
  let musicTimer = 0;
  let step = 0;

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.45;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  }

  function tone(freq, dur, { type = 'sine', vol = 0.15, delay = 0, slide = 0 } = {}) {
    const t0 = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t0);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(master);
    o.start(t0);
    o.stop(t0 + dur + 0.05);
  }

  const SFX = {
    jump: () => tone(380, 0.18, { type: 'square', vol: 0.05, slide: 420 }),
    land: () => tone(140, 0.08, { type: 'triangle', vol: 0.08, slide: -60 }),
    bump: () => tone(180, 0.22, { type: 'sawtooth', vol: 0.06, slide: -100 }),
    ding: () => tone(1046, 0.35, { vol: 0.08 }),
    open: () => tone(660, 0.12, { type: 'triangle', vol: 0.08, slide: 200 }),
    correct: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.22, { type: 'triangle', vol: 0.12, delay: i * 0.08 })),
    partial: () => [523, 659, 587].forEach((f, i) => tone(f, 0.2, { type: 'triangle', vol: 0.1, delay: i * 0.09 })),
    wrong: () => [330, 262].forEach((f, i) => tone(f, 0.28, { type: 'square', vol: 0.06, delay: i * 0.16 })),
    gate: () => [392, 523, 659, 784].forEach((f, i) => tone(f, 0.5, { type: 'sine', vol: 0.1, delay: i * 0.15 })),
    fanfare: () => [523, 523, 523, 659, 784, 1046].forEach((f, i) => tone(f, i === 5 ? 0.8 : 0.16, { type: 'square', vol: 0.06, delay: [0, 0.14, 0.28, 0.42, 0.6, 0.8][i] })),
    cheese: () => [659, 784, 988, 1319].forEach((f, i) => tone(f, 0.3, { type: 'triangle', vol: 0.1, delay: i * 0.09 })),
    sad: () => [392, 370, 349, 330].forEach((f, i) => tone(f, 0.35, { type: 'triangle', vol: 0.08, delay: i * 0.3 })),
    click: () => tone(880, 0.05, { type: 'triangle', vol: 0.05 }),
  };

  // sanfte Pentatonik-Schleife
  const SCALE = [262, 294, 330, 392, 440, 523, 587];
  const PATTERN = [0, 2, 4, 2, 5, 4, 2, 1, 0, 2, 3, 2, 4, 3, 1, -1];
  function musicTick() {
    if (!musicOn || !on || !ctx) return;
    const n = PATTERN[step % PATTERN.length];
    if (n >= 0) tone(SCALE[n], 0.5, { type: 'triangle', vol: 0.025 });
    if (step % 8 === 0) tone(SCALE[step % 16 === 0 ? 0 : 3] / 2, 1.6, { type: 'sine', vol: 0.03 });
    step++;
  }

  return {
    get enabled() {
      return on;
    },
    setEnabled(v) {
      on = v;
      if (on && ensure()) {
        if (musicOn && !musicTimer) musicTimer = setInterval(musicTick, 340);
      } else if (!on) {
        clearInterval(musicTimer);
        musicTimer = 0;
      }
    },
    play(name) {
      if (!on || !ensure()) return;
      SFX[name]?.();
    },
    music(v) {
      musicOn = v;
      clearInterval(musicTimer);
      musicTimer = 0;
      if (v && on && ensure()) musicTimer = setInterval(musicTick, 340);
    },
  };
}
