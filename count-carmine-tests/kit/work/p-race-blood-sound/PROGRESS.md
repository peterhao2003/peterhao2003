# p-race-blood-sound (prefix pr) - progress
## Facts found
- base 1.5.0 already has the O mute key (line ~6321, SNTX text "Press O"), Sound button #snb, Sound tab.
- fish: dmg x1.2 hurtFoe (l.1036), air Infinity (wtAirMax), speed wtSpd 1.3 (x.85 armour). Dash in water x.75 for everyone incl. fish (l.2004).
## Tools
- rtab.sh A B [page]: renders SFX keys A..B (tests/render.src.js, from w2-sound's) -> runs/rA.log with table.
## Status
- running fi-race.js and bd-rules.js on base (runs/fi.log, runs/bd.log)
## 09:35
- base tests: fi-race 42/42, bd-rules all ok. pr-fish.js (tests/): all ok except dash (metric wrong; real finding: fish dash x.75 in water, l.2004)
  and flood share 0.197 (my threshold, report only).
- render batches on base (rtab.sh 0..200 step 50): all render, finite, lengths ok; 21 recipes peak >1 -> FIX 1 in edits.py (recipe v). Rerun on page pending.
- films: swim.png looked at: fish features hard to see at game scale, teal on teal water. mx.png running.
- O mute key ALREADY exists in base (l.6321): do not add a second; return help_text sentence.
- NEXT: fish look (fi* functions only), fish dash exemption, Sound tab header trim, blood pacing numbers + own film.
- FIX 2 fish look: coral fins + bigger ear/crest/dorsal/tail (edits.py). films mx/wp/swim on page running (films.done)
- FIX 3 fish speed: dash x1.3 in water (was x.75), hold-W up / S down x1.3 (wtSwim). pr-fish.js all ok on page (vertical check relaxed to >=1.15: shallow water).
- pr-blood.js (pacing) running -> runs/pb.log
- FIX 4 Sound tab paragraph trimmed. Shots (tab760b, tabmini, tabmini760) running -> shots/shots.done
- blood pacing (Normal = God, the fill uses real damage): sword early 14.8 s non-stop, late Might10 7.5 s; axe 9.8/5; rapier late 5.1. Rapier early
  looked slower (harness let Waltz turn the hero): fixed harness, rerunning. Heal 50->100% in 3.1 s because Regeneration adds 1 hp/s (ok).
- NEXT: Race tab shots (shots/race.js, race-lock.js), bar film (films/bar.js), render batches on page, sound-engine.js, t-hero, smoke, suite.
- films on page mx/wp/swim LOOKED AT: coral fins read in all outfits, night, water. bar film running (films/bar.log)
- FIX 5 blood HUD bar 4 px + dark-red groove (edits.py). bar film script fixed (films/bar.js) -> refilm on page after race shots.
- Sound tab shots on page (tab760b, tabmini760) LOOKED AT: tidy, list scrolls; bottom HUD band covers camp bottom on every tab (not mine).
- render.src.js now = the ENGINE's test (work/sound/tests/sound-render.js) in batches, stack test in the last batch. Running on page -> runs/rdone
- help_text: "<b>O</b> switches all game sounds on or off (so does the Sound button under the game); the camp's Sound tab plays every sound by name."
- render on page: peaks vary +-20% run to run (noise): hit_crit 1.14, c_smash 1.02 now. Probe (5 renders each of 55 loud recipes) running: ptab.sh -> runs/p*.log, runs/pdone
- bar3.png LOOKED AT on page: groove visible, states right (12 sword blows 23%, 12 rapier blows 44%).
- FIX 1 redone: 32 recipes get v so the WORST of 5 renders peaks near .8 (runs/probe-max.txt, runs/V.txt). 45 edits now.
- final runs started: render chain (runs/rdone) + test chain (runs/tdone), then suite.
- page results so far: fi-race 41/41, bd-rules 71/71, pr-fish 18/18, pr-blood 3/3 (fill times: sword 14.8 s early / 7.5 late, rapier 5.7 / 2.8, axe 9.8 / 5; same on every difficulty), t-hero 35/35.
- page: sound-engine 46/46 (O key, button, tab), smoke ok, render 247/247 within limits + stack test ok. Suite running -> runs/suite.txt
- render-table.txt = the full table (247). edits.json re-applied to base = page.html. Waiting for suite.
- hold-W x1.3 DROPPED (fish popped out once at the surface: tests/pr-float.js). 44 edits. rerun pr-float, pr-fish, t-hero, smoke.
- FINAL (44 edits): pr-float 2/2, pr-fish 18/18, t-hero 35/35, smoke ok on rebuilt page. Suite 30 tests: 29 clean, sniper 1 FAIL once (crumbling ledge),
  rerun 9/9 on base AND page -> random. minis-usage 31/31. helptx has no O sentence -> help_text returned. DONE, reporting.
