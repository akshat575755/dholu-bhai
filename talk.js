// Understanding: English, Hindi and Hinglish. "Dholu Bhai, baraf pe kood!", "ढोलू भाई नाचो", "turn it into fire".
{
const NAME = /(^| )(dh?ol+[uo]+|dhol|dollu|dhollu|tholu|ढोल\S*|धोल\S*|डोलू|डोलु|ढोलक|दोलू|थोलू)( (bhai\w*|bhaiya|भाई\S*|भैया|bro))?(?= )/g;
const clean = raw => ' ' + raw.toLowerCase().normalize('NFD').replace(/\u093c/g, '').replace(/[०-९]/g, d => d.charCodeAt(0) - 0x966).replace(/[.,!?।"'’-]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
// Small talk: [what you say, which list he answers from, what he does]
const CHAT = [
  [/( chup| quiet | shut up |silent|चुप|खामोश)/, 'hush', 'hush'],
  [/( na+ch|dance|thumka|नाच|डांस|डान्स|ठुमका)/, 'dance', 'dance'],
  [/(joke|chutkul|hasa|चुटकुल|जोक|हसा|हंसा|हँसा)/, 'joke'],
  [/(kya kya kar|kar sakt|help|madad|commands?|क्या क्या कर|कर सकत|मदद|हेल्प)/, 'help'],
  [/(kaise ho|kaisa hai|kaise hai|kya haal|how are|haal chaal|कैसे ह|कैसा ह|क्या हाल|हाल चाल|हाउ आर)/, 'how'],
  [/(naam kya|your name|kaun ho|kaun hai tu|who are|नाम क्या|कौन ह|नाम बता)/, 'name'],
  [/(kya kar rah|what are you doing|क्या कर रह)/, 'doing'],
  [/( chai| tea |चाय)/, 'chai'],
  [/(khana|khaya|bhook|samosa|hungry|खाना|खाया|भूख|समोस)/, 'food'],
  [/(i love|love you|pyaar|pyar|cute|लव यू|प्यार|क्यूट)/, 'love', 'hop'],
  [/(pagal|bewak|bevak|gadh[ae]|ullu|mota|stupid|idiot|nalayak|पागल|बेवकूफ|गधा|गधे|उल्लू|मोटा|मोटू|नालायक|स्टुपिड|इडियट)/, 'insult', 'mad'],
  [/(thank|shukriya|dhanyav|थैंक|शुक्रिया|धन्यवाद)/, 'thanks'],
  [/(sorry|maaf|सॉरी|सारी बोल|माफ)/, 'sorry'],
  [/( bye|good night|alvida|tata |बाय|गुड नाइट|अलविदा|टाटा)/, 'bye'],
  [/( hello| hi | hey | namast| oye| suno|हेलो|हैलो|हाय|नमस्ते|ओए|ओये|सुनो)/, 'hello'],
  [/( k(?:oo|u)d|jump|hop |uchh?al|कूद|कुद|जंप|जम्प|उछल)/, 'hop', 'hop']
];
class Talk {
  constructor(world) { this.world = world; this.pet = world.pet; this.offer = null; }
  say(k, r = k) { this.pet.say(line(k), 3); return r; }

  // From the microphone: several guesses at what was said. Speaks up only if named or if it understood.
  heard(guesses) {
    const named = guesses.some(g => clean(g).search(NAME) > -1), good = guesses.find(g => this.read(g).kind !== 'huh');
    if (good) return this.tell(good);
    if (named) return this.tell(guesses[0]);
    return null;
  }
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
    const o = this.read(raw), { world, pet } = this, offer = this.offer; this.offer = null;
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
      case 'down': pet.goTo('floor'); return this.say('ok', 'down');
      case 'answer': if (o.no) return this.say('noThanks'); world.spawn(offer); this.say('ok'); return 'make';
      case 'named': return this.say('hello');
      case 'chat': {
        const [, key, act] = o.chat; this.say(key);
        if (act === 'hop') pet.hopUp(); if (act === 'dance') pet.dance(); if (act === 'mad') pet.mad = 2.4; if (act === 'hush') setTimeout(() => { pet.quietUntil = performance.now() + 60e3; }, 1500);
        return key;
      }
    }
    return this.say('huh');
  }
}
window.Talk = Talk;
}
