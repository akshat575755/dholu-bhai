// Santa strolls along the ground and throws toffees from his red packet. Also: the snow.
{
const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
const COLORS = [['#ff4f8b', '#ffd0e0'], ['#ffc12e', '#fff2c2'], ['#2fb37a', '#c9f5df'], ['#e0283c', '#ffffff'], ['#7a5cf0', '#ddd4ff']];
class Santa {
  constructor(parent, pet, size) {
    Object.assign(this, { parent, pet, size, S: size / 2, x: parent.clientWidth * .78, dir: -1, mode: 'walk', t: 0, wait: 2.5, sweets: [], sayT: 0, yaw: -.8, pose: {}, clock: 0, cool: 0 });
    const el = (tag, css, cls) => { const d = document.createElement(tag); d.style.cssText = 'position:absolute;left:0;top:0;' + css; if (cls) d.className = cls; parent.append(d); return d; };
    this.canvas = el('canvas', 'z-index:48;pointer-events:none'); this.hit = el('div', `z-index:49;cursor:pointer;touch-action:none;width:${size * .7}px;height:${size * 1.05}px`); this.bubble = el('div', 'z-index:52;pointer-events:none', 'bubble');
    const r = this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, alpha: true, antialias: true }); r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.setSize(size * 2, size * 2);
    this.scene = new THREE.Scene(); this.cam = new THREE.OrthographicCamera(-2, 2, 3.4, -.6, -20, 20); this.cam.rotation.x = -.1;
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0xdfe8ff, 1.6)); const sun = new THREE.DirectionalLight(0xffffff, 2); sun.position.set(2, 4, 5); this.scene.add(sun);
    Object.assign(this, Models.santa()); this.scene.add(this.J.root, this.bag);
    let down = null; this.hit.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
    this.hit.addEventListener('pointerup', e => { if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 12) this.gift(); down = null; });
    pet.companions.push(this); pet.santa = this;
  }
  say(text) { if (this.mode === 'gift' || Voice.busy) return; this.bubble.textContent = text; Voice.speak(text, 'santa'); this.sayT = Voice.left; }   // never talks over Mishti
  toss(n, at) { if (this.mode !== 'walk') return; this.mode = 'throw'; this.t = 0; this.n = n; this.at = at; this.thrown = false; }
  // Someone tapped him: a big "Ho! Ho! Ho!", then a toffee out of the packet, just for them.
  gift() {
    if (this.mode === 'gift') return; if (Voice.busy) { this.wantGift = 8; this.nod = .9; return; }                 // she is talking: he waves, and gives it right after
    this.wantGift = 0; this.mode = 'gift'; this.t = 0; this.shown = 0; this.pop = 0; const text = line('santaGift'); this.sayT = 0; this.later = text; Voice.speak(text, 'santa'); Sound.play('jingle');
    this.prize = pick(COLORS);
  }
  gifting() {                                           // the parts of the gift that live on the page
    const t = this.t, S = this.size, y = this.pet.floorY, W = this.parent.clientWidth;
    while (this.pop < 3 && t > .05 + this.pop * .3) {
      const i = this.pop++, d = document.createElement('div'), px = 21 + i * 6; d.textContent = 'Ho!'; d.setAttribute('aria-hidden', 'true');
      d.style.cssText = `position:absolute;left:0;top:0;z-index:53;pointer-events:none;font:700 ${px}px/1 "Baloo 2",system-ui,sans-serif;color:#fff;-webkit-text-stroke:5px #b81a30;paint-order:stroke fill`; this.parent.append(d);
      const x0 = this.x - px * .6, y0 = y - S * .7, x1 = Math.max(6, Math.min(W - px * 2.2, x0 + [-.42, .36, -.08][i] * S)), y1 = y0 - S * [.42, .55, .85][i], at = (x, y, s, r) => `translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)`, a = [-14, 12, -4][i];
      d.animate([{ transform: at(x0, y0, .15, 0), opacity: 0 }, { transform: at((x0 + x1) / 2, (y0 + y1) / 2, 1.1, a), opacity: 1, offset: .25 }, { transform: at(x1, y1, 1, a), opacity: 1, offset: .75 }, { transform: at(x1, y1 - 16, 1, a), opacity: 0 }], { duration: 1500, easing: 'ease-out', fill: 'forwards' }).onfinish = () => d.remove();
    }
    if (!this.shown && t > 1.05) {
      this.shown = 1; this.bubble.textContent = this.later; this.sayT = 2.7; const [a, b] = this.prize, d = document.createElement('div'), w = Math.min(104, S * .68), x = Math.max(8, Math.min(W - w - 8, this.x - w / 2)), y1 = y - S * .52;
      d.style.cssText = `position:absolute;left:0;top:0;width:${w}px;z-index:54;pointer-events:none`; let stars = ''; for (let i = 0; i < 8; i++) { const q = i * .785 + .2, c = Math.cos(q), n = Math.sin(q); stars += `<path d="M${50 + c * 47} ${29 + n * 36}L${50 + c * 58} ${29 + n * 45}" stroke="#ffd34d" stroke-width="5" stroke-linecap="round"/>`; }
      d.innerHTML = `<svg viewBox="0 0 100 58" style="display:block;overflow:visible;width:100%" stroke="#33182a" stroke-width="3" stroke-linejoin="round">${stars}<path d="M27 29 4 10q7 19 0 38zM73 29l23-19q-7 19 0 38z" fill="${b}"/><rect x="22" y="8" width="56" height="42" rx="21" fill="${a}"/><path d="M41 9.500q-10 19.500-4 39M63 9.500q-10 19.500-4 39" stroke="${b}" stroke-width="8" fill="none"/><path d="M31 19q4-5 10-6" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/></svg>`; this.parent.append(d);
      const at = (dy, s, r) => `translate(${x}px,${y1 + dy}px) scale(${s}) rotate(${r}deg)`;
      d.animate([{ transform: at(18, .2, -30), opacity: 1 }, { transform: at(0, 1.15, 6), opacity: 1, offset: .1 }, { transform: at(0, 1, -5), opacity: 1, offset: .25 }, { transform: at(-3, 1.04, 5), opacity: 1, offset: .5 }, { transform: at(0, 1, -4), opacity: 1, offset: .78 }, { transform: at(-50, 3.2, 10), opacity: 0 }], { duration: 2900, easing: 'ease-in-out', fill: 'forwards' }).onfinish = () => d.remove();   // and it flies out to you
    }
    if (t > 4) { this.mode = 'walk'; this.t = 0; this.wait = rnd(2.5, 5); }
  }
  // The girl is waiting beside him with her hands out.
  give() { if (this.cool > 0 || this.mode !== 'walk') return; this.cool = 3; this.toss(3, this.pet.x); this.say(line('santaGive')); }
  throwOne() {
    if (this.sweets.length > 13) this.eat(this.sweets[0], true);
    const [a, b] = pick(COLORS), d = document.createElement('div'); d.style.cssText = 'position:absolute;left:-14px;top:-15px;width:28px;height:16px;z-index:49;pointer-events:none';
    d.innerHTML = `<svg viewBox="0 0 30 17" width="28" height="16" style="display:block;overflow:visible" stroke="#33182a" stroke-width="1.5" stroke-linejoin="round"><path d="M9 8.500 1 2.500v12zM21 8.500l8-6v12z" fill="${b}"/><rect x="7" y="1.500" width="16" height="14" rx="7" fill="${a}"/><path d="M12 2.500l-1.500 12M18.500 2.500l-1.500 12" stroke="${b}" stroke-width="2.400" fill="none"/></svg>`;
    this.parent.append(d); const y = this.pet.floorY - this.size * .95, side = this.yaw < 0 ? -1 : 1, W = this.parent.clientWidth;
    const vy = rnd(-420, -270), T = (-vy + Math.sqrt(vy * vy + 2 * 1100 * this.size * .95)) / 1100, to = Math.max(20, Math.min(W - 20, this.at != null ? this.at + rnd(-45, 45) : this.x + (Math.random() < .75 ? side : -side) * rnd(60, 190)));
    this.sweets.push({ el: d, x: this.x, y, vx: (to - this.x) / T, vy, r: 0, vr: rnd(-12, 12), down: false, age: 0 });
  }
  eat(s, fade) { this.sweets = this.sweets.filter(q => q !== s); if (fade) s.el.animate([{ opacity: 1 }, { opacity: 0 }], 400).onfinish = () => s.el.remove(); else s.el.remove(); }
  nearest(x) { return this.sweets.filter(s => s.down).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0]; }
  step(dt) {
    this.t += dt; this.clock += dt; this.sayT -= dt; this.cool -= dt; this.nod = Math.max(0, (this.nod || 0) - dt); if (this.wantGift > 0) { this.wantGift -= dt; if (!Voice.busy && !this.pet.later) this.gift(); } if (Voice.busy && Voice.who === 'santa' && this.mode !== 'gift') this.sayT = Math.max(this.sayT, .25); const W = this.parent.clientWidth, pad = this.size * .36, near = this.pet.treat && Math.abs(this.pet.x - this.x) < 130 && !this.pet.on;
    this.x = Math.max(pad, Math.min(W - pad, this.x)); let yaw = 1.0 * this.dir, walking = false;
    if (this.mode === 'gift') { yaw = 0; this.gifting(); }
    else if (this.mode === 'throw') {
      yaw = this.at != null ? Math.sign(this.at - this.x) * .7 : .45 * this.dir;
      if (!this.thrown && this.t > .62) { this.thrown = true; for (let i = 0; i < this.n; i++) this.throwOne(); Sound.play('jingle'); }
      if (this.t > 1.35) { this.mode = 'walk'; this.t = 0; this.wait = rnd(3.5, 6.5); this.at = null; }
    } else if (near) yaw = Math.sign(this.pet.x - this.x) * .75;
    else {
      walking = true; this.x += this.dir * 36 * this.size / 150 * dt; if (this.x <= pad + 1) this.dir = 1; if (this.x >= W - pad - 1) this.dir = -1;
      if (this.t > this.wait) { this.toss(2 + (Math.random() * 2 | 0)); if (Math.random() < .4 && this.pet.sayT < 0 && this.pet.state === 'sit' && !this.pet.on && !this.pet.wish.length && !window.talk?.queue.length) this.say(line('santa')); }
    }
    for (const s of [...this.sweets]) {
      s.age += dt; if (s.age > 40) { this.eat(s, true); continue; }
      if (!s.down) { s.vy += 1100 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.r += s.vr * dt; if (s.y >= this.pet.floorY) { s.y = this.pet.floorY; if (Math.abs(s.vy) > 150) { s.vy *= -.35; s.vx *= .4; s.vr *= .5; } else { s.down = true; s.r = Math.round(s.r / Math.PI) * Math.PI + rnd(-.25, .25); } } }
      else s.y = this.pet.floorY;
      s.el.style.transform = `translate(${s.x}px,${s.y}px) rotate(${s.r}rad)`;
    }
    // pose
    const T = this.clock, w = Math.sin(T * 5.2), k = 1 - Math.exp(-10 * dt), q = this.pose, P = { shL: -.35, zL: .3, elL: -.5, shR: walking ? w * .4 : 0, zR: -.25, elR: -.4, hipL: walking ? w * .45 : 0, hipR: walking ? -w * .45 : 0, roll: walking ? w * .045 : 0, lift: walking ? Math.abs(w) * .03 : 0, hx: 0, hy: 0, yaw };
    if (this.mode === 'gift') {
      const t = this.t; P.zL = .25;
      if (t < .75) { P.shR = -.5; P.zR = -.9; P.elR = -1.7; P.lift = Math.abs(Math.sin(t * 13)) * .05; P.hx = -.16; P.shL = -.5; P.elL = -.9; }       // belly laugh
      else if (t < 1.1) { P.shR = -.8; P.zR = .75; P.elR = -1.3; P.hx = .3; P.shL = -.9; P.elL = -1.1; }      // into the packet
      else { P.shR = -1.35; P.zR = .35; P.elR = -.25; P.hz = .08; P.hx = -.05; P.roll = Math.sin(t * 5) * .03; }                               // "this is for you"
    } else if (this.mode === 'throw') { if (this.t < .5) { P.shR = -.9; P.zR = .55; P.elR = -1.2; P.hx = .25; P.shL = -.8; P.elL = -1; } else { P.shR = -2.7; P.zR = -.35; P.elR = -.1; P.hx = -.15; } }
    else if (near || this.nod > 0) { P.shR = -2.5 + Math.sin(T * 7) * .25; P.zR = -.4; }
    for (const n in P) q[n] = (q[n] ?? P[n]) + (P[n] - (q[n] ?? P[n])) * k;
    const J = this.J; J.shL.rotation.set(q.shL, 0, q.zL); J.shR.rotation.set(q.shR, 0, q.zR); J.elL.rotation.x = q.elL; J.elR.rotation.x = q.elR; J.hipL.rotation.x = q.hipL; J.hipR.rotation.x = q.hipR; J.head.rotation.set(q.hx, q.hy, -q.roll * .7); J.root.rotation.set(0, q.yaw, q.roll); J.root.position.y = q.lift; this.yaw = q.yaw; J.body.scale.y = 1 + (this.mode === 'gift' && this.t < 1 ? Math.sin(this.t * 26) * .035 : Math.sin(T * 2) * .008); J.tip.rotation.z = Math.sin(T * 5.2 + 1) * .1;
    const blink = T % 3.7 < .12 ? .1 : 1; for (const e of J.eyes) e.scale.y = blink; J.mouth.scale.y = this.sayT > .6 || (this.mode === 'gift' && this.t < 1) ? .35 + Math.abs(Math.sin(T * 9)) * .9 : .45;
  }
  render() {
    const c = this.size * 2; this.J.root.updateMatrixWorld(true); this.J.handL.getWorldPosition(this.bag.position); this.bag.rotation.set(0, this.yaw, Math.sin(this.clock * 5.2 - .6) * .12);
    this.renderer.render(this.scene, this.cam); const y = this.pet.floorY; this.canvas.style.transform = `translate(${this.x - c / 2}px,${y - c * .85}px)`; this.hit.style.transform = `translate(${this.x - this.size * .35}px,${y - this.size * 1.05}px)`;
    const b = this.bubble, on = this.sayT > 0; b.classList.toggle('on', on); if (on) { const W = this.parent.clientWidth, w = b.offsetWidth, x = Math.max(8, Math.min(W - w - 8, this.x - w / 2)); b.style.transform = `translate(${x}px,${y - this.size * 1.13 - b.offsetHeight - 8}px)`; b.style.setProperty('--tail', Math.max(16, Math.min(w - 16, this.x - x)) + 'px'); }
  }
  show(v) { for (const e of [this.canvas, this.hit, this.bubble]) e.style.display = v ? '' : 'none'; this.pet.companions = this.pet.companions.filter(c => c !== this); this.pet.santa = v ? this : null; if (v) this.pet.companions.push(this); else for (const s of [...this.sweets]) this.eat(s); }
}
class Snow {
  constructor(parent, pet, density = 1) {
    const c = this.c = document.createElement('canvas'); c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:44;pointer-events:none'; parent.append(c); this.parent = parent; this.pet = pet;
    this.fit(); this.f = Array.from({ length: Math.round(Math.min(130, 45 + this.W / 14) * density) }, () => ({ x: Math.random() * this.W, y: Math.random() * this.H, z: Math.pow(Math.random(), 1.7), p: rnd(0, 6.3) })); this.t = 0; pet.companions.push(this);
  }
  fit() { this.W = this.c.width = this.parent.clientWidth; this.H = this.c.height = this.parent.clientHeight; }
  step(dt) { this.t += dt; if (this.W !== this.parent.clientWidth || this.H !== this.parent.clientHeight) this.fit(); const wind = Math.sin(this.t * .25) * 14; for (const f of this.f) { f.y += (24 + f.z * 52) * dt; f.x += (wind * (.5 + f.z) + Math.sin(this.t * 1.1 + f.p) * 12) * dt; if (f.y > this.pet.floorY + 6) { f.y = -8; f.x = Math.random() * this.W; } if (f.x < -8) f.x = this.W + 6; if (f.x > this.W + 8) f.x = -6; } }
  render() { const g = this.c.getContext('2d'); g.clearRect(0, 0, this.W, this.H); g.fillStyle = '#fff'; for (const f of this.f) { g.globalAlpha = .5 + f.z * .45; g.beginPath(); g.arc(f.x, f.y, 1.3 + f.z * 3, 0, 6.3); g.fill(); } g.globalAlpha = 1; }
  show(v) { this.c.style.display = v ? '' : 'none'; this.pet.companions = this.pet.companions.filter(c => c !== this); if (v) this.pet.companions.push(this); }
}
window.Santa = Santa; window.Snow = Snow;
}
