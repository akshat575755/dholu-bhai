# Mishti Ki Masti

A small 3D girl for kids to play with (and grown-ups too). On a computer she sits on your windows. Jump her onto ice and fire, then let her have a toffee break with Santa. She talks in Hindi.

**Play now, nothing to install:** https://akshat575755.github.io/mishti-ki-masti/

## How to play
- **Swipe sideways with two fingers** to make a step, or press **Baraf** (ice) or **Aag** (fire). Swipes alternate between the two.
- **Baraf Ka Dhokha (ice):** cracks after 1 second and breaks at 3. She falls onto a lower fire step if there is one.
- **Aag Ka Gola (fire):** burns her feet at once, so she jumps off. It burns out after 3 landings.
- **Toffee break:** after 3 tumbles she is tired. She goes to Santa, eats 3 toffees and won't be disturbed. Then she's ready again.
- **Tap Santa:** "Ho! Ho! Ho!", and he pulls out a toffee just for you. Tap, lift or throw Mishti.
- **Buttons:** she tells jokes and riddles, dances and chats. She finishes one thing before the next, and asks for patience if you press too much.

## Run it on a Mac
1. Install Node.js LTS from nodejs.org.
2. In Terminal, go to this folder: `cd ` then drag the folder in, press Enter.
3. `npm install`
4. `npm start`

"Mishti" appears in the menu bar with commands, size, sounds, Santa and snow, a water reminder, and quit. She sits on your real windows. To draw a step press Control + Option + I, then swipe sideways with two fingers.

On Windows it runs too, but only on the bottom of the screen for now.

## Change things
- `lines.js`: everything they say, in Roman and in Hindi for the voice
- `model.js`: how they look
- `pet.js`: how Mishti moves and behaves
- `santa.js`: Santa, toffees and snow
- `steps.js`: ice and fire
- `talk.js`: what the command buttons mean
- `sound.js`, `voice.js`: sounds (made in code) and speech (your browser's own)
- `windows-mac.js`: reads window positions and sizes on a Mac. No titles, no contents.

Nothing is recorded, stored or sent anywhere.

## Licence
MIT. The characters are made in code; the 3D library is three.js (MIT).
