let solid = false, held = false;
const setSolid = v => { if (v !== solid) { solid = v; mishti.solid(v); } };
const pet = new Pet({ parent: document.body, size: 130, floor: innerHeight });
addEventListener('resize', () => { pet.floorY = innerHeight; });
const santa = new Santa(document.body, pet, 145), snow = new Snow(document.body, pet, .6);
let armed = 0, talk;   // drawing mode: the overlay takes the next gesture, then lets go
const world = new StepWorld(document.body, pet, { mouse: () => !!armed, wheel: () => !!armed, done: ok => { if (ok) disarm(); } });
talk = new Talk(world);
function disarm() { clearTimeout(armed); armed = 0; document.body.style.cursor = ''; setSolid(false); }
function arm() { clearTimeout(armed); armed = setTimeout(function end() { if (world.active) armed = setTimeout(end, 1000); else disarm(); }, 10000); document.body.style.cursor = 'crosshair'; setSolid(true); pet.say('Seedhi banao!', 3); }
mishti.onWindows(list => pet.setPlatforms(list));
mishti.onCommand((name, v) => {
  if (name === 'size') pet.setSize(v);
  if (name === 'say') pet.say(v, 6);
  if (name === 'water') pet.say(line('water'), 8);
  if (name === 'draw') armed ? disarm() : arm();
  if (name === 'tell') talk.tell(v);
  if (name === 'winter') { santa.show(v); snow.show(v); }
  if (name === 'sound') { Sound.on = Voice.on = v; if (!v) Voice.hush(); }
  if (name === 'drop') pet.drop();
});
// The overlay lets clicks through, except while the pointer is on Mishti.

addEventListener('pointerdown', () => { held = true; });
addEventListener('pointerup', () => { held = false; });
addEventListener('mousemove', e => {
  pet.look = { x: e.clientX, y: e.clientY };
  const over = h => { const r = h.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; };
  setSolid(!!armed || held || over(pet.hit) || (pet.santa && over(santa.hit)));
});
