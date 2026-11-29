# ECHO LOOP: Full Game Documentation and Walkthrough

**TEAM-VOID** · Srujan M Hadagali · Out of Bounds Round 2 (Code Variant), 29 Nov 2026
**Play:** https://srujanmh.github.io/echo-loop/ · **Code:** https://github.com/srujanmh/echo-loop

## 1. Overview
ECHO LOOP is a 2D browser puzzle-platformer built with HTML5, JavaScript and Phaser 3 (Arcade physics). The twist: every 10 seconds time rewinds and your previous run replays as an **echo** that cooperates with you. You solve each room by being your own accomplice. Stand on a plate as your echo, then walk through the door as yourself.

**Genre:** puzzle-platformer. **Platform:** desktop browser (touch buttons appear on phones and tablets). **Levels:** 10.

## 2. Design goals
- **One idea, many puzzles.** The only verb is "record, rewind, cooperate with your past self", so every level is a new question about timing and order.
- **Readable rules.** Colour-matched plates and doors, a visible timer bar, and a live echo counter make cause and effect clear.
- **Short loops, low frustration.** A failed run costs at most 10 seconds, and the level can be restarted at any time.
- **Extensible.** A mechanics registry lets new rules be added as a single module without rewriting the game, which is how the special mechanism was added after the reveal.

## 3. How the game works
### 3.1 The loop
- A loop lasts **10 seconds**, or until you press **Q** to rewind early.
- While you play, the game records your position over time. When the loop ends, that recording becomes an **echo** (a cyan ghost) that replays your run from the spawn point.
- Up to **3 echoes** stack. When a fourth is created, the oldest disappears.
- If you die on spikes, you respawn at the start and the failed run is **not** saved as an echo, so mistakes never haunt you.

### 3.2 Pieces you meet
| Piece | Behaviour |
|---|---|
| Plate | Pressed while the player, an echo or a crate stands on it. Glows and sinks when active. |
| Door | Coloured to match its plate. Open while that plate is pressed. It never closes on someone standing in the doorway. |
| Spikes | Instant reset of your current loop. Echoes ignore spikes. |
| Shards | Optional collectibles worth score. They stay collected across loops. |
| Portal | The green exit. Touch it to clear the level. |
| Latch (domino) | A coloured block that holds a crate until its plate is triggered. |
| Crate (domino) | A pushable physics box. It presses plates when it lands on them. |
| Retractable spikes (domino) | Spike rows that vanish when their plate is triggered. |

### 3.3 Scoring and ranks
Score is 1000, plus 200 per shard, minus time, deaths and extra loops, with a minimum of 100. Ranks are S, A, B and C. Best times and unlocked levels are saved in your browser.

## 4. Controls
| Action | Keys |
|---|---|
| Move | A D / ← → |
| Jump (variable height, with coyote time and jump buffering) | Space / W / ↑ |
| Rewind early and save an echo | Q |
| Restart the level | R |
| Pause | Esc / P |
| Mute | M |
| Menus | Up / Down and Enter, or click |
Touch: on-screen move, jump and rewind buttons appear automatically on touch devices.

## 5. Special mechanism: THE DOMINO PROTOCOL (Path A)
Built after the 3:00 PM reveal. One action sets off connected consequences across interlinked systems.

**Chain logic**
1. A plate is pressed by the player, an echo or a crate.
2. All **spike rows** linked to that plate retract (with a staggered animation and particles).
3. All **latches** linked to that plate release, and any crate resting on them falls.
4. The falling crate lands on another plate. That plate fires its own links (more latches, spikes, doors), and so on.
5. A live **CHAIN REACTION ×N** counter shows how many consequences fired.

Chain state resets on every rewind, so each loop is a fresh cascade. It also combines with the echo mechanic: an echo can start the whole chain while you run ahead.

**Where to see it:** level 9 FIRST DOMINO (chain of 4) and level 10 CASCADE (chain of 5).

## 6. Detailed walkthrough
Each solution describes one working approach. Use **Q** to end a loop early once your echo is in position.

### Level 1: BOOT
Goal: learn to move and jump. Run right, hop the three floating platforms to collect the shards if you like, and enter the portal.

### Level 2: FIRST ECHO
1. Walk to the cyan plate on the ground and stand on it. Wait a moment.
2. Press **Q**. You return to the start and a cyan echo replays your walk.
3. The echo stands on the plate, holding the cyan door open. Run through the door to the portal.

### Level 3: TWO KEYS
1. Loop 1: stand on the cyan plate, press **Q**.
2. Loop 2: your first echo holds the cyan plate. Walk to the magenta plate, stand on it, press **Q**.
3. Loop 3: two echoes hold both plates. Run through both doors to the portal.

### Level 4: HIGH GROUND
Spikes cover the ground, so you must use platforms.
1. Hop the three stair platforms up to the high cyan plate and stand on it. Press **Q**.
2. In loop 2 the echo holds the plate. Climb the same stairs, then drop from the top platform to the safe ground beyond the spikes.
3. Run through the open door to the portal.

### Level 5: RELAY
The second plate is hidden behind the first door.
1. Loop 1: hold the cyan plate, **Q**.
2. Loop 2: the echo opens door A. Pass it, stand on the magenta plate, **Q**.
3. Loop 3: both echoes hold the plates. Run through both doors and jump the three-tile spike patch.

### Level 6: DOUBLE DECK
1. Loop 1: hold the cyan plate, **Q**.
2. Loop 2: pass the cyan door, then climb the three platforms over the spike field to the magenta plate. Stand on it, **Q**.
3. Loop 3: climb the platforms again (the first echo opens door A, the second holds door B), then drop to the exit.

### Level 7: TRIPLE LOCK
Three plates, three doors, and single spikes between the doors.
1. Loops 1 to 3: stand on plate A, **Q**. Stand on plate B, **Q**. Stand on plate C, **Q**. All three echoes now hold plates.
2. Loop 4: run right, hopping each single spike tile between the doors, to the portal.

### Level 8: CLIMB AND HOLD
1. Loop 1: climb the stairs to the high cyan plate, **Q**.
2. Loop 2: the echo holds the high plate. Climb again, drop to the ground, pass the cyan door, stand on the magenta ground plate, **Q**.
3. Loop 3: climb, drop and run through both doors to the portal.

### Level 9: FIRST DOMINO (chain of 4)
1. Run right and step on the plate. Keep moving.
2. The spike row ahead retracts, the latch releases the crate, the crate falls onto the high ledge plate (out of your reach) and the door opens.
3. Run through the door to the portal.

### Level 10: CASCADE (chain of 5)
1. Climb the stairs to the first plate and step on it.
2. A crate drops onto the second plate (on a ledge you cannot reach), which releases a second crate onto the third plate and opens the exit door.
3. Jump down past the spikes and run to the portal.

## 7. Tips
- Press **Q** as soon as your echo is in position. Shorter loops mean faster solves and better scores.
- If you are stuck, restart with **R**. It clears all echoes.
- Echoes ignore spikes, so an echo can stand on a plate surrounded by hazards that would stop you.
- Watch the timer bar. It turns red in the last 2.5 seconds.
- Shards are optional but give rank points. Some sit on platforms that need a precise jump.

## 8. Architecture
```
index.html            page shell and script order
src/config.js         constants (gravity, speeds, loop length, colours)
src/save.js           SaveManager (localStorage with in-memory fallback)
src/audio.js          AudioManager (synthesised SFX and music, Web Audio)
src/mechanics.js      Mechanics registry (hooks: onLevelStart, onUpdate, onRewind, onDeath, modifyInput)
src/levels.js         level data and builder (walls, spikes, plates, doors, shards, latches, crates)
src/scenes.js         Boot, Menu, How-to, Level Select and Game scenes (player, echoes, doors, domino chain)
lib/phaser.min.js     Phaser 3.90.0 (MIT)
```
**Echo playback.** Each run stores timed position samples. Echoes read the samples by interpolation, so they stay in sync regardless of frame rate.
**Doors and plates.** Plate state is recomputed every frame from the positions of the player, echoes and crates. A door will not close while someone stands in it.

## 9. Testing
Levels were verified with automated headless-browser bots that injected key input and checked for level completion, deaths and chain length. The bots cleared levels 1 to 10 (chains of 4 and 5 on levels 9 and 10). Occasional bot failures came from low frame rates in the headless browser, not from level design.

## 10. AI and asset disclosure
- **Code:** written with AI assistance (Anthropic's Claude) during the 12-hour window, directed by the team leader.
- **Graphics:** no image files, everything is drawn procedurally in code.
- **Audio:** no audio files, SFX and music are synthesised with the Web Audio API.
- **Library:** Phaser 3.90.0 (MIT), installed from npm.
- **Fonts:** system fonts only.

## 11. Known limitations
- Phaser Arcade physics only, so no rotation or rope physics.
- Audio starts after the first click or key press, per browser autoplay rules.
- Progress and best times are stored per browser, with no online leaderboard.
- Touch controls were tested in emulation only.
- Crates in open areas can be pushed off plates, so the domino levels place landing plates out of the player's reach.

## 12. Possible future work
More domino pieces (conveyors, switches that reverse a chain), a level editor, an online leaderboard and gamepad support.
