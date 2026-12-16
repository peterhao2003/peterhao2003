# admin rework (prefix ad) - progress

## Read so far
- Admin code: base.html ~3636-3690 (ADM, ADMH, admB/admO, renderAdm, admAct, admGo). CSS lines 71-77. HTML tab-admin line 149.
- Suite test bug-camp-2 uses admAct('pk:fast'), 'rl:iron', 'sh:thr' (give + first shield put on). Keep those verbs as give-only.
- cleanForge/mergeSave hard-code weapons [1..5]: trident (6) must be added there by the trident agent; my code is WP-table driven.
- PROBLEM found: removals are undone by cloud/file sync (cloudSync -> mergeDoc -> mergeSave only adds). Solved by adSync (see block.js).

## Plan (action strings)
- quick: boons, stats, all, max, sp:N, mat:iron|wood, tp:S, lock
- own:T:K toggle owned (T = pk rl ar sh wp rc); use:T:K toggle in use; lv:T:K:+1|-1 (T = bo sk pk ar sh)
- old give verbs pk: rl: ar: sh: wp: rc: kept (give only).

## Status
- [x] code: src/ (block.js, render.js, admact.js, style.css) -> build.py writes edits.json and page.html (3 edits). Run: python3 -I build.py
- [x] attempt 3 (10:21): added the pink refusal class toggle in renderAdm. test-admin.js: 47/48 ok, the one FAIL was the test (Glass Cannon in use halves health) - fixed in the test.
- [x] test-admin.js 49/49 ok; test-admin-sync.js 12/12 ok; smoke ok
- [x] added chip hover descriptions (adEsc, ADT[t].d, adChip tip) and a second lock guard in adDo; tests for both
- [x] shots: shots/locked.png run.png mid.png title.png narrow-*.png (look fine; bottom strip of canvas showing is base behaviour)
- [ ] suite: (final page) running in suite-out2 via suite2.sh 0/1 -> lane0.txt lane1.txt; boons 68 ok so far.
  Earlier: first run gave NO RESULT for 24 tests (Chrome under load, empty DOM); rerunning with rr.sh in two lanes (suite2.sh 0/1 -> lane0.txt lane1.txt)
- Decisions: chips in grid; green = owned / in use (classes adu chip, adx not owned); sticky #ad-msg line, pink for refusals (adNo);
  run steppers on the right of chips; un-owning goblin race caps SAVE.gk at 49; give-all-boons filters a waiting BOFF offer.

## For the report
- help_text: none needed (admin is hidden behind a password).
- sounds: ui_click (success), ui_deny (refusal).
- edits: CSS after '#tab-admin .bt{...}', renderAdm replaced (plus new block before it), admAct replaced. admB/admO/ADMSP/admGo kept.
