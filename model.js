// The 3D characters, built from simple shapes. Change a colour here and it changes everywhere.
{
const V2 = (x, y) => new THREE.Vector2(x, y), PI = Math.PI;
function kit() {
  const ramp = new THREE.DataTexture(new Uint8Array([130, 200, 255]), 3, 1, THREE.RedFormat); ramp.needsUpdate = true;
  const ink = new THREE.MeshBasicMaterial({ color: 0x33182a, side: THREE.BackSide });
  ink.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + normal * 0.015;'); };
  const mat = {}, toon = c => mat[c] ??= new THREE.MeshToonMaterial({ color: c, gradientMap: ramp, side: THREE.DoubleSide }), flat = c => mat['f' + c] ??= new THREE.MeshBasicMaterial({ color: c });
  const add = (parent, geo, color, p = [0, 0, 0], o = {}) => {
    const m = new THREE.Mesh(geo, o.flat ? flat(color) : toon(color)); m.position.set(...p); if (o.s) m.scale.set(...o.s); if (o.r) m.rotation.set(...o.r);
    if (!o.flat && !o.bare) m.add(new THREE.Mesh(geo, ink)); parent.add(m); return m;
  };
  const group = (parent, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  return { add, group, ball: (r, a = 28) => new THREE.SphereGeometry(r, a, a * .7 | 0), pill: (r, l) => new THREE.CapsuleGeometry(r, l, 6, 18), ring: (r, t, a = PI * 2) => new THREE.TorusGeometry(r, t, 10, 36, a), disc: r => new THREE.CircleGeometry(r, 28), spin: p => new THREE.LatheGeometry(p.map(q => V2(...q)), 36), rod: (a, b, h) => new THREE.CylinderGeometry(a, b, h, 16) };
}
const RED = 0xe0283c, RED2 = 0xb81a30, FUR = 0xfffaf2, GOLD = 0xffc93c, BOOT = 0x5a2b2a;
const onFace = (x, y, a = .441, b = .395, c = .403) => c * Math.sqrt(Math.max(0, 1 - (x / a) ** 2 - (y / b) ** 2));

function makeGirl() {
  const { add, group, ball, pill, ring, disc, spin, rod } = kit(), SKIN = 0xf0b48c, HAIR = 0x4b2a3a, HAIR2 = 0x5f3648, KNIT = 0xfff1e0, LEAF = 0x1f8a5f;
  const root = new THREE.Group(), J = { root }, body = J.body = group(root, 0, .56, 0);
  // top, full skirt and fur trims
  add(body, spin([[0, -.02], [.2, -.02], [.205, .12], [.2, .26], [.14, .4], [0, .43]]), RED, [0, 0, 0], { s: [1, 1, .85] });
  add(body, spin([[.17, .15], [.22, .08], [.3, -.05], [.365, -.18], [.33, -.185], [.16, .1]]), RED, [0, 0, 0], { s: [1, 1, .95] });
  add(body, ring(.355, .042), FUR, [0, -.185, 0], { r: [PI / 2, 0, 0], s: [1, .95, 1] });
  add(body, ring(.195, .028), 0x3a2028, [0, .13, 0], { r: [PI / 2, 0, 0], s: [1, .87, 1] });
  add(body, new THREE.BoxGeometry(.09, .08, .03), GOLD, [0, .13, .19]);
  for (const y of [.225, .305]) add(body, ball(.028, 14), FUR, [0, y, .185 - (y - .22) * .35]);
  add(body, ring(.135, .055), LEAF, [0, .405, .01], { r: [PI / 2 - .15, 0, 0] });                 // scarf
  add(body, pill(.045, .13), LEAF, [.1, .3, .19], { r: [-.25, 0, .25], s: [1, 1, .55] }); add(body, pill(.045, .03), FUR, [.123, .215, .215], { r: [-.25, 0, .25], s: [1, 1, .5] });
  for (const [k, s] of [['L', 1], ['R', -1]]) {
    const sh = J['sh' + k] = group(body, s * .17, .34, 0); add(sh, pill(.068, .11), RED, [0, -.09, 0]);
    const el = J['el' + k] = group(sh, 0, -.18, 0); add(el, pill(.06, .06), RED, [0, -.04, 0]); add(el, ring(.05, .03), FUR, [0, -.105, 0], { r: [PI / 2, 0, 0] });
    add(el, ball(.068), LEAF, [0, -.165, 0]); add(el, ball(.03, 14), LEAF, [-s * .05, -.14, .035]); J['hand' + k] = group(el, 0, -.18, .03);
    const hip = J['hip' + k] = group(root, s * .11, .54, 0); add(hip, pill(.088, .13), KNIT, [0, -.1, 0]);
    const kn = J['kn' + k] = group(hip, 0, -.24, 0); add(kn, pill(.082, .06), KNIT, [0, -.03, 0]);
    add(kn, pill(.09, .06), BOOT, [0, -.12, 0]); add(kn, ring(.085, .035), FUR, [0, -.075, 0], { r: [PI / 2, 0, 0] }); add(kn, ball(.105), BOOT, [0, -.215, .05], { s: [.92, .7, 1.4] });
  }
  const head = J.head = group(body, 0, .45, 0), H = group(head, 0, .36, 0);
  add(H, ball(.42, 40), SKIN, [0, 0, 0], { s: [1.05, .94, .96] });
  add(H, new THREE.SphereGeometry(.46, 40, 28, 0, PI * 2, 0, 1.8), HAIR, [0, .02, -.035], { r: [-.5, 0, 0], s: [1.05, 1, 1] });
  const tuft = (x, y, z, r, rz, s = [.8, 1.5, .55], c = HAIR) => add(H, ball(r), c, [x, y, z], { s, r: [-.28, 0, rz] });
  tuft(-.3, .15, .27, .12, -.42); tuft(-.16, .17, .345, .115, -.2, undefined, HAIR2); tuft(0, .185, .372, .11, .05); tuft(.15, .17, .345, .115, .25, undefined, HAIR2); tuft(.3, .15, .27, .12, .45);
  for (const s of [-1, 1]) {
    add(H, pill(.055, .22), HAIR, [s * .4, -.1, .16], { r: [0, 0, s * .06], s: [.9, 1, .7] });       // side locks
    const t = J[s > 0 ? 'tailL' : 'tailR'] = group(H, s * .41, -.06, -.14);                        // bunches, free to swing
    add(t, ball(.075), RED, [s * .03, 0, 0]); add(t, ball(.06, 16), RED, [s * .06, .075, .03], { s: [1.1, .8, .5], r: [0, 0, s * .7] }); add(t, ball(.06, 16), RED, [s * .07, -.055, .05], { s: [1.1, .8, .5], r: [0, 0, -s * .6] });
    add(t, ball(.13), HAIR, [s * .11, -.13, 0], { s: [.95, 1.25, .85], r: [0, 0, s * .35] }); add(t, ball(.115), HAIR2, [s * .16, -.29, 0], { s: [.85, 1.3, .8], r: [0, 0, s * .1] }); add(t, ball(.075), HAIR, [s * .15, -.42, 0], { s: [.8, 1.4, .8], r: [0, 0, -s * .25] });
  }
  // hat
  const hat = J.hat = group(H, .02, .245, -.05); hat.rotation.set(-.2, 0, -.1);
  add(hat, spin([[.4, 0], [.385, .1], [.3, .24], [.19, .35], [.1, .41], [0, .43]]), RED); add(hat, ring(.405, .072), FUR, [0, 0, 0], { r: [PI / 2, 0, 0], s: [1, .97, 1] });
  const tip = J.tip = group(hat, .03, .36, 0); add(tip, pill(.085, .13), RED, [.09, .015, 0], { r: [0, 0, -1.15] }); add(tip, pill(.06, .1), RED2, [.21, -.07, 0], { r: [0, 0, -.6] }); add(tip, ball(.085), FUR, [.27, -.17, 0]);
  add(hat, ball(.035, 14), 0xffffff, [-.23, .06, .335], { flat: 1 });
  // face
  const face = J.face = { eyes: [] };
  for (const s of [-1, 1]) {
    const e = group(H, s * .168, -.075, onFace(.168, .075) + .008); e.rotation.y = s * .38; e.rotation.x = .1;
    add(e, disc(.092), 0x2b1420, [0, 0, 0], { flat: 1, s: [.84, 1.22, 1] }); add(e, disc(.074), 0x8a4526, [0, -.012, .003], { flat: 1, s: [.86, 1.2, 1] }); add(e, disc(.05), 0xd98a45, [0, -.05, .005], { flat: 1, s: [1, .8, 1] }); add(e, disc(.036), 0x1d0c16, [0, -.005, .007], { flat: 1, s: [1, 1.3, 1] });
    add(e, disc(.03), 0xffffff, [.022, .048, .01], { flat: 1 }); add(e, disc(.014), 0xffffff, [-.028, -.05, .01], { flat: 1 });
    add(e, ring(.088, .013, 2.3), 0x2b1420, [0, .022, .008], { flat: 1, r: [0, 0, .42], s: [.92, 1.05, 1] }); add(e, pill(.009, .04), 0x2b1420, [s * .088, .075, .008], { flat: 1, r: [0, 0, -s * .9] });
    face.eyes.push(e);
    face['brow' + (s > 0 ? 'L' : 'R')] = add(H, pill(.011, .07), HAIR, [s * .17, .125, .385], { flat: 1, r: [0, 0, PI / 2] });
    const c = add(H, disc(.058), 0xff8f85, [s * .275, -.185, onFace(.275, .185) + .012], { flat: 1, s: [1.15, .62, 1], r: [.35, s * .68, 0] }); (face.cheeks ??= []).push(c);
  }
  add(H, ball(.018, 12), 0xe0906c, [0, -.12, .4], { flat: 1 });
  const mz = onFace(0, .21) + .012;
  face.smile = add(H, ring(.038, .01, PI), 0x8a2a35, [0, -.19, mz], { flat: 1, r: [.4, 0, PI] }); face.frown = add(H, ring(.038, .011, PI), 0x8a2a35, [0, -.235, mz], { flat: 1, r: [.4, 0, 0] });
  face.open = add(H, disc(.05), 0x8a2a35, [0, -.21, mz + .004], { flat: 1, r: [.45, 0, 0] }); add(face.open, disc(.028), 0xff8f85, [0, -.018, .003], { flat: 1, s: [1, .7, 1] });

  const stool = new THREE.Group(); add(stool, rod(.25, .25, .07), RED, [0, .43, 0]); add(stool, ring(.25, .03), FUR, [0, .45, 0], { r: [PI / 2, 0, 0] });
  for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .78; add(stool, rod(.028, .028, .42), 0xb5653a, [Math.cos(a) * .19, .2, Math.sin(a) * .19], { r: [Math.sin(a) * .12, 0, Math.cos(a) * .12] }); }
  add(stool, ring(.19, .018), 0xb5653a, [0, .17, 0], { r: [PI / 2, 0, 0] });
  const cup = new THREE.Group(); add(cup, rod(.068, .05, .13), 0xc77b3f); add(cup, rod(.071, .067, .035), 0xfbeedd, [0, .075, 0]);
  const candy = new THREE.Group(); add(candy, ball(.062, 18), 0xff4f8b); for (const s of [-1, 1]) add(candy, new THREE.ConeGeometry(.055, .08, 12), 0xffd34d, [s * .085, 0, 0], { r: [0, 0, s * PI / 2] });
  return { J, stool, cup, candy };
}

function makeSanta() {
  const { add, group, ball, pill, ring, disc, spin, rod } = kit(), SKIN = 0xf2b391, HAIR = 0xffffff, GLOVE = 0x1f8a5f, DARK = 0x33202a;
  const root = new THREE.Group(), J = { root }, body = J.body = group(root, 0, .42, 0);
  add(body, spin([[0, -.12], [.36, -.11], [.45, .04], [.455, .22], [.38, .46], [.24, .62], [0, .66]]), RED, [0, 0, 0], { s: [1, 1, .9] });
  add(body, ring(.375, .06), FUR, [0, -.1, 0], { r: [PI / 2, 0, 0], s: [1, .9, 1] }); add(body, pill(.05, .5), FUR, [0, .26, .395], { s: [1, 1, .5], r: [-.12, 0, 0] });
  add(body, ring(.452, .042), DARK, [0, .13, 0], { r: [PI / 2, 0, 0], s: [1, .9, 1.3] }); add(body, new THREE.BoxGeometry(.18, .15, .05), GOLD, [0, .13, .425]); add(body, new THREE.BoxGeometry(.1, .075, .06), DARK, [0, .13, .43], { bare: 1 });
  for (const [k, s] of [['L', 1], ['R', -1]]) {
    const sh = J['sh' + k] = group(body, s * .33, .5, 0); add(sh, pill(.105, .15), RED, [0, -.12, 0]);
    const el = J['el' + k] = group(sh, 0, -.25, 0); add(el, pill(.095, .08), RED, [0, -.05, 0]); add(el, ring(.08, .042), FUR, [0, -.14, 0], { r: [PI / 2, 0, 0] }); add(el, ball(.098), GLOVE, [0, -.225, 0]); add(el, ball(.045, 14), GLOVE, [-s * .07, -.19, .05]); J['hand' + k] = group(el, 0, -.25, .02);
    const hip = J['hip' + k] = group(root, s * .19, .36, 0); add(hip, pill(.14, .06), RED2, [0, -.06, 0]); add(hip, pill(.135, .05), DARK, [0, -.19, 0]); add(hip, ball(.15), DARK, [0, -.275, .07], { s: [.95, .62, 1.4] });
  }
  const H = J.head = group(body, 0, .86, .02);
  add(H, ball(.33, 36), SKIN, [0, 0, 0], { s: [1.04, .96, .95] }); for (const s of [-1, 1]) add(H, ball(.07), SKIN, [s * .34, -.02, 0], { s: [.6, 1, .8] });
  for (const [x, y, z, r] of [[-.27, -.12, .1, .13], [.27, -.12, .1, .13], [-.17, -.24, .17, .15], [.17, -.24, .17, .15], [0, -.3, .2, .17], [-.09, -.43, .19, .13], [.09, -.43, .19, .13], [0, -.54, .19, .1]]) add(H, ball(r, 22), HAIR, [x, y, z]);
  for (const s of [-1, 1]) add(H, ball(.1, 22), HAIR, [s * .09, -.115, .315], { s: [1.25, .6, .7], r: [0, 0, -s * .35] });
  add(H, ball(.058, 18), 0xee7f6d, [0, -.045, .345]);
  J.mouth = add(H, disc(.05), 0x8a2a35, [0, -.185, .37], { flat: 1, s: [1, .6, 1] });
  J.eyes = []; for (const s of [-1, 1]) { const e = group(H, s * .115, .055, .31); e.rotation.y = s * .3; add(e, disc(.034), DARK, [0, 0, 0], { flat: 1, s: [.9, 1.25, 1] }); add(e, disc(.012), 0xffffff, [.009, .014, .003], { flat: 1 }); J.eyes.push(e); add(H, pill(.024, .06), HAIR, [s * .12, .135, .305], { r: [0, 0, PI / 2 + s * .2], s: [1, 1, .7] }); add(H, disc(.05), 0xff8f7d, [s * .205, -.035, .262], { flat: 1, s: [1.1, .7, 1], r: [0, s * .65, 0] }); }
  const hat = J.hat = group(H, 0, .16, -.02); hat.rotation.set(-.16, 0, .1); add(hat, spin([[.325, 0], [.31, .1], [.24, .23], [.15, .33], [.07, .38], [0, .4]]), RED); add(hat, ring(.325, .065), FUR, [0, 0, 0], { r: [PI / 2, 0, 0] });
  const tip = J.tip = group(hat, -.02, .33, 0); add(tip, pill(.07, .12), RED, [-.08, .01, 0], { r: [0, 0, 1.15] }); add(tip, pill(.05, .09), RED2, [-.19, -.06, 0], { r: [0, 0, .6] }); add(tip, ball(.075), FUR, [-.24, -.15, 0]);
  // the red packet of toffees
  const bag = new THREE.Group(); add(bag, spin([[0, -.44], [.15, -.43], [.22, -.33], [.2, -.17], [.09, -.05], [.075, -.01], [.13, .06]]), 0xd3142b, [0, 0, 0], { s: [1, 1, .8] }); add(bag, ring(.082, .022), GOLD, [0, -.035, 0], { r: [PI / 2, 0, 0], s: [1, .8, 1] });
  add(bag, new THREE.CircleGeometry(.075, 5), GOLD, [0, -.27, .178], { flat: 1, r: [0, 0, PI / 2] });
  return { J, bag };
}
window.Models = { girl: makeGirl, santa: makeSanta };
}
