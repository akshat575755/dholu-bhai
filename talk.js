// What the command buttons mean. It reads plain English, Hindi or Hinglish, so a new button is just new text.
{
const NAME = /(^| )(mishti|मिष्टी)(?= )/g;
const clean = raw => ' ' + raw.toLowerCase().normalize('NFD').replace(/\u093c/g, '').replace(/[०-९]/g, d => d.charCodeAt(0) - 0x966).replace(/[.,!?।"'’-]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
// Small talk: [what you say, which list he answers from, what he does]
const CHAT = [
  [/(santa|toffee|tofi|सैंटा|सांता|सेंटा|टॉफी|टाफी)/, null, 'treat'],
  [/( na+ch|dance|thumka|नाच|डांस|ठुमका)/, 'dance', 'dance'],
  [/(joke|chutkul|जोक|चुटकुल)/, 'joke'],
  [/(paheli|riddle|पहेली)/, 'riddle'],
  [/(kaise ho|kaisi ho|kya haal|how are|कैसे ह|कैसी ह|क्या हाल)/, 'how'],
  [/(naam kya|your name|kaun ho|नाम क्या|कौन ह)/, 'name'],
  [/( chai| tea |चाय)/, 'chai'],
  [/( hello| hi | hey | namast|हेलो|हाय|नमस्ते)/, 'hello'],
  [/( k(?:oo|u)d|jump|hop |uchh?al|कूद|कुद|जंप|उछल)/, 'hop', 'hop']
];
class Talk {
  constructor(world) { this.world = world; this.pet = world.pet; this.offer = null; this.queue = []; this.taps = []; this.clock = 0; this.pet.companions.push(this); }

  // Every button press comes here. She finishes what she is doing, then does this.
  ask(text) { this.tapped(); if (this.queue[this.queue.length - 1] !== text) this.queue.push(text); this.queue = this.queue.slice(-2); }
  // Too many presses while she is busy: "Thoda sabar karo yaar!"
  tapped() { this.taps = this.taps.filter(t => this.clock - t < 5); this.taps.push(this.clock); if (this.taps.length >= 3 && this.clock > (this.calm || 0)) { this.impatient = true; this.taps = []; this.calm = this.clock + 9; } }
  step(dt) {
    this.clock += dt; const { pet, world } = this; if (Voice.busy || pet.later) return;
    if (this.impatient && ['sit', 'idle', 'walk', 'seek', 'eat'].includes(pet.state)) { this.impatient = false; return pet.say(line('patience'), 3); }
    if (!this.queue.length || (!pet.treat && (pet.wish.length || pet.tire >= 3 || !['sit', 'idle'].includes(pet.state))) || pet.state === 'plead') return;
    const ice = world.steps.find(q => q.id === pet.on); if (ice && ice.said < 1) return;
    this.tell(this.queue.shift());
  }
  render() {}
  say(k, r = k) { this.pet.say(line(k), 3); return r; }

  read(raw) {
    const all = clean(raw), t = all.replace(NAME, ' ').replace(/\s+/g, ' '), named = t !== all;
    const last = (...rs) => Math.max(...rs.map(r => { let m, i = -1; const g = new RegExp(r, 'g'); while (m = g.exec(t)) i = m.index; return i; }));
    const fire = last(' (aag|aags|aagh|fire|flame)(?= )', 'आग(?!े|ा)|फायर'), ice = last(' (ice|baraf|barf|baraff|barph|snow\\w*)(?= )', 'बर्फ|बरफ|बर्प|आइस|स्नो');
    const words = ['first|one|pehl\\w+|pahl\\w+|ek|पहल\\S+|वन|एक', 'second|two|dusr\\w+|doosr\\w+|do|दूसर\\S+|दुसर\\S+|टू|दो', 'third|three|tisr\\w+|teesr\\w+|teen|तीसर\\S+|थ्री|तीन', 'fourth|four|chauth\\w+|chaar|char|चौथ\\S+|फोर|चार', 'fifth|five|paanchv\\w+|paanch|panch|पांच\\S*|पाँच\\S*|फाइव'];
    const after = '(?:step|stair|number|no|seedhi|sidhi|स्टेप|नंबर|नम्बर|सीढी)', digit = t.match(/ ([1-5])(?:st|nd|rd|th)? /); let num = digit ? +digit[1] : 0;
    // "do" and "ek" also mean other things, so they count only right after "step"
    if (!num) num = words.findIndex(w => new RegExp(`${after} (?:${w}) `).test(t) || (t.match(/ (first|second|third|fourth|fifth|pehl[aei]\w*|dusr\w+|doosr\w+|teesr\w+|पहली|पहला|दूसर\S+|तीसर\S+) /) && new RegExp(` (?:${w}) `).test(t.match(/ (first|second|third|fourth|fifth|pehl[aei]\w*|dusr\w+|doosr\w+|teesr\w+|पहली|पहला|दूसर\S+|तीसर\S+) /)[0]))) + 1;
    const o = { t, named, num, el: fire > ice ? 'fire' : ice > -1 ? 'ice' : null, both: fire > -1 && ice > -1 };
    o.make = /( bana| make | create | add | turn | change| convert| badal| kar do |बना|बदल|कर दो)/.test(t); o.ref = /( isko | ise | iska | usko | this | it | jagah | into | ko |इसको|इसे|उसको|जगह| को )/.test(t);
    o.yes = /^ (haan|han|ha|yes|yeah|ok|okay|sure|please|bana do|bana de|bilkul|हाँ|हां|हा|यस|ओके|बना दो|बना दे|बिल्कुल|जी)( |$)/.test(t); o.no = /^ (nahi|nahin|no|na|mat|rehne do|नहीं|नही|नो|ना|मत|रहने दो)( |$)/.test(t);
    o.chat = CHAT.find(c => c[0].test(t));
    o.kind = /( clear | saaf | hatao | hata | remove | delete |साफ|हटा)/.test(t) ? 'clear' : /( tod| break | smash | crack |तोड)/.test(t) ? 'break' : o.make && o.el ? 'make' : num || o.el ? 'go'
      : /( neeche | niche | down | floor | ground |नीचे)/.test(t) ? 'down' : this.offer && (o.yes || o.no) ? 'answer' : o.chat ? 'chat' : named && t.trim() === '' ? 'named' : 'huh';
    return o;
  }
  // Works out what was meant and does it. Returns a word for what happened.
  tell(raw) {
    const o = this.read(raw), { world, pet } = this;
    if (pet.treat && !['chat', 'clear'].includes(o.kind) || pet.treat && ['dance', 'hop', 'treat'].includes(o.chat?.[2])) {   // toffee first; new steps wait for her
      this.queue = []; return this.say('busy');
    }
    const offer = this.offer; this.offer = null;
    const of = k => world.steps.find(s => s.id === pet.on && s.kind === k) || world.steps.filter(s => s.kind === k).pop(), byNum = world.steps.find(s => s.num === o.num);
    const go = s => { if (s.id !== pet.on) { pet.say(line(s.kind === 'ice' ? 'goIce' : 'goFire'), 2.2); pet.goTo(s.id); } else pet.hopUp(); return 'go'; };
    switch (o.kind) {
      case 'clear': for (const s of [...world.steps]) if (!o.num || s === byNum) s.gone(); return this.say('ok', 'clear');
      case 'break': { const s = byNum || of('ice') || of('fire'); if (!s) return this.say('none'); s.smash(); return 'break'; }
      case 'make': {
        if (o.num && !byNum && world.steps.length && o.ref) return this.say('none');
        const target = byNum || ((o.ref || o.both) && of(o.el === 'ice' ? 'fire' : 'ice')) || null;
        if (target) { world.swap(target, o.el); return 'swap'; }
        world.spawn(o.el); this.say('ok'); return 'make';
      }
      case 'go': {
        if (o.num) return byNum ? go(byNum) : this.say('none');
        const s = of(o.el); if (s) return go(s);
        this.offer = o.el; return this.say(o.el === 'ice' ? 'noIce' : 'noFire');         // "haan, bana do" is understood next
      }
      case 'down': pet.goTo('floor'); return this.say(pet.state === 'jump' ? 'ok' : 'here', 'down');
      case 'answer': if (o.no) return this.say('ok'); world.spawn(offer); this.say('ok'); return 'make';
      case 'named': return this.say('hello');
      case 'chat': {
        const [, key, act] = o.chat; if (act === 'treat') { pet.startTreat('toSanta'); return 'treat'; } this.say(key);
        if (act === 'hop') pet.hopUp(); if (act === 'dance') pet.dance();
        return key;
      }
    }
    return this.say('huh');
  }
}
window.Talk = Talk;
}
