# wire-bosses (prefix sw4) progress

## Status (attempt 1): claimed DONE, but its page did not parse - see attempt 2 below
- edits.json: 38 pure insertions (old_text kept intact inside new_text), built by build.py, applied to page.html.
- sw4-sounds.js: 29 checks, all ok on page.html (t2/). smoke ok. suite: all pass; minis-usage failed once in the parallel run (warlord, random:
  rnd=Math.random, my code calls no rnd) and passed on a lone re-run.
- NOTE: run.sh writes page.html into the dir it is given: run tests with a sub dir (t1/, t2/), never the work dir. Use absolute paths with run.sh.

## Design (final)
- Minis: sw4Tel(o) after `o.tel=m.tel;if(m.pre)m.pre(o)` (+ the feint's lunge and the riposte's answer wind-ups); sw4Go(o) before `const r=o.mv.go(o)`,
  id found by reverse lookup of o.mv in MV, alias SW4M (riposte '' silent, ripcut m_riposte), pitch SW4P per boss.
- Count: sw4CStart(a) at the top of bossStart for EVERY move: SW4C name alias + SW4CT warning colour. Thrust: tel in wind(), c_thrust/c_final_thrust at strike.
- Second moments (each its own edit): c_dive_land, c_smash_land, c_vortex_burst, c_fleche_lunge (+teleport/tel of the 2nd salute), waltz c_teleport, c_drain, dive2 tel_red;
  m_land, m_crash, 2nd m_beam, m_blink (vanish reappears), m_axe_catch, hero_block (hook blocked), ray lock tel_red + m_ray_fire, m_roll (rocks), m_bone_wall.
- boss_intro / mini_roar on endCut's arrival lines; mini_phase, mini_down, c_death (check), phase() c_shield_up/c_eclipse, shield reform, 3 shield breaks, c_laugh via hurtP (pc&&d>0&&B, B.sw4l stamp, 6 s).

## Attempt 2 (12 Dec, resumed): the "DONE" above was WRONG
- page.html of attempt 1 does not parse: the axe catch edit (`...<30){sfx;return false}//`) comments out the `},` closing MSK.axe.up -> SyntaxError, smoke fails.
- Merge clashes found in siblings' edits: count-ai anchors `function bossStart(a,dx){\n B.last=a;` (so my hook must NOT go right after the `{`);
  scenes anchors `say('Count Carmine falls!',2.4);return}` (put c_death BEFORE the say); wire-hero owns hero_block on the hook (drop mine).
- sound team recipes (work/sound/src/recipes.js) already have: m_land m_axe_catch m_ray_aim m_shatter m_wraiths m_lunge m_ripcut c_dive_land c_drain
  c_vortex_burst c_duel c_smash_land, and per-boss variants via sfx(name,{k:o.t}) (mini_roar_golem, m_floor_golem, m_bolt_necro ...).
- Plan v2: tel hook moves into miniAI's wind branch (`if(o.mv.hold)` -> sw4W(o) plays once per new o.mv: covers feint lunge, ripcut, mini-ai's maStart);
  go hook stays; pass k:o.t; ray: go m_ray_aim, lock tel_red, fire m_ray; riposte struck -> m_riposte, ripcut go -> m_ripcut; rocks: no m_roll (m_rockslide covers);
  bone walls one sound per tick (sw4One); vanish reappear m_vanish p1.2.
- Count: bossStart hook on `if(a==='bats'){` (prefix insert). Deferred c_ sounds to the moment the move goes off for cast/wave/blades/nova/rise/grab/swarm/smash/fleche.

## Attempt 2 progress
- build.py rewritten (45 edits): fixes above + plan v2; Count keeps c_+id at bossStart for every move (advisor), release moments added as their own names:
  c_cast_fly c_wave_slam c_blades_throw(x2) c_swarm_sweep(x2) c_grab_lunge c_nova_ring(x2) c_rise_cut c_mirror_charge(per phantom) c_circle_walls c_fleche_lunge.
- clocks: T only advances in frame(); laugh gate and sw4One use ST.time.
- laugh anchor `shake=Math.max(shake,9);hurtV=.35;` (water duplicates hurtV=.35; wire-hero inserts after P.hurt=iv||.7;).
- merge check: my edits apply before and after every sibling's current edits.json (pairwise), and after all siblings together.
- sw4-sounds.js rewritten for v2. NEXT: run it (t2/), smoke (t1/), suite, base.html negative run.
- 45 edits; bone walls: sw4Wall (a wall that rose this tick has l===m) replaces sw4One (ST.time equality clashed across runs in tests).
- sw4-sounds.js: all ok except the laugh check, which was a test bug (hero died after 3 heavy hits -> mode lose); fixed, rerunning. smoke ok.
- NEXT: suite (running, dir suite/), base.html negative run, report.
