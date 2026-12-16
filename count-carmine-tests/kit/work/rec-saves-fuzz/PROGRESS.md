# rec-saves-fuzz progress (DONE, both files tested on base.html)

## fuzz.js (random-play tester)
- Earlier attempt: replayed every patch of history-fuzz.txt on recovered fuzz-tpl.js (build/replay.py -> build/fuzz-tpl-final.js; re-run gives an identical file).
- fuzz.js = that final template turned into one file with a CFG object; the same checks, split into categories (nan, world, wall, resume, other).
  "island not finished" and "resume changed bo" are data only (task). Boons are still compared with stable(); a real content change is listed in data.boons.changed.
- Second attempt: restored the rc.zoo / rc.bph list options lost in the port (tested with build/fz-list.js: 7/7 ok), fixed the header (base.html is the default page).
- Results on base.html: 12 runs of the default config (16 runs x 60 s, about 4 s wall time each): all 7/7 ok.
- Known rare flicker: "hero outside walls" (x<29.9) seen once in 3 big 64-run configs (build/big2.log, x=29.55 riding a moving platform).
  Cause in game: step() runs upP (clamps x to 30..WW-30, line 772) then platStep (line 2611, moves the hero with the platform, no clamp).
  Check left unchanged; reported as unresolved.

## saves.js
- Synthetic saves (no real save files): late (vampire, 8 perks with levels, 9 relics, 4 armour pieces with levels, 3 shields, weapons 1-5, iron 71 wood 128, best 15,
  run on endless isle wv 24 with boons might1 thrift1 combo2 wall2 reach2 dcan1) and early (human, 3 perks, 5 relics, isle 4 cleared, boon offer unpicked).
- 13 checks: cleanSave keeps owned things, readRun accepts, resumeRun on the saved island, hero restored, cleared island + offer, 3 s finite, makeCode round trip on an empty game.
- data: one line per save; the part before "| 3 s:" is identical between runs (diff it between versions). 1.4.0 and 1.4.1 give identical loaded lines.
- Results: 8 runs on base.html, all 13/13 ok.
