// Their voices, using the speech built into the browser. Nothing is recorded or sent.
// Only one line is spoken at a time. Whoever wants to talk checks Voice.busy first, so no line is ever cut off.
{
const synth = window.speechSynthesis; let cur = null, ready = false;
const Voice = window.Voice = {
  on: true, who: null, left: 0,                         // left: seconds until the floor is free
  get busy() { return this.left > 0; },
  tick(dt) { if (this.left > 0 && (this.left -= dt) <= 0) { this.left = 0; cur = null; } },
  best() {                                              // a Hindi voice, a woman's if there is one
    const hi = synth.getVoices().filter(x => /^hi/i.test(x.lang)), male = /rishi|hemant|madhur|male(?!.*fe)|aarav|kabir|-hi[cd]-/i;
    return hi.find(x => /lekha|swara|kalpana|kiran|ananya|female|google/i.test(x.name) && !/hemant/i.test(x.name)) || hi.find(x => !male.test(x.name)) || hi[0] || null;
  },
  speak(text, who = 'girl') {
    const read = .7 + text.length * .062; this.who = who; this.left = read;      // time to read the bubble when there is no sound
    if (!this.on || !synth || !ready) return;
    try {
      const hi = this.best(), any = synth.getVoices().length, hindi = SPOKEN[text], u = new SpeechSynthesisUtterance(hindi && (hi || !any) ? hindi : text), t0 = performance.now();
      u.lang = hi || !any ? 'hi-IN' : 'en-IN'; if (hi) u.voice = hi; u.pitch = who === 'santa' ? .35 : 1.8; u.rate = who === 'santa' ? .88 : 1.1;
      synth.cancel(); cur = u; this.left = 3 + text.length * .13;                // upper limit: some phones never report the end
      u.onend = () => { if (cur === u) this.left = .3; };                       // a small breath before the next line
      u.onerror = () => { if (cur === u) this.left = Math.max(.1, read - (performance.now() - t0) / 1000); };
      setTimeout(() => cur === u && synth.speak(u), 40);
    } catch {}
  },
  hush() { cur = null; synth?.cancel(); this.left = Math.min(this.left, .3); }
};
synth?.getVoices();
// Phones let a page talk only after the first tap.
if (synth) addEventListener('pointerup', () => { ready = true; const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); }, { once: true, capture: true }); else ready = true;
if (navigator.userAgent.includes('Electron')) ready = true;
}
