// Mishti: a 3D desktop pet. Needs THREE and line() as globals; Sound is optional.
// Positions are CSS pixels, y down; (x,y) is the point between his feet.
{
const pick = a => a[Math.random() * a.length | 0], rnd = (a, b) => a + Math.random() * (b - a);
const G = 1900;

class Pet {
  constructor({ parent, size = 130, floor }) {
    this.size = size; this.floorY = floor; this.platforms = []; this.extra = []; this.wish = []; this.look = null;
    const el = (css, cls) => { const d = document.createElement('div'); d.style.cssText = css; if (cls) d.className = cls; parent.append(d); return d; };
    this.canvas = document.createElement('canvas'); this.canvas.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;z-index:50'; parent.append(this.canvas);
    this.hit = el('position:absolute;left:0;top:0;z-index:51;cursor:grab;touch-action:none;pointer-events:auto');
    this.bubble = el('position:absolute;left:0;top:0;z-index:52;pointer-events:none', 'bubble'); this.bubble.setAttribute('role', 'status');
    const r = this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, alpha: true, antialias: true });
    r.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.scene = new THREE.Scene();
    this.cam = new THREE.OrthographicCamera(-3, 3, 4.5, -1.5, -20, 20); this.cam.rotation.x = -.13;
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0xffd9c0, 1.5));
    const sun = new THREE.DirectionalLight(0xffffff, 2.1); sun.position.set(2, 4, 5); this.scene.add(sun);
    Object.assign(this, Models.girl()); this.scene.add(this.J.root, this.stool, this.cup, this.candy); this.companions = []; this.tire = 0; this.treat = null;
    this.setSize(size);
    this.pose = {}; this.yaw = 0; this.roll = 0; this.lift = 0; this.squash = 1;
    this.vx = this.vy = 0; this.on = null; this.props = 'use'; this.pokes = 0; this.t = 0; this.sayT = 0; this.blinkT = 2; this.sip = 0;
    this.x = parent.clientWidth / 2; this.y = floor; this.set('sit');
    this.bindDrag(); this.last = performance.now();
    const loop = n => { this.raf = requestAnimationFrame(loop); const dt = Math.min(.04, (n - this.last) / 1000); this.last = n; this.step(dt); this.render(); };
    this.raf = requestAnimationFrame(loop);
  }
  setSize(s) {
    this.size = s; this.S = s / 2; const c = s * 3;
    this.renderer.setSize(c, c); this.hit.style.width = s * .62 + 'px'; this.hit.style.height = s + 'px';
  }
  set(state) { this.state = state; this.t = 0; this.dur = { sit: rnd(16, 30), idle: rnd(1.2, 2.5), splat: .9, angry: 2.8, burn: .85, dance: 5, plead: 2.6, eat: 2.1 }[state]; }
  // She always finishes a line before the next. soft: skip it if someone is talking. Otherwise it waits its turn.
  say(text, secs = 2.6, soft) {
    if (Voice.busy) { if (!soft) this.later = { text, secs, ttl: 7 }; return; }
    this.later = null; this.bubble.textContent = text; Voice.speak(text); this.sayT = Math.max(secs, Voice.left);
  }
  hopUp() { this.hop = .25; this.hops = 2; }
  dance() {                                             // puts the stool and chai down first
    if (!['sit', 'idle', 'walk'].includes(this.state)) return;
    if (this.props !== 'free') { const o = d => ({ x: this.x + d, y: this.y, vx: 0, vy: 0, r: 0, vr: 0 }); this.props = 'free'; this.free = { stool: o(-this.size * .42), cup: o(this.size * .4) }; }
    this.set('dance');
  }

  // Call whenever the windows change. list: [{id, x, y, w}] = top edges, in px.
  setPlatforms(list, now = performance.now()) {
    const dt = Math.max(.008, (now - (this.platT || now - 16)) / 1000); this.platT = now; list = [...list, ...this.extra];
    const old = this.on && this.platforms.find(p => p.id === this.on);
    this.platforms = list;
    if (!old || this.state === 'fall' || this.state === 'drag' || this.state === 'jump') return;
    const p = list.find(q => q.id === this.on);
    if (!p) return this.drop();
    const dx = p.x - old.x, dy = p.y - old.y;
    if (Math.hypot(dx, dy) / dt > 1300 && Math.hypot(dx, dy) > 14) return this.drop(-dx * .8);   // yanked away
    this.x += dx; this.y = p.y;                                                                // carried along
    if (p.y < this.size * .8 || this.x < p.x - 4 || this.x > p.x + p.w + 4) this.drop();
  }
  // Steps we made ourselves (ice, fire). He heads for new ones first.
  addPlatform(p) { this.extra.push(p); this.platforms = [...this.platforms, p]; this.wish.push(p.id); }
  removePlatform(id) {
    this.extra = this.extra.filter(p => p.id !== id); this.platforms = this.platforms.filter(p => p.id !== id); this.wish = this.wish.filter(i => i !== id);
    if (this.on === id && !['fall', 'drag', 'jump'].includes(this.state)) this.drop();
  }
  setKind(id, kind) { for (const p of this.extra) if (p.id === id) p.kind = kind; }
  // The step under him broke: fall onto a lower fire step if there is one, else a real window, else the floor.
  dropFrom(id) {
    this.tire++;
    const y = this.y, x = this.x, line = this.fallLine; this.removePlatform(id);
    const p = this.below(y, true), h = p ? p.y - y : 0;
    if (p) { this.fallTo = p.id; const t = (90 + Math.sqrt(8100 + 2 * G * h)) / G; this.vx = Math.max(-650, Math.min(650, (this.nearX(p, x) - x) / t)); }
    this.fallLine = line; this.fromY = -1e9;
  }
  nearX(p, x) { const m = Math.min(30, p.w / 3), pad = this.size * .3, W = this.canvas.parentElement.clientWidth; return Math.max(pad, Math.min(W - pad, Math.max(p.x + m, Math.min(p.x + p.w - m, x)))); }
  below(y, fire) {
    const near = l => l.filter(p => p.y > y + 30 && p.w > 60).sort((a, b) => Math.abs(this.nearX(a, this.x) - this.x) - Math.abs(this.nearX(b, this.x) - this.x))[0];
    return (fire && near(this.extra.filter(p => p.kind === 'fire'))) || near(this.platforms.filter(p => !this.extra.includes(p)));
  }
  // Fire under his feet: hop about, then jump to the next step that is waiting, or down.
  burn(text) { this.tire++; this.fallLine = null; this.wish = this.wish.filter(i => i !== this.on); this.soot = 1; this.set('burn'); this.say(text, 2.6); }
  escape() {
    const next = this.wish.map(i => this.platforms.find(p => p.id === i)).find(p => p && p.id !== this.on);
    const p = next || this.below(this.y); if (next) this.wish = this.wish.filter(i => i !== next.id);
    if (this.props === 'use') this.props = 'carry';
    this.goal = p ? p.id : 'floor'; this.tx = this.nearX(p || { x: 0, w: 1e5 }, this.x + rnd(-1, 1) * this.size * .8); this.hot = true; this.leap();
  }
  // Told to go somewhere: do it now if he is free, else as soon as he is.
  goTo(id) {
    const free = ['sit', 'idle', 'walk'].includes(this.state);
    if (id === 'floor') { if (free && this.on) { this.wish = []; this.goal = 'floor'; this.tx = this.x; if (this.props === 'use') this.props = 'carry'; this.leap(); } return; }
    this.wish = [id, ...this.wish.filter(i => i !== id)]; this.go = true;   // step() sends her off once she has finished talking
  }
  drop(vx = 0) {
    if (this.props === 'use' || this.props === 'carry') {
      const d = Math.sign(Math.random() - .5) || 1;
      this.props = 'free';
      this.free = { stool: { x: this.x - d * 12, y: this.y, vx: -d * 70, vy: -170, r: 0, vr: -d * 4 }, cup: { x: this.x + d * 20, y: this.y - this.size * .4, vx: d * 80, vy: -330, r: 0, vr: d * 9 } };
    }
    this.fallTo = null; this.on = null; this.vx = Math.max(-200, Math.min(200, vx)); this.vy = -90; this.fromY = this.y; this.set('fall');
  }
  floorAt() { return this.on ? (this.platforms.find(p => p.id === this.on)?.y ?? this.floorY) : this.floorY; }
  choose() {
    const W = this.canvas.parentElement.clientWidth, pad = this.size * .3;
    const ok = this.platforms.filter(p => p.w > this.size * .7 && p.y > this.size * 1.25 && p.y < this.floorY - 20 && p.x + p.w > pad * 2 && p.x < W - pad * 2 && p.id !== this.on && (p.kind !== 'fire' || this.wish.includes(p.id)));
    this.wish = this.wish.filter(i => i !== this.on && ok.some(q => q.id === i));
    const p = ok.find(q => q.id === this.wish[0]) || (ok.length ? pick(ok) : null); this.wish.shift();
    this.goal = p ? p.id : 'floor';
    const cx = x => Math.max(pad, Math.min(W - pad, x));
    this.tx = p ? cx(p.x + p.w * rnd(.25, .75)) : cx(this.x + rnd(-1, 1) * W * .3);
    this.set('walk');
  }
  bindDrag() {
    const h = this.hit; let d = null;
    const rect = () => this.canvas.parentElement.getBoundingClientRect();
    h.addEventListener('pointerdown', e => { d = { x: e.clientX, y: e.clientY, moved: false, t: performance.now() }; h.setPointerCapture(e.pointerId); e.preventDefault(); });
    h.addEventListener('pointermove', e => {
      if (!d) return;
      if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 7) { d.moved = true; this.fallTo = null; if (this.props !== 'free') this.drop(); this.set('drag'); this.say(line('lift'), 1.6, true); h.style.cursor = 'grabbing'; }
      if (d.moved) { const r = rect(); this.held = { x: e.clientX - r.left, y: e.clientY - r.top + this.size * .85 }; }
    });
    this.cancelHold = () => { const m = d?.moved; d = null; this.held = null; if (m) { this.on = null; this.fromY = this.y; this.vx = this.vy = 0; this.set('fall'); } };
    const up = () => {
      if (!d) return; h.style.cursor = 'grab';
      if (d.moved) { this.on = null; this.fromY = this.y; this.vx = Math.max(-700, Math.min(700, this.vx)); this.vy = Math.max(-900, Math.min(600, this.vy)); this.set('fall'); } else this.poke();
      d = null; this.held = null;
    };
    h.addEventListener('pointerup', up); h.addEventListener('pointercancel', up);
  }
  poke() {
    if (this.treat) return this.say(line('busy'), 2, true);
    if (!['sit', 'idle', 'walk'].includes(this.state)) return;
    const n = performance.now(); this.pokes = n - (this.pokeT || 0) < 2500 ? this.pokes + 1 : 1; this.pokeT = n; this.hop = .25;
    if (this.pokes >= 4) { this.pokes = 0; this.say(line('patience'), 2.6, true); } else this.say(line('poke'), 2, true);
  }

  // Toffee break: down to the ground, over to Santa, three toffees, then ready to play again.
  startTreat(key = 'tired') {
    if (this.treat || !this.santa) return; this.tire = 0; this.treat = { ate: 0, t: 0 }; this.wish = this.wish.filter(i => this.extra.some(p => p.id === i)); this.say(line(key), 3.5);
    if (['sit', 'idle', 'walk', 'dance'].includes(this.state)) { this.props = 'none'; this.set('plead'); if (key !== 'tired') this.t = 1.6; }
  }
  seek(dt) {
    const T = this.treat, S = this.santa; this.moving = false; if (!S || T.t > 40) return this.endTreat();
    const c = S.nearest(this.x), side = Math.sign(this.x - S.x) || 1, W = this.canvas.parentElement.clientWidth, pad = this.size * .3;
    let to = c ? c.x : S.x + side * this.size * .72; if (to < pad || to > W - pad) to = c ? Math.max(pad, Math.min(W - pad, to)) : S.x - side * this.size * .72;
    const d = to - this.x, v = 125 * this.size / 130;
    if (Math.abs(d) > 5) { this.moving = true; this.dir = Math.sign(d); this.x += this.dir * Math.min(v * dt, Math.abs(d)); }
    else if (c) { S.eat(c); this.set('eat'); this.say(line('eat'), 1.9, true); window.Sound?.play('munch'); }
    else { this.dir = Math.sign(S.x - this.x); if (!T.asked) { T.asked = true; this.say(line('ask'), 1.8); } if (this.t > 1 && !Voice.busy) S.give(); }
  }
  endTreat() { this.treat = null; this.tire = 0; this.props = 'carry'; this.set('idle'); this.dur = 2.4; this.t = 0; this.say(line('ready'), 3); }

  step(dt) {
    Voice.tick(dt); const talking = Voice.busy, mine = talking && Voice.who === 'girl'; if (mine) this.sayT = Math.max(this.sayT, .25);
    if (this.later) { this.later.ttl -= dt; if (!talking) this.say(this.later.text, this.later.secs); else if (this.later.ttl <= 0) this.later = null; }
    for (const c of this.companions) c.step(dt);
    this.t += dt; if (this.treat) this.treat.t += dt; const W = this.canvas.parentElement.clientWidth, pad = this.size * .3, s = this.state;
    this.sayT -= dt; this.mad = Math.max(0, (this.mad || 0) - dt); this.hop = Math.max(0, (this.hop || 0) - dt); if (!this.hop && this.hops > 0) { this.hops--; this.hop = .25; }
    if (this.floorY && !this.on && ['sit', 'idle', 'walk', 'angry', 'splat', 'dance', 'plead', 'seek', 'eat'].includes(s)) this.y = this.floorY;
    this.soot = Math.max(0, (this.soot || 0) - dt / 3.5); if (this.soot > .25 && Math.random() < dt * 14) this.onSmoke?.(this.x + rnd(-14, 14), this.y - this.size * rnd(.05, .4));
    this.scare = Math.max(0, (this.scare || 0) - dt);
    const onStep = this.extra.some(p => p.id === this.on);
    if (this.treat && ['sit', 'idle', 'walk'].includes(s)) { this.props = 'none'; if (this.on) { this.goal = 'floor'; this.tx = this.x; this.leap(); } else this.set('seek'); return this.animate(dt); }
    if (this.tire >= 3 && this.santa && !onStep && ['sit', 'idle'].includes(s)) { if (this.t > 1.2 && !Voice.busy && !this.later) this.startTreat(); this.onStep?.(dt); return this.animate(dt); }   // tired: no new steps until the break
    if (this.wish.length && !Voice.busy && ['sit', 'idle', 'walk'].includes(s) && (this.go || !this.extra.some(p => p.id === this.on || (s === 'walk' && p.id === this.goal)))) { this.go = false; if (this.props === 'use') this.props = 'carry'; this.choose(); return this.animate(dt); }
    if (s === 'sit') {
      this.x = Math.max(pad, Math.min(W - pad, this.x));
      if (this.t % 7 < dt) this.sip = 1.7;
      if (this.t % 11 < dt && this.sayT < 0 && Math.random() < .5) this.say(line('chat'), 2.6, true);
      if (this.t > this.dur && !Voice.busy) { this.props = 'carry'; this.choose(); }
    } else if (s === 'idle') { if (this.t > this.dur && !Voice.busy) this.choose(); }
    else if (s === 'walk') {
      if (this.props === 'free') { this.tx2 = this.free.stool.x; } else this.tx2 = this.tx;
      const v = 95 * this.size / 130, d = this.tx2 - this.x;
      const p = this.on && this.platforms.find(q => q.id === this.on), wait = Voice.busy && this.goal !== (this.on || 'floor'); this.hold = false;
      if (Math.abs(d) > 4) { this.dir = Math.sign(d); this.x += this.dir * Math.min(v * dt, Math.abs(d)); }
      else if (this.props === 'free') { this.props = 'carry'; }
      else if (wait) this.hold = true; else this.arrive();
      if (p && this.state === 'walk' && (this.x < p.x + 6 || this.x > p.x + p.w - 6)) { if (wait) { this.hold = true; this.x = Math.max(p.x + 6, Math.min(p.x + p.w - 6, this.x)); } else this.leap(); }   // finish talking, then jump
    } else if (s === 'jump') {
      const k = Math.min(1, this.t / this.jd), g = this.goal === 'floor' ? { y: this.floorY } : this.platforms.find(p => p.id === this.goal);
      if (!g) return this.drop();
      this.x = this.j.x + (this.tx - this.j.x) * k; this.y = this.j.y + (g.y - this.j.y) * k - Math.sin(k * Math.PI) * (this.size * .5 + Math.abs(g.y - this.j.y) * .12);
      if (k === 1) { this.on = this.goal === 'floor' ? null : this.goal; this.y = g.y; this.squash = .82; if (this.hot && g.kind !== 'fire') { this.hot = false; if (!g.kind && !this.treat) this.say(line('cooled'), 3); } if (this.props === 'free' || this.props === 'none') this.set('idle'); else this.sitDown(); }
    } else if (s === 'drag' && this.held) {
      const nx = this.held.x, ny = Math.min(this.held.y, this.floorY), k = 1 - Math.exp(-dt * 60 / 3);
      this.vx += ((nx - this.x) * k / dt - this.vx) * .4; this.vy += ((ny - this.y) * k / dt - this.vy) * .4;
      this.x += (nx - this.x) * k; this.y += (ny - this.y) * k;
    } else if (s === 'fall') {
      const py = this.y; this.vy += G * dt; this.x += this.vx * dt; this.y += this.vy * dt;
      if (this.x < pad || this.x > W - pad) { this.vx *= -.4; this.x = Math.max(pad, Math.min(W - pad, this.x)); }
      let land = this.y >= this.floorY ? { y: this.floorY, id: null } : null;
      const aim = this.platforms.some(p => p.id === this.fallTo) ? this.fallTo : null;   // aimed falls pass in front of other windows
      if (this.vy > 0) for (const p of this.platforms) if ((!aim || p.id === aim) && py <= p.y + 2 && this.y >= p.y && this.x > p.x && this.x < p.x + p.w && (!land || p.y < land.y)) land = p;
      if (land) {
        this.y = land.y; this.on = land.id; this.vx = 0; this.squash = .6; window.Sound?.play('thud'); this.hot = false;
        if (land.kind === 'fire') { this.fallLine = null; this.set('idle'); }                       // straight to "Ouch!"
        else if (this.y - this.fromY > this.size * .5) { this.set('splat'); this.say(this.fallLine || line('fall'), 3.8); this.fallLine = null; } else this.set('idle');
      }
    } else if (s === 'splat') { if (this.t > this.dur) this.set('angry'); }
    else if (s === 'plead') { if (this.t > this.dur && !Voice.busy && !this.later) this.set('idle'); }
    else if (s === 'seek') this.seek(dt);
    else if (s === 'eat') { if (this.t > this.dur && !(Voice.busy && Voice.who === 'girl')) { if (++this.treat.ate >= 3) this.endTreat(); else this.set('seek'); } }
    else if (s === 'dance') { if (this.t > this.dur && !Voice.busy) this.set('idle'); }
    else if (s === 'burn') { if (this.t > this.dur) this.escape(); }
    else if (s === 'angry') { if (this.t > this.dur) this.set('idle'); }
    if (this.props === 'free') for (const o of Object.values(this.free)) {
      const f = this.floorAtX(o.x, o.y);
      o.vy += G * .9 * dt; o.y += o.vy * dt; o.x += o.vx * dt; o.r += o.vr * dt; o.x = Math.max(pad, Math.min(W - pad, o.x));
      if (o.y > f) { o.y = f; o.vy *= -.35; o.vx *= .5; o.vr *= .4; if (Math.abs(o.vy) < 60) { o.vy = 0; o.vx = 0; o.vr = 0; o.r += (Math.round(o.r / (Math.PI / 2)) * Math.PI / 2 - o.r) * .3; } }
    }
    this.onStep?.(dt); this.animate(dt);
  }
  floorAtX(x, y) { let f = this.floorY; for (const p of this.platforms) if (x > p.x && x < p.x + p.w && y <= p.y + 30 && p.y < f) f = p.y; return f; }
  sitDown() { this.props = 'use'; this.set('sit'); }
  leap() { this.j = { x: this.x, y: this.y }; const g = this.goal === 'floor' ? this.floorY : (this.platforms.find(p => p.id === this.goal)?.y ?? this.floorY); this.jd = .55 + Math.min(.5, Math.abs(g - this.y) / 1200); this.dir = Math.sign(this.tx - this.x) || this.dir; this.set('jump'); }
  arrive() { const same = (this.goal === 'floor' ? null : this.goal) === this.on; same ? this.sitDown() : this.leap(); }

  animate(dt) {
    const s = this.state, t = this.t, T = performance.now() / 1000, sin = Math.sin;
    // joint targets: [shoulder x, shoulder z, elbow] and [hip, knee]
    let P = { shL: 0, szL: .22, elL: -.25, shR: 0, szR: -.22, elR: -.25, hipL: 0, hipR: 0, knL: 0, knR: 0, hx: 0, hy: 0, hz: 0, bx: 0 };
    let yaw = .12, roll = 0, lift = 0, face = 'smile', k = 10;
    if (this.look && (s === 'sit' || s === 'idle')) {
      const dx = this.look.x - this.x, dy = this.look.y - (this.y - this.size * .7);
      P.hy = Math.max(-.6, Math.min(.6, dx / 420)); P.hx = Math.max(-.3, Math.min(.3, dy / 600));
    }
    P.bx = sin(T * 2.1) * .012;
    if (s === 'sit') {
      yaw = .38; P.hipL = -1.42 + sin(T * 2.4) * .06; P.hipR = -1.42 - sin(T * 2.4) * .06; P.knL = 1.3 + sin(T * 2.4) * .22; P.knR = 1.3 - sin(T * 2.4) * .22;
      P.shL = -.55; P.elL = -.55; P.shR = -.75; P.elR = -1.0; P.szR = -.05;
      if (this.sip > 0) { this.sip -= dt; if (this.sip > .25) { P.shR = -1.2; P.elR = -1.62; P.szR = .28; P.hx = -.12; P.hy = 0; } }
    } else if ((s === 'walk' && !this.hold) || (s === 'seek' && this.moving)) {
      const w = sin(t * 9); yaw = 1.05 * (this.dir || 1); k = 18; P.hipL = w * .6; P.hipR = -w * .6; P.knL = Math.max(0, -sin(t * 9 + .9)) * .8; P.knR = Math.max(0, sin(t * 9 + .9)) * .8;
      P.shL = this.props === 'carry' ? -.5 : -w * .6; P.shR = this.props === 'carry' ? -.7 : w * .6; P.elR = -.9; lift = Math.abs(w) * .035; P.hz = w * .04;
    } else if (s === 'jump') {
      yaw = .9 * (this.dir || 1); k = 16; P.hipL = -.9; P.knL = 1.2; P.hipR = .3; P.knR = .7; P.shL = -2.4; P.shR = -1.2; face = 'open';
    } else if (s === 'drag' || s === 'fall') {
      k = 16; const f = T * 17, sw = Math.max(-.6, Math.min(.6, -this.vx / 900));
      P.shL = -2.7 + sin(f) * .35; P.shR = -2.7 - sin(f) * .35; P.szL = .55; P.szR = -.55; P.elL = P.elR = -.3;
      P.hipL = sin(f) * .5 - .2; P.hipR = -sin(f) * .5 - .2; P.knL = P.knR = .5; roll = s === 'drag' ? sw : sw * .5 + sin(T * 7) * .18; face = 'open';
    } else if (s === 'seek') {                          // hands out for a toffee
      yaw = .8 * (this.dir || 1); P.shL = P.shR = -1.25; P.szL = -.1; P.szR = .1; P.elL = P.elR = -.45; P.hx = -.12; lift = Math.abs(sin(T * 7)) * .035;
    } else if (s === 'eat') {
      yaw = .3; P.shR = -1.25; P.elR = -1.75; P.szR = .25; P.shL = -.9; P.elL = -1.6; P.szL = -.15; P.hz = sin(T * 5) * .07; lift = Math.abs(sin(T * 5)) * .025;
    } else if (s === 'plead') {
      yaw = .1; k = 14; P.shL = -.95; P.shR = -.95; P.szL = -.42; P.szR = .42; P.elL = P.elR = -1.15; P.hz = sin(T * 3) * .1; P.hx = .06; P.bx = .06;
    } else if (s === 'dance') {
      const b = t * 8, side = sin(b / 2) > 0 ? 1 : -1; k = 16; yaw = t > 3.6 && t < 4.4 ? (t - 3.6) * 7.85 : sin(b / 4) * .5; roll = sin(b / 2) * .12; lift = Math.abs(sin(b)) * .07;
      P.shL = side > 0 ? -2.7 : -.7; P.elL = side > 0 ? -.2 : -1.5; P.szL = .5; P.shR = side > 0 ? -.7 : -2.7; P.elR = side > 0 ? -1.5 : -.2; P.szR = -.5;
      P.hipL = -Math.max(0, sin(b / 2)) * .7; P.knL = Math.max(0, sin(b / 2)) * .9; P.hipR = -Math.max(0, -sin(b / 2)) * .7; P.knR = Math.max(0, -sin(b / 2)) * .9; P.hz = sin(b) * .14;
    } else if (s === 'burn') {
      const f = sin(t * 30); k = 30; yaw = .15; face = 'open'; P.hipL = -Math.max(0, f) * 1.1; P.knL = Math.max(0, f) * 1.5; P.hipR = -Math.max(0, -f) * 1.1; P.knR = Math.max(0, -f) * 1.5;
      P.shL = -2.6 + f * .4; P.shR = -2.6 - f * .4; P.szL = .5; P.szR = -.5; P.hx = .22; P.hz = f * .07; lift = Math.abs(f) * .2; roll = f * .06;
    } else if (s === 'splat') {
      k = 22; yaw = .5; P.bx = 1.0; P.hx = .35; P.hipL = -1.35; P.hipR = -1.1; P.knL = .15; P.knR = .1; P.shL = -1.0; P.shR = -.8; P.szL = .5; P.szR = -.5; lift = -.4; face = 'frown';
      if (t > .55) { P.bx = .2; P.hx = -.1; }
    } else if (s === 'angry') {
      face = 'frown'; k = 16; const st = Math.max(0, sin(t * 12)); yaw = .1; P.hipL = -st * .7; P.knL = st * 1.0; P.bx = .1; lift = st * .03;
      P.shR = -2.5 + sin(t * 16) * .35; P.elR = -.7; P.shL = -.4; P.elL = -1.5; P.szL = .75; P.hy = sin(t * 9) * .16;
    }
    if (this.mad > 0) { face = 'frown'; P.hy = sin(T * 14) * .14; }
    if (this.scare > 0) { face = 'open'; P.hx = .3; P.hy = sin(T * 26) * .07; P.shL = -1.3; P.szL = .1; roll = sin(T * 34) * .025; }
    if (this.hop > 0) lift += sin((1 - this.hop / .25) * Math.PI) * .12;
    const e = 1 - Math.exp(-k * dt), q = this.pose;
    for (const n in P) q[n] = (q[n] ?? P[n]) + (P[n] - (q[n] ?? P[n])) * e;
    this.yaw += (yaw - this.yaw) * e; this.roll += (roll - this.roll) * e; this.lift += (lift - this.lift) * e; this.squash += (1 - this.squash) * (1 - Math.exp(-9 * dt));
    const J = this.J;
    for (const c of ['L', 'R']) { J['sh' + c].rotation.set(q['sh' + c], 0, q['sz' + c]); J['el' + c].rotation.x = q['el' + c]; J['hip' + c].rotation.x = q['hip' + c]; J['kn' + c].rotation.x = q['kn' + c]; }
    J.body.rotation.x = q.bx; J.head.rotation.set(q.hx, q.hy, q.hz);
    J.root.rotation.set(0, this.yaw, this.roll); J.root.position.y = this.lift;
    const sq = this.squash; J.root.scale.set(1 + (1 - sq) * .5, sq, 1 + (1 - sq) * .5);
    this.blinkT -= dt; if (this.blinkT < -.12) this.blinkT = rnd(1.8, 5);
    const F = J.face, shut = this.blinkT < 0 || (s === 'sit' && this.sip > .4 && this.sip < 1.3) || (s === 'splat' && t < .5);
    for (const ey of F.eyes) ey.scale.y = shut ? .1 : face === 'open' ? 1.15 : 1;
    const cross = face === 'frown' ? .5 : face === 'open' ? -.25 : -.06;
    F.browL.rotation.z = Math.PI / 2 + cross; F.browR.rotation.z = Math.PI / 2 - cross; F.browL.position.y = F.browR.position.y = face === 'frown' ? .1 : face === 'open' ? .16 : .125;
    F.smile.visible = face === 'smile'; F.frown.visible = face === 'frown'; F.open.visible = face === 'open';
    const talk = Voice.busy && Voice.who === 'girl', chew = s === 'eat' && t > .5;
    for (const c of F.cheeks) c.scale.set(1.15 * (chew ? 1.35 + sin(T * 15) * .2 : this.cold > 0 ? 1.4 : 1), .62 * (chew ? 1.4 : this.cold > 0 ? 1.35 : 1), 1);
    this.cold = Math.max(0, (this.cold || 0) - dt);
    const sway = Math.max(-1, Math.min(1, (this.vy && s === 'fall' ? 1 : 0) + Math.abs(sin(t * 9)) * (s === 'walk' || this.moving ? .35 : 0) + (s === 'dance' ? .5 : s === 'jump' || s === 'burn' ? .7 : 0)));   // hair and hat follow the movement
    this.sway = (this.sway || 0) + (sway - (this.sway || 0)) * (1 - Math.exp(-7 * dt)); J.tailL.rotation.z = this.sway * .8 + sin(T * 2.2) * .05; J.tailR.rotation.z = -this.sway * .8 - sin(T * 2.2 + .5) * .05; J.tip.rotation.z = this.sway * .7 + sin(T * 2) * .06;
    if (talk && s !== 'splat') { const m = Math.abs(sin(T * 13)) * (.6 + .4 * sin(T * 5.3)); F.smile.visible = F.frown.visible = false; F.open.visible = true; F.open.scale.set(.75, .25 + m * .9, 1); } else F.open.scale.set(.9, 1.15, 1);
  }
  render() {
    for (const q of this.companions) q.render();
    const c = this.size * 3, { J, stool, cup, candy } = this; stool.visible = cup.visible = this.props !== 'none'; candy.visible = this.state === 'eat' && this.t < 1.5; J.root.updateMatrixWorld(true);
    const at = (o, j) => J[j].getWorldPosition(o.position);
    at(candy, 'handR'); candy.position.z += .06; candy.scale.setScalar(Math.max(.3, 1.25 - this.t * .5));
    if (this.props === 'free') {
      for (const [o, f, h] of [[stool, this.free.stool, .23], [cup, this.free.cup, .06]]) {   // spin about the middle, rest on the base
        const side = Math.abs(Math.sin(f.r)), up = h + side * (o === stool ? .02 : 0), a = f.r;
        o.rotation.set(0, 0, a); o.position.set((f.x - this.x) / this.S + Math.sin(a) * h, (this.y - f.y) / this.S + up - Math.cos(a) * h, -.3);
      }
    } else {
      at(cup, 'handR'); cup.position.z += .05; cup.rotation.set(this.sip > .25 ? -.35 : 0, 0, 0);
      if (this.props === 'use') { stool.position.set(0, 0, 0); stool.rotation.set(0, .3, 0); }
      else { at(stool, 'handL'); stool.position.y -= .3; stool.rotation.set(0, this.yaw, .5); }
    }
    this.renderer.render(this.scene, this.cam);
    this.canvas.style.filter = this.soot > .02 ? `brightness(${1 - this.soot * .45}) saturate(${1 - this.soot * .3})` : '';
    this.canvas.style.transform = `translate(${this.x - c / 2}px,${this.y - c * .75}px)`;
    this.hit.style.transform = `translate(${this.x - this.size * .31}px,${this.y - this.size}px)`;
    const b = this.bubble, on = this.sayT > 0; b.classList.toggle('on', on);
    if (on) {
      const W = this.canvas.parentElement.clientWidth, w = b.offsetWidth, x = Math.max(8, Math.min(W - w - 8, this.x - w / 2)), low = this.state === 'splat' ? .8 : 1.08;
      b.style.transform = `translate(${x}px,${Math.max(8, this.y - this.size * low - b.offsetHeight - 10)}px)`; b.style.setProperty('--tail', Math.max(16, Math.min(w - 16, this.x - x)) + 'px');
    }
  }
}
window.Pet = Pet;
}
