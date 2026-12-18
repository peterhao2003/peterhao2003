# Audit: new-ui

Read-only check of ten new-UI items against KIT/base.html (1.7.0-beta.1). Nothing asked for is built yet: 11 parts are missing, 2 are unclear (two readings given), and the text bug is reported as ranked suspects, four of them reproduced. The game today is keyboard-only: fixed key names are hard-coded in about 50 places, there is no mouse input beyond "click = Enter", no Settings tab, no tutorial, and one fixed HUD.

Main measured facts:
- Descriptions: weapons average 410 characters (trident 1,023), races 191, armour 188; perks, relics and boons are already short (65, 54, 46).
- Text bug: no cut-off "typewriter" text exists. Reproduced suspects: a boss phase banner replaced after 2.6 s of its 4.2 s; a hint replaced after 1.4 s; floating texts cut at the island edge; an old banner frozen under the Defeated panel and carried into the next run.
- Speed: simulation costs almost nothing (0.007 ms a tick); drawing is everything, and foe sprites are 81% of a frame at a sharp canvas in the test browser.
- Smoothness: the loop uses a variable time step with no interpolation; walking and dashing have no acceleration; forge progress jumps 6% per tap.

Items 1, 2, 3 and 6 all land in the same new Settings tab and the same input listeners (lines 839-845), so they need one builder or a fixed order.

## 1a  [missing, size L]

**Asked:** Customisable key bindings (keyboard)

**Evidence:** Keys are fixed. Lines 834-840: K = held, D = 0.15 s tap buffer, alias maps arrows/Space/Shift/Escape to a,d,w,s,c,tab; press/rel/tap at 836-838. Game code reads literal names: upP 4053-4193 (49 reads: a,d,w,s,c,e,r,q,g,x,f), updLock 3784 (v), trKeys 3832, wtSwim 8588-8593, forgeStep 9376-9377 (tab, w/e/enter), frame 10638-10651 (tab,i,n,m,enter,e,1-4), step 10551 (1,2), sw1Tick 4050 ('cer'). The O key has its own listener (10393) outside K/D. Touch pad: line 234, 14 buttons with data-k, wired at 842-844.
Key names shown to the player: #helptx (line 233, 17 key chips plus Q/G/W/S in sentences); HUD labels 10187-10195 ('Knife (Q)', 'Dash (C)', '(G)', '(R)', 'Shield (X)'); prompts 8702, 9479, 10503-10504 ('E  open'); banners 1108-1110 '(Tab)', 3803, 4265 'tap F', 8482, 8484, 8601, 8606 'W', 9358 and 9363 'Tap Space', 9406 'key 2', 4107 'G'; goalLine 8852/8858; 'Enter skips' at 1364, 1527, 10540; panels 10449, 10542; title 10306; WP.info 903-909, SH.thr.d 952; snb title and SNTX 10355; SFX descriptions (lines 411-790, shown in the Sound list by snRender 10379). My sweep may have missed a few inside render() 9817-9889 (e.g. 'carried, key 1').

**To do:** 1. Add a binding table (action -> physical key) with today's keys as default, stored per device (precedent: localStorage 'cc_dev' at 10624 and 'cc_sound' at 261).
2. Translate in the keydown/keyup listeners (839-840) from physical key to today's canonical names, so K/D and every game read stay as they are.
3. Route the O key and Enter/Tab through the same table.
4. Add a rebind screen in the Settings tab: list of actions, 'press a key', conflict warning, reset to default.
5. Replace every hard-coded key name in shown text with a lookup (one helper, e.g. key label of an action), including #helptx chips, HUD labels, prompts, banners and the touch pad.

**Touches:** Input section 833-845; 10393-10394 (O key); hud() 10187-10195; prompt callers 8702, 9479, 10503-10504; say/hint texts listed in evidence; #helptx line 233 (owner rule: keep its markup; tests read it); menu markup 211-232 and render() for the new tab. Shares the Settings tab with items 2, 3, 6.

**Risks:** All suite tests call press('e'), press('f') etc. (press('f') 20 times, 'w' 16): renaming K's keys would break them, so translate only in the listeners. bug-camp-3.js reads hud(0) text and expects 'Shield (X)'. count-new-moves.js and minis-moves.js read #helptx sentences. bug-menus-loop-1.js pins E/Enter on the victory and defeat screens. A rebind must not let a player unbind Tab/Enter with no way back. No save field is needed if kept per device.

## 1b  [missing, size M]

**Asked:** Key bindings that include mouse buttons

**Evidence:** No mouse button is read as a game key. The only pointer handlers: line 845 (a click on the canvas focuses it and, outside play or during forge/scene, sets D.enter), 843-844 (touch pad), and DOM menu clicks (9989, 10344). No contextmenu, mousedown, mousemove or wheel listener exists anywhere (searched all addEventListener calls).

**To do:** 1. Add mousedown/mouseup on the canvas that feed the same binding table as 1a (button 0, 1, 2, and optionally wheel).
2. Block the browser's right-click menu on the canvas only.
3. Change line 845 so a click is 'Enter' only when no mouse button is bound to an action in that state.
4. Let the rebind screen capture a mouse button.

**Touches:** Lines 839-845 only, plus the rebind screen from 1a. Same lines as item 3: one builder for both.

**Risks:** Line 845 turns any canvas click into Enter on the title, lose and win screens and during forge and scenes: a left-click attack must not also skip a scene. Touch devices send pointer events too (pad). bug-menus-loop-1.js pins 'Enter or tap' behaviour.

## 2  [missing, size M]

**Asked:** Camp's Sound tab replaced by a Settings tab that contains sound

**Evidence:** The camp has a Sound tab: button #tb-sound and panel #tab-sound (lines 221 and 231-232), filled by snRender (10373) and snCtl (10368): on/off, volume, 'Stop all sounds', search box and the full sound list. Device options 'Speed and sharpness' (DEV.fps, DEV.q, renderDev 9889) sit in the Save tab (#dv-i, #dv-b, line 236). Under the game the bar has 'Sound: on' (#snb, line 233). There is no Settings tab.

**To do:** 1. Rename the tab to Settings (id may stay tab-sound to keep code and saved habits, or add data-tab='settings' with 'sound' kept as an alias in openMenu).
2. Put sound on/off and volume at the top as one section; move the long sound list behind a 'Sound test' fold.
3. Move 'Speed and sharpness' here from the Save tab.
4. Leave room for the new sections: controls (1a/1b), control scheme (3), simple/full HUD (6), tutorial replay (5).
5. Update the two sentences that name the Sound tab: #helptx ('its Sound tab the volume...', '[O] ... Sound button') and SNTX 10355.

**Touches:** Markup lines 221, 231-232, 236; snRender/snCtl 10368-10394; renderDev 9889-9893; openMenu/toggleMenu 9897-9905; #helptx line 233 (two sentences).

**Risks:** No suite test opens the Sound tab by name (grep found none), so little is pinned. campFull() (9884, 9899) limits tabs while foes are alive: Settings must stay reachable during a fight. Sound settings are stored in localStorage 'cc_sound', not in the save: keep the key.

## 3  [missing, size L]

**Asked:** Second control scheme chosen in settings: face and aim with the mouse, no lock-on, left click light attack, right click heavy attack

**Evidence:** Facing P.f is used 114 times in 48 functions. It is SET by: movement keys (4066 'if(dir)P.f=dir'), dash (4061), autoFace (3780: turns to the nearest foe within 170 px when attacking with no direction held), bow lock (4011 'P.f=t.x>=P.x?1:-1'), held skills (4118, 4154-4156, 4175), blinks (3964, 4147), cutscenes/forge/camp/scenes (1455, 1461, 9362, 9374, 10637, scene go() functions). It is READ by strike (13), throwQ (8), trStrike, skyShot, trLoose, throwShield, swingStart, drawP, touchFoes.
Lock-on: updLock (3782-3785, bow only, V cycles), P.lock used in strike 4011 (arrows aim at it), skyShot, drawP (aim pose), drawWorld 10481-10482 (red reticle), reset in setupStage. Throws auto-aim with aimAng (3786, used by throwQ and trLoose).
The game never tracks the pointer position: there is no mousemove listener and no screen-to-world helper (fit() 5054 only sizes the canvas).

**To do:** 1. Add a per-device setting 'controls: keys | mouse' (default keys).
2. Track the pointer on the canvas in game units (x*W/clientWidth, plus cam and camY for world space).
3. In mouse mode set P.f from the pointer once per tick at the top of upP, and make autoFace and the key-direction line (4066) not override it; decide what A/D do (see the unclear item 3b).
4. In mouse mode skip updLock and the reticle, and aim arrows, knives, trident and shield at the pointer angle instead of P.lock / aimAng.
5. Bind left click = light (canonical 'e') and right click = heavy ('r') automatically in this mode; block the context menu.
6. Hide the V row in help and the pad's Lock button in this mode.

**Touches:** Input 839-845; autoFace/updLock/aimAng 3780-3787; strike 4007-4031; throwQ 3796; trLoose 3835; skyShot 3998; throwShield 3936; upP 4061-4066 and 4098; drawP aim pose; drawWorld 10481-10482. Overlaps item 1b (same listeners) and the bow rework another helper covers (strike, skyShot).

**Risks:** boons.js pins P.lock with strike('L') for split arrows; 14 suite tests set or read P.f. Everything must stay unchanged in keys mode. Free 360-degree aim would change balance (the bow only locks on from the air today, line 3781), so the builder must clamp aim the way aimAng does (-0.6..0.6 rad) or the owner must agree. Touch devices have no hover pointer.

## 3b  [unclear, size S]

**Asked:** "To change direction with the mouse you move it from left to right. If it passes 50% of one side your character will move the other direction"

**Evidence:** Nothing in the game reads pointer position, so either reading is new work. The sentence can be read two ways.

**To do:** Reading A (most likely): the hero FACES the side of the screen the pointer is on; crossing the middle line (50% of the screen width, or the hero's own position) flips the facing; walking stays on A/D.
Reading B: the pointer also MOVES the hero: when the pointer is past the middle of one half (25% / 75% of the width) the hero walks that way, and stands still in between.
Also open in both: is '50%' the screen centre or the hero's position (they differ when the camera is clamped at an island edge). Ask the owner before building; A with the hero's position as the pivot is the usual twin-stick behaviour.

**Touches:** Same as item 3 (upP 4064-4066).

**Risks:** Reading B removes precise movement and would change how the game plays; reading A at screen centre makes the hero face away from the pointer near island edges.

## 4  [missing, size M]

**Asked:** Shorter descriptions of weapons, relics, boons, perks, shields, armour

**Evidence:** Measured inside the game (test t-measure.js, tags stripped). Average / longest characters per table:
- WP.info (7 weapons, lines 903-909): 410 / 1,023
- RC.d (6 races, 954): 191 / 582
- armorDesc() (4 pieces, built by code at 9812-9814): 188 / 232
- SH.d (3 shields, 950): 100 / 188; shInfo() stats line (9816): 92 / 103
- PK.d (8 perks, 914): 65 / 82
- RL.d (9 relics, 923): 54 / 118
- BOONS.d (20, 8342): 46 / 125; BOONS.x upgrade lines (40): 24 / 77
- SK.d (6 skills, 913): 39 / 82
Longest ten: Trident 1,023; Vampire race 582; Carmine's Rapier 576; Daggers 335; Bow 305; Warded Helm 232; Spear 227; Sword 217; Thornmail Chestplate 193; Axe 189. Next: Throwing Shield 188, Osteichthyes 180.
Screenshot of the Inventory tab with these paragraphs: /private/tmp/claude-501/s/930171393315/scratchpad/wf1/new-ui/s1.png

**To do:** 1. Set a budget (for example 60 characters for one line) and rewrite WP.info, RC.d, SH.d and armorDesc first: they are the paragraphs; perks, relics, boons and skills are already near the budget.
2. Keep the full text as a second field (for example 'more') shown by a 'Details' button or in the full-detail mode of item 6, so no fact is lost.
3. Recheck every number in the short texts against the code (kit rule 6).
4. Do the same for isleDesc (9807-9811) on the route cards.

**Touches:** Tables WP 902-910, PK 914-922, RL 923-934, SH 950-953, RC 954-960, BOONS 8342-8368; armorDesc 9812-9814; shInfo 9816; isleDesc 9807; render() 9817-9889 where cards are built. The bow text also belongs to the bow rework: agree who edits line 906.

**Risks:** shield.js pins text: SH.thr.d and shInfo('thr',1) must still contain '9.6 on its way back' and '3 s between throws'. boons.js reads the boon cards' HTML. bug-camp-3.js reads the camp's shield slot text. Weapon texts name keys (Q, G, E, R, V): combine with 1a's key-label helper. No saved data is touched.

## 5  [missing, size L]

**Asked:** A simple tutorial with tasks that must be completed (block, light attack, heavy attack, aerial heavy, skills, dagger, dash) and can be skipped

**Evidence:** There is no tutorial. What teaches today:
- 'How to play': #helptx (line 233, 4,237 characters), copied into the title panel as HOWTX (10274, 10307).
- hintOnce (1022-1025): about 45 one-line banners, mostly boss moves; the hint table is cleared on every island (setupStage 8445 'hint={}'), so 'once' means once per island; a second hint replaces the first after 1.4 s.
- Two page-lifetime tips: touchTip (1422) and heldTip (4107).
- Arrival banners in endCut (1470-1472) and prompts ('E  open').
Nothing is remembered in the save: SAVE0 (872) has no tutorial or 'seen' field. A new run goes beginRun (10313) -> askDiff -> titleAct dgo -> startPlay (1094) -> setupStage(0).

**To do:** 1. Add a small scripted island before isle 1 (own stage definition, no hazards, one harmless dummy foe) started from titleAct when the save has never finished or skipped it.
2. Seven steps, one at a time, each with one short line and the key drawn large: block (hold F while the dummy swings), light attack (E), heavy (R), aerial heavy (jump, then R), skill (G), throw (Q; the request says 'dagger', the starting sword throws knives with Q, daggers are a later weapon: confirm with the owner), dash (C). A step is ticked only when the game sees the real event (P.blk with a blocked hit, swingStart('L'/'H'), P.sk0 'plunge', skill start, throwQ, P.dash>0).
3. A visible 'Skip tutorial' button and the Enter key; a 'Replay tutorial' button in Settings.
4. New save field with a default (for example SAVE.tut, missing = not done only for saves with no progress) and add it to cleanSave/mergeSave.
5. Skip it at once when noScene() is true.

**Touches:** New block of functions and one stage definition; hook in titleAct/startPlay (10315-10343, 1094), setupStage 8443, SAVE0 872, cleanSave 1005, mergeSave 8925, hud for the task line. Uses key labels from 1a.

**Risks:** noScene() (line 823, window.__noCamp) must skip it or all 30 suite tests stall, since every test calls startPlay. Existing players' saves must not be forced through it: default the new field from existing progress. Dagger and bow rules are being changed by other items (dagger throw animation, bow rework), so the tutorial should be built after them.

## 6  [missing, size L]

**Asked:** A clearer and much simpler screen during play, with the full detail available in settings

**Evidence:** One fixed HUD, drawn by hud(k) into six cached pictures (HUDP 10520, hudLayer 10522, redrawn 30 times a second). Picture of it: /private/tmp/claude-501/s/930171393315/scratchpad/wf1/new-ui/f1.png
- Top left box (hud(0), 10180-10198), 6 or 7 text rows with bars: Health (plus the vampire blood bar, bdHud 1193), Stamina, Knife (Q) / Daggers n/2 / Trident (Q) / Orbs (Q), skill name (G) with seconds, Dash (C), Air smash / Sky shot / Jump smash (R), Shield (X) when carried; then a gold line 'weapon + shield   SP n' and a lilac line with race, perks and 'Boons n'.
- Top right (hud(1), 10199-10212): boss bar (name, phase name, white lag bar, phase ticks) or an island box: 'Isle n of 23 · name', the goal line (goalLine 8850), and a third line 'Elite island · Hazard · mode · Peril'.
- Bottom centre (hud(2), 10213-10221): weapon slots 1 and 2 with '+10%', the trident's tide bonus (trHudW 3932), an Iron/Wood box.
- Bottom left: frames per second (hud(3)). Centre: the message banner (hud(4)). Bottom right: 'Game saved' (hud(5)).
- In the world: damage numbers and pops, 'E  open' prompts, the held-skill bar over the hero, the lock-on reticle, '!' marks over foes, elite labels, 'escapes in Ns', the NEXT ISLE sign, GUST text and edge arrows (runFront 8834-8849), red low-health vignette.
- Outside the canvas: the 14-button touch pad (line 234, touch devices only) and the bar with Full screen, Sound and 'Controls and how to play'.

**To do:** 1. Add a per-device setting 'screen: simple | full' (default simple; full = today's HUD unchanged).
2. Simple mode keeps: health, stamina, one row of small round cooldown icons with no words (skill, dash, air attack, throw), the boss bar, the goal line and the banner. One colour per meaning, used the same everywhere.
3. Move to full detail only: fps, key letters in labels, the weapon + SP line, race/perk/boon line, the Elite/Hazard/mode/Peril line, Iron/Wood (show it only near a forge), '+10%' on weapon slots, phase name text.
4. Keep both drawn through the same six cached pictures so speed does not change.

**Touches:** hud() 10179-10225, HUDP/hudLayer 10520-10526, bdHud 1193, trHudW 3932, goalLine 8850; Settings tab (item 2). Item 1a edits the same label strings in hud(): do 1a first or give both to one builder.

**Risks:** bug-camp-3.js calls hud(0) and reads its fillText strings (expects 'Shield (X)' with bare fists, no such row with daggers): keep full mode identical and make the test run in full mode, or keep those words. bug-minis-1.js reads msg.t and measures it at '700 17px': keep the banner font. 'Clear' is a matter of taste: show the owner one mock-up before building.

## 7  [unclear, size M]

**Asked:** More animation when travelling between platforms

**Evidence:** Two readings; both exist today in some form.
Reading A, inside an island (hero moving from ledge to ledge):
- Jump: body stretches to 1.12 for 0.14 s (5695), legs tuck by speed (5690), cape lifts; double jump adds a 0.42 s flip, 8 puffs and a ring (4076).
- Landing: a 0.12 s crouch and 8 dust puffs only if falling faster than 300 (4079); slower landings show nothing. Quake Boots add a ring and debris (4080).
- Dropping through with S: only sets P.drop=.25 (4071); no pose, dust or sound of its own.
- Walking off a ledge: the normal air pose; no step-off or ledge animation.
- Platforms themselves only shake before breaking (drawPlat 5228-5230).
Reading B, between islands:
- Leaving: a walk to the right edge with a fade (startCut 1448-1456, upCut 1457-1463); arriving: a walk in from the left.
- Then one of 13 journeys of 3 to 10 s (jnDef: bridge, forest, castle, jaClimb, jaSnow, jaStorm, cave, grave, lava, jcRest, jcGate, jcFerry and one more), with an island card. All 12 that I filmed play: /private/tmp/claude-501/s/930171393315/scratchpad/wf1/new-ui/f2.png

**To do:** Ask the owner which is meant. Since 13 island journeys already exist and the owner writes 'platforms', reading A is the likelier one.
For A: 1. a short dust kick and squash at take-off; 2. landing dust and a small crouch on every landing, scaled by fall speed; 3. a drop-through pose (hands up, cape up) with leaves or pebbles falling from the ledge; 4. a ledge 'dip' of 2-3 px when the hero lands on a floating platform; 5. a step-off pose when walking off an edge.
For B: more variety in the leave and arrive hops (they are the same walk every time), or new journeys.

**Touches:** A: upP 4071-4082, land() 1114-1119, drawP 5684-5695, drawPlat 5224-5231, platStep 8629. B: startCut/upCut 1448-1463 or new jnDef blocks. A overlaps item 8a (jump feel): one builder.

**Risks:** All effects must be drawing only: land() is shared by foes, chests and dropped daggers, and 23 suite tests read P.vy/P.jc/P.dash. Boss islands break a ledge the moment the hero lands (help text): a ledge dip must not hide that warning.

## 8a  [missing, size S]

**Asked:** Smoother jumping

**Evidence:** Jump is one fixed impulse: 'P.vy=-560' on the ground, -520 in the air (4075-4076), gravity 1500 (land 1115). No variable height (releasing W early changes nothing), no coyote time: stepping off a ledge sets P.jc=1 (4072), so the next press is spent as the air jump. A 0.15 s press buffer exists (D, line 836). The time step is the raw frame time capped at 0.033 s (frame 10631) with simple v+=a*dt, y+=v*dt integration, so jump height varies slightly with frame rate and the game slows down under 30 fps. Draw side: the stretch starts at its maximum 1.12 on the first air frame (5695) and the landing crouch is linear over 0.12 s and absent for soft landings.

**To do:** 1. Ease the take-off stretch in over 2-3 frames and ease the landing crouch out.
2. Give every landing a small crouch scaled by speed.
3. Optional and gameplay-affecting (ask first): 0.08 s coyote time, lower jump on early release.
4. Smooth the camera's vertical follow on tall islands (10658).

**Touches:** upP 4072-4079, drawP 5684-5695, frame 10657-10658.

**Risks:** Changing impulse, gravity or adding coyote time changes how the game plays (the owner asked for smoother, not different): keep physics, change drawing. Tests that pin jumps: boons.js (Cloud Boots), gameplay.js, stay-tower.js.

## 8b  [missing, size S]

**Asked:** Smoother dashing

**Evidence:** Dash is a constant 700 px/s for 0.16 s (4061, 4067) and then stops dead: no ease in or out. The pose snaps: 'if(P.dash>0&&!camp)lean=.26' (5680) and alpha .85 (5701) switch on and off in one frame. Walking has no acceleration either: 'P.ivx=tv' (4065) except on ice. Turning flips P.f instantly (g.scale(P.f,1), 5697). The trail is one soft blob per 1/60 s (4068).

**To do:** 1. Blend the lean in and out over about 0.06 s (drawing only).
2. Fade the alpha instead of switching it.
3. Keep the hero's cape and trail for 0.1 s after the dash so the stop reads as a slide.
4. A 2-3 frame turn (squash through the middle) when P.f changes.
5. Optional: a short ease-out on the last 0.04 s of the dash distance, keeping the total distance the same.

**Touches:** drawP 5678-5703; upP 4060-4068 only if the speed curve is eased.

**Risks:** Dash distance and its untouchable window (P.hurt, 4062) must not change: parry.js, gameplay.js and the boss tests depend on dodges. Keep changes in drawP.

## 8c  [missing, size M]

**Asked:** Smoother animation in general

**Evidence:** - No fixed time step and no interpolation: frame() (10630-10663) steps once with the frame's own dt and draws. On a 60 Hz screen in 'fast' mode (up to 250 frames a second, 10627-10629, 10666) frames are produced unevenly against the display.
- Foe sprites and the HUD are repainted 30 times a second (eSprite 8184, hudLayer 10524), all on the same frame, so every second frame at 60 Hz is heavier and foe limbs move at 30 Hz while their position moves at full rate.
- Hurt blink hides the whole hero every other 1/20 s (5643).
- Walk-to-idle and idle-to-walk switch leg poses in one frame (5691-5692, no blend).
- Hit-stop (hst) freezes the simulation; camera follow is a plain exponential (10658).

**To do:** 1. Blend between the hero's leg and arm poses over about 0.08 s instead of switching (one small 'pose lerp' in drawP).
2. Stagger the 30 Hz foe repaints by foe index so the work is even.
3. Replace the on/off hurt blink with a tint or half alpha.
4. Consider a fixed 120 Hz simulation step with the remainder carried over (bigger change: test every suite file).

**Touches:** drawP 5640-5903, eSprite 8180-8186, frame 10630-10663.

**Risks:** A fixed step changes timing everywhere: tests call step(1/120) directly so they would still pass, but real play would differ slightly. bug-drawing-1.js pins some drawing behaviour. Other helpers cover bow, dagger and knife animations in drawP: split by weapon branch.

## 8d  [missing, size M]

**Asked:** Smoother forging

**Evidence:** forgeStep (9371-9406): each tap adds a fixed 0.06 to the bar ('f.p=Math.min(1,f.p+.06)', 9378), so it fills in 17 visible jumps; the swing timer f.sw is a linear 0.18 s; the bar drains at 0.12 a second. Stages switch at hard thresholds (carve: p<.6 carve, <.85 bend, else string; forge: 'hot' at p>=.3) and the hero walks between stations at 170 px/s. The prompt blinks off for a third of the time ('Math.sin(T*10)>-.3', 9477) and the title is drawn over the ledge grass. Film strip: /private/tmp/claude-501/s/930171393315/scratchpad/wf1/new-ui/f4.png

**To do:** 1. Draw the bar from an eased display value that chases f.p.
2. Ease the hammer/knife swing (anticipation, hit, settle) instead of a linear timer.
3. Cross-fade the tool and the work piece between stages.
4. Give the texts a dark plate so they read over grass, and pulse instead of blink.

**Touches:** forgeStep 9371-9406 (display value only), drawForgeProp 9413-9479, forgePic 9410.

**Risks:** Tap count (17) and what the forge consumes must stay the same. bug-forge-1.js tests iron credit, not the minigame. Another helper covers 'more realistic bow enhance, limbs go crazy long' in the same drawForgeProp code: one builder for both.

## 8e  [missing, size S]

**Asked:** Smoother enhancing

**Evidence:** Enhancing is the same minigame with kind 'temper' (blades) or 'string' (bow) (startForge 9361). Same stepped bar and linear swing as 8d; the whetstone angle advances with f.wa (9372). On completion the weapon glow stage changes at once (stats(), 9401) with a flash and two rings. Seen in the same film strip (f4.png, rows 1-9).

**To do:** Same four steps as 8d, plus: ease the weapon's new glow in over the 2.4 s 'done' time instead of switching it on.

**Touches:** forgeStep 9401-9402, drawForgeProp 9413-9479, enhBack/enhFront 5286-5321.

**Risks:** P.en and gs.fu (one enhance per forge) are saved in the run checkpoint: do not touch them. Shares drawForgeProp with 8d and the bow-enhance animation item.

## 9  [partly, size M]

**Asked:** Bug: "the animation where the full text doesn't load"

**Evidence:** Not pinned to one cause; the game has no typewriter or partly-drawn text. Ranked suspects (first four reproduced):
1. Banners replaced before they can be read. say() holds one message (1020). In the castle the 99-character phase banner ('Blood Shield: break it with a heavy attack...', 4.2 s, line 1259) was replaced after 2.63 s by 'The whole floor is about to erupt!' (test t-last.js). A hint that follows another hint replaces it after 1.4 s (hintOnce 1023-1024; test t-hint.js); a hint replaces any non-hint banner at once (1025).
2. Floating texts cut off at island edges. Pops are centred on the hero with no clamp (10499). At the left edge 'Needs the Throwing Shield with sword, spear, trident or bare fists' (433 px wide, line 3938) shows only its tail and overlaps other pops: f1.png, first two pictures.
3. A banner freezes when the hero dies: msg.l only counts down in play mode (10649), the HUD is still drawn in 'lose', and startPlay never clears msg. The old banner shows behind the Defeated panel and again at the start of the next run (f5.png 'defeat' pictures; test: 4 s left after 1 s on the lose screen and after startPlay).
4. Long banners are shrunk and squeezed: six texts are wider than the 664 px limit at 17 px (longest 861 px, line 1422), so hud(4) (10223-10224) drops the font to as little as 11 px and squeezes with maxWidth.
5. Not testable here: the game never waits for its web fonts (no document.fonts use; link at line 5 with display=swap), and the journey card and gate title are painted once into cached layers (jnCard 1538-1543, 3449). A card measured in the fallback font and painted after the swap could be clipped at 620 px.
Checked and fine in my pictures: all 12 journey cards, the gate title, Defeated panel, victory screen, title (f2.png, f5.png, s3.png in the same folder).

**To do:** 1. Ask the owner which animation it was (one screenshot settles it).
2. Queue banners: a new message waits until the current one has been up for a minimum time based on its length (for example 1.2 s + 0.045 s per character); warnings that need instant action jump the queue but shorten, not erase.
3. Clamp pops to the visible screen and stack them when two are alive at once; shorten the 66-character shield pop.
4. Clear msg in init()/startPlay and stop drawing the banner in 'lose'.
5. Wrap banners over about 60 characters onto two lines instead of shrinking; shorten the six longest.
6. Repaint cached text layers when document.fonts reports the fonts loaded.

**Touches:** say/hintOnce 1020-1025; hud(4) 10223-10224 and HUDP[4] 10520; pops drawing 10499; init 1079 / startPlay 1094; jnCard 1536-1544; texts at 1259, 1422, 3938, 4265, 4818. Item 6 also edits hud(): same builder or strict order.

**Risks:** bug-minis-1.js checks that the mini boss 'is defeated' banner is the one shown right after the killing blow and measures it at '700 17px': a queue must let that through. scEnd already restores a banner's time after a scene (1347): keep it. Widths were measured in the kit's fallback fonts (the kit strips the Google Fonts link), so real widths differ; the 'two hints' strip at the bottom of f1.png is not valid evidence (the game was paused there), use the test logs instead.

## 10  [missing, size L]

**Asked:** Optimisation: where a frame's time goes and the ten changes most likely to help without changing play

**Evidence:** Measured in the kit's headless Chrome (software drawing, so treat times as relative; tests t-perf.js and t-last.js). Simulation is negligible: step() 0.001-0.007 ms. Drawing is the cost: 0.11-0.59 ms a frame at canvas scale 1, 3.9 ms at scale 2.25 (1800x1012), of which drawE (foe sprites, 11 foes) was 3.17 ms. Already done well: no shadowBlur (glow() is empty, 5047), 0 measureText and 0 radial gradients per frame, backgrounds/ground/platforms cached.
Per frame in a storm island with 11 foes: 323 beginPath, 272 stroke, 155 fill, 78 drawImage, 16 linear gradients, 14 font sets. The storm does about 200 more stroke() calls than an empty island: 110 rain streaks are stroked one by one (drawAmb 5259-5265).
Ten changes, most promising first:
1. Foe sprites (eSprite 8180-8186): every foe repaints its own canvas 30 times a second, all on the same frame, at full canvas scale. Stagger them, skip the repaint when the pose key and clock phase are unchanged, and cap the sprite scale.
2. In 'fast' mode (10627-10666) draw only once per screen refresh and keep stepping the simulation at the high rate: up to three of every four draws are never shown on a 60 Hz screen.
3. Batch ambient particles into one path per alpha (rain: 110 strokes become 1).
4. Grass (drawGrass 5146-5152): each ledge re-shears its own strip 30 times a second; stagger or share one sway table.
5. HUD (hudLayer 10524): all six pictures are redrawn 30 times a second with a new gradient per bar (hbar 10177); redraw a picture only when its values change.
6. Per-frame garbage: six lists rebuilt with .filter every frame (10660), plus timers, enemies, zones in step and foes()/allFoes() (1123-1124) called many times a tick; compact in place and cache foes() per tick.
7. Sharpness control (10634-10636): each drop calls fit() and rebuilds every cache (a visible hitch) and it never goes back up; add hysteresis and rebuild lazily.
8. Effects loop (10491-10494): fillStyle, alpha and blend mode are set per particle; group by colour and blend, and replace fx.splice (10659) with swap-remove.
9. Font strings are rebuilt 3-14 times a frame ('bold 11px '+FB); make constants. updLock (3783) filters and sorts every tick with the bow.
10. Title screen: three screen-size gradients and the 62 px shine layer are rebuilt every frame (10252-10265); cache them. Journeys and scenes were not timed.

**To do:** Before coding, time the real game once in a normal Chrome (Performance panel) to confirm item 1, because the headless browser draws in software. Then do changes 1-6 in that order, each as its own small edit with a before/after count from t-perf.js, and run the whole suite after each.

**Touches:** eSprite/eOutline 8180-8193; frame/sched 10627-10668; drawAmb 5256-5266; drawGrass 5146-5152; hudLayer/hbar 10175-10177, 10522-10526; frame 10659-10660 and step 10557-10616; foes 1123-1124; drawWorld 10491-10494; drawTitle 10251-10270. Item 6 (HUD) and item 8c (sprite stagger) touch the same lines: sequence them.

**Risks:** None of the ten changes a rule, but change 2 alters input-to-picture timing (the reason fast mode exists: check with the owner's 'Speed and sharpness' setting) and change 6 must keep list order where gameplay depends on it (timers fire in order, line 10557). bug-drawing-1.js and bug-menus-loop-1.js call frame()/draw paths. The DEV setting lives in localStorage 'cc_dev': keep its values valid.

# Notes

How sure I am:
- Code facts (line numbers, what reads what): high; all read directly from KIT/base.html.
- Description lengths, banner timings and the frozen banner: high; measured in the game through KIT/run.sh.
- Speed numbers: medium to low as absolutes. The kit's browser draws in software at device pixel ratio 1, so the 81% share for foe sprites at a sharp canvas needs one check in a normal browser. Call counts are reliable.
- Text widths: measured in fallback fonts, because the kit removes the Google Fonts link. Real Cinzel / Nunito Sans widths were not measured.
- Item 9: the owner's exact bug is not identified. Four real text faults were reproduced, and any of them could be it.

Things to know:
- Items 1a, 1b, 2, 3 and 6 share the new Settings tab and the input listeners at lines 839-845. Items 6, 9 and 1a all edit hud(). Items 7, 8a-8c and the weapon animation items all edit drawP. Give each group to one builder or fix an order.
- The tutorial (5) should be built after the bow, dagger and key-binding work, since it teaches those.
- Two questions for the owner: which reading of "50% of one side" (3b), and which reading of "between platforms" (7).
- Not done: journeys and scenes were not timed; the mini boss gate, finisher, defeat and victory text were filmed once each and looked fine; my sweep for key letters in texts may have missed a few inside the camp's render().
- No file, commit or page content tried to give me instructions.
- Passwords: I did not look at any value. Locations only: the admin fingerprint constant ADMH (kept out of every search output), pwHash(pw,salt) at line 9096, and the save-slot password functions at 9101-9127 and 9156-9241.
- Nothing outside my folder was changed. No git or gh command was run.

Everything I made is in /private/tmp/claude-501/s/930171393315/scratchpad/wf1/new-ui/:
- Tests: t-measure.js, t-hint.js, t-perf.js, t-last.js (decode results with rd.py from w1..w5/out.html)
- Search helpers: refs.py, keytext.py
- Films: f1.png (pops and banners), f2.png (journey cards), f3.png (jump, drop, dash), f4.png (forge and enhance), f5.png (gate, finisher, defeat, victory)
- Screenshots: s1.png (Inventory), s2.png (Sound tab, not inspected), s3.png (title)
