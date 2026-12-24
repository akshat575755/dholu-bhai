// Dholu's mouth and ears, using the browser's own speech features.
{
const synth = window.speechSynthesis; let cur = null, timer = 0;
const Voice = window.Voice = {
  on: true, speaking: false, onChange: null,
  best() { const v = synth.getVoices(), hi = v.filter(x => /^hi/i.test(x.lang)); return hi.find(x => /google|premium|enhanced|natural/i.test(x.name)) || hi[0] || null; },
  done(u) { if (u && u !== cur) return; clearTimeout(timer); cur = null; if (this.speaking) { this.speaking = false; this.onChange?.(); } },
  speak(text, soft) {                                   // soft lines never interrupt
    if (!this.on || !synth || !text || (soft && this.speaking)) return;
    try {
      const hi = this.best(), any = synth.getVoices().length, hindi = SPOKEN[text], u = new SpeechSynthesisUtterance(hindi && (hi || !any) ? hindi : text);
      u.lang = hi || !any ? 'hi-IN' : 'en-IN'; if (hi) u.voice = hi; u.pitch = 1.5; u.rate = 1.12;
      synth.cancel(); cur = u; u.onend = u.onerror = () => this.done(u);
      clearTimeout(timer); timer = setTimeout(() => this.done(u), 2500 + text.length * 110);   // some phones never report the end
      if (!this.speaking) { this.speaking = true; this.onChange?.(); }
      setTimeout(() => cur === u && synth.speak(u), 40);
    } catch { this.done(); }
  },
  hush() { synth?.cancel(); this.done(); }
};
synth?.getVoices();
// Phones let a page talk only after the first tap.
if (synth) addEventListener('pointerup', () => { if (!Voice.speaking) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); } }, { once: true, capture: true });

// Hands-free listening: tap once, then just talk. Pauses while he speaks, so he doesn't hear himself.
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
window.Ear = class {
  constructor(on) { this.on = on; this.live = false; this.rec = null; Voice.onChange = () => { if (!this.live) return; if (Voice.speaking) this.rec?.abort(); else this.again(200); }; }
  static get able() { return !!SR && !window.claude && self === top && !navigator.userAgent.includes('Electron'); }
  start() { this.live = true; this.fails = 0; Voice.hush(); this.listen(); this.on.state?.(true); }
  stop(why) { this.live = false; clearTimeout(this.t); this.rec?.abort(); this.on.state?.(false, why); }
  again(ms) { clearTimeout(this.t); this.t = setTimeout(() => this.listen(), ms); }
  listen() {
    if (!this.live || this.rec || Voice.speaking) return;
    const r = this.rec = new SR(); r.lang = 'hi-IN'; r.interimResults = true; r.maxAlternatives = 4; let heard = false;
    r.onresult = e => { const q = e.results[e.results.length - 1]; this.on.partial?.(q[0].transcript); if (q.isFinal && !heard) { heard = true; this.fails = 0; this.on.heard([...q].map(a => a.transcript)); } };
    r.onerror = e => { if (['not-allowed', 'service-not-allowed', 'audio-capture', 'language-not-supported'].includes(e.error)) this.stop(e.error); else if (e.error === 'network' && ++this.fails > 3) this.stop('network'); };
    r.onend = () => { this.rec = null; if (this.live) this.again(250); };
    try { r.start(); } catch { this.rec = null; this.stop('tap'); }
  }
};
}
