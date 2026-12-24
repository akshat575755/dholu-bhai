// Steps you draw with two fingers. Ice breaks after 3 seconds; fire burns his feet at once.
{
const NAMES = { ice: 'Baraf Ka Dhokha', fire: 'Aag Ka Gola' }, LIFE = 3, BURNS = 3, MAX = 5;
const THICK = 30, UP = 40, TALL = UP + 60;              // UP leaves room for flames above the step
const rnd = (a, b) => a + Math.random() * (b - a), other = k => k === 'ice' ? 'fire' : 'ice';
let next = 1;

class Step {
  constructor(world, kind, x, y, w, num) {
    this.world = world; this.kind = kind; this.num = num; this.id = 'step' + next++; this.age = 0; this.said = 0; this.burns = 0; this.t = Math.random() * 9;
    const c = this.el = document.createElement('canvas'); c.className = 'step'; c.setAttribute('aria-hidden', 'true');
    c.style.cssText = 'position:absolute;left:0;top:0;z-index:45;pointer-events:none'; world.parent.append(c);
    this.shape(x, y, w);
  }
  shape(x, y, w) {
    if (w !== this.w) {
      this.w = w; const d = this.d = Math.min(devicePixelRatio, 2); this.el.width = w * d; this.el.height = TALL * d; this.el.style.width = w + 'px'; this.el.style.height = TALL + 'px';
      const n = Math.max(3, Math.round(w / 26)); this.under = Array.from({ length: n + 1 }, (_, i) => [i / n * w, THICK - 4 + (i % 2 ? 5 : 0) + Math.random() * 3]);
      this.icicles = Array.from({ length: Math.round(w / 32) }, () => ({ x: rnd(12, w - 12), h: rnd(10, 25), r: rnd(4, 7) }));
      this.cracks = Array.from({ length: Math.round(w / 24) }, (_, i) => {
        let px = w / 2 + rnd(-.46, .46) * w, py = 1; const pts = [[px, py]];
        while (py < THICK) pts.push([px += rnd(-11, 11), py += rnd(5, 9)]);
        return { pts, at: i ? rnd(0, .7) : 0, side: [pts[1][0] + rnd(-22, 22), pts[1][1] + rnd(2, 12)] };
      });
      this.tongues = Array.from({ length: Math.round(w / 13) }, (_, i) => ({ x: 10 + (i + .5) / Math.round(w / 13) * (w - 20), h: rnd(17, 32), p: rnd(0, 6.3), v: rnd(7, 12) }));
    }
    this.x = x; this.y = y; this.move(0, 0); this.draw();
  }
  setKind(k) { this.kind = k; this.age = this.said = this.burns = 0; this.world.pet.setKind(this.id, k); this.draw(); }
  move(dx, dy) { this.el.style.transform = `translate(${this.x + dx}px,${this.y + dy - UP}px)`; }
  slab(g) { const w = this.w; g.beginPath(); g.moveTo(7, 1.2); g.lineTo(w - 7, 1.2); g.lineTo(w - 1.2, 9); for (const p of [...this.under].reverse()) g.lineTo(Math.max(3, Math.min(w - 3, p[0])), p[1]); g.lineTo(1.2, 9); g.closePath(); }
  label(g, color) {
    g.fillStyle = color; g.font = '700 14px "Baloo 2","Avenir Next",system-ui,sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'center';
    const full = `${this.num}  ${NAMES[this.kind]}`; g.fillText(g.measureText(full).width < this.w - 20 ? full : `${this.num}  ${NAMES[this.kind].split(' ')[0]}`, this.w / 2, 17);
  }
  draw() {
    const g = this.el.getContext('2d'); g.setTransform(this.d, 0, 0, this.d, 0, 0); g.clearRect(0, 0, this.w, TALL); g.translate(0, UP); g.lineJoin = g.lineCap = 'round';
    this.kind === 'ice' ? this.drawIce(g) : this.drawFire(g);
  }
  drawIce(g) {
    const w = this.w, k = Math.max(0, (this.age - 1) / (LIFE - 1));   // cracking starts after 1 second
    const fill = g.createLinearGradient(0, 0, 0, 58); fill.addColorStop(0, '#f3fdff'); fill.addColorStop(.25, '#b5ebfa'); fill.addColorStop(1, '#58b7e0');
    g.strokeStyle = '#174a68'; g.lineWidth = 2.2; g.fillStyle = fill;
    for (const i of this.icicles) { g.beginPath(); g.moveTo(i.x - i.r, THICK - 5); g.lineTo(i.x, THICK + i.h); g.lineTo(i.x + i.r, THICK - 5); g.fill(); g.stroke(); }
    this.slab(g); g.fill(); g.stroke();
    g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.beginPath(); g.moveTo(12, 5.5); g.lineTo(w * .62, 5.5); g.moveTo(w * .68, 5.5); g.lineTo(w * .74, 5.5); g.stroke();
    this.label(g, '#174a68');
    for (const c of this.cracks) {
      const p = Math.min(1, (k - c.at * .8) / .25); if (p <= 0) continue;
      const m = Math.max(2, Math.ceil(c.pts.length * p)), path = () => { g.beginPath(); c.pts.slice(0, m).forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); if (p > .6) { g.moveTo(...c.pts[1]); g.lineTo(...c.side); } g.stroke(); };
      g.strokeStyle = '#ffffff'; g.lineWidth = 4; path(); g.strokeStyle = '#174a68'; g.lineWidth = 1.7; path();
    }
  }
  drawFire(g) {
    const T = this.t, power = 1 - this.burns * .22;       // calms down a little after each burn
    for (const [color, k, wide] of [['#d9341c', 1, 11], ['#ff8a1c', .72, 8], ['#ffe25e', .42, 5]]) {
      g.fillStyle = color;
      for (const f of this.tongues) {
        const h = f.h * k * power * (.78 + .22 * Math.sin(T * f.v + f.p) + .12 * Math.sin(T * f.v * 2.3)), s = Math.sin(T * 5 + f.p) * 4 * k;
        g.beginPath(); g.moveTo(f.x - wide, 6); g.quadraticCurveTo(f.x - wide * .9, -h * .45, f.x + s, -h - 3); g.quadraticCurveTo(f.x + wide * .9, -h * .45, f.x + wide, 6); g.fill();
      }
    }
    g.strokeStyle = '#2a1720'; g.lineWidth = 2.2; g.fillStyle = '#4a2a2c'; this.slab(g); g.fill(); g.stroke();
    g.globalAlpha = .75 + .25 * Math.sin(T * 6); g.strokeStyle = '#ff7a1c'; g.lineWidth = 2.4;     // glowing seams at the edges
    for (const c of this.cracks) { if (Math.abs(c.pts[0][0] - this.w / 2) < 72) continue; g.beginPath(); c.pts.slice(0, -1).forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(q[0], 4)); g.stroke(); }
    g.globalAlpha = 1; g.strokeStyle = '#ffb347'; g.lineWidth = 3; g.beginPath(); g.moveTo(9, 3.5); g.lineTo(this.w - 9, 3.5); g.stroke();
    this.label(g, '#ffe9b8');
  }
  tick(dt, pet) {
    const here = pet.on === this.id && !['jump', 'fall', 'drag'].includes(pet.state);
    this.t += dt;
    if (this.kind === 'fire') {
      this.draw();
      if (here && pet.state !== 'burn') { this.burns++; Sound.play('sizzle'); pet.burn(line(this.said ? 'fire' : this.swapped ? 'swapped' : 'fire')); this.said = 1; this.swapped = false; }
      if (this.burns >= BURNS && !here) { this.puff(8); this.gone(); }
      return;
    }
    if (!here) { this.move(0, 0); return; }
    if (this.said < 1 && Voice.busy) return;               // let her finish, then the ice starts counting
    const hold = this.age + dt >= LIFE && Voice.busy && (this.held = (this.held || 0) + dt) < 9; if (!hold) this.age += dt; pet.cold = .3; if (Math.random() < dt * 9) smoke(this.world.parent, pet.x + rnd(-34, 34), this.y - rnd(0, pet.size * .7), '#fff');
    if (this.said < 1) { this.said = 1; pet.fallLine = null; pet.say(line('ice'), 1.5); }
    if (this.age > 1) {
      if (this.said < 2) { this.said = 2; Sound.play('crack'); this.shards(2, 60); }
      if (this.age > 1.6 && this.said < 3) { this.said = 3; pet.say(line('crack'), 1.4, true); }
      if (this.age > 2 && this.said < 4) { this.said = 4; Sound.play('crack', true); this.shards(4, 90); }
      if (this.age > 2.55 && this.said < 5) { this.said = 5; Sound.play('crack', true); }
      pet.scare = .2; const j = this.age > 2 ? 2.4 : 1; this.move(rnd(-j, j), rnd(0, j * .5)); this.draw();
    }
    if (this.age >= LIFE && !hold) this.shatter(pet);
  }
  shards(n, fall) {                                     // throw copies of random pieces of the slab
    for (let i = 0; i < n; i++) {
      const s = document.createElement('canvas'), k = rnd(9, 20), cx = rnd(10, this.w - 10), cy = UP + rnd(8, THICK);
      s.width = this.el.width; s.height = this.el.height; s.getContext('2d').drawImage(this.el, 0, 0);
      const poly = [0, 1, 2, 3].map(a => { const t = a * 1.57 + rnd(0, 1); return `${cx + Math.cos(t) * k}px ${cy + Math.sin(t) * k * .8}px`; });
      s.style.cssText = `position:absolute;left:0;top:0;z-index:46;pointer-events:none;width:${this.w}px;height:${TALL}px;transform-origin:${cx}px ${cy}px;clip-path:polygon(${poly})`;
      this.world.parent.append(s);
      const at = (dx, dy, r) => `translate(${this.x + dx}px,${this.y - UP + dy}px) rotate(${r}deg)`, vx = rnd(-70, 70), up = rnd(5, 40), r = rnd(-260, 260);
      s.animate([{ transform: at(0, 0, 0), opacity: 1, easing: 'ease-out' }, { transform: at(vx * .3, -up, r * .3), opacity: 1, offset: .2, easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: at(vx, fall * 4, r), opacity: 0 }], { duration: rnd(800, 1200) }).onfinish = () => s.remove();
    }
  }
  smash() { const pet = this.world.pet; if (this.kind === 'fire') { this.puff(8); this.gone(); } else if (this.id === pet.on) { this.age = Math.max(this.age, LIFE); } else { Sound.play('shatter'); this.shards(12, 110); this.gone(); } }
  puff(n) { for (let i = 0; i < n; i++) smoke(this.world.parent, this.x + rnd(8, this.w - 8), this.y + rnd(0, 20)); }
  shatter(pet) { Sound.play('shatter'); this.shards(Math.min(22, 10 + this.w / 20 | 0), 110); this.gone(true); pet.fallLine = line('iceFall'); pet.dropFrom(this.id); }
  gone(keepPlatform) { this.el.remove(); this.world.steps = this.world.steps.filter(s => s !== this); if (!keepPlatform) this.world.pet.removePlatform(this.id); }
}
function smoke(parent, x, y, color = '#6b5560') {
  const s = document.createElement('i'), r = color === '#fff' ? rnd(4, 8) : rnd(9, 17); s.style.cssText = `position:absolute;left:${x - r / 2}px;top:${y - r / 2}px;width:${r}px;height:${r}px;border-radius:50%;background:${color};z-index:51;pointer-events:none`; parent.append(s);
  s.animate([{ transform: 'scale(.5)', opacity: .75 }, { transform: `translate(${rnd(-22, 22)}px,${rnd(-75, -40)}px) scale(1.9)`, opacity: 0 }], { duration: rnd(700, 1200), easing: 'ease-out' }).onfinish = () => s.remove();
}

// Watches the gesture and owns the steps. opts.mouse(e): may this mouse press draw? opts.wheel(): may a trackpad swipe draw?
class StepWorld {
  constructor(parent, pet, opts) {
    this.parent = parent; this.pet = pet; this.steps = []; this.opts = opts; this.active = false; this.next = 'ice';
    pet.onStep = dt => { for (const s of [...this.steps]) s.tick(dt, pet); if (this.ghost) { this.ghost.t += dt; this.ghost.draw(); } };
    pet.onSmoke = (x, y) => smoke(parent, x, y);
    const pts = new Map(), at = e => { const r = parent.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    parent.addEventListener('pointerdown', e => {
      const mouse = e.pointerType !== 'touch'; if (mouse && !(e.button === 0 && opts.mouse(e))) return;
      pts.set(e.pointerId, at(e));
      if (mouse || pts.size === 2) { pet.cancelHold(); this.begin([...pts.values()]); }
    }, true);
    parent.addEventListener('pointermove', e => { if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, at(e)); if (this.active) this.extend([...pts.values()]); }, true);
    const up = e => { if (!pts.delete(e.pointerId)) return; if (this.active) this.finish(); };
    addEventListener('pointerup', up, true); addEventListener('pointercancel', up, true);
    // Two fingers on a laptop trackpad arrive as scrolling: the step grows from the pointer.
    let wx = 0, wy = 0, idle;
    parent.addEventListener('wheel', e => {
      if (e.ctrlKey || !opts.wheel(e)) return; e.preventDefault();
      if (!this.active) { const p = at(e); wx = p.x; wy = p.y; this.begin([p]); }
      wx -= e.deltaX; wy -= e.deltaY * .3; this.extend([{ x: wx, y: wy }]);
      clearTimeout(idle); idle = setTimeout(() => this.active && this.finish(), 160);
    }, { passive: false });
  }
  begin(p) { this.active = true; this.lo = Infinity; this.hi = -Infinity; this.extend(p); }
  extend(p) {
    for (const q of p) { this.lo = Math.min(this.lo, q.x); this.hi = Math.max(this.hi, q.x); }
    this.cy = p.reduce((a, q) => a + q.y, 0) / p.length;
    if (this.hi - this.lo < 30) return;
    const b = this.box(); if (!this.ghost) { this.ghost = new Step(this, this.next, b.x, b.y, b.w, this.free()); this.ghost.el.style.opacity = .6; } else this.ghost.shape(b.x, b.y, b.w);
  }
  fitY(y) { return Math.max(this.pet.size * 1.3, Math.min(this.pet.floorY - 70, y)); }   // room for him to stand
  box() { const W = this.parent.clientWidth, w = Math.round(Math.max(this.pet.size * .9, Math.min(this.hi - this.lo, 420, W - 16))); return { w, x: Math.max(8, Math.min(W - w - 8, (this.lo + this.hi - w) / 2)), y: this.fitY(this.cy) }; }
  finish() {
    const g = this.ghost, ok = this.hi - this.lo >= 60; this.active = false; this.ghost = null;
    if (g) { g.el.remove(); if (ok) this.add(g.kind, g.x, g.y, g.w); }
    this.opts.done?.(!!(g && ok));
  }
  free() { for (let n = 1; ; n++) if (!this.steps.some(s => s.num === n)) return n; }
  add(kind, x, y, w) {
    if (this.steps.length >= MAX) this.steps.find(s => s.id !== this.pet.on).gone();
    const s = new Step(this, kind, x, y, w, this.free()); this.steps.push(s); this.next = other(kind); this.opts.next?.(this.next);
    Sound.play(kind === 'ice' ? 'freeze' : 'whoosh');
    s.el.animate([{ opacity: .3, filter: 'brightness(1.6)' }, { opacity: 1, filter: 'none' }], 300);
    this.pet.addPlatform({ id: s.id, x, y, w, kind }); return s;
  }
  // A step somewhere free, for the buttons and spoken commands.
  spawn(kind) {
    const W = this.parent.clientWidth, w = Math.min(200, W * .46), lo = this.pet.size * 1.35, hi = Math.max(lo + 40, this.pet.floorY - 110); let best, room = -1;
    for (let i = 0; i < 30; i++) { const x = rnd(8, W - w - 8), y = this.fitY(rnd(lo, Math.max(lo + 40, hi - 70))), d = Math.min(999, ...this.pet.platforms.map(p => Math.abs(p.y - y) * (p.kind ? 1 : 2) + Math.max(0, Math.abs(p.x + p.w / 2 - x - w / 2) - (p.w + w) / 2) * 1.5)); if (d > room) { room = d; best = [x, y]; } }
    return this.add(kind, ...best, w);
  }
  swap(s, kind) { if (s.kind === kind) return; if (kind === 'fire') s.swapped = true; s.setKind(kind); Sound.play(kind === 'ice' ? 'freeze' : 'whoosh'); if (this.pet.on !== s.id) this.pet.goTo(s.id); }

}
window.StepWorld = StepWorld;
}
