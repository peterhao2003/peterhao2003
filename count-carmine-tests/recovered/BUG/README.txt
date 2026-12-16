Bug hunt kit for the game "Count Carmine" (a single-file canvas game, about 3880 lines, many lines are very long).
  src/index.html            read-only copy of the live game, version 1.3.2. NEVER edit it; copy it into your own folder.
  run.sh test.js DIR [page] injects test.js into the page (default src/index.html) and runs it in headless Chrome as a file:// page
                            with a fresh profile in DIR; prints ok/FAIL lines, data and uncaught page errors.
  apply.py edits.json in out  applies [{old_text,new_text}] edits (each old_text must be unique) to make a patched copy.
  smoke.js                  minimal test: start a run and step the game 5 s.
  example-gameplay-test.js  a big real test file: shows helpers (fresh(), stage(), foe(), run(sec) with step(DT), castle()) and
                            how to drive the game synchronously. Copy its header (rec/finish) and helpers.
  example-save-test.js      a save-file test (needs server.py; you will most likely not need it).
The game's globals are reachable from the test (P = hero, B = Count Carmine, enemies, SAVE, RUN, gs, mode, step(dt), setupStage, ...).
Set window.__noCamp=1 first, as the examples do. Use grep -n / sed -n / python to read slices of src/index.html; read only what you need.
