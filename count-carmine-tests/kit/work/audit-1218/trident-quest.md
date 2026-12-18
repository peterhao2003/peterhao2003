# Audit: trident-quest

The ocean side quest does not exist at all in version 1.7.0-beta.1 (KIT/base.html, same as GitHub main 837fe65): the words ocean, quest, crab, serpent and hydra occur nowhere in the game file, and no branch or commit message mentions them. What exists and can be reused: the Trident (weapon 6, today made at a forge for 14 iron and 8 wood), the sea race (P.fish), the flooded-island water code (a 70-pixel-deep lagoon), the scripted-scene engine for finishers and executions, and the totem clock. I measured the hero's real damage in the game (two test files in MINE): a mid-journey hero on Hard deals about 20 to 41 damage a second in water with no pause, so a boss that must die inside 4:00 to 5:30 can have roughly 1,800 to 3,400 health, against 18,600 (Hard) and 31,000 (God) for Count Carmine. The Hydra therefore cannot be "as strong as Dracula" by health; that needs an owner decision. 24 items follow (2 unclear, 8 partly, 14 missing), then the integration map and a split into 7 parallel parts in "notes".

## TQ-01  [partly, size S]

**Asked:** A quest that unlocks a new weapon, the Trident (the quest is the way to get it)

**Evidence:** The weapon exists: WP[6] (line 909), its code 'the trident (weapon 6)' lines 3808-3932, finisher FIN[6] (6871). But it is obtained at a forge, not by a quest: FORGE={...,6:{iron:14,wood:8}} (945), canForge (9315), forge menu list [1,2,3,4,6] (9484). No quest code: grep for ocean/quest/hydra/crab/serpent in base.html finds nothing.

**To do:** 1) Build the quest (items below). 2) On the Hydra's death set SAVE.wf[6]=1, newWeap=6, sfx('weapon_unlock'), save() (model: the rapier in check(), line 1254). 3) Take weapon 6 out of the forge (see TQ-23).

**Touches:** new block 'ocean quest'; check()-like unlock in the Hydra's death; FORGE (945), renderForge (9484), camp card (9863), drawWin pill (10448)

**Risks:** SAVE.wf[6] is the field old builds already keep (cleanForge 949, mergeSave 8934), so the unlock itself is safe in saves. Sure: 95%.

## TQ-02  [missing, size M]

**Asked:** A side quest about the middle of the journey

**Evidence:** Islands come only from mkDef (8388) and routeOpts (8401): 1 option (isle 1, a mini boss, the castle) or 2. NS=22, MINI={4,8,12,15,18,21} (973). Nothing offers a side branch. The route menu already handles 3 choices: keys 1-3 at line 10648, cards from ro.map at 9830.

**To do:** Add a third route card after isle 11 is cleared (routeOpts(11), just before the Golem at index 12): one hook at the end of routeOpts (8408) that pushes the quest's island definition. The three quest levels must not use up island numbers: give them s=10 and change endCut (1467) so that a quest definition is set up with its own s instead of wv.

**Touches:** routeOpts 8408 (1 hook), endCut 1467 (1 hook), isleTag/isleDesc 9806-9811, icon() glyph for the new island key (9736+), jnCardTxt 1534

**Risks:** ROUTE[s] is a cache keyed by island number: the quest card must disappear from ROUTE[11] once tried. suite/sniper.js line 8 and stay-tower.js line 4 loop over routeOpts on Easy, so a Hard-only card does not disturb them. Which island exactly is 'the middle' is my choice (11 of 23), not the owner's.

## TQ-03  [missing, size S]

**Asked:** Only accessible in hard mode or above

**Evidence:** Difficulty: DIFF 0 Easy, 1 Normal, 2 Hard, 3 God (DIFN line 8374, DMAX=3 line 245). The only existing 'Hard or above' test is the rapier drop: 'if(DIFF>=2&&!SAVE.wf[5])' (1254).

**To do:** Offer the quest card only when DIFF>=2. Say so in the route card text and in the camp's weapon card ('won in the ocean quest, Hard or God').

**Touches:** the new oqRoute hook; text at 9863

**Risks:** Easy and Normal players can then never get the Trident once the forge recipe is gone: say it clearly in the weapon card. Tests set DIFF directly (fresh(d)), which works.

## TQ-04  [unclear, size M]

**Asked:** You dive into the ocean and face sea creatures

**Evidence:** No sea foes exist: EN (961-970) has only land and air foes; under water today walkers just walk on the sea floor 20% slower and flyers stay above the surface (wtStep 8617-8620).

**To do:** Reading A: 'sea creatures' are only the three bosses (crab, serpent, Hydra). Reading B: each level also has small sea foes (fish, jellyfish, eels) before or with the boss. Ask the owner. For B: new EN entries, a swim AI branch in upE before land() (4283), a drawing case in eBody (8176).

**Touches:** EN 961, upE 4280-4283, eBody 8176, FLY 1113 (if they float)

**Risks:** With small foes the time limits get tighter (see TQ-09). New foe types need an EN entry or mk() (1095) throws, and a drawing case or human(o,undefined) is called.

## TQ-05  [missing, size L]

**Asked:** The mini boss: a very weird crab with a lot of unique attacks

**Evidence:** Mini bosses are data plus code: MB table (4336-4342), moves MV (4356-4437), shots MSK (4438), miniAI (4719), sprites via human()/miniExtra (8029-8041). No crab.

**To do:** Build the crab as its own creature with its own AI function, moves and drawing (see notes: do not reuse o.mini). Suggested moves, each with a warning in the TELC colours: claw snap (blue, parry), side scuttle charge (red, dash), bubble barrage, burrow and burst from the sand, claw slam shockwave, grab-and-throw (purple). Two phases.

**Touches:** new block only, plus its entry in the skeleton's boss registry

**Risks:** Rule 7 of KIT/README: every attack must be avoidable and warned. A foe flagged mini:1 whose type is not in MB crashes the game: I hit 'TypeError ... reading keep at maWalk' (4556) when I tried it in MINE/dps2.js.

## TQ-06  [missing, size L]

**Asked:** A sea serpent that moves quickly (second boss)

**Evidence:** No serpent. The nearest thing is the flyer code (upBat 4233, upHarpy 4240, upWraith 4251), which moves freely in x and y without land().

**To do:** Build it as a chain of body segments following the head along a path; fast passes across the arena (warned by a line), coil-and-strike, tail whip, a ring it swims around the hero. Only decide with the owner whether the whole body or only the head can be hurt.

**Touches:** new block only, plus its registry entry

**Risks:** Hero hit tests are x-distance plus a small y window (strike() 4023-4024, knives 10572): a long thin moving body needs one hit point per segment or it cannot be hit. Speed versus fairness: lunges need at least the 0.45-0.7 s warnings the other bosses use (MAW, MAW2 line 4494).

## TQ-07  [missing, size XL]

**Asked:** Final boss: a Hydra with 3 heads instead of 9; first one head does damage, then two, finally three

**Evidence:** No Hydra. The Count's three phases are driven by health thirds in check() (1256) and phase() (1257); mini boss phases by miniPhase (4679).

**To do:** Three heads as three separate hit targets on necks, one fixed body. Phase 1: head 1 attacks, the others sleep; phase 2 when head 1 falls or at a health mark: two heads; phase 3: three. Decide whether a beaten head stays down (then the fight gets easier at the end) or all three share phases (harder at the end, as asked: 'finally 3').

**Touches:** new block only, plus its registry entry; the boss bar hook in hud(1) (10199-10208)

**Risks:** The two readings of 'start with one head ... finally 3' change the health budget completely (see TQ-09). Three heads attacking at once must still leave a safe answer (pillars, dash).

## TQ-08  [missing, size L]

**Asked:** The Hydra is massive and only the heads can take damage

**Evidence:** Every foe is one point with one box: hits test Math.abs(o.x-P.x) and cy(o) (strike 4023, knives 10572, thrown shield 4181, trident trPierce 3843). Sprites are one 144x124 canvas per foe (EW, EH line 8179).

**To do:** Make each head its own entry in enemies[] (so every weapon, skill, arrow and shield already hits it) and draw the body and necks separately behind them as a non-target (drawn once per frame from a hook in drawWorld near 10473). Heads must not use land() or be pushed by stun/knockback.

**Touches:** drawWorld 10473 (1 hook), new block

**Risks:** Skills that move or stun foes (stun 1200, parryPull 1428, trPush 3830, plungeLand 3997) test o.mini or o===B to leave bosses alone: heads need the same exemption or they get dragged off their necks. Chest drop and finisher expect one body (see notes).

## TQ-09  [unclear, size S]

**Asked:** The Hydra is super powerful, nearly or even stronger than Dracula, yet must be beaten in 5:30

**Evidence:** Count Carmine: 3100*HPMUL (8450) = 18,600 health on Hard, 31,000 on God (DIFH=[1,2.4,6,10], 8374). Measured hero damage (MINE/dps2.js, Hard, in water, no pause, swings 15% slower as asked): mid-journey build (damage x1.64) 20 (spear) to 41 (bow) a second; late build (x4.46) 79 to 156.

**To do:** Reading A: 'stronger' means health: impossible, it would need 56 (Hard) or 94 (God) damage every second for 5:30 without a pause. Reading B: 'stronger' means more dangerous: about 2,700-3,400 total head health, but attacks that hit as hard as the Count's (bd(), BDM 1.6, bpc 30-40% of max health, line 4765-4769). Recommend B and ask the owner.

**Touches:** the Hydra's number table only

**Risks:** If quest bosses are made with mk() their health is multiplied by HPMUL (x6 Hard, x10 God, plus Peril and endless factors, line 8447): give them their own health table instead. Hard and God have the same foe damage (DIFM 10 and 10): God differs only by health.

## TQ-10  [missing, size M]

**Asked:** Each water level has a time limit before you drown and lose the opportunity: first boss 4:00, second 4:30, final 5:30

**Evidence:** Existing clocks: survive (gs.t, goalStep 8505, shown by goalLine 8853 'Survive: N seconds left'), totems (gs.tw, totemClock 8491, shown at 8854 'help in N s'), air (P.wtAir, 12 s, wtAirMax 8565, drowning 8% of max health a second at 8608-8611). None is a level limit.

**To do:** gs.oqT counts down from 240/270/330 in the quest's goal step; show it as m:ss in the boss panel; warn at 60, 30, 10 s (sfx once each); at 0 the level fails. Decide what 'lose the opportunity' means: (A) you drown = defeat, run over; (B) you are pulled out alive, the quest closes for this run and the journey goes on at isle 12; (C) closed for this save for good. I recommend B.

**Touches:** new goal branch called from goalStep (8498, 1 hook), hud(1) 10199 (1 hook), goalLine 8850

**Risks:** A run in progress is saved 'as it was when you arrived' (CKA, saveRun 8878): quitting and continuing restarts the level with a full clock. Scenes and the camp pause step(), so the clock pauses too (good). The clock must stop while a finisher scene plays (step returns at 10548, so it does).

## TQ-11  [partly, size S]

**Asked:** In the water you cannot run but swim: 40% slower (debuff removed for the Osteichthyes)

**Evidence:** Floods already slow the hero, but by 25%, not 40%: wtSpd()=.75 (8568), applied at upP 4065. Measured (MINE/dps.js): 272 px/s on land, 204 in water, 160 with boots, 354 as the sea race (which gets +30%, not just 'no debuff').

**To do:** In the ocean use 0.6 instead of 0.75 for non-fish; keep 1.3 for the sea race (the race paragraph asks +30%). Leave the flood number alone unless the owner wants both changed. Update the help text and RC.fish text if numbers change.

**Touches:** wtSpd 8568 (or a new oqSpd used through one hook at 4065)

**Risks:** Help text line 233 says '25% slower' and tests read #helptx; changing the flood value would need that sentence changed too. 0.6 x 0.85 (armor) = about half speed: bosses' attacks must be tuned to that.

## TQ-12  [partly, size M]

**Asked:** Instead of jumping you swim up; there are no double jumps

**Evidence:** In flood water this already works: wtSwim (8586) takes the W tap before the jump code (call at 4073, jump and double jump at 4074-4076), W is a stroke 'that can be repeated without end', holding W rises, S dives. It only applies below the surface at wtLv=G-70 (8554), i.e. in a 70-pixel layer.

**To do:** Make the ocean arena fully under water (surface above the screen) so wtSwim always applies; remove the 'leap out near the surface' branch for the ocean (top=P.y<=y+52) and the float-with-head-out target.

**Touches:** wtLv 8554 (const to per-island value), wtSwim 8586-8595

**Risks:** wtLv is a constant used directly in 11 places (wetP 822, wtSplash 8574, wtCache 8714, wtWave 8723, wtBack 8725, wtFront 8733, wtDecor 8806, trident tide 3859 and 9592). Changing it per island needs all of them checked; KIT/work/water tests pin the flood behaviour.

## TQ-13  [missing, size M]

**Asked:** Instead of floating platforms there are pillars; press H to hide behind one and dodge unblockable attacks

**Evidence:** The H key is free: no K.h, D.h or tap('h') in the script (keys read: a d w s c e r f q g x v i 1-4 tab enter m n o). The touch pad (#pad, line 234) has 15 buttons and no H. Drowned columns exist only as decoration (wtCol 8780, wtDecor 8804). Nothing lets the hero hide.

**To do:** Pillars as ocean-island objects (gs.oqPil=[{x,w}]); with the hero within reach and H held: P.oqHid=1, no attacking, and red (unblockable) attacks miss. Add a pad button data-k="h" and a help sentence. Decide: does hiding also stop blockable attacks, and can a pillar be broken by the boss?

**Touches:** upP after 4071 (1 hook), hurtP 1276 (1 hook), foeHit 1432, #pad 234, PL stays empty on ocean levels

**Risks:** hurtP does not know whether a hit was blockable; 'unb' is known only in foeHit (1435) and zones/shots have no such flag. Simplest fair rule: while hidden nothing hits. The alias table (835) and the keydown handler need no change. Camping behind a pillar must cost time (the clock does that).

## TQ-14  [missing, size S]

**Asked:** The bow and the throwing shield are 40% weaker inside the water

**Evidence:** No such factor. Arrows: knives pushed in strike() 4013 with d:a.d, hit at 10573 hurtFoe(o,k.d,k.k); Sky Shot 4001; Arrow Rain 4134/4139. Shield: throwShield 3939 d:12+4*L, hits at 4182 and 4187 (return hit, SHRET .6). Today only FOES' arrows lose 30% speed in water (8623).

**To do:** One factor oqWeak() = 0.6 when the hero (or the projectile) is in water: multiply d where the arrow is created (4013, 4001), in the rain skill (4134, 4139) and in throwShield (3939). Decide whether flooded lagoons count too ('inside the water') or only the ocean.

**Touches:** strike 4013, skyShot 4001, upP rain 4134+4139, throwShield 3939

**Risks:** Other builders own the aerial shield throw and the bow lock-on (same lines 3936-3941 and 4009-4014): agree on one multiplier hook. suite/shield.js pins thrown-shield damage on a dry meadow, so it stays green if the factor is water-only.

## TQ-15  [missing, size XL]

**Asked:** New custom attack animations for each weapon inside the water

**Evidence:** Under water drawP only floats the cape and kicks the legs: 'wq=air&&!camp&&wtSw()' (5703). Attack poses come from swingPose (5533), tables SWG/SWS/SWF/SWGA/SWFA (5470-5490) and trPose (5497): the same on land and in water.

**To do:** Seven weapons (plus fists) x light and heavy: underwater variants (slower arcs, body turned horizontal, bubble trails). Hook: wrap swingPose the way the file already wraps drawP ('const xaDP=drawP; drawP=function...' near 5960), returning the water pose when wtSw() is true.

**Touches:** new block after drawP; swingPose wrapper; no edit inside drawP if possible

**Risks:** drawP (5640-5903) is the most contested function: the chest-opening animation, the downslams and the climb also want it. Use wrappers and the PZ pose object (scPZ 5572), never in-place edits. Film every weapon with KIT/film.sh.

## TQ-16  [missing, size S]

**Asked:** You swing 15% slower in the water (debuff removed by using Osteichthyes)

**Evidence:** Attack speed is P.aspd (stats 1068-1071), used at 4110 'P.e+=dt*(P.aspd||1)'. Water never changes it. Skills (P.sk0) advance with plain dt (4112).

**To do:** At 4110 multiply by 0.85 when wtIn(P)&&!P.fish. Decide whether skills (G) slow too; I would leave them.

**Touches:** upP 4110 (1 small edit)

**Risks:** Measured effect is smaller than 15% in practice because sustained damage is limited by stamina, not swing time (MINE/dps.js: sword 15/s either way). If lagoons count as 'water' this also changes flood islands; no suite test pins swing time in water.

## TQ-17  [missing, size S]

**Asked:** No more aerial downslams in the water

**Evidence:** The Air Smash starts whenever R is pressed off the ground: 'else if(D.r>0&&!P.on&&!(P.acd>0)&&P.st>=w.H.s){...P.sk0=P.w===3?'skyshot':'plunge'' (4102) and the rapier's smash (4101). A swimming hero is off the ground (wtSwim sets P.on=false), so today R under water is always a plunge. No water test there.

**To do:** Add '&&!wtIn(P)' (or the ocean flag) to 4101 and 4102 so R under water falls through to the normal heavy swing (4103). The HUD row 'Air smash (R)' (10193) should grey out.

**Touches:** upP 4101-4102, hud 10193

**Risks:** The same two lines are being rewritten by the builders of the per-weapon downslams: give them this condition instead of editing twice. The trident's Air Smash tide (plungeLand 3990) then never happens in the ocean: fine, but the trident text (WP[6].info) should not promise it there.

## TQ-18  [partly, size S]

**Asked:** Dashes become a quick swim boost, way slower than a regular dash

**Evidence:** Dash in water is already slower, but only by 25%: 'P.dsp=700*(1+.08*P.sk.swi)*(wtIn(P)?P.fish?1.3:.75:1)' (4061). Measured: 117 px on land, 88 in water, 152 as the sea race. It is still drawn as the normal dash trail (4068).

**To do:** In the ocean: speed about x0.45 and a little longer (a glide), a bubble trail instead of the blue streak, its own sound. Keep Phantom Cloak / vampire untouchability (4062). The sea race keeps a faster boost.

**Touches:** upP 4061 and 4068

**Risks:** The spear's dash damage and the Razor Dash boon (4069) reach 50 px ahead per step: a slow dash still works. Boss attacks tuned for a 117 px dodge must be dodgeable with about 50-60 px: design the red attacks around pillars instead.

## TQ-19  [partly, size L]

**Asked:** Of course animations (swimming, the swim boost, diving in)

**Evidence:** Existing: floating cape and kicking legs (5703), bubbles (wtBubble 8572), splashes (wtSplash 8574), breath bubbles (8614), the sea race's spread fins (fiBack 5597). No horizontal swim pose, no dive-in scene.

**To do:** A real swim pose (body tilted to the direction of travel) through the pose wrapper of TQ-15; a 'dive' journey scene between the island and the sea bed (jnDef, line 1504; picks by to.goal); the swim-boost streak.

**Touches:** new jnDef block; pose wrapper

**Risks:** Journeys must be skipped by noScene() and Enter (they are, by the engine). Keep per-frame path work small (README: 60-250 fps).

## TQ-20  [missing, size L]

**Asked:** After beating the bosses they have a defeat animation

**Evidence:** The finisher engine exists: kill() calls scFin(o) for o.mini (1130), FIN[0..6], FIN.fists and FIN.gen are defined (FIN.gen 7828, FIN[6] 6871). They assume one humanoid on the floor: scCtx (1366) takes height 58*sc and floor o.y, scSnap (5906) copies the foe's 144x124 sprite, scCut slices it.

**To do:** Give each quest boss its own death scene through the same engine (scPlay with beats), not FIN[weapon]: crab cracks and sinks, serpent uncoils to the sea bed, each Hydra head falls and the body collapses on the third. Skippable with Enter, skipped by noScene().

**Touches:** new block; one hook where the quest boss dies (its own oqDown, not kill's mini path)

**Risks:** The weapon-specific finishers of another paragraph (trident stab, bow volley ...) would look wrong on a floating serpent or a 3-headed body unless c.y/c.top/c.pic are filled by the boss itself: agree with the scenes builder on a per-boss scCtx override. Executions (scExe 1384, scBoss 1316) find only B or a .mini foe, so without work a hero who dies here simply gets the Defeated panel.

## TQ-21  [missing, size M]

**Asked:** You get 3 parts of the trident from the Hydra's 3 heads: head 1 the back, head 2 the middle, head 3 the trident's head

**Evidence:** No parts exist. Drops are chests (miniDown 1145), iron/wood (dropMat 9317, lootFrom 9319) and direct unlocks (check 1250-1254). SAVE has no field for parts (SAVE0, line 872).

**To do:** Each head drops one part where it falls (a small pickup like a mat, or given at once with a banner); show the three parts in the HUD during the fight and assembling them in the Hydra's defeat scene; when the third is taken: SAVE.wf[6]=1. Decide whether parts survive a failed attempt (I suggest: no, parts are per attempt; only the finished trident is saved).

**Touches:** new block; new SAVE field only if parts persist (readSave 884, cleanSave 1013, mergeSave 8934, SAVE0 872)

**Risks:** Conflicts with a head that 'stays alive until the end' (TQ-07 reading): parts would then be given at phase changes. A new SAVE field is silently dropped by readSave (a whitelist, 874-886) and ignored by mergeSave unless all three are edited.

## TQ-22  [partly, size S]

**Asked:** The sea race (Osteichthyes) is exempt in the ocean: no slow-down debuffs, infinite time in the water, stronger there

**Evidence:** For floods it is done: P.fish (stats 1071), air never runs out (wtAirMax 8565, 8604), x1.3 speed (8568), dash and dive x1.3 (4061, 8593), +20% damage in water (hurtFoe 1237), unlock after 3 flooded islands (fiFlood 8383). Nothing ocean-specific exists.

**To do:** In every new ocean rule test P.fish: no 40% slow, no 15% swing slow. Decide with the owner whether 'infinite time inside the water' also removes the 4:00/4:30/5:30 limits for this race (the text says so; then the timer HUD shows 'no limit').

**Touches:** the new ocean rule functions only

**Risks:** If the sea race has no clock the quest is far easier with it (also +20% damage: measured 27-55/s against 20-41/s). Whether an ocean level counts for fiFlood depends on CUR.haz==='flood' (8383): decide and test.

## TQ-23  [missing, size S]

**Asked:** Afterwards the trident is won only by the quest, and players who already forged one keep it

**Evidence:** FORGE[6] (945); canForge (9315); costText (9316) reads FORGE[w].iron; forge menu list '[1,2,3,4,6]' (9484); camp card ''Forging it takes '+costText(i)' for every weapon but 5 (9863); admin weapon picker uses forged() (10001). No test in KIT/suite pins the recipe (grep: none). Outside the suite: KIT/work/trident/t-trident.js lines 25-36 and KIT/work/p-water-trident/pw-tri.js lines 25-33 check FORGE[6], canForge(6), '14 iron', '8 wood'.

**To do:** 1) Delete key 6 from FORGE and from the list at 9484. 2) At 9863 treat 6 like 5: label 'won in the ocean quest on Hard or God', no costText. 3) Leave forged(), carried() and cleanForge() alone: they keep wf[6]. 4) Enhancing a carried trident at a forge (canEnh 9356) keeps working. 5) Update the two old work tests or leave them as history.

**Touches:** 945, 9484, 9863, WP[6].info text (909), README/help sentences

**Risks:** If FORGE[6] is removed but 9863 is not changed, costText(6) throws (c is undefined) and the camp's inventory tab breaks for everyone without a trident. Saves: nothing changes for owners (wf[6] stays). A save-code or cloud merge keeps wf[6] (mergeSave 8934). Sure: 90%.

## TQ-24  [partly, size S]

**Asked:** Wearing armor in water slows you by a further 15% (must also hold in the ocean)

**Evidence:** Done for floods: wtArm (8566), 'times 0.85 more with any armor on' in wtSpd (8568), text wtArmTx (8560). Measured: 204 px/s without, 160 with boots (boots also cost 8% on land). Vampires are not slowed by armor on land (1074) but ARE by this water rule.

**To do:** Make sure the ocean's speed function keeps the same x0.85 (it will if it goes through wtSpd). Nothing else.

**Touches:** wtSpd 8568

**Risks:** Stacking: 0.6 (ocean) x 0.85 (armor) x up to 0.3 less from armor weight on land (asl, 1074) = a heavily armored hero at about a third of normal speed. Check that the bosses stay fair for that hero.

# Notes

All line numbers are in /Users/grasstouch/git/cc-work/count-carmine-tests/kit/base.html (1.7.0-beta.1). My test files and results: /private/tmp/claude-501/s/930171393315/scratchpad/wf1/trident-quest/dps.js, /private/tmp/claude-501/s/930171393315/scratchpad/wf1/trident-quest/dps2.js (both ran through KIT/run.sh), helper /private/tmp/claude-501/s/930171393315/scratchpad/wf1/trident-quest/ctx.py. Nothing outside MINE was changed. I could not get a second opinion from the advisor tool (rate-limited), so the design proposals below are mine alone. No instructions were found hidden in files. No password material was read; the admin fingerprint constant was not opened.

=== (b) INTEGRATION MAP ===

1. HOW AN ISLAND IS DEFINED AND BUILT
- Definition object: {s,kind,goal,th,name,haz,tall,forge,chest,mini?,shop?}. mkDef(s,slot,other) 8388-8400 makes it; routeOpts(s) 8401-8408 caches 1 or 2 of them in ROUTE[s] and ends with 'wtRoute(o,s);return ROUTE[s]=o'. Quest: add 'oqRoute(o,s)' there (pushes a third card when DIFF>=2, s===11, not yet tried this run). The menu already takes keys 1-3 (10648) and draws any number of cards (9830).
- Names and texts are open tables: GOALS (8333), TNAMES, TH, HAZ, HZN. The lagoon adds itself from its own block (8555-8558: TH.lagoon=..., TNAMES.lagoon=..., HAZ.lagoon=...). Do the same: GOALS.oq=..., TH.oqSea=... in the new block, no edit of line 8333. GOALS[goal] and TH[th] MUST exist or okRun (8868) rejects the saved run.
- setupStage(s,def) 8443-8467: sets wv=s+1, CUR, clears lists, HPMUL/DMUL (8447), then one branch per goal: boss 8450, mini 8451, climb 8452, else 8455. Quest: insert 'else if(g0==='oq')oqSetup(s)' before 8455. Lines 8464 (forge) and 8466 (events) switch themselves off for an unknown goal. It ends with startCut('arrive'), which walks the hero in from the left on the ground (1454): fine on a sea bed.
- Island numbering: endCut 1467 does 'setupStage(wv,NEXT||undefined)'. The three quest levels must keep the island number: change to setupStage(NEXT&&NEXT.oq?NEXT.s:wv,...) and let routeOpts return [next quest level] while CUR is quest level 1 or 2.
- goalStep(dt) 8498-8518: returns early when B or cleared; the last branch 'done=!enemies.some(e=>!e.dead)' already ends a level when every foe is dead. Quest: add a branch that runs the level clock and the fail outcome. clearStage() 8477-8485: heals, skill points, boon offer (rollBoons 3), rightStones(), the banner text (8482 has a mini-boss wording using EN[CUR.mini].nm), fiFlood(), saveRun(). Decide whether each quest level gives a boon (three extra boons mid-run is a lot).
- exitStep 8519: needs P.on and P.x>WW-80: works on the sea floor.
- Arrival banner: endCut 1470-1472 says GOALS[g0] and 'Hazard: '+HZN[CUR.haz].
- Journey scene between islands: jnPick (1505) asks every jnDef's pick(from,to); add a 'dive' journey with a high weight for to.goal==='oq'. jcGate (3431) is the mini boss gate and tests to.goal==='mini'&&MB[to.mini].
- Admin travel: admGo (10166) clamps s to 0..NS and uses routeOpts(s)[0]; the island list is at 10151. Add a quest entry for testing.

2. MINI BOSS ISLANDS: EVERY PLACE THAT TESTS FOR ONE
- Tables: EN entries with mini:1 and nm (968-970), SC sizes (971), MINI island map (973), stageList (978), MINIS/MTH/MNM (8337-8339), MB (4336), MV moves (4356), MSK shots (4438), MAP punishers (4495), SW4M/SW4P sounds (4736-4737), ES sprites (7959).
- Island: mkDef 8389-8390, routeOpts 8406 (one card only), setupStage 8451 (WW=1000, ARENA ledges, mk(CUR.mini,WW-230,G)), endCut 1471, wtRoute 8581 (never flooded), cleanDef 8893-8896, okRun 8868, isleTag/isleDesc 9806/9809, jnCardTxt 1534, journey banners 2673/2876/3043/3431, clearStage text 8482, admin 10151.
- Behaviour of o.mini: mk() copies EN.mini (1095); upE: land(o,dt,!!o.mini) 4283, maSee 4284, facing 4279, 'if(o.mini)return miniAI' 4286; miniAI 4719-4729 reads MB[o.t] at once; maWalk 4556 reads MB[o.t].keep (this is the crash I hit with a mini flag on a type that is not in MB); miniPhase 4679 from afterHit 1201; dm() damage 4344.
- The ledge that breaks under you: platStep 8638 '(CUR.goal==='boss'||CUR.goal==='mini')&&P.on&&onPlat(P,p)' and the 'shatter' answer in pickMove 4665 / ai2Pick 4714 (P.camp>2.2). The ocean has no ledges, so neither applies.
- Air-camping answers: maSee/maCamp/maPick (4502-4549), ai2* (4692-4718), P.camp (4081). They measure time off the floor; a swimming hero is always off the floor, so this whole system must NOT run for quest bosses (another reason not to set o.mini).
- Exemptions that test o.mini: warded 8377, elite 8422, stun 1200, quake 4042, parryPull 1428, plungeLand 3997, strike knockback 4026, lightning 10606, Hunter's Lens 1235, touchPc 1405 (15%), touchOff 1407, hit sound 1216, trident push.
- Health bar: hud(1) 10200-10208: 'enemies.find(e=>e.mini&&!e.dead)', name EN[M.t].nm, phases MB[M.t].ph; the panel is clipped to the HUD picture [344,0,456,76] (HUDP 10520).
- Death: kill() 1130 'if(o.mini&&scFin(o))return' then 1140 miniDown(o): kills all other foes, clears shots/zones/timers, drops a chest at o.y-30 with pickItem() (1145), and lootFrom gives 5 iron and 7 wood (9323).
- Scenes: scFin 1371 (FIN[weapon]||FIN.gen), scExe 1384 via scBoss 1316 (B or the first living .mini), EXE[type]||EXE.gen (7930). scCtx 1366 assumes a standing body: height 58*sc (golem/wide special cases), floor y=o.y, picture origin o.x,o.y; scSnap copies eSprite(o) (144x124); xaFloor/scFloor (7762) look for the floor under the boss and the hero. A floating serpent or a 3-headed body breaks all of these assumptions.
- RECOMMENDATION: quest bosses carry their own flag (o.oq) and get one branch in upE before land() (next to the flyers, 4280-4282), one in kill() before 1130, one in hud(1), one in scBoss/scCtx. Add the exemptions by changing 'o.mini' tests to a shared helper only where needed (stun 1200 is the important one).

3. HOW THE COUNT (B) DIFFERS FROM A MINI BOSS
- B is one global object, not in enemies[] (8450): hp 3100*HPMUL (mini bosses 440-1100*HPMUL), floats at G-34, three phases at 2/3 and 1/3 health (check 1256, phase 1257), a blood shield in phase 2 (guard, 4959), his own update upB (4943-5030), move weights per phase BW (4748-4751, 12 then 22 then 25 moves), damage bd() = base*BPD[ph]*1.6 (4765), heaviest moves take 30/35/40% of max health (bpc 4769), touch 20/25/30% (1405), his own camping tracker caTrack (4856). foes() adds him unless bossBusy (1122-1123). His death is in check() (1250-1255): unlocks, then B.s='dying', then mode='win' (4945). Platforms in his hall break under you (8638). cy/fy have B special cases (1120-1121).
- For the Hydra this means: 'as strong as the Count' is about bd()-level damage, percent-of-health hits and 20+ moves over 3 phases, not about his health (see 6). Do NOT make the Hydra the global B: 'if(B||cleared)return' in goalStep (8501), the win screen and 'cleared&&!B' in saveRun (8881) all hang on B.

4. THE FLOOD WATER CODE AND WHY A DEEP OCEAN CANNOT REUSE ITS NUMBERS
- wtLv=G-70 (8554) is a CONSTANT: the surface is 70 px above the sea floor, the low ledges (y 285-290) stay dry. wtY() (8562) returns it only for haz 'flood' and the goals in wtGoals; wtIn(o) (8564) = hero from the waist down, walkers by body, others by point; wetP() (822) head under; wtSpd (8568); wtSwim (8586, called at 4073); wtStep (8597, called by hazStep 8544 even when cleared); wtRoute (8579).
- Drawing: wtCache/wtBack/wtFront (8712-8779) paint a strip exactly d=G+4-wtLv=74 px tall with a cached gradient, light shafts and a wave line at wtLv; wtDecor (8804) columns sized from wtLv-G; called from drawWorld 10458 and 10497.
- Why not reuse: (1) depth: an ocean must fill the screen (H=450, floor at G=370), so wtLv must become a per-island value, and it is read directly in 11 places; (2) air: 12 s then 8% of max health a second (8565, 8609), refilled only with the head out, so a surface-less ocean would kill in about 25 s: the level clock must replace air (wtAirMax -> Infinity there); (3) wtSwim leaps out near the surface and floats 'head out' (8588, 8592); (4) wtStep pushes flyers above the surface (8619) and slows walkers by 20% (8620): sea creatures need to be exempt; (5) numbers differ from the request: 25% slower (asked 40%), dash x0.75 (asked 'way slower'), no swing or bow penalty; (6) fiFlood (8383) would count ocean levels toward the race unlock if haz is 'flood'; (7) trWet (3819) already gives the trident +25% whenever wtIn(P): keep that true in the ocean.
- The camera only moves vertically on 'tall' islands (10658 CUR.tall), and CUR.tall also moves the exit to gs.top (8521) and changes shot limits (10567, 10594). Keep the ocean one screen high and not 'tall'.

5. THE HERO: WHERE EACH OCEAN RULE GOES (all in upP 4053-4193 unless said)
- Walk: 4065 'P.x+=P.ivx*wtSpd()*dt' -> '40% slower' in wtSpd (8568) or an ocean variant. Sea race: the P.fish test already in wtSpd.
- Jump and double jump: 4074-4076; skipped in water because wtSwim (4073) consumes the W tap. P.maxj (1063, 1068, 1070) needs no change. -> 'no double jump' holds as long as the hero is always wtIn.
- Dash: 4060-4062 (speed P.dsp at 4061, trail 4068, spear/boon cut 4069) -> 'slower swim boost' factor at 4061.
- Air Smash: 4101 (rapier) and 4102 (plunge / skyshot) -> add the water test. plungeLand 3990, smashLand 3978.
- Block and parry: 4084-4086, pwin() 1268, foeHit 1432-1442 (opt.unb = unblockable), zones 10608-10610. -> 'hide with H': new state set after 4071, read in hurtP (1275-1279) next to trWard().
- Swing time: 4110 'P.e+=dt*(P.aspd||1)' against WP[w][k].t and .h -> '15% slower' factor here, skipped for P.fish. WP table 902-909: per weapon L and H with d damage, t length, h hit moment, r reach, s stamina (bow also sp arrow speed).
- Bow: strike() 4009-4014 (arrows into knives[], damage d:a.d), Sky Shot 3998-4002, skyBurst 4004, Arrow Rain 4130-4140, lock-on updLock 3782, arrow flight and hit 10561-10576 (arrows die at k.y>G+4 or k.y<-40). Thrown shield: throwShield 3936-3939, flight and bounces 4177-4188, SHCD/SHRET 3935. -> '40% weaker' at the damage numbers named in TQ-14.
- Damage bonus of the sea race: hurtFoe 1237. Trident bonus: trMul 3820.
- Stamina regenerates only while not attacking (4087): this, not swing time, limits damage over minutes.

6. KEYS
- H is free. alias (835) maps arrows, Space->w, Shift->c, Escape->tab. The keydown handler (839) passes every key to press(k), so D.h/K.h work at once with no edit. Other listeners: 368 (sound wake), 10393 (camp/sound keys). Touch pad: #pad line 234 (15 buttons: a d w s c e r f q g x v i tab); add <button data-k="h">Hide</button>; the listener at 842 picks it up.
- Help text: #helptx line 233 (headed sections, key chips; rules in /Users/grasstouch/git/cc-work/CLAUDE.md). It has a 'Water' section with '25% slower', '12 s' of air. Builders must not edit it: return sentences. Tests read it: suite/minis-moves.js 25-26, suite/count-new-moves.js 29 and 132.

7. CLOCKS ON SCREEN
- No dedicated clock widget exists. The survive clock (gs.t, set 45 at 8445, counted at 8505) and the totem clock (gs.tw, 8460, 8491-8497) are just text in goalLine (8853-8854), drawn at 10211 in gold 11 px inside the top-right box, which is replaced by the boss bar whenever a boss lives (10200-10208). Ticks: 'sw5_clock_tick' in the last 3 s (8494). fmt() (1047) gives 'Xm Ys'. A quest clock needs its own line in the boss panel (the panel picture is 456x76, HUDP 10520, redrawn 30 times a second).

8. DIFFICULTY AND THE HEALTH BUDGET
- DIFF 0-3; DIFN names; DIFH=[1,2.4,6,10] health, DIFM=[1,4,10,10] damage, DROPM (8374). setupStage 8447: HPMUL=(1+.15*TIER)*(1+.08*k)*DIFH[DIFF], DMUL=(1+.1*TIER)*(1+.05*k)*DIFM[DIFF]; mk() (1095) multiplies EN hp by HPMUL; hurtP (1278) multiplies foe damage by DMUL. 'Hard or above' = DIFF>=2. Hard and God deal the SAME damage; only health differs.
- The hero's damage does not depend on difficulty (dmg 1147: a*P.mul). Measured, 40 s of non-stop attacking a dummy in flood water on Hard, criticals off:
  bare hero (P.mul 1): sword 15, spear 13, axe 25, bow 27-30, daggers 21, rapier 25, trident 25 (20 on land) a second; sea race +20%.
  mid-journey build (Might 3, one Whetstone, one forge enhance: P.mul 1.64) with swings 15% slower: sword 23.5, spear 20.2, axe 38.9, bow 41.1 (24.7 after the asked -40%), daggers 32.8, rapier 38.7, trident 38.5; sea race without the slow-down: 26.7 to 54.9.
  late strong build (P.mul 4.46, Hunter's Lens): 79 to 156; sea race 102 to 202.
- Budget: health <= damage a second x time limit x share of time spent hitting. Ceiling at 100% hitting with the weakest mid weapon (20/s): crab 4,850, serpent 5,450, Hydra 6,670. With a realistic 40% (my assumption: swimming to the target, hiding, dodging): crab about 1,900, serpent about 2,200, Hydra about 2,700. A strong mid weapon (39/s) at 40%: 3,700 / 4,200 / 5,100.
- Proposal: own health table, not HPMUL. Hard: crab 1,800, serpent 2,100, Hydra heads 800+900+1,000=2,700. God: x1.25 (2,250 / 2,625 / 3,375) plus faster attacks, since God adds no damage. For comparison on Hard: the Golem (isle 13) has 4,800 and the Count 18,600 with no clock. A kit test should prove the budget: a bot with the mid build kills each boss dummy inside 60% of its limit.

9. SAVING
- SAVE fields: SAVE0 (872). readSave (874-886) is a WHITELIST: a field it does not name is dropped when the save is read from the browser. cleanSave (1005-1014) clamps known fields and does not delete unknown ones. mergeSave(b) (8925-8944) copies only named fields: an unknown field of the other device is ignored. mergeDoc (8946) = mergeSave + run. Save codes (makeCode 9291) carry clone(SAVE) whole, but loadCode (9292) goes through mergeDoc, so unknown fields are lost there too. A new field therefore needs four edits: SAVE0 872, readSave 884, cleanSave 1013, mergeSave 8934 (use max/OR so progress is never lost, like fiN and wf).
- Fields I would add: none for the unlock itself (SAVE.wf[6]=1 already survives everything, old builds included). Optional: SAVE.oq = bit flags (1 crab beaten once, 2 serpent, 4 Hydra) for the camp text and a 'best times' line. An older build opened on the same save silently drops SAVE.oq and writes the save back without it; the public page and main are both 1.7.0-beta.1 today.
- The run checkpoint: runSnap (8875) stores s:wv-1, cur:clone(CUR) and a fixed list of hero fields; arrived() (8889) snapshots on arrival, saveRun (8878) on clear. On resume cleanDef (8892-8898) REBUILDS the island from a whitelist: kind is recomputed to boss/mini/rest/elite/normal and every extra field of CUR is dropped, so the quest level number must be added there (and 'oq' accepted as a kind). okRun (8868) needs GOALS[goal] and TH[th]. Per-run state 'quest already tried' needs a field in runSnap + resumeRun (model: fu, 8875 and 8910), or it can be derived from RUN.s. An older build that meets a run saved inside the quest fails okRun and shows no run to continue.
- gs is rebuilt on every island (8445): the clock lives there and is not saved; continuing restarts the level.

10. THE FORGE RECIPE (details in item TQ-23)
- FORGE (945), forged (946), carried (947), cleanForge (949, keeps keys 1-6), canForge (9315), costText (9316), startForge (9359), forgeStep pays and sets SAVE.wf (9403), renderForge list [1,2,3,4,6] (9484), camp weapon cards (9862-9863, also the count 'nF of 7 owned'), menu action 9976, deny sound 10401, admin picker 10001, mergeSave 8934. Tests in KIT/suite that pin the trident recipe: NONE (suite/bug-forge-1.js is about iron and wood left on an island; gameplay.js 32 pins the rapier drop). Outside the suite: KIT/work/trident/t-trident.js 25-36 and 185-191, KIT/work/p-water-trident/pw-tri.js 25-33.

=== (c) HOW TO CUT THE WORK ===

Prefixes checked unused in base.html: oq (skeleton), oqc (crab), oqs (serpent), oqh (Hydra), oqp (poses), oqf (defeat scenes), oqt (trident parts).

PART 0, FIRST AND ALONE: 'the ocean rules and the quest's skeleton' (L-XL). It is the only part allowed to edit existing lines. One new block placed after the water block (after 8627) plus these small hooks: 234 (pad button), 872/884/1013/8934 (save field, if any), 945/9484/9863 (forge), 1130 (kill), 1276 (hurtP, hidden), 1316+1366 (scBoss, scCtx override), 1467 (endCut island number), 4061/4065/4101/4102/4110 (hero rules), 3939/4001/4013/4134/4139 (bow and shield factor), 4280 (upE branch), 8408 (routeOpts), 8454 (setupStage branch), 8501-8517 (goalStep branch), 8554 (wtLv per island), 8868/8893 (run), 9806-9811 (route card text), 10151/10166 (admin travel), 10200 (HUD), 10448 (win pill), 10458/10473/10497 (drawing). It ships three placeholder bosses (a plain target each) so the quest can be played end to end before any creature exists.
Hooks the skeleton must offer so the others only ADD code:
- OQB[key]={nm,hp:[hard,god],lim,W,pil:[...],setup(st),ai(o,dt),draw(o),bar(),down(o),exe?} and oqBoss(key,obj) to register; keys 'crab','serp','hydra'. The skeleton calls setup when the level starts, ai from upE, draw from drawWorld (a 'behind foes' and an 'in front' call), bar for the HUD, down when health reaches 0.
- oqTgt(o,{x,y,r,hp}) to add a hit target (a head, a segment) that every weapon already hits, flagged o.oq so stun, pulls and knockback leave it alone.
- oqWarn(kind,shape,t) -> a warned attack in the TELC colours with flags {unb, hide} so 'hidden behind a pillar' is decided in one place; oqHid() true while hidden; gs.oqPil the pillars.
- oqIn() (the hero is in the ocean), oqSpd(), oqSwing(), oqWeak(): the four rule factors, each already testing P.fish.
- gs.oqT the clock, oqFail() and oqWin(key) the two outcomes; oqDrop(part,x,y) and oqGive() for the trident parts and the final unlock.
- oqScene(key,fn) to register a defeat scene played through scPlay; oqPose(w,k,fn) to register an underwater attack pose for weapon w, attack k (called by the swingPose wrapper).
- sfx names with the prefix oq_ returned as a list.
PARTS THAT CAN THEN RUN AT THE SAME TIME (each adds one new block, no shared lines):
- Part 1 crab (L): OQB.crab, its moves and drawing. Block after the skeleton's.
- Part 2 serpent (L): OQB.serp.
- Part 3 Hydra (XL): OQB.hydra, three targets, phases, body drawing.
- Part 4 underwater attack poses of each weapon, swim pose and swim-boost trail (XL): only oqPose registrations and one block after drawP (after 5903). Must agree with the downslam, chest and climb builders, who also want drawP.
- Part 5 defeat scenes of the three bosses, the dive journey (jnDef) and the assembling of the trident (L): oqScene registrations in the scenes area (after 7957), needs Parts 1-3 only for their pictures (can start on the placeholders).
- Part 6 trident parts, HUD of the parts, the unlock texts, the camp and forge wording (M): oqt block; touches no boss code.
- Part 7 tests (M-L), written against the skeleton's hooks from day one: Hard-only card and island numbering; each rule with numbers (40% and 15% slower, 0.6 bow and shield, no plunge, no double jump, slow dash, sea race exempt, armor 15%); clocks 240/270/330 and both outcomes; the health budget bot; hiding; save and run round trips (readSave, mergeSave, save code, resume inside the quest, an old save with a forged trident keeps it, FORGE has no 6 and the camp tab still renders); every warning avoidable; smoke.js and the 30 suite tests still green; films of each boss and each weapon under water.
Order: Part 0 must be merged (or at least its hook names frozen) before Parts 1-7 start; Parts 1, 2, 3, 4, 6 and 7 are independent of each other; Part 5 follows 1-3 for final pictures.

OPEN QUESTIONS FOR THE OWNER (they change the build): what 'lose the opportunity' means (TQ-10); Hydra strength versus the 5:30 limit (TQ-09); does a beaten head stay down (TQ-07); are there small sea creatures (TQ-04); does the sea race ignore the time limits (TQ-22); do the new water penalties also apply on flooded lagoons or only in the ocean (TQ-11, 14, 16, 17); can a player who already owns the trident replay the quest.
