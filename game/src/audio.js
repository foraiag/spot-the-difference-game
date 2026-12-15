// Tiny WebAudio chimes — no assets, created on first user gesture.
let ctx = null;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.12) {
  const ac = ensure();
  if (!ac) return;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t = ac.currentTime + at;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export const sfx = {
  find(streak = 0) {
    const base = 660 + Math.min(streak, 6) * 60;
    tone(base, 0, 0.22);
    tone(base * 1.5, 0.07, 0.3);
  },
  miss() { tone(180, 0, 0.25, 'triangle', 0.14); },
  hint() { tone(880, 0, 0.18); tone(1174, 0.09, 0.24); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.4)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.4, 'triangle')); },
  click() { tone(520, 0, 0.08, 'triangle', 0.06); },
};
