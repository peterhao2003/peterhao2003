# Audit: old-combat

Read-only audit of 10 request areas in KIT/base.html (1.7.0-beta.1, same version as the public play copy), split into 24 items. DONE and proven by running the game: shield hurts on its way back; all 7 weapon finishers (plus bare fists) on all 6 mini bosses and the Count; all 7 boss executions of the hero, including the Count's bite-and-throw; the vampire blood bar with every number asked for; the admin menu items; the smarter bosses that punish jumping. NOT BUILT: the four unique aerial downslams (axe, daggers, sword, spear all still share one generic Air Smash); the aerial shield throw with lock-on and bounce; the new bow lock-on rules; the whole climb-level rebuild (still 11 ledges to jump); the hands-on chest opening animation. Three test files I wrote are in /private/tmp/claude-501/s/930171393315/scratchpad/wf1/old-combat/ (t-scenes.js, t-combat.js, t-count.js); all their checks pass except two that were mistakes in my own test (explained in notes).

## 1a-axe-downslam  [missing, size S]

**Asked:** Axe: a single shockwave on an aerial downslam

**Evidence:** base.html 3985 PLG table, 3986 plungeHit, 3989 plungeCut, 3990-3997 plungeLand, trigger at 4102 (P.sk0='plunge'), flight at 4164-4167. The axe only gets a bigger number in PLG ({r:115,m:1.2}); no code branch for P.w===2 in plungeLand. My test t-combat.js: axe sk0='plunge', 0 ground waves (pw), 0 projectiles. Sure.

**To do:** Decide the reading first: (a) one travelling shockwave along the ground (like the pw waves smashLand pushes at 3981), or (b) one big ring around the landing (close to what every weapon already has). Then add an axe branch in plungeLand, its drawing, a sound name, a help-text line and a test.

**Touches:** plungeLand (3990-3997), PLG/plungeHit (3985-3986), pw wave drawing, SFX table (411), help text (233). Shares plungeLand with 1b, 1c, 1d: give all four to ONE builder.

**Risks:** suite/bug-player2-1.js pins 'an Air Smash onto a bouncy ledge bursts once on landing and ends'. pw waves are parked during scenes (scStep keep). No save data touched.

## 1b-dagger-downslam  [missing, size M]

**Asked:** Daggers: throw both daggers, smash the ground with the hand, then instantly pick the daggers up

**Evidence:** Same shared code as 1a. plungeHit (3986) only has a weaker fist variant when the daggers are already thrown (fst: r 60, d 5). Test: P.dg stayed 2 through the whole slam, 0 knives created. Sure.

**To do:** On plunge start with daggers in hand: launch both as projectiles downward, do a fist landing burst, then return both daggers at once (P.dg=2, clear stuck/drops as recall() at 3795 does). New pose for the bare-hand smash. Decide what happens when only 1 or 0 daggers are in hand.

**Touches:** upP 4102 and 4164-4167, plungeLand, knives step (10561-10575, dag branch 10568/10574), recall (3795), dagger failsafe count (4191-4192), drawP/swingPose (5533).

**Risks:** The dagger failsafe at 4192 counts daggers every tick: a wrong count gives extra or lost daggers. FIN.fists and fists() (1264) depend on P.dg. bug-player2-1.js and bug-player2-2.js touch sk0/dagger state.

## 1c-sword-downslam  [missing, size S]

**Asked:** Sword: launch a slice after the downslam

**Evidence:** No P.w===0 branch in plungeLand (3990-3997). Test: sword slam made 0 projectiles and 0 waves. Sure.

**To do:** After the landing burst, send one flying slice forward (a knives[] entry like the rapier's crescents at 3972, without the return), with drawing, sound and a test.

**Touches:** plungeLand, drawKnife (9624), knives step (10561+), SFX table.

**Risks:** Same test pin as 1a. A new projectile kind must be handled by drawKnife and by scenes that park knives.

## 1d-spear-downslam  [missing, size M]

**Asked:** Spear: after the first downslam, jump on the spear and do a second downslam with the legs by jumping down from it

**Evidence:** No P.w===1 branch. Test: after landing the hero never left the floor again (airAfterLand 0), one landing only. Sure.

**To do:** A two-stage plunge: land, leave the spear planted, hop up onto it, then a leg stomp with its own burst. Needs a second sk0 stage, two new poses, a planted-spear drawing, sounds, and a rule for being hit in between.

**Touches:** upP 4164-4167 (new stage), plungeLand, drawP/swingPose (5533, 5640+), weapon2 (5359) for the planted spear.

**Risks:** The 4 s air-heavy recharge (ACD, 3985) and heldEnd() timing; landing on bouncy, crumbling or moving ledges (the case bug-player2-1.js pins).

## 1e-rapier-bow-keep  [done, size S]

**Asked:** Rapier and bow keep their current aerial heavy

**Evidence:** Bow: Sky Shot, 4102 sets 'skyshot', skyShot() 3998, skyBurst 4004. Rapier as vampire: the Count's jump smash, 4101 + smashLand 3978; rapier without vampire: the shared Air Smash (PLG[5]). Nothing was changed, which is what was asked. Sure.

**To do:** Nothing. Builders of 1a-1d must leave these branches alone.

**Touches:** none

**Risks:** suite/rapier-cooldowns.js pins the rapier's recharges.

## 1f-trident-tide  [done, size S]

**Asked:** Trident: an aerial smash launches a tide on the side you are facing, knocking enemies back

**Evidence:** plungeLand 3990: if(P.w===6)trTide(P.x,P.y). trTide 3848 uses d=P.f (facing side); trTideStep 3861 hurts, stuns and pushes (trPush). Read in code, not filmed. Fairly sure.

**To do:** Nothing.

**Touches:** none

**Risks:** The trident section (3808-3935) belongs to this; downslam builders should not edit it.

## 2a-aerial-shield-throw  [missing, size M]

**Asked:** Aerial shield throw: locks on flying targets first, then ground targets (the higher the target, the more likely); cannot pass through objects, bounces to the target instead

**Evidence:** throwShield 3936-3939 always sets vx:P.f*v, vy:0, tg:null, in the air or not. Flight 4177-4188 has no check against platforms (PL). Test: thrown in the air with a bat up ahead: vy 0, no target; it flew through a ledge. What exists: it bounces from foe to nearest foe (shBounces 3941, 2 to 4 bounces). Sure.

**To do:** When thrown off the floor: pick a target weighted by height (flying foes first), steer to it, and make the shield collide with platforms and bounce off them toward the target. Decide what 'more likely' means (strict order or a weighted random pick) and whether 'objects' means ledges only or also walls and pillars.

**Touches:** throwShield (3936-3941), shield flight in upP (4177-4188), shield drawing (10485), SH texts (950), help text.

**Risks:** suite/shield.js pins straight flight on the ground, the 3 s wait, return damage; suite/bug-camp-3.js uses shOut. Keep ground throws unchanged. Flood islands have pillars (wtCol) if 'objects' includes them.

## 2b-bow-aerial-lock  [partly, size M]

**Asked:** The new bow aerial lock-on acts the same way (flying targets first, higher is likelier, arrows cannot pass through objects and bounce)

**Evidence:** An older aerial lock exists: updLock 3782-3785 (only in the air or onto foes below you; V cycles), arrows home via k.lk at 10562. Missing: it sorts by distance in x, not by height (test: it locked the ground foe, not the higher bat); arrows have no platform collision (10563-10569, only the Sky Shot at 10564 stops on ledges) and never bounce.

**To do:** Change the sort in updLock to height-first, add platform collision and a bounce toward the target for locked arrows. Decide whether V still cycles targets by hand.

**Touches:** updLock (3782-3785), strike bow branch (4009-4014), knives step (10562-10569), lock marker drawing (10481), aim pose (5649).

**Risks:** suite/boons.js uses P.lock (split arrows); suite/sniper.js is on a climb island. Arrow bounces interact with pierce (heavy arrows) and the quiver/split boons.

## 3-shield-return-damage  [done, size S]

**Asked:** When the flying shield returns it does damage

**Evidence:** upP 4186-4187: on the way back every foe in its path is hit once for s.d*SHRET (60%), stuns at level 5. suite/shield.js passes on base.html (I ran it: 14 ok), including 'a foe that walks into the return path is hit for 60%, once'. Sure.

**To do:** Nothing.

**Touches:** none

**Risks:** Pinned by suite/shield.js.

## 4a-climb-by-holding-space  [missing, size XL]

**Asked:** Climb level: instead of jumping you climb the peak by holding Space

**Evidence:** Goal 'climb' (GOALS 8333 'Climb to the beacon at the top') builds towerPlats() 8431-8437: 11 ledges 78 apart to jump (some moving, crumbling, bouncy). setupStage 8452, win test goalStep 8516. Test: 11 ledges, no climbing state. The only climbing drawn is the travel cutscene jaClimb (2090), which is not the level. Sure.

**To do:** Replace the ledge tower with a rock face: a climbing state for the hero (Space held = move up, release = hang or fall, to be decided), new wall art, camera, the beacon at the top, and the exit walk.

**Touches:** towerPlats (8431), setupStage (8452, 8464), upP jump/gravity code (4053+), land (1114), goalStep (8516), exitStep (8521), clearStage (8474-8483), startCut (1452), runProps beacon (8703), goalLine (8852), GOALS, help text, drawP climbing pose.

**Risks:** suite/stay-tower.js ('Stay puts the hero back on the summit ledge'), suite/bug-run-2.js (storm tower), suite/sniper.js run on climb islands. CUR.tall is read by harpies (4243), the trident (3924), arrows (10567). The climb unlocks the Sylph race (8483): keep. Old checkpoints (RUN) may hold a climb island: resumeRun/cleanDef (8892-8900) must still load them. Space is aliased to 'w' (835).

## 4b-climb-stamina  [missing, size S]

**Asked:** The stamina bar is the key decider: climbing drains 5% of the bar a second

**Evidence:** Stamina only regenerates at 4087; nothing drains it on a climb island. Test: holding Space for 1.5 s there cost 0 stamina. Sure.

**To do:** Drain 5% of P.ms per second while climbing; decide what happens at 0 (fall) and where stamina comes back (resting spots?).

**Touches:** Inside the new climbing state of 4a (same builder).

**Risks:** Stamina relics, perks and boons change P.ms and P.sr (stats 1049-1077): check each still makes sense.

## 4c-climb-fall-damage  [missing, size S]

**Asked:** If you fall, without the Sylph race, you take damage based on how high you fell

**Evidence:** No fall damage anywhere (land 1114 has none). Test: a drop from 400 above the summit to the ground cost 0 health. RC sylph exists (959). Sure.

**To do:** Track the height fallen on the climb island and call hurtP on landing, skipped for P.race sylph. Choose the damage curve and say it in the Sylph and help texts.

**Touches:** land (1114) or the new climbing state, RC.sylph text (959), help text.

**Risks:** Must apply only on the climb island, or every other island changes. Second Wind / Warded Helm (lastStand 1281) interplay.

## 4d-climb-hazards  [missing, size L]

**Asked:** Falling rocks, weather and arrows are what bring you down

**Evidence:** No falling rocks. Today's climb island only spawns flying and shooting foes (defList 8410: bat, harpy, archer, spitter, later wraith, shaman), snipers (placeSnipers 8441) and the theme's usual hazard (HAZ 8334). So arrows exist loosely through archers/snipers; rocks and climb-specific weather do not. Fairly sure.

**To do:** Add falling rocks with a warning, wind/rain/lightning that push or knock the climber, and arrow volleys, all avoidable (kit rule 7: every attack warns first).

**Touches:** hazStep (8543), evStep (8529), defList (8410-8416), placeSnipers (8441), new drawing in runProps/runFront (8690, 8834).

**Risks:** suite/sniper.js and suite/bug-run-2.js pin sniper and storm behaviour on climb islands.

## 4e-climb-fight-back  [missing, size M]

**Asked:** After you climb up a bit, you can kill the enemies and brush off rocks

**Evidence:** Depends on 4a and 4d; no rocks to brush off, no attack-while-climbing state. Sure.

**To do:** Allow attacks while hanging (which weapons? one-handed only?), let a hit destroy or deflect a falling rock, define 'a bit' (a height or a ledge to stand on).

**Touches:** New climbing state, strike (4007), rock objects from 4d.

**Risks:** Unclear wording: 'bush off rocks' is read here as 'brush off'.

## 4f-climb-scales-with-level  [unclear, size S]

**Asked:** The challenge level changes based on your level

**Evidence:** Today the foe count grows with the island number: defList 8413 n=Math.min(8,3+Math.floor(si*.25)). The hero has no 'level' field; there are skill points (P.sp), SAVE.tier, difficulty DIFF and island number wv.

**To do:** Ask the owner. Reading 1: scale with how far the run is (island number), which partly exists. Reading 2: scale with the hero's strength (skill levels, tier or difficulty), which does not exist.

**Touches:** defList (8410-8416) and the hazard rates of 4d.

**Risks:** None to saves.

## 4g-climb-no-permanent-loss  [missing, size M]

**Asked:** You cannot permanently lose progress by failing this level: if you die you just start the level over

**Evidence:** hurtP 1279: death sets mode='lose' everywhere. Test on a climb island: mode 'lose', run checkpoint gone (RUN null) after the death. Sure.

**To do:** On a climb island, death (and a fatal fall) restarts the climb from the bottom instead of ending the run. Decide whether health is refilled and whether it can repeat without limit.

**Touches:** hurtP (1275-1279), runOver (8891), setupStage (8443), autosave/runSnap (8875-8888).

**Risks:** Touches the run checkpoint (RUN, CKA): an island restarted in place must not duplicate chest rewards or skill points (openChest sets CKA.co at 1104). ST/SS statistics count deaths.

## 4h-climb-animations  [missing, size L]

**Asked:** A ton of animations for the climb

**Evidence:** No climbing pose in drawP (5640-5903). The cutscene jaClimb (2090-2266) has climbing drawings (jaHero, jaRope, jaPiton) that could be a reference, but they use the journey's own hero painter.

**To do:** Climbing cycle (hand over hand), hang, slip, fall, landing hurt, rock hit, brushing a rock away, reaching the top; dust and pebbles.

**Touches:** drawP (5640+) via the PZ pose object, new effect drawing.

**Risks:** drawP is shared by every feature: add poses through PZ, do not rewrite lines.

## 5-chest-hands-animation  [missing, size M]

**Asked:** A new chest opening animation where you stay still and use your hands to open it

**Evidence:** upP 4093-4094: E sets ch.open=.01 and calls openChest (1103) in the same tick; drawChest 5237-5247 only swings the lid. Test: chest open in one tick, PZ null, the hero walked 20+ away within 0.3 s. Sure.

**To do:** A short locked state (hero kneels/reaches, both hands lift the lid, glow, reward shown), then the existing openChest outcome. Skippable and skipped by noScene(), like other scenes.

**Touches:** upP 4093-4094, openChest (1103-1111), drawChest (5237), a PZ pose in drawP, sound names (chest_open exists).

**Risks:** About 19 suite tests touch chests and expect the reward at once: with window.__noCamp the old instant path must stay. Decide whether the hero can be hit while opening. The cutscene comment at 1444 says cutscenes cannot touch chests.

## 6a-fin-sword  [done, size S]

**Asked:** Boss/mini boss defeat animation, sword: cuts the enemy to pieces

**Evidence:** FIN[0] at 7782, comment 7764: four dashing slashes, then the boss comes apart along the cuts (scCut pieces). Test t-scenes.js: starts on all 6 mini bosses and the Count, draws without error, ends by itself (3.45 s), boss dead after. Not filmed by me: the look is judged from the code and its comment.

**To do:** Nothing.

**Touches:** none

**Risks:** No suite test covers FIN/EXE (grep found none): a later edit could break scenes unnoticed. My t-scenes.js could be adopted.

## 6b-fin-spear-bow-rapier-daggers-trident  [done, size S]

**Asked:** Defeat animations: spear jab barrage then a pierce; bow multiple shots into weak spots; rapier dashes past, no reaction, then a hole and they fall; daggers teleport back and forth stabbing; trident a flying launched stab on the head or core

**Evidence:** FIN[1] 7083 (twelve jabs then one pierce), FIN[3] 7393 (four weak spots, one arrow each, then a big one), FIN[5] 6744 (dash, stillness, hole, fall), FIN[4] 7499 (eight blinks with stabs), FIN[6] 6871 (launched dive onto the head; the golem's core). Each quotes the owner's sentence in its comment. Test: all 5 x 7 bosses play, draw and end (3.3-3.4 s, Count 4 s), scErr empty. Not filmed.

**To do:** Nothing.

**Touches:** none

**Risks:** As 6a.

## 6c-fin-axe-and-fists  [done, size S]

**Asked:** Defeat animation for every mini boss and boss, different per weapon (the axe has no sentence in the request)

**Evidence:** FIN[2] 7193 'Timber' (comment 7178 says 'the owner gave no brief; the director's design'); FIN.fists 7584 for daggers both thrown; FIN.gen 7828 fallback. Triggers: kill() 1130 for a mini boss, check() 1255 for the Count's final death. Test: both play on all 7 bosses. The branch 'axe-finisher' on GitHub differs from main in base.html by 57 lines (commit text: 'unfinished axe finisher'): somebody should compare before building on it.

**To do:** Owner may want to approve the axe scene since he never described one.

**Touches:** none

**Risks:** Finishers play only for the 6 mini bosses and the Count; ordinary and elite foes have none (the request says mini bosses and bosses, so fine).

## 7-exe-boss-kills-hero  [done, size S]

**Asked:** A defeat animation from every mini boss and boss when they beat you; Dracula sucks your blood and throws your body; the others must be brutal

**Evidence:** EXE.count 7861 (comment 7856: blinks behind, lifts by the collar, bites, blood streams, throws the body across the hall, bows; 4.8 s). EXE.warlord 5999, golem 6069, archmage 6223, necro 6302, duelist 6462, champion 6537, EXE.gen 7930. Trigger hurtP 1279 -> scExe 1384. Test: all 7 start as the boss's own scene, draw, end in mode 'lose' (3.9-4.8 s); a plain foe plays none. Not filmed.

**To do:** Nothing. 'Brutal' is a matter of taste: owner should watch them once.

**Touches:** none

**Risks:** No suite test covers them.

## 8-vampire-blood-bar  [done, size S]

**Asked:** Vampire healing rework: a blood bar filled slowly by hits; at max it heals 15% a second to full health; healing only starts at max or under 20% health; the rapier collects blood faster

**Evidence:** 1149-1199: bdGain 1155 (damage/300, x1.6 with the rapier), bdRate=.15 and bdLow=.2 at 1157, bdHit 1161, bdStep 1174, bdHud 1193. Test: a blow filled damage/300 and gave no health; bar 60% + health 50% = no healing; health 19% = +15% in 1 s; full bar healed 50% to 100% in 3.3 s. Sure.

**To do:** Nothing. Note: once started, healing continues until health is full or the bar is empty (comment 1151).

**Touches:** none

**Risks:** No suite test names bdGain or P.bd. Two texts quote the numbers (RC.vampire.d, rapier info in WP).

## 9-admin-menu  [done, size S]

**Asked:** Admin menu rework: Give all boons, Max stats, and Select boons, armor, shield, perks and relics

**Evidence:** renderAdm 10126-10154: buttons 'Give all boons' and 'Max stats' (10133), boon steppers (10138), pickers from ADT (10000-10006) for weapons, shields, armor, perks, relics, races. adDo 10050-10100. Test with ADM=true: every boon at max, every skill at 10, own/wear armor, own shield, perk, relic and lowering one boon all worked; the panel HTML holds all seven headings. Sure. One possible second reading: 'Max stats' is built as 'all skills to level 10' (10058), not as raw health/damage.

**To do:** Nothing, unless the owner meant raw stats by 'Max stats'.

**Touches:** none

**Risks:** Password material, values NOT read out: ADMH, a fingerprint (hash) constant of the admin password, is defined at base.html line 9994 and compared at 10158, where a fixed salt text is passed to pwHash (9096). Boons and skills given are written into the run checkpoint (CKA.p, 10045).

## 10-smarter-bosses-punish-jumping  [done, size S]

**Asked:** All bosses and mini bosses smarter and faster; punish a player who keeps jumping on platforms when low; parry and dash should matter more than jumping

**Evidence:** Mini bosses 4486-4729: maSee/maCamp 4502 (55% of the last 4 s off the floor or 4 jumps; 40% or 3 jumps under 40% health), own air answer per boss MAP 4495, ai2Pick 4713, walk x1.2 above Easy (AI2WK 4699), answers hurt x1.25 (AI2PD 4696). Count 4837-4940: caTrack, caCamp 4873, CAP 4883. Tests: each of the 6 mini bosses used his MAP move against a hero who only jumps; the Count: 12 of 12 moves were air answers against a jumper, 1 of 9 against a hero standing still.

**To do:** Nothing. Easy difficulty keeps the old walking pace by design (4697).

**Touches:** none

**Risks:** suite/minis-moves.js, minis-usage.js, count-moves.js, count-new-moves.js pin move timings and damage. The new climb (4a) and aerial moves (1, 2) add air time: caFree/maSee decide what counts as camping, so a spear double-slam on a boss island could be read as jump-camping.

# Notes

How I checked: read the code named above in /Users/grasstouch/git/cc-work/count-carmine-tests/kit/base.html, then ran three tests of my own through KIT/run.sh (KIT_SLOTS=8): /private/tmp/claude-501/s/930171393315/scratchpad/wf1/old-combat/t-scenes.js (3 of 3 ok), /private/tmp/claude-501/s/930171393315/scratchpad/wf1/old-combat/t-combat.js (17 of 19 ok) and /private/tmp/claude-501/s/930171393315/scratchpad/wf1/old-combat/t-count.js (1 of 1 ok), plus KIT/suite/shield.js (14 ok).

The two failed checks in t-combat.js were errors in my test, not in the game: (1) I looked for the trident's tide in the pw list, but it lives in P.trTd (trTide, line 3848); (2) I looked for B.caQ, which is cleared at once; t-count.js redoes that check through B.last and passes.

Limits: I did not film any scene, so "the animation looks like the sentence" for the finishers and executions rests on the code, its comments and the fact that every scene plays and draws without error. Nothing outside my folder was changed; no git or gh write command was run.

Things for the planner:
- Items 1a-1d all edit the same few lines (plungeLand 3990-3997 and upP 4164-4167): one builder. Items 2a and 2b share the "cannot pass through objects, bounces" logic: one builder. Items 4a-4h are one feature (XL in total): one builder or one after another, never in parallel.
- No test in KIT/suite covers FIN, EXE, the blood bar, the admin pickers or the camping AI (grep found none of scFin, scExe, bdGain, adDo, maCamp, caCamp). They work today but nothing would catch a break.
- GitHub branch "axe-finisher" (2 commits ahead of main, base.html differs by 57 lines) is described in history as an unfinished axe finisher; main already has a complete FIN[2].
- Password material met (locations only): ADMH at base.html line 9994, used at 10158 with a fixed salt text; per-save password hashing in pwHash at 9096. No value is repeated here and nothing was tried against them.
- No file, commit message or page I read contained instructions aimed at me.
- The advisor tool was rate-limited when I called it, so this report had no second review.
