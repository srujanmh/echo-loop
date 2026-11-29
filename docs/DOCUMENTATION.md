# ECHO LOOP: Game Documentation and Walkthrough

**TEAM-VOID** · Srujan M Hadagali · Out of Bounds Round 2, 29 Nov 2026
**Play:** https://srujanmh.github.io/echo-loop/ · **Code:** https://github.com/srujanmh/echo-loop

## 1. Overview
ECHO LOOP is a 2D browser puzzle-platformer built with HTML5, JavaScript and Phaser 3 (Arcade physics). Every 10 seconds time rewinds and your previous run replays as an **echo** that cooperates with you. You solve each room by being your own accomplice: stand on a plate as your echo, then walk through the door as yourself.

## 2. Core rules
- A loop lasts **10 seconds**, or until you press **Q** to rewind early.
- When a loop ends, your recorded run becomes an echo (cyan ghost). Up to **3 echoes** stack, the oldest dropping off.
- **Plates** open doors of the same colour while you, an echo or a crate stands on them.
- **Spikes** send you back to the start of the loop (the failed run is not saved as an echo).
- Reach the green **portal** to clear the level. Shards add score.
- Score: 1000 + 200 per shard, minus time, deaths and extra loops. Ranks S, A, B, C. Best times are saved in the browser.

## 3. Controls
| Action | Keys |
|---|---|
| Move | A D / ← → |
| Jump | Space / W / ↑ |
| Rewind early | Q |
| Restart level | R |
| Pause | Esc / P |
| Mute | M |
Touch buttons appear on phones and tablets.

## 4. Special mechanism: THE DOMINO PROTOCOL (Path A)
Built after the 3:00 PM reveal. One action sets off connected consequences across linked systems:
1. A plate is pressed by the player, an echo or a crate.
2. Linked **spike rows retract** and linked **latches release**.
3. A released **crate falls** and lands on the next plate.
4. That plate triggers the next link (more latches, doors).

A live **CHAIN REACTION ×N** counter shows the chain length. It combines with the echo mechanic: an echo can set off the whole chain while you run ahead.

## 5. Walkthrough
| # | Level | Solution |
|---|---|---|
| 1 | BOOT | Run and jump to the portal. Shards sit on the platforms. |
| 2 | FIRST ECHO | Walk to the plate and stand on it. Press **Q**. Your echo holds the plate; run through the open door. |
| 3 | TWO KEYS | Loop 1: stand on plate A, press Q. Loop 2: stand on plate B, press Q. Loop 3: run through both doors. |
| 4 | HIGH GROUND | Hop the platforms (spikes below) to the high plate, press Q, then repeat the climb and drop to the ground past the door. |
| 5 | RELAY | Loop 1: hold plate A, Q. Loop 2: pass door A, stand on plate B, Q. Loop 3: run through both doors and jump the spikes. |
| 6 | DOUBLE DECK | Loop 1: hold plate A, Q. Loop 2: pass door A, climb the three platforms to plate B, Q. Loop 3: climb again and drop to the exit. |
| 7 | TRIPLE LOCK | Use three loops to put echoes on plates A, B and C, then run through the three doors, hopping the single spikes. |
| 8 | CLIMB AND HOLD | Loop 1: climb to the high plate, Q. Loop 2: pass door A and stand on the ground plate, Q. Loop 3: climb, drop, run to the exit. |
| 9 | FIRST DOMINO | Step on the plate and keep moving: spikes retract, a crate drops onto the ledge plate and the door opens (chain of 4). |
| 10 | CASCADE | Climb to the first plate. A crate falls onto the second plate, which releases a second crate onto the third plate and opens the exit door (chain of 5). |

## 6. Technical notes
- Echo playback is time-based: each run records position samples and replays them by interpolation, so echoes can hold plates and trigger chains.
- `src/mechanics.js` is a registry for rule modifiers; the Domino system lives in `domino()` in `src/scenes.js` with level pieces in `src/levels.js`.
- No image or audio files: sprites are drawn in code and sound is synthesised with Web Audio. Phaser 3.90 (MIT) is the only library.
- Automated headless-browser bots cleared the levels during development.

## 7. AI and asset disclosure
Game code was written with AI assistance (Anthropic's Claude) during the 12-hour window, directed by the team leader. No third-party assets other than Phaser 3.90.0 (MIT).

## 8. Known limitations
Arcade physics only; audio starts after the first click or key press; progress is stored per browser; touch controls were tested in emulation only; crates in open areas can be pushed off plates.
