# Audit: new-combat

Of my 19 items, 17 are missing from the game, 1 is unclear (the 0.7 s wave protection) and 1 is a report with no build status. I judged everything against KIT/base.html (1.7.0-beta.1) by reading the code, running 4 tests and making 4 films.

The reported softlock is reproduced as a stamina trap; I found no hard softlock.
- **What happens:** a player who mashes E and R against a guarding knight with spear, axe, bow, daggers, rapier or trident (no usable shield) never gets a heavy attack out. The knight stayed at 100% health for 40 s with 0 heavy swings.
- **Why:** E is read before R, and every blocked light hit costs 6 extra stamina, so stamina hovers at 3-9, below the heavy's cost of 10-26.
- **Why the sword matters:** sword with a shield kills the knight in 3.0 s on E alone, because the shield bash breaks the guard. Taking the sword off removes that.
- **Way out today:** stop pressing for about a second, or parry. The game never says so.

The bow-enhance limb stretch is confirmed on film: the arm has no length limit and is drawn up to 3.1 times its normal length while waxing the string.

Today's bow has no ammunition and no charging. The flooded forge stands on the sea floor. Q throws have no body animation. Nothing protects the hero after the walk-in.

## bow-1-ammo-5  [missing, size M]

**Asked:** The bow holds at most 5 arrows.

**Evidence:** No ammunition exists. strike() (base.html 4007-4014) fires on every swing: `const n=(k==='H'?1:2)+(P.quiver?1:0)+splitN()`. The only limits are stamina (WP[3] line 906: E costs 5, R costs 18) and the swing time. No P field counts arrows (no ammo/arrow field among the P fields set in stats() 1049-1076 or setupStage 8446). Sure.

**To do:** 1) Add an arrow counter on P (max 5), filled in stats() and setupStage. 2) In upP (4100-4103) refuse E/R with the bow when it is empty, with a deny sound and a pop. 3) In strike() take arrows off. 4) Show the arrows in the HUD (next to the bars near 10189-10193). 5) Decide and state: does one shot cost 1 arrow or one per arrow fired, and do Sky Shot (skyShot 3998), Arrow Rain and Arrow Storm (4130-4140) use arrows. The owner did not say.

**Touches:** strike() 4009-4014; upP 4100-4103 and 4110; stats() 1062-1076; setupStage 8446; HUD 10189-10193; WP[3].info line 906. All bow items and the arrow-defence item meet in 4009-4014, 4092-4110 and 10561-10576: give them to ONE builder or a fixed order.

**Risks:** KIT/suite/boons.js test split2 calls strike('L') directly with P.w=3 and counts arrows: an empty or unset counter would make it fire nothing. The counter need not be saved (reset per island), but if it is put in RUN it needs a default for old saves. Every other suite test uses other weapons (no other file matches 'bow' or 'P.w=3').

## bow-2-quiver-7  [missing, size S]

**Asked:** A Deep Quiver raises the maximum to 7 arrows.

**Evidence:** Deep Quiver is the relic RL.quiver (line 927): `quiver:{n:'Deep Quiver',d:'The bow fires one extra arrow.'}`. stats() sets P.quiver=R('quiver') (1062). Its only effect today is +1 arrow per shot in strike() 4010. Sure.

**To do:** 1) Capacity = P.quiver?7:5. 2) Rewrite the relic text at 927 (and any shop/inventory text that quotes it via gearDesc 8656). 3) Decide whether Deep Quiver KEEPS its +1 arrow per shot: the owner's text redefines it (7 arrows, 1.6 s) and does not mention the extra arrow; I read it as replaced, but that is a guess: ask.

**Touches:** RL.quiver line 927; stats() 1062; strike() 4010; relic icon 9708 (three arrows, can stay).

**Risks:** Players who own the relic see its effect change (SAVE.relics is untouched, only behaviour). The text must match the code (kit rule 6).

## bow-3-refill-2s  [missing, size S]

**Asked:** Arrows refill by themselves every 2 seconds.

**Evidence:** No refill timer exists (see bow-1). Timers of this kind live at the top of upP (4054-4056: P.kt, P.ktk, P.acd, P.cds are counted down there). Sure.

**To do:** 1) Add a refill timer counted down in upP next to 4055. 2) Two readings, say which: (a) one arrow comes back every 2 s (my reading of 'auto refill every 2 seconds'), or (b) the whole quiver refills 2 s after the last shot. 3) Decide whether it also runs while another weapon is in hand, in the forge, and during cutscenes (step() returns before upP while cut/FG/SCN are set: 10548-10550).

**Touches:** upP 4054-4056 (one new line); HUD 10189-10193 for a refill bar.

**Risks:** With reading (a) and 2 arrows per tap, sustained bow damage falls far below today's (today 14 damage per 0.3 s): intended, but worth a balance check on bosses. No test pins it.

## bow-4-refill-1.6s-only-quiver  [missing, size S]

**Asked:** With a Deep Quiver the refill takes 1.6 seconds, and nothing else may speed it up.

**Evidence:** Today's speed-ups that touch the bow: P.aspd multiplies swing time in upP 4110 (`P.e+=dt*(P.aspd||1)`), from the Quick boon (+12% per strength, 1068), wolfkin x1.15 (1069), goblin x1.2 (1071). P.cdm (Chrono relic x0.7, Thrift boon, 1076) shortens skill recharges. Sure.

**To do:** 1) Refill time = P.quiver?1.6:2, a plain constant. 2) Do NOT multiply it by P.aspd, P.cdm or any boon. 3) Add a test that sets Quick x3, goblin race, Chrono and Thrift and still measures 2.0 s / 1.6 s.

**Touches:** The new refill line in upP (4055 area) only.

**Risks:** P.aspd would still shorten the draw/charge time unless the builder excludes it there too: 'nothing can haste the time' most likely means the refill only, but say which was chosen.

## bow-5-max-arrows-per-shot  [missing, size S]

**Asked:** At most 3 arrows leave the bow per shot, and only 2 for a heavy attack.

**Evidence:** strike() 4010: E fires 2, R fires 1, +1 with Deep Quiver, + splitN() from the Splitting Shots boon (8343, 8366: +1, +2 with the second at half damage, +2 at full). So today's maximum is 5 arrows on E and 4 on R. Arrows fan out 0.1 rad apart (4013). Sure.

**To do:** 1) Clamp n in strike() 4010 to 3 (E) and 2 (R). 2) Decide what Splitting Shots does for the bow once the cap is reached (its card text 8343 says 'Arrows ... gain one extra projectile'), and fix that text. 3) Second reading to rule out: 'max 3 arrows shot' could mean 3 arrows of ammunition per shot; I read it as arrows in the air per shot.

**Touches:** strike() 4010 and 4013; BOONS.split text 8343; WP[3].info 906 ('E fires two arrows, R a piercing shot').

**Risks:** KIT/suite/boons.js split2 expects the bow to gain exactly 1 / 1.5 / 2 arrows' worth of WP[3].L.d from 1/2/3 copies of Splitting Shots: with base 2 + 2 = 4 arrows the cap breaks that check; the test must be rewritten with the feature.

## bow-6-hold-e-charge  [missing, size L]

**Asked:** Hold E to charge the arrows for more power.

**Evidence:** E is a buffered tap: upP 4100 `if(D.e>0&&P.st>=w.L.s){tap('e');swingStart('L');P.st-=w.L.s}`, then 4110 fires at a fixed 0.1 s (WP[3].L.h) and ends at 0.3 s. Nothing reads K.e (held) for the bow. E is also the interact key, checked first at 4092-4097 (chest, merchant, forge, pulling a dagger). Sure.

**To do:** 1) With the bow, start a draw on E down and loose on E up (K.e), with a charge value 0..1 and a maximum charge time (the owner gave none: choose and state it). 2) Keep chest/forge/merchant on E working: interact first, as today. 3) Show the charge (string pulled further, a glow, a HUD tick). 4) Call sfx once for draw start, full charge and release. 5) Decide what happens when the hero is hit, dashes or swaps weapon while charging, and whether walking is allowed (today the hero walks at 130 px/s during a swing, 4065).

**Touches:** upP 4092-4110; swingStart 3959-3961; strike() 4009-4014; swingPose bow branch (SWG row 4 at 5474, t:'bow'); weapon2 bow branch 5372 (string pulled by `off`); drawP 5649-5651 and 5765.

**Risks:** The keybind and mouse-control features of the same request also rewrite the E/R reads in upP 4092-4110: same lines, must be ordered. FILM/tests press and release keys with press()/rel() (836-838), so hold-to-charge is testable. boons.js split2 calls strike('L') directly and must still get a defined charge.

## bow-7-damage-tap-and-full  [missing, size S]

**Asked:** A tap deals 35% less damage than today; a full charge deals 25% more than today.

**Evidence:** Today (WP[3] line 906): E arrow d=7 each, 2 arrows = 14 per shot, speed 820; R arrow d=24, piercing, speed 1100, breaks guards. Film /private/tmp/claude-501/s/930171393315/scratchpad/wf1/new-combat/q.png shows '7 7' on an E hit and '24' on R. Damage then passes through hurtFoe 1233-1237 and dmg 1147 (x P.mul). Sure.

**To do:** 1) Arrow damage = a.d x lerp(0.65, 1.25, charge): 4.55 per arrow on a tap, 8.75 at full charge. 2) Say whether the same scale applies to the heavy shot (the sentence follows 'hold E', so I read it as E only) and to Sky Shot. 3) Update WP[3].info and any number a player reads.

**Touches:** strike() 4013 (the `d:` of the pushed arrow).

**Risks:** boons.js split2 divides by WP[3].L.d: a tap at 0.65 changes its result unless the test charges fully or the formula is rewritten. FIN[3] (7393) and Arrow Rain use their own numbers and are not affected.

## bow-8-heavy-charge-plus-0.3  [missing, size S]

**Asked:** Heavy bow attacks take 0.3 s longer to charge.

**Evidence:** WP[3].H (906): `H:{d:24,t:.8,h:.5,...}`: the arrow leaves at 0.5 s and the swing ends at 0.8 s (upP 4110). Film q.png: 'bow R' releases between 0.50 and 0.63 s. Sure.

**To do:** Set H.h to 0.8 and H.t to 1.1 for the bow (or the equivalent in the new charge code), and stretch the bow's heavy pose and the 'bow_draw' sound (sw2Swing 3949) to match. Sky Shot (air R, 3998, fires at 0.16 s) is a separate move: say whether it changes.

**Touches:** WP[3] line 906; swingPose bow branch (5474 row, 5533 on).

**Risks:** Line 906 is one long line that also holds the bow's info text: several bow items edit it, so one builder. P.aspd still shortens it (see bow-4).

## bow-9-shot-animation  [missing, size M]

**Asked:** A better animation for bow shots.

**Evidence:** Today: SWG row for the bow (5474) has three light poses that differ only by tilt (0, -0.12, 0.1) and two heavy ones; drawP 5765 puts the back hand on the string only while `off>.5`; the arrow is drawn by drawKnife 9628 (a 60 px green streak, a longer red one with three rings when piercing); a ring at the bow on release (4012). Film /private/tmp/claude-501/s/930171393315/scratchpad/wf1/new-combat/q.png rows 'bow E' and 'bow R': the body barely moves and no arrow is seen on the string before release. Sure about the code; 'better' is a matter of taste.

**To do:** 1) Show the hand taking an arrow, nocking, drawing (tied to the charge), release with string snap and recoil. 2) Draw the nocked arrow(s) on the bow. 3) Film it with KIT/film.sh at 0.05 s steps and compare with q.png.

**Touches:** SWG row 4 (5474), swingPose (5533-5549), drawP 5649-5651, 5755-5765, weapon2 bow branch 5372-5380, drawKnife arrow branch 9628.

**Risks:** drawP is shared by every weapon, scene and journey (PZ poses): keep changes inside `w===3` branches. Per-frame path work must stay small (kit note: 60-250 fps).

## bow-10-grab-animation  [missing, size M]

**Asked:** A better animation for bow grabbing.

**Evidence:** 'Bow grabbing' can mean two things. (a) Taking the bow out when you switch to it: drawP 5677-5679 sweeps the hand from STOW[3] (5550: `{x:-8.5,y:-33,a:.28,s:.74}`) over P.wsw=0.3 s (set at 10551, 9974, 1468); film q.png row 'draw bow' shows a plain 0.3 s slide with no reach over the shoulder. (b) The hand grabbing an arrow/the string for a shot (see bow-9). Sure about the code; the meaning is open.

**To do:** Ask or state the reading. For (a): a reach to the back, the bow swung round, the off hand settling on the string, in the 0.3 s of P.wsw (or a little longer). For (b): fold into bow-9.

**Touches:** drawP 5677-5679 and 5758, STOW[3] line 5550, the stowed-bow drawing 5718 on.

**Risks:** P.wsw is also set on every island arrival (1468), so the new draw plays each time the hero walks in. Journeys save/restore P.wsw (2561, 3170).

## arrow-defence  [missing, size S]

**Asked:** Bosses with armour or stone skin have more defence against arrows.

**Evidence:** No foe has a damage reduction by projectile type: hurtFoe (1218-1244) only knows the kinds L/H/A/Q/K/X/D. Arrows are the knives[] entries with `ar:1` (4013, 4001) and hit at 10573. Who is armoured in the game: ES table 7970-7977 has `arm:1` on knight, soldier and champion; the stone one is the golem (EN 969 'The Quarry Golem', dGolem 8158). Bosses among them: the Crimson Champion (isle 22) and the Quarry Golem (isle 13). Knight and soldier are ordinary foes (pools from isle 10 on, POOL 976). Count Carmine's phase-2 Blood Shield (1257) is a guard, not armour. Sure.

**To do:** 1) Add a per-foe arrow factor (golem and champion; say whether knight and soldier get it too: the owner wrote 'some bosses'). 2) Apply it where an arrow hits (10573) when k.ar is set. 3) Decide for Arrow Rain/Storm (direct hurtFoe calls 4134, 4139), Sky Shot burst (4006) and the bow finisher. 4) Give feedback (a dull 'clank' pop/sound) and put the number in a text the player can read. The owner gave no number: choose and state it.

**Touches:** A new small table next to EN (961-970); one hook at 10573; optional hooks at 4006, 4134, 4139.

**Risks:** The parried sniper arrow (deflect 4270) is also `ar:1` with `dfl` and must stay a one-hit kill (`Math.max(k.d,(o.hp+1)/P.mul)` at 10573): exclude k.dfl. KIT/suite/sniper.js covers the sniper. minis-moves.js/minis-usage.js fight golem and champion but not with the bow.

## wave-start-0.7s  [unclear, size S]

**Asked:** At the start of a wave you take no damage for 0.7 s.

**Evidence:** 'Wave' has two meanings in the code. (a) An island: the island counter is the variable `wv` (setupStage 8444 `wv=s+1`), shown as 'Isle n of 23'. (b) The waves of a 'survive' island: goalStep 8505-8506 calls edgeWave(2 or 3) every 5.5 s (first after 2.5 s, gs.wave at 8445) with foes at x=40 and WW-40 that wait 0.6 s (`tm:.6`, 8488); totem reinforcements use edgeWave too (8496). Protection today: hurtP returns while `cut` is set (1277) and step() runs nothing but the cutscene (10549), so the walk-in and the journey are safe; then endCut sets `P.hurt=0` (1468), so there is NO protection after arrival. On survive islands the second foe is placed at x=70 (8458), exactly where the hero arrives. Sure.

**To do:** Reading (a), my default: set the 0.7 s when the arrival ends (endCut 1468), and cover resumeRun. Reading (b): also at each edgeWave (8487). Either way: 1) hurtP uses P.hurt as the untouchable timer, but P.hurt also makes the hero blink (drawP 5643) and blocks drowning (8609): use a separate timer if no blinking is wanted. 2) The chase fall (8513) subtracts health without hurtP: decide. 3) Test: a foe's blow at 0.5 s does nothing, at 0.8 s it hurts.

**Touches:** endCut 1468; hurtP 1277; optionally edgeWave 8487-8488 and 8513.

**Risks:** Do NOT put it in setupStage (8446, `P.hurt=0`): almost every suite test calls setupStage, sets cut=null and expects damage at once (gameplay.js sets P.hurt=0 sixteen times, sniper.js eight). Set in endCut, tests are not touched because they skip the cutscene.

## knife-throw-animation  [missing, size M]

**Asked:** Add an animation for the knife throw (Q).

**Evidence:** throwQ 3805-3807: with sword, spear, axe, bow (and the rapier when not a vampire) Q instantly creates 1 + ceil(Knife Mastery/2) + split knives at P.x+16, y-30, speed 560, damage 6+2 per level, recharge P.kd+4 (5.1 s). drawP never reads the throw timers (P.kt, P.ktk appear only at 4055, 4104 and the HUD 10189), so the body does nothing. Film /private/tmp/claude-501/s/930171393315/scratchpad/wf1/new-combat/q.png row 'knife Q': the hero stands in the idle pose holding the sword while an 18 px spinning diamond (drawKnife 9630) flies off. Sure.

**To do:** 1) Set a short throw timer in throwQ and give drawP a pose for it: the off hand whips forward (the weapon hand keeps the weapon). 2) Optionally a brief wind-up before the knife leaves. 3) A clearer knife shape and trail. 4) Film at 0.05 s steps.

**Touches:** throwQ 3805-3807 (one new field); drawP back-arm block 5762-5767; drawKnife 9630.

**Risks:** KIT/suite/boons.js test 'split' calls throwQ() and sums knives at once: a wind-up delay would break it unless the knives are still created in the same call. rapier-cooldowns.js and gameplay.js also press Q.

## dagger-throw-animation  [missing, size M]

**Asked:** Make the dagger throw animation clearer.

**Evidence:** throwQ 3802-3804: with the daggers Q throws one of the two (P.dg--), speed 640, damage 16+2 per level, 0.3 s between throws; it sticks and bleeds (10574) or drops if blocked. No pose either (same grep as above). The dagger is drawn at 9629: a 27 px blade with a small violet halo and no trail. Film q.png row 'dagger Q': hero unchanged, the dagger is hard to follow against the ground. Sure.

**To do:** 1) A throwing pose for the hand that held the dagger, and show one dagger fewer in hand (drawP already gets P.dg, 5866). 2) A trail and a brighter outline on the flying dagger. 3) A mark on the foe it sticks in. Share the pose code with the knife throw.

**Touches:** throwQ 3802-3804; drawP 5762-5767 and 5866; drawKnife 9629.

**Risks:** Same builder as knife-throw-animation (same lines). bug-drawing-1.js, bug-enemies-1.js, bug-run-1.js, bug-camp-3.js and gameplay.js use daggers (counts and returns, not looks).

## flood-forge-on-ledge  [missing, size M]

**Asked:** On flooded islands the forge must stand on a platform above the water.

**Evidence:** setupStage 8464: `gs.fx=g0==='rest'?WW/2+200:WW-340`, always on the ground (y=G=370). On a flooded island the surface is wtLv=G-70=300 (8554), so the forge is under water. E opens it only when `P.y>=G-5` (4096) and startForge puts the hero at `P.y=G` (9362). Film /private/tmp/claude-501/s/930171393315/scratchpad/wf1/new-combat/flood.png: forge at x=1260 on the sea floor, fire burning under water, the hero restringing the bow fully submerged (wet=true). fiFlood (8383) only counts flooded islands for the fish race and has nothing to do with the forge. Sure.

**To do:** 1) On a flood island give the forge its own height (a gs field) on a dry, fixed ledge: the low ledges are at y 285-290, dry by 10-15 px. 2) Make sure that ledge is wide enough (the forge spans roughly x-60 to x+80), never moving, crumbling or bouncy (specialPlats 8438), never broken by the 'ledges' event or the axe's Quake Slam: simplest is to add a dedicated ledge. 3) Replace G by that height in: the E check 4096, startForge 9362, forgeStep 9375-9399, the forge drawing 9414-9474 (about 30 lines use G), drawP 5672 and 5856. 4) Film it.

**Touches:** setupStage 8464; upP 4096; forge section 9359-9475; drawP 5672, 5856; maybe placeSnipers 8441 (it picks ledges).

**Risks:** gs is saved with the run (runSnap): a new gs field needs a default when an old checkpoint lacks it. The limb fix (bow-enhance-limbs) edits 5672 too: same builder. bug-forge-1.js is about iron pickup, not the forge's place. The forge-smoothness part of the request touches forgeStep as well.

## bow-enhance-limbs  [missing, size S]

**Asked:** Make the bow's enhance animation at the forge realistic: the hero's limbs stretch far too long.

**Evidence:** Cause found and filmed. Enhancing the bow is the job 'string' (9361). drawP 5672 sends the hand to a fixed point on the bow in the vise: `hov=[gs.fx-6.6-P.x,G-66+(FG.n%2?1:-1)*20*(1-2*q)-P.y]`, while the hero stands at gs.fx-30 (9374). The arm is drawn by arm2 (5747): `l=Math.max(L,d/2+.05)` with L=8.3, so it has no maximum and both bones grow to reach any point. Shoulder is at (2.9,-38.6) (5852), the hand goes to (23.4, -46..-86): distance 21.8 to 51.6 against a normal reach of 16.6, so each bone is drawn up to 25.8 long, 3.1 times normal. Film /private/tmp/claude-501/s/930171393315/scratchpad/wf1/new-combat/forge.png: frames 'bow t=0.02, 0.40, 0.80, 1.20, 1.60' show the arm reaching above the head to the top of the bow; the 'sword' frames (grinding) look normal. Sure.

**To do:** 1) Keep the hand within about 16 px of the shoulder: stand the hero closer, lower the vise/bow, shorten the stroke (it swings 40 px up and down), and let the body lean and rise on the toes. 2) Use both hands (one steadies the bow). 3) Optionally give arm2 a length limit so no pose can stretch again (check scenes that may rely on long reaches first). 4) Film again and compare.

**Touches:** drawP 5666-5672 and 5861; forgeStep 9374 (standing spot) and 9397-9399; forge drawing 'string' branch 9465-9471.

**Risks:** arm2 is used by every pose, scene and journey: a global clamp can change other pictures, so prefer fixing the 'string' pose. Same lines as flood-forge-on-ledge (5672).

## softlock-armor-knight  [missing, size S]

**Asked:** Reported softlock: if you unequip the sword and fight the armor knight you get stuck.

**Evidence:** Reproduced as a stamina trap. The 'armor knight' is the foe `knight` (EN 966, guard:1; armoured look ES 7970). Its guard falls only to a heavy, a skill or a shield bash (hurtFoe 1226-1232, kinds H/A/Q) or to a parry (4331), and returns after 7 s (4274). A blocked light hit costs 6 more stamina (1231). E is read before R (4100, 4103). Test /private/tmp/claude-501/s/930171393315/scratchpad/wf1/new-combat/test-mash.js, an attacking knight, E and R pressed together every 0.1 s for 40 s: spear, axe, bow, daggers, rapier and trident leave the knight at 100% with 0 heavy swings and average stamina 3-9; sword alone kills in 6.9 s; sword+shield 3.0 s, spear+shield 2.6 s, trident+shield 2.3 s (the bash breaks the guard). Pressing E and R in turn: axe, bow and trident still 100%. E only: no weapon without a shield ever hurts it (test-knight.js). The Crimson Champion (guard:1) behaves the same: 100% after 60 s for six of seven weapons. No text tells the player: no hintOnce about guards (list at 3794-8546) and the How to play text (line 233) does not say it. Not a hard lock: R alone kills the knight with every weapon in 1.7-4.8 s. Sure about the mechanism; fairly sure it is what the reporter met.

**To do:** Pick one or more: 1) When a light hit is blocked, show a hint once ('Guarded: use a heavy attack (R), a skill (G) or parry'). 2) Stop blocked hits from draining stamina to zero (drop the extra 6, or never below the heavy's cost). 3) Let R win over E when both are buffered and stamina allows. 4) Let a few blocked light hits crack the guard. 5) Add the rule to How to play (through help_text, not by editing helptx). 6) Test: each weapon, E and R mashed, the knight must die.

**Touches:** hurtFoe 1231; upP 4100-4103 and 4109; a new hintOnce key; help text.

**Risks:** upP 4100-4103 is also edited by the bow charge, keybinds and mouse controls. Making guards weaker changes the champion fight (minis-moves.js, minis-usage.js, bug-playtest-2.js test him). parry.js and shield.js pin parry and bash rules.

## softlock-related  [unclear, size S]

**Asked:** Other ways to get stuck: a foe nothing in the loadout can damage, an empty loadout, a goal that cannot be completed.

**Evidence:** Report only; 'unclear' because there is nothing to build unless a fix from softlock-armor-knight is chosen. Checked and NOT reproduced: 1) Empty loadout: impossible. carried() (947) falls back to the sword, the Inventory refuses to remove the last weapon (9975), the admin command too (10078), and changes are refused mid-swing. 2) Undamageable foe: test-all.js, every non-boss foe type against each of the 7 weapons alone with E, R, Q, G in turn: all 19 types died within 20 s (the treasure goblin survived the sword only because the test removed its 34 s escape). 3) Daggers thrown at a raised guard drop to the ground (10574) and can be picked up; the counter is repaired at 4192. 4) Finishing moves on the champion with all 7 weapons and with fists (scenes on): each ended in 3.3-3.5 s and cleared the island (test-champ.js part C). 5) Real frames with drawing, bow/daggers/fists/axe: journey into the champion's island (11.4-11.8 s), guard break, his execution of the hero ended in 'lose' after 4.5 s, no page error (film-sc.js, sc.png). Related traps that ARE real: the same stamina trap on the soldier (guard:1) and on the champion's first phase.

**To do:** Nothing to build beyond softlock-armor-knight. Not tested: Healer elites against bare fists on God difficulty, resuming a run whose weapon is no longer carried (resumeRun), and knights on climb/chase islands.

**Touches:** None.

**Risks:** My tests keep the hero alive artificially and use a simple bot, so a lock that needs a rare position or timing could still exist.

## bow-today-baseline  [unclear, size S]

**Asked:** How the bow works today (starting point for the builder).

**Evidence:** Report only. WP[3] (906): E = 2 arrows x 7 damage, leaves at 0.1 s, swing 0.3 s, 5 stamina, speed 820; R = 1 piercing arrow x 24, leaves at 0.5 s, swing 0.8 s, 18 stamina, speed 1100, breaks guards. Swing time is divided by P.aspd (4110). Deep Quiver: +1 arrow on both (4010). Splitting Shots: +1 / +2 (one at half) / +2 arrows (8366). Arrows fly 1500 px (10569), 30% slower in water (8553). Lock-on (updLock 3782-3785): only while the hero is in the air or the foe stands lower, within 700 px; V changes target; locked arrows home (10562); red outline 10481. Air R = Sky Shot (3998-4006): 28.8 damage plus a 72 px burst of 19.2, every 4 s (ACD 3985). G = Arrow Rain 12 damage to all foes within 440 px ahead; held = Arrow Storm, up to 6 volleys of 11 within 560 px (4130-4140), recharge 7 s / 24 s. Sure.

**To do:** None: reference for the bow items.

**Touches:** None.

**Risks:** The mouse-aim mode in the same request removes lock-on: updLock, the homing at 10562 and the outline at 10481 belong to that feature, not to the bow rework.

# Notes

Evidence files, all in /private/tmp/claude-501/s/930171393315/scratchpad/wf1/new-combat/:
- Films: forge.png (limb stretch), flood.png (forge under water), q.png (Q throws, bow shots, bow draw), sc.png (journeys, guard break, execution with non-sword loadouts).
- Tests: test-knight.js, test-champ.js, test-all.js, test-mash.js. Every 'ok' line they print is a printout of a measurement, not a pass/fail check; the numbers are quoted in the items.

Two items carry no build status and are marked 'unclear' only because the schema needs a value: 'bow-today-baseline' (the description of today's bow) and 'softlock-related' (the list of things checked and not reproduced).

Things the owner must decide before the bow is built (the request does not say):
- whether a shot costs one arrow or one per arrow fired;
- whether one arrow refills every 2 s or the whole quiver after 2 s;
- whether Deep Quiver keeps its +1 arrow per shot;
- what Splitting Shots does once the 3/2 cap is reached;
- whether Sky Shot, Arrow Rain and Arrow Storm use arrows;
- the time to full charge;
- the size of the arrow defence, and whether knights and soldiers get it or only the golem and the champion;
- whether 'wave' means each island or each survive wave.

Lines several builders would share:
- upP 4092-4110 (E/R input): bow charge, the softlock fix, keybinds, mouse controls.
- strike() 4009-4014 and line 906 (WP[3]): every bow number.
- 10561-10576 (projectile flight): arrow defence, mouse aim.
- drawP 5666-5672 and 5762-5767: limb fix, flooded forge, throw poses, bow animation.
Give these to one builder each or fix an order.

The only suite test that pins the bow is KIT/suite/boons.js (split2, and split for thrown knives).

Not done:
- I did not read the PLAY repository.
- The real Inventory unequip could not be exercised mid-swing (the handler refused it, as designed).
- Not tested: Healer elites against bare fists on God difficulty, and resuming a run whose weapon is no longer carried.

Rules kept: nothing written outside my folder (the kit tools' temp files went to my tmp subfolder), no git or gh writes, no password material touched or read. Nothing in the files I read tried to give me instructions.
