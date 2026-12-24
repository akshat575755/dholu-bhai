# Dholu Bhai, a desktop pet who talks back

A small 3D boy who sits on your windows drinking chai. Take the window away and he falls and complains.

**Play now, nothing to install:** https://akshat575755.github.io/dholu-bhai/

## Run it (Mac)
1. Install Node.js LTS from nodejs.org.
2. In Terminal, go to this folder: `cd ` then drag the folder in, press Enter.
3. `npm install`
4. `npm start`

"Dholu" appears in the menu bar: size, water reminder, knock him down, quit.

## What he does
- Sits on the top edge of your open windows and drinks chai.
- Close, minimise or quickly drag that window away and he falls, then complains.
- Move it slowly and he rides along.
- Click to poke, drag to lift, throw if you like.

## Steps you draw
Swipe sideways with two fingers. Steps alternate between ice and fire, and each gets a number.

- **Baraf Ka Dhokha (ice):** safe for 1 second, then it cracks, and at 3 seconds it breaks. He falls onto a lower fire step if there is one.
- **Aag Ka Gola (fire):** it burns his feet at once and he jumps to the next step or down. It burns out after 3 landings.

In the Mac app press Control + Option + I first (or "Draw a step" in the menu), so your normal scrolling isn't affected.

## Talk to him
In Chrome or Safari, tap **Talk to Dholu Bhai** once and just speak, in Hindi, English or Hinglish. He answers out loud. In the Mac app press Control + Option + B and type, or use Mac dictation.

| Say | What happens |
|---|---|
| Dholu Bhai, baraf pe kood / aag pe kood | He jumps there. If there is no such step he complains; say "haan, bana do" and he makes it |
| step 2 pe jao | Goes to that step |
| isko aag bana do / aag ka gola banao | Changes or adds a step |
| step 2 tod do, neeche aao, sab hatao | Breaks one, comes down, clears all |
| naacho, joke sunao, kaise ho, chai, chup | Dances, jokes, chats, stays quiet for a minute |

Listening uses your browser's own speech service, which may send audio to the browser's maker. This project itself records and sends nothing.

On Windows he runs too, but only on the bottom of the screen for now.

## Change him
- `lines.js`: everything he says
- `steps.js`: ice, fire and commands
- `talk.js`: what he understands and which list he answers from
- `voice.js`: listening and speaking
- `sound.js`: every sound, made in code
- `pet.js`: `buildModel()` is his look (colours are on one line), `animate()` is how he moves
- `windows-mac.js`: reads window positions and sizes. No titles, no contents, nothing leaves your computer.

## Licence
MIT. Dholu's 3D look is made in code; the 3D library is three.js (MIT).
