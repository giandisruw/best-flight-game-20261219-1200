# Sky Courier: Ring Run over the Azure Isles

[![make.fun](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/giandisruw/best-flight-game-20261219-1200/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/giandisruw/best-flight-game-20261219-1200/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)

You are the mail pilot of the Azure Isles, flying a little cream-and-crimson
prop plane out of Port Saffron. Ten glowing courier rings loop around the
archipelago — over patchwork fields, the pastel town and its lighthouse,
past sailboats and gulls, and up around snow-capped Mount Aurelia. Thread
every ring in order before the daylight runs out, then bring her home and
land gently on the island strip. Each level tightens the rings, shortens
the day, and adds crosswind gusts.

Everything is one self-contained `game/index.html`: a canvas pseudo-3D
renderer (layered terrain, sea glitter, drifting cloud shadows, a detailed
chase-cam aeroplane with spinning prop and strobing nav lights, plus a
lit-instrument cockpit view), synthesized WebAudio engine/wind/chime
sounds, and no external assets or network requests of any kind.

## How to play

Open `game/index.html` in any modern browser and press **Enter** (or click).

- **↑ / W** climb · **↓ / S** descend
- **← → / A D** bank and turn · **Q / E** rudder
- **Shift** throttle up · **Ctrl** throttle down · **Space** boost
- **Mouse hold** steer toward the pointer
- **C** cockpit / chase camera · **P** pause · **R** restart
- **M** mute · **H** help overlay

## The loop

1. Follow the gold guidance arrow to the next ring; the compass tape,
   speed/altitude tapes, artificial horizon and minimap keep you oriented.
2. Fly through each ring: up to 500 points for a centred pass, plus
   6 seconds of daylight. Cyan rings are still to come, green are done.
3. Mind the stall warning — too slow and the nose drops until you add
   power. Terrain, sea and a crooked arrival all end the run.
4. After the last ring, line up with the yellow centreline at Port
   Saffron and touch down softly for the landing, time and smoothness
   bonuses. Then the next level begins.

A staged demo mode (`?demo=1&scene=1..4`) poses the aeroplane in four
scenes — ring run, final approach, Mount Aurelia, and the cockpit — using
the game's own renderer and HUD; the entry screenshots were taken from it.

## Entry layout

- `main.ts` — copies `game/` and `screenshots/` to the output directory
  (`MAKEFUN_OUTPUT_DIR`, default `/output`) and writes `dossier.json`
  with the vendored `vendor/makefun-game.ts` `buildDossier`.
- `game/index.html` — the complete game.
- `screenshots/` — four 1280×720 renders of the game itself.
- `LICENSE` — MIT.

Built for make.fun — referral code 0txwmf1m
