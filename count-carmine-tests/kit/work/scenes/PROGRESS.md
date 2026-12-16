# scenes (prefix sc; SCN, PZ, FIN, EXE) - progress
## Status (attempt 3, carrying on from attempt 2 drafts)
- drafts blk_engine.js, blk_pz.js, blk_scenes.js + mk.py build edits.json -> page.html (39 edits apply on base.html)
- t_outcome.js passes on page (759 ok); cmp.py vs base: 6 digests differ (chest x off by 1 for sword kills of archmage/necro):
  the mini moved in the rest of the killing tick. Fix: scFin keeps o.x,o.y at the blow and puts them back for kill().
## TODO
- t_exe.js: Count + generic executions -> same lose state as base; lastStand first; normal foe / hazard / pit: no scene; Enter, noScene skip; cleanup
- PZ=null pixel proof (hash of canvas page vs base)
- films FIN[0] and EXE.count (16+ pictures each), look, polish
- suite + smoke on page.html
## Decisions
- pit fall (falling off the island) gets no execution: the hero is off screen
## attempt 3 results
- chest x fix done; t_outcome.js: 759 ok on page, digests 197/197 equal to base
- t_exe.js: 207 ok on page; digests 32/32 equal to base (lose state, lastStand, no-boss deaths)
- t_pz.js: 570 hero pictures hash-equal to base with PZ=null; 14 ok on PZ fields
- NEXT: films (film_fin.js, film_exe.js), look and polish; then suite + smoke
