# Trident (key trident, prefix tr) — progress

HOW TO BUILD: `python3 -I build.py` (writes edits.json from build.py + blocks/*.js, applies it to ../../base.html -> page.html)
Run tests with FULL paths for the work dir: `./run.sh $PWD/work/trident/t-x.js $PWD/work/trident/t/x $PWD/work/trident/page.html`
(a relative work dir gives an empty result: Chrome gets an invalid file:// URL)

## Status
- [x] read README, INDEX, player/drawing/forge/HUD/save code
- [x] edits.json draft applies (50 edits); smoke passes on page.html
- [x] session 2: added camp nF list, shield slot note, trWard skips while P.hurt>0, trHome() reset (island change + cutscene)
- [x] session 3: audited hooks (hurtP/foeHit/hook grab safe since hook needs P.hurt<=0), fixed indentation of 4 hook edits
- [x] session 3: trSync(): island check runs before any trident move (a throw on an island's first tick was cancelled); 'Grind its tines' forge text
- [x] t-trident.js written (run one section: ./tr-one.sh 'rule 5'); t-same.js + cmp-same.py (run on base -> t/same-base, on page -> t/same-page)
- [ ] all of t-trident.js green (rules 1-10), t-same.js (six old weapons unchanged vs base)
- [ ] films of every move, shot of camp
- [ ] suite on page.html

## Plan / decisions
- WP[6] Trident: L d6 t.24 h.07 r108 s4; H d18 t.72 h.42 r128 s16; lc teal #4fe0c8, hc #ff4a4a
- skill (G tap) Tidal Aegis: bubble 2 s (P.trA), contact 5 dmg every .3 s ('X'), push back; blocks everything (hook top of hurtP + foeHit returns 3)
- G held: Tidal Burst (HNM), swell up to 1.2 s, burst dmg 24..48, radius 110..240 ('Q'), cd: tap 9 s, held HCD 24 s
- Q: trident throw, out 14 (+2/Knife Mastery lvl), back 65%, reach 380, speed 720, recharge 4 s from the throw. pierces all foes
- R in air: plunge (PLG[6]) + tide 360 px each side faced, 14 dmg, knockback (not minis/Count)
- wet/heavy weather: x1.25 on every trident hit, via hurtFoe hook trMul(k) with source flag trS
- forge: 14 iron, 8 wood (spear 10/5)
- gold glow at every enhancement stage
- island change detection: P.trGs !== gs -> trHome(); cutscene: trDraw calls trHome(); failsafe 4 s max flight

## Known limits (risks)
- boss/mini code that drags the hero (Count pull line ~1309, archmage vortex ~1070, Count knock 36px after a blocked hit ~1278) is boss code: not touched, bubble does not stop those drags
