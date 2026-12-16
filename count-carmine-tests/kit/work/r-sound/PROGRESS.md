# r-sound review (prefix rs)

## Tools (all in this folder)
- rtab.sh A B page tag: renders sorted SFX names [A,B) offline (dry chain), JSON in runs/tag-A.json. tab.py tag -> runs/all-tag.json + table; flags.py, peaks.py.
- rec.sh W 'list' seed tag [page]: bot plays islands/bosses with weapon W, sfx replaced by a recorder -> runs/rec-tag.json. list in runs/list1.json.
- recsc.sh tag [page]: every finisher x weapon x boss, every execution, every journey. ana.py <rec json...>: rates (40 ms rule emulated), same-tick pairs, silent events.
- builders.sh [page] [tag]: the 9 builders' sound tests (runs/bt-tag).

## Step 1 builders' tests on base.html
sound-engine 46 ok, sq-names 9 ok, wire-attack 67 ok, wire-hero 41 ok. Fails (sw4-sounds 11, t-foes 14, wire-shots 6, wire-ui 3, wire-world 2) are
ownership checks written for isolated pages (other agents' sounds now present) + forced-move setups that the 1.6.0 mini AI overrides. Not sound bugs
(checked by my own recorder: every mini boss move plays its tel_ and m_ sound in real fights).

## Findings (base.html 1.6.0)
1. peaks > 1.0 (4 renders): fin_bow_deflect 1.17, fin_rap_click 1.12, fin_rap_golem_fall 1.10, fin_tri_quench 1.02, jn_lava_geyser 1.01. thunder_strike max .90 (already v .62).
2. Sound tab: 225 of 604 in one lump "More sounds" (fin_ 64, exe_ 64, jn_ 97); 31 fin_ + 6 exe_ in "Scenes", 12 jn_ in "Journeys".
3. defeat jingle plays at the START of an execution scene (scExe -> runOver(false)) and again on the Defeated screen.
4. Doubles (two names, one moment): island_clear + hero_heal (same C-E-G arpeggio) + sp_gain on every clear; m_land + zone_burst (leap, same tick);
   c_smash_land + zone_burst (1 tick apart); Count death: c_death + fin_start + race_unlock + perk_unlock (+weapon_unlock) in one tick.
5. Swings near-duplicates: swing_dagger / swing_rapier / swing_spear all 0.07-0.09 s high noise flicks (centroid 4.9/5.4/5.5 kHz).
6. Rates: nothing over 8/s after the 40 ms rule in play; fin_spear_jab 11/s in the spear finisher (12 jabs by design).
7. Events without sound: none real (dagger bleed ticks are silent on purpose).

## Status
- (fixes not started)

## Status (updated 14:02, second session)
- DONE in edits.json (mk.py builds it): (a) peaks: 53 recipes get a recipe v so their loudest render x vr lands at .92 (runs/peakfix.json);
  (b) src/10-clicks.json: runOver jingle skipped while a scene runs; one sound per click (rsClick); (c) src/20-cover.json: RSCOV "one moment one sound".
- tests/rs-engine.js checks (c), the clicks and the Sound tab (grouping checks expected to FAIL until the tab is regrouped).
- NEXT: Sound tab grouping (fin_/exe_/jn_ families, plain descriptions, search); swing/telegraph/mini distinctness; family loudness outliers.
- 14:20 run.sh needs ABSOLUTE paths (relative gave NO RESULT). Peak fix now only for worst case >= 1.0 (34 recipes). src/30-tab.json: Sound tab
  families (rsGroup/rsOrder/rsFind): each mini boss, warnings, finishers per weapon, executions per boss, journeys per trip; search = all words in
  name/description/family. rs-engine.js on page.html: ALL ok (33 checks). NEXT: shots of the tab, swing spear, loudness trims, recordings gaps.
- 14:40 src/40-wire.json: rogue_attack, soldier_attack, skeleton_die wired (SW3B/SW3D); 6 orphan recipes marked "(not played by the game yet)".
  src/50-recipes.json: swing_spear = candidate rs_ca (min distance to sword/dagger 1.53, was .74); wraith_phase shorter (1.07 -> ~.8 s).
  mk.py LOUD: 11 family-loudness trims (see comment). Renders of all changed names: max peak .875 (runs/all-rl.json, all-pg.json).
  NEXT: builders' tests + smoke + suite on page.html; recording gaps (Count phase 3, mini arrival roar); duelist foe_hurt silent split.
- 15:00 c_duel marked not played too. tests/rs-roar.js: all six arrival roars resolve to their own recipe (ok). Phase-3 recordings
  (runs/rec-p3-w0/w2.json): c_circle, c_circle_walls, c_eclipse, c_final_thrust, c_nova, c_nova_ring, c_orbs now heard; nothing over 8/s.
  Silent foe_hurt: only with daggers (bleed ticks), on purpose. Builders on page: only expected new fails (rogue/soldier/skeleton rewire,
  sq-names family titles, sound-engine "buy plays ui_click" which also fails on base in the same run).
