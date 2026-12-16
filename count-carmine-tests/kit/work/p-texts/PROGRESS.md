# p-texts (prefix pt) - review of every player-facing text about the 1.5.0 features
Work folder: KIT/work/p-texts. Build: python3 -I mk.py (edits.json -> page.html via apply.py). Tests in tests/.
run.sh needs an ABSOLUTE work dir.
## Notes on other agents (avoid same old_text)
- p-race-blood-sound edits: the Sound tab info paragraph (line 187 '<p class="info">Every sound...'), the water comment line about the sea race,
  fish dash x1.3 in water. -> do NOT edit those strings.
- p-water-trident: trWet now uses wtIn(P) (waist down, head out too) -> trident text should say "in the water", not "under water".
- builder tests pin phrases: t-trident/pw-tri: trident info /25% more/ and /water or heavy weather/; fi-race: RC.fish /[Uu]nder water/,
  /20% more damage/, /air never runs out/, /30% faster than on land/; bd-rules: vampire phrases (500 damage, 60% faster, count half, below 20%,
  15% of your max health a second, all of your health), rapier /blood bar 60% faster/.
## Status
- [ ] baseline tests on base
- [x] baseline on base: bug-texts-1 ok, smoke ok. tests/measure.js: banners over 720 px are clipped (film films/banners.png shows it).
## Problems found (priority order)
1. banners clipped: 1.5.0 hints wt/cajump/cahawk/madg/mapun 728-1046 px (strip 720); old ones too (touch 861, chequer 825, sniper 756)
2. flooded island: hero arrives under water -> the 'wt' swim hint never shows; Hazard banner is overwritten by the Event banner (both at +3 s,
   flood is the only hazard that can have an event) -> the player is never told W swims until air is low.
3. How-to-play: "New in 1.5" block appended; Q says knives only; X without 3 s; no O key; "armour"; trident "under water" (now wtIn)
4. HUD 'Trident flying' label runs into its bar (x 84)
5. trident card long, "heavy weather" undefined; Knife Mastery omits the trident throw (+2/level); madg says "blow" (heavy/skill)
6. wtArmTx after "Vampires are not slowed by armor" reads as a contradiction; fish card silent on armor
- [x] FIX 1 (mk.py edits 1-7): hud(4) shrinks a banner > 700 px (min 11 px, maxWidth); 1.5.0 hints shortened (<600 px Georgia). tests/pt-texts.js part 1 ok.
- [x] FIX 2 (edits 8-10): HZN.flood names W; isleDesc lowercases only the first letter; Event banner waits 3.4 s more when there is a hazard. tested.
- [x] FIX 3 (edits 11-12): helptx rewritten in 7 blocks (<br><br>), New-in-1.5 folded, O/Enter/X 3 s/Q per weapon/armor; #help p left-aligned. shots ok. tested (part 3).
- [x] FIX 4 (edit 13): HUD 'Trident flying' -> 'In flight'
- [x] FIX 5 (edits 14-16): trident card: weather named, "E, R and G wait" while it flies; Knife Mastery mentions trident throws
- [x] FIX 6 (edits 17-19): wtArmTx "15% more, vampires too"; forge temper texts say tines for the trident
- [x] tests/pt-texts.js: 49/49 ok on page.html; on base 29 FAIL (all text, behaviour numbers equal) 
- next: rerun builder tests (bd-rules, fi-race, pw-tri, t-world), bug-texts-1/2, smoke, suite; film banners + HUD; re-read p-*/edits.json

## RESUMED 13:30 on a NEW base.html (VERSION 1.6.0, 10249 lines, rebuilt 13:23 from merge160: p-admin, p-journeys, p-race-blood-sound, p-scenes,
   p-water-trident and w2-* are IN it; p-texts is not). The notes on other agents above are stale (their edits are in base now).
- 18 of 19 old edits still apply; only the helptx one fails (base appended "New in 1.5 and 1.6" + 2 sentences: finishing move per weapon/boss, O key).
- todo: fold the 1.6 sentences; fish card (dash and dive 30% faster too); trident pierces raised guards (pwThrowHit, not bosses);
  punisher blows hurt 25% more (AI2PD); grep suite/ and work/*/ tests for pinned phrases; audit boons/perks/relics/K kind; Sound tab dev voice.
- [x] 13:50 mk.py rebased: 22 edits apply to the 1.6.0 base. helptx folds the 1.6 sentences (finisher per weapon/boss; O), adds trident pierces raised
  guards (not bosses), punishers hurt 25% more (AI2PD), sidestep "heavy blow or skill", breathe "swim up, or climb onto a ledge".
  FIX 6 changed: wtArmTx kept (water/t-hero pins it); armorDesc vampire line says "not slowed by armor on land". FIX 8: fish card "your dash and
  your dive too"; pad Q button "Throw". Trident card "raised guards too (not a boss's)"; madg hint "heavy blow or skill".
- [x] tests/pt-texts.js 61/61 ok on page.html; on base 40 FAIL, all text (numbers in data equal). next: reg.sh, suite-run, shots.
- [x] 14:20 FIX 6b: Inventory armor line "no slowing on land because you are a vampire". 23 edits; page.html = apply(edits.json, base) (cmp SAME).
- [x] tests: pt-texts 60/60 ok on page; reg.sh (bd-rules, fi-race, t-world, t-hero, sound-engine, pr-fish, pw-tri, pw-owner, bug-texts-1/2, smoke)
  all ok; suite-run: all ok but minis-usage (known); bug-camp-1/2/3 + smoke rerun after 6b ok.
- [x] shots v2 (help 1280/760, how 1280, how-scroll 760, race 760, inv 760, forge 1280, sound 760) and films/after.png looked at: all fit.
- not changed on purpose: Sound tab "recipe in the table SFX" / "tell us its name" (owner's tool to name sounds); "Trident (Q)" HUD etc.

## RESUMED 14:01 (third attempt): base still 1.6.0 (md5 4934e5b1), 23 edits apply, page.html == apply(edits, base). Next: audit remaining texts (boons/perks/relics, shields, forge prices, journeys, scenes, boss-move banners, title, Sound tab).
- [x] 14:20 FIX 9: Event banner now 2.8 s after the Hazard banner (was 3.2): after a long goal banner (survive/totems/goblin, 4.2 s) it stayed only 1.6 s
  before the event's own hint; now 2 s there and 3 s on 'clear'. tests/evgoals.js (probe of all 4 flood goals x gust/bolts) ok; pt-texts gap 2.75..2.9.
  Checked: other agents' tests pin none of my changed phrases (suite shield/minis-moves/count-new-moves pin DANGER_TX/SH.thr only: unchanged).
  Fold re-checked by eye against the base's "New in 1.5 and 1.6" block: every fact is in.
- next: help X needs sword/spear/trident (shK); Sound tab dev sentence; sheath+trident?; bdHud/air HUD labels; VERSION text; O key press test; AI2PD in miniAI and Count.
- [x] FIX 3b: help X "(with the sword, spear or trident; again 3 s ...)" (shK); sidestep sentence reworded. FIX 10: Sound tab "Each sound is listed by the name the game file gives it." 24 edits.
- [x] FIX 11: hintOnce queues a hint that arrives while another hint is < 1.4 s old (ptHT/ptHM, clock ST.time). Found: wtair (air low 9 s after
  the hop-in) and the event hint (event timer 9 s) land in the same tick on every flooded island with an event if the hero stays under. evgoals.js 16/16 ok.
- checked, no change: Homing Sheath does not touch the trident; bdHud and the air bubbles have no text; title prints v+VERSION; AI2PD in dm() and bd().
- pt-texts.js 65/65 ok (adds: shield weapons via shK, O key press, AI2PD both, Sound tab sentence). 25 edits. next: pt-texts, reg.sh, suite, shots.
- [x] reg.sh (16 tests incl. pt-texts, evgoals, t-trident, ai2-rules, pj-card) all ok except t-trident: 9 FAIL identical on base (stale builder checks: tide bonus, bubble hurtP), plus a random ledge-tide flake once.
- [x] 14:55 FINAL: 25 edits; page.html == apply(edits.json, base.html) (cmp SAME, base md5 4934e5b1). suite3: all ok but minis-usage (known golem flake).
  reg.sh 16 tests ok (t-trident 9 stale FAILs = base). shots/v3 help-760, sound-760 looked at: fit and read well.
- not changed on purpose: HZN.flood tells a fish to "swim up for air" (generic island card); hints and say() can still overwrite each other (only hint-on-hint is queued).
- [x] FIX 11b: a queued hint is marked seen only when shown; queue state lives in hint (per island, clock SS.time): hint.ptT, hint['pt '+k]. evgoals 18/18, pt-texts 65/65.
- [x] pt-texts 67/67 (adds SHRET pin, boon scope). shots/v3/how-760 looked at. reg.sh after FIX 11b: all ok (t-trident 9 = base). suite4 running.
## RESUMED (fourth attempt): base 1.6.0 md5 4934e5b1, 25 edits apply, page.html == apply(edits, base). reg.sh all ok (t-trident 9 = base, stale). suite4 was cut off: suite5 running on page.html. No new edit needed.
