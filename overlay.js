let solid = false, held = false;
const setSolid = v => { if (v !== solid) { solid = v; dholu.solid(v); } };
const pet = new Pet({ parent: document.body, size: 130, floor: innerHeight });
addEventListener('resize', () => { pet.floorY = innerHeight; });
let armed = 0, talk;   // drawing mode: the overlay takes the next gesture, then lets go
const world = new StepWorld(document.body, pet, { mouse: () => !!armed, wheel: () => !!armed, done: ok => { if (ok) disarm(); } });
talk = new Talk(world);
function disarm() { clearTimeout(armed); armed = 0; document.body.style.cursor = ''; setSolid(false); }
function arm() { clearTimeout(armed); armed = setTimeout(function end() { if (world.active) armed = setTimeout(end, 1000); else disarm(); }, 10000); document.body.style.cursor = 'crosshair'; setSolid(true); pet.say('Seedhi banao!', 3); }
// The command box. On a Mac, dictation works in it too.
const ask = document.getElementById('ask');
function openAsk() { ask.hidden = false; ask.value = ''; setSolid(true); dholu.typing(true); setTimeout(() => ask.focus(), 60); }
function closeAsk() { if (ask.hidden) return; ask.hidden = true; dholu.typing(false); setSolid(false); }
ask.addEventListener('keydown', e => { if (e.key === 'Escape') closeAsk(); if (e.key === 'Enter' && !e.isComposing) { const t = ask.value.trim(); closeAsk(); if (t) talk.tell(t); } });
ask.addEventListener('blur', closeAsk);
dholu.onWindows(list => pet.setPlatforms(list));
dholu.onCommand((name, v) => {
  if (name === 'size') pet.setSize(v);
  if (name === 'say') pet.say(v, 6);
  if (name === 'water') pet.say(line('water'), 8);
  if (name === 'draw') armed ? disarm() : arm();
  if (name === 'ask') openAsk();
  if (name === 'sound') { Sound.on = Voice.on = v; if (!v) Voice.hush(); }
  if (name === 'drop') pet.drop();
});
// The overlay lets clicks through, except while the pointer is on Dholu.

addEventListener('pointerdown', () => { held = true; });
addEventListener('pointerup', () => { held = false; });
addEventListener('mousemove', e => {
  pet.look = { x: e.clientX, y: e.clientY };
  const r = pet.hit.getBoundingClientRect();
  setSolid(!ask.hidden || !!armed || held || (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom));
});
