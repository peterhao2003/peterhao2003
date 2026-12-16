# sound (sn) progress
Plan / decisions:
- Engine + SFX table replace the stub `function sfx(name,o){}` in the hooks block (so sfxDef works at load time from any later block).
- UI block (Sound tab render, bar button, mute key O) placed after the full-screen button code (fsBtn/toggleFs).
- Tab: button tb-sound after tb-save; panel tab-sound after tab-run; render(): `run:1,save:1,` gets `sound:1,`; `else if(mtab==='sound')snRender();` before save branch.
- Hooks: showMenu (ui_open), closeMenu (ui_close); ui_click/ui_tab/ui_deny via a capture click listener on #menu and #title (no menuAct edit).
- Gate: SN.live boolean (ctx running && on && visible); sfx returns at once otherwise.
- Settings localStorage cc_sound {on,vol}.
- Variants: sfx(name,{k:'golem'}) plays SFX[name+'_golem'] when it exists.
Status: (updated below)

## Attempt 2 (resumed 12 Dec): drafts in src/ checked against base.html: anchors still apply.
Refinements decided:
- ui_open/ui_close via a MutationObserver on #menu's hidden attribute (zero edits to showMenu/closeMenu).
- render(): edit `,run:1,save:1,` -> add sound:1; branch inserted after `else if(mtab==='forge')renderForge();` (avoids the save/renderDev line the admin agent may touch).
- CSS block after the `#bar button,#help summary{...}` line. UI block after `$('fs').addEventListener('click',toggleFs);`.
- snChain(c,dry) for tests (dry = no limiter, so recipe peaks are honest).
- Extra recipes: m_shatter m_lunge m_ripcut c_duel dagger_pickup shield_return_hit ui_upgrade rogue/skeleton/soldier, elite powers.
- Build: mk.py assembles edits.json from src/*.js; page.html via apply.py.

## Attempt 3 (12 Dec): src/ + mk.py build cleanly (8 edits). All 202 required names present (247 recipes).
- snLoad() split out so the test can re-read cc_sound.
- Next: tests in tests/ (engine-safety, render-all, limits, settings, tab), shot of the Sound tab, suite run.
- IMPORTANT: run.sh needs ABSOLUTE work-dir paths (file:// URL). Headless Chrome finishes only ONE OfflineAudioContext per page:
  tests/sound-render.js renders all recipes in one long mono 32 kHz render (5 s slot each). The kit's browser queue is long (10+ min waits).
- tests/sound-engine.js written (safety, timing, rate limit, voice cap, settings, O key, bar button, Sound tab, menu sounds).
- sound-engine.js: 45/45 ok on page.html (11:15). Added a clickable ui_deny check (weapon switch while busy).
- Engine: 25 Hz high-pass added after the bus (both chains). Render test: one context, waits with CPU loops (the "one context only" idea is UNVERIFIED:
  the first stall may have been the virtual clock racing to the watchdog). Suite running in runs/suite (log runs/suite.log).
