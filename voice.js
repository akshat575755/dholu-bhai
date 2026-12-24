// Their voices, using the speech built into the browser. Nothing is recorded or sent.
{
const synth = window.speechSynthesis; let cur = null, timer = 0;
const Voice = window.Voice = {
  on: true, speaking: false, who: null, onChange: null,
  best() {                                              // a Hindi voice, a woman's if there is one
    const hi = synth.getVoices().filter(x => /^hi/i.test(x.lang)), male = /rishi|hemant|madhur|male(?!.*fe)|aarav|kabir|-hi[cd]-/i;
    return hi.find(x => /lekha|swara|kalpana|kiran|ananya|female|google/i.test(x.name) && !/hemant/i.test(x.name)) || hi.find(x => !male.test(x.name)) || hi[0] || null;
  },
  done(u) { if (u && u !== cur) return; clearTimeout(timer); cur = null; if (this.speaking) { this.speaking = false; this.onChange?.(); } },
  speak(text, soft, who) {                                   // soft lines never interrupt
    if (!this.on || !synth || !text || (soft && this.speaking)) return;
    try {
      const hi = this.best(), any = synth.getVoices().length, hindi = SPOKEN[text], u = new SpeechSynthesisUtterance(hindi && (hi || !any) ? hindi : text);
      u.lang = hi || !any ? 'hi-IN' : 'en-IN'; if (hi) u.voice = hi; u.pitch = who === 'santa' ? .35 : 1.8; u.rate = who === 'santa' ? .88 : 1.1;
      synth.cancel(); cur = u; this.who = who || 'girl'; u.onend = u.onerror = () => this.done(u);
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

}
