# axe-fin: a more dramatic FIN[2] (axe finisher) on base.html 1.6.2

Task: owner asked "make a more dramatic axe kill boss animation". Redesign FIN[2] (w2-fin-a's "Timber", prefix fa) in place.
Prefix for new names: fx? NO (fx is a game global). Use `faX` / `fax` (checked unused in base before adding).

## Status
- [ ] film the current scene (warlord, golem, count; whole + zoom) -> films/old_*.png
- [ ] design the new beat sheet (below)
- [ ] build: edits.json (replace FIN[2] body + add recipes), page.html
- [ ] tests: t_fa.js (copy, update length/beat checks), my own t_ax.js, smoke, suite
- [ ] film new scene on warlord / golem / count, look, improve

## Notes
- base.html 1.6.2: FIN[2] at ~line 7162 to 7263, faWave/faRap above it, sfxDef of fin_ recipes right after (7266..).
- hst (hit-stop) pauses step() in frame() only: tests that call step() ignore it. Scene clock does not advance during hst.
- t_fa.js pins: axe length 3.4 (minis) and 4.0 (count), end mark |P.x-o.x| = hw+48, Count win within 7 s.
