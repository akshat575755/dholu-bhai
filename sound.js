// All sounds are made in code; there are no audio files.
{
let ac, out, noiseBuf, on = true;
const ready = () => {
  if (!ac) {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return false;
    ac = new C(); out = ac.createDynamicsCompressor(); const v = ac.createGain(); v.gain.value = .8; out.connect(v).connect(ac.destination);
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ac.state !== 'running') ac.resume().catch(() => {});
  return on;
};
const env = (t, a, len, peak) => { const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + len); g.connect(out); return g; };
const noise = (t, len, type, f, f2, peak, q = 1, a = .002) => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(); s.buffer = noiseBuf; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); b.frequency.exponentialRampToValueAtTime(f2, t + len); s.connect(b).connect(env(t, a, len, peak)); s.start(t, Math.random()); s.stop(t + len); };
const tone = (t, len, f, f2, peak, type = 'sine', a = .002) => { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f2, t + len); o.connect(env(t, a, len, peak)); o.start(t); o.stop(t + len); };
const r = (a, b) => a + Math.random() * (b - a);
const S = {
  // a sharp snap, then a few smaller ticks running away
  crack(t, big) { noise(t, .05, 'bandpass', 2600, 1200, big ? 1 : .7, 1.5); tone(t, .06, 900, 180, .5, 'triangle'); let k = t; for (let i = 0; i < (big ? 9 : 5); i++) { k += r(.015, .07); noise(k, r(.012, .03), 'bandpass', r(2500, 6500), 2000, r(.2, .6), 4); } },
  // glassy burst with falling pieces
  shatter(t) { noise(t, .28, 'highpass', 1500, 4500, .6); noise(t, .12, 'bandpass', 900, 300, .5); tone(t, .12, 300, 70, .7, 'triangle'); for (let i = 0; i < 26; i++) { const k = t + .02 + Math.pow(Math.random(), 1.6) * .8, f = r(2200, 7500); tone(k, r(.05, .22), f, f * .97, r(.05, .2)); } },
  freeze(t) { noise(t, .5, 'highpass', 3000, 9000, .16, 1, .2); [1570, 2093, 2637, 3136].forEach((f, i) => tone(t + i * .06, .5, f, f, .12)); },
  whoosh(t) { noise(t, .6, 'bandpass', 250, 1400, 2.2, .8, .15); noise(t + .1, .6, 'lowpass', 500, 120, 1.5, 1, .1); },
  sizzle(t) { noise(t, 1.1, 'highpass', 5200, 3000, .5, 1, .01); for (let i = 0; i < 14; i++) noise(t + r(0, .9), .02, 'bandpass', r(1500, 5000), 1200, r(.2, .5), 3); tone(t, .18, 420, 880, .16, 'square', .01); },
  jingle(t) { for (let i = 0; i < 6; i++) { const k = t + i * .075, f = [2093, 2637, 3136, 2637, 3136, 4186][i]; tone(k, .22, f, f, .16); noise(k, .05, 'highpass', 7000, 8000, .12); } },
  munch(t) { for (let i = 0; i < 4; i++) noise(t + i * .24, .07, 'bandpass', r(900, 1500), 500, .5, 1.5); },
  thud(t) { tone(t, .16, 150, 45, .9); noise(t, .06, 'lowpass', 700, 200, .5); }
};
window.Sound = { play(n, x) { try { if (ready() && S[n]) S[n](ac.currentTime + .01, x); } catch {} }, get on() { return on; }, set on(v) { on = v; }, S,
  async renderTo(n, x) { const keep = [ac, out, noiseBuf]; ac = new OfflineAudioContext(1, 66150, 44100); out = ac.createGain(); out.connect(ac.destination); noiseBuf = ac.createBuffer(1, 88200, 44100); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; S[n](.01, x); const b = await ac.startRendering(); [ac, out, noiseBuf] = keep; return b.getChannelData(0); } };
// Browsers only allow sound after a tap or key press.
for (const e of ['pointerup', 'touchend', 'keydown']) addEventListener(e, () => ready(), { capture: true, passive: true });
}
