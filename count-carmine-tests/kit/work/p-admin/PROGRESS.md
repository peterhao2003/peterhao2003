# p-admin review (prefix pa) - progress
Base: KIT/base.html now says VERSION 1.6.0 (updated 13:23). Admin code ~9594-9771 (ADT, adFix, adGive, adDrop, adRunSet, adDo, adSync, renderAdm, admAct), CSS lines 91-115.
## Session 2 (this base)
- Old 18 edits still apply. test-admin 49/49 on base and page, sync 13/13 (VTB=90000), pa-test 16/16 on page, smoke ok.
- Lock unchanged: pwHash body diff vs live141 = same, ADMH same, unlock expression same. No edit touches sfx/ADMH/pwHash/ADM= lines.
- Double ui_click is already handled in base (line ~9994 skips data-adm). Sounds untouched.
- [x] FIX 8 (build.py, CSS): sticky result line (#ad-msg is p.info, max-width 74ch) let rows show beside it -> #ad-msg{max-width:none}. Shots v2/relics2.png, n-races2.png ok.
- suite on fix-8 page (suite-fix8.txt): all pass but minis-usage (known) and sniper "crumbling-ledges" (random: passes on rerun on page and on base).
- [x] FIX 9 (build.py): picker level steppers (shield, armor, perk) carry the word "Level" (span class palv), shots v2/weapons3.png, n-armor.png ok.
- pa-test now 18/18 (added: sticky line spans the list; picker steppers say Level). test-admin 49/49, sync 13/13 on final page.
- Shots checked: locked wide+narrow, title wide, list bottom narrow: fine. Input font 16px min is camp-wide (iOS zoom), left alone.
- 19 edits. No edit touches sfx(, ADMH, pwHash, ADM=, VERSION. Final suite on page: 29/30 pass, only minis-usage (known random). DONE.
## Earlier findings (session 1)
1. [x] fish race removal comes back via mergeSave (fiN>=3): adDrop caps fiN at 2.
2. [x] UI: redundant chip tags, boon/skill chips 2 lines (class pab), title sentence once, scroll-margin under sticky line.
3. [x] duplicate comment in adSync. 4. [x] first shield owned says carried too. 5. [x] picker headings say level range.
6. [x] keep items say "Always owned". 7. [x] removing current race says "you are Human again"; weapon "put away".
## Not mine
- lock/unlock/teleport have no confirmation line: those statements sit on the sfx lines the sound agent edits; reported only.
## How to build
python3 -I build.py -> edits.json + page.html. Tests: test-admin.js, test-admin-sync.js (VTB=90000), pa-test.js. Shots: shots/*.js, shots/v2/.
