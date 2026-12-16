# Count Carmine: work in progress (saved 2026-12-08 when the Mac was closed)

Nothing here is live yet: the game you play (`../../count-carmine/index.html`, version 1.4.0) is unchanged.
Everything below ships together as ONE update, 1.5.0, once the journeys are finished.

## Done and tested — `updates/combo.html`
- Save seal (save files and save codes changed by hand are refused) and SHA-256 (PBKDF2) password locks — `build.py`
- Shields: Knight's with every weapon, Throwing with sword + spear, Tower with sword + spear + axe — `feat.py`
- Each forge enhancement makes the weapon's hold-G skill last 10% longer — `feat.py`
- Touching a foe knocks you back about 45 px (a plain dash bounces off) — `feat.py`
- Distinct throw animations for the knife, the daggers and the blood orbs — `anim/anim-edits.json`
Built as: v140.html -> build.py -> v141.html -> feat.py -> feat.html -> anim edits -> combo.html

## Still to do — `journeys/`
The between-island journey scenes (bridge, climb, trail, cave, castle stairs, ridge, ruins, falls).
The core engine is built (`journeys/core/`); the 8 scenes had just started when the work was paused.
Then: merge into combo.html, version 1.5.0, run all tests, ship.

To continue: open Claude Code in your home folder and say "claude continue".
