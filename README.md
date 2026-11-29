# ECHO LOOP

**TEAM-VOID** · Srujan M Hadagali · Out of Bounds Round 2 (Code Variant), 29 Nov 2026

A 2D browser puzzle-platformer. Every 10 seconds time rewinds, and your previous run replays as an **echo** that cooperates with you: stand on a pressure plate as your echo, then walk through the door as yourself. Stack up to three echoes to solve chain puzzles.

**Play online:** https://srujanmh.github.io/echo-loop/

**Documentation and walkthrough:** [docs/DOCUMENTATION.md](docs/DOCUMENTATION.md) ([PDF](docs/ECHO-LOOP-Documentation.pdf))

## Objective
Reach the green portal in each level. Plates open doors of the same colour while someone (you or an echo) stands on them. Spikes send you back to the start of the loop. Collect shards for score.

## Special mechanism: THE DOMINO PROTOCOL (Path A)
Built after the 3:00 PM reveal. One action sets off a chain of connected consequences across interlinked systems:

1. A **plate** is pressed by the player, an echo, or a **crate**.
2. Linked **spike rows retract** and linked **latches release**.
3. A released **crate falls** under gravity and lands on the next plate.
4. That plate triggers the next link (more latches, doors) and so on.

A live **CHAIN REACTION ×N** counter shows how many consequences fired. Levels 9 FIRST DOMINO (chain of 4) and 10 CASCADE (chain of 5) are built around it. It combines with the echo mechanic: an echo can set off the whole chain while you run ahead. Implementation: `domino()` in `src/scenes.js` plus `latch`, `crate` and retractable `spike` ops in `src/levels.js`; the `Mechanics` registry in `src/mechanics.js` is the extension point.

## Controls
| Action | Keys |
|---|---|
| Move | `A` `D` / `←` `→` |
| Jump | `SPACE` / `W` / `↑` |
| Rewind early (saves an echo) | `Q` |
| Restart level | `R` |
| Pause | `ESC` / `P` |
| Mute | `M` |

Touch buttons appear automatically on phones and tablets.

## Technologies
HTML5, CSS3, JavaScript, **Phaser 3.90** (Arcade physics), Web Audio API.

## Run locally
```bash
python3 -m http.server 8080   # or any static server
# open http://localhost:8080
```
No build step is needed. The game is static and can be hosted on GitHub Pages.

## Structure
```
index.html            page shell and script order
src/config.js         constants
src/save.js           SaveManager (localStorage with in-memory fallback)
src/audio.js          AudioManager (synthesised SFX and music)
src/mechanics.js      Mechanics registry: extension point for new rules
src/levels.js         level data (tile-based builder, incl. domino pieces)
src/scenes.js         Boot, Menu, How-to, Level select, Game scenes
lib/phaser.min.js     Phaser 3.90.0 (MIT)
```

## Levels
1 BOOT · 2 FIRST ECHO · 3 TWO KEYS · 4 HIGH GROUND · 5 RELAY · 6 DOUBLE DECK · 7 TRIPLE LOCK · 8 CLIMB AND HOLD · 9 FIRST DOMINO · 10 CASCADE

## Team
- **Team name:** TEAM-VOID
- **Participant:** Srujan M Hadagali
- **GitHub:** srujanmh

## Known limitations
- Phaser Arcade physics only; no rotation or rope physics.
- Crates can be pushed off plates by the player in open areas; the domino levels place landing plates out of reach on purpose.
- Audio starts after the first click or key press (browser autoplay rules).
- Progress and best times are stored per browser in `localStorage`.
- Touch controls were tested in emulation only.

## AI and asset disclosure
- **Code:** written with AI assistance (Anthropic's Claude) during the 12-hour build period, then tested with automated browser bots.
- **Graphics:** no image files; every sprite and tile is drawn in code at runtime.
- **Audio:** no audio files; all SFX and music are synthesised with the Web Audio API.
- **Library:** [Phaser 3.90.0](https://phaser.io) (MIT), installed from npm into `lib/`.
- **Fonts:** system fonts only.
- **License:** MIT.
