# Where the recorded sounds come from

Most sounds of the game play short recordings. They are kept in one sound file inside `count-carmine/index.html` (the text block `smpd` at its end). All of them come from the collections below.
Each collection's own page offers it under **CC0 1.0** (public domain): anyone may use, change and share the recordings, also in a game, without asking and without naming the maker. We name them all the same: thank you, rubberduck, artisticdude and Kenney.

The licence was read on each page on 2026-12-22. "Battle Sound Effects" is offered under several licences at once, CC0 among them; the game uses it under CC0.

| Folder name for `make-bank.py` | Collection | Maker | Takes used | Page |
| --- | --- | --- | --- | --- |
| `rd-rpg` | 80 CC0 RPG SFX | rubberduck | 23 | <https://opengameart.org/content/80-cc0-rpg-sfx> |
| `rd-creature1` | 80 CC0 creature SFX | rubberduck | 17 | <https://opengameart.org/content/80-cc0-creature-sfx> |
| `rd-creature2` | 80 CC0 creture SFX #2 | rubberduck | 8 | <https://opengameart.org/content/80-cc0-creture-sfx-2> |
| `rd-metalwood` | 100 CC0 metal and wood SFX | rubberduck | 21 | <https://opengameart.org/content/100-cc0-metal-and-wood-sfx> |
| `rd-break` | 75 CC0 breaking / falling / hit sfx | rubberduck | 26 | <https://opengameart.org/content/75-cc0-breaking-falling-hit-sfx> |
| `rd-water` | 40 CC0 water / splash / slime SFX | rubberduck | 13 | <https://opengameart.org/content/40-cc0-water-splash-slime-sfx> |
| `rd-100a` | 100 CC0 SFX | rubberduck | 11 | <https://opengameart.org/content/100-cc0-sfx> |
| `rd-100b` | 100 CC0 SFX #2 | rubberduck | 9 | <https://opengameart.org/content/100-cc0-sfx-2> |
| `rd-bang` | 25 CC0 bang / firework SFX | rubberduck | 7 | <https://opengameart.org/content/25-cc0-bang-firework-sfx> |
| `rd-mud` | 25 CC0 mud sfx | rubberduck | 3 | <https://opengameart.org/content/25-cc0-mud-sfx> |
| `ad-rpg` | RPG Sound Pack | artisticdude | 52 | <https://opengameart.org/content/rpg-sound-pack> |
| `ad-swish` | Swishes Sound Pack | artisticdude | 10 | <https://opengameart.org/content/swishes-sound-pack> |
| `ad-battle` | Battle Sound Effects | artisticdude | 4 | <https://opengameart.org/content/battle-sound-effects> |
| `kn-rpg` | 50 RPG sound effects | Kenney | 21 | <https://opengameart.org/content/50-rpg-sound-effects> |
| `kn-ui` | 51 UI sound effects | Kenney | 6 | <https://opengameart.org/content/51-ui-sound-effects-buttons-switches-and-clicks> |

## Rules for a new recording

- Only CC0 (public domain), read on the page the file comes from. Not "free to use", not "with credit" (CC-BY), not "share alike" (CC-BY-SA).
- Nothing cut out of somebody else's game, song or show, whoever offers it.
- Add the collection to the table above in the same pull request.

## Changing the sound file

`count-carmine-tests/kit/sound/takes.txt` lists every recording by name, and `make-bank.py` beside it builds the sound file from that list and puts it into the game:

1. Download the collections (the zip on each page) and unpack each into its own folder, named as in the first column, all inside one folder.
2. Change `takes.txt`: one line per name, with one or more recordings. A sound with several takes plays a different one each time.
3. `python3 count-carmine-tests/kit/sound/make-bank.py <that folder> count-carmine/index.html`
4. Use the name in a recipe: `{smp:'knock',v:.6}` (see the comment above `const SFX={` in the game file).

## Which recording is which

| Name in the game | Recordings |
| --- | --- |
| `step` | kn-rpg/footstep00, kn-rpg/footstep01, kn-rpg/footstep02, kn-rpg/footstep05, kn-rpg/footstep07, kn-rpg/footstep08 |
| `cloth` | kn-rpg/cloth2, ad-rpg/inventory_cloth, ad-rpg/inventory_cloth-heavy, kn-rpg/cloth4 |
| `leather` | kn-rpg/handleSmallLeather, kn-rpg/handleSmallLeather2, kn-rpg/dropLeather |
| `body` | rd-100b/hit_01, rd-100a/hit_04, kn-rpg/bookPlace1, kn-rpg/bookPlace3, rd-break/hit_06 |
| `slap` | kn-rpg/chop, rd-100b/hit_02, rd-break/hit_08, rd-creature2/attack_01 |
| `smack` | rd-break/hit_01, rd-break/hit_03, rd-100a/hit_01, rd-100a/hit_03 |
| `thump` | rd-creature2/stomp_01 |
| `low` | rd-break/hit_02, rd-metalwood/wood_hit_09 |
| `flesh` | rd-mud/mud_24, rd-mud/mud_25, rd-mud/mud_06 |
| `swl` | ad-swish/swish-10, ad-swish/swish-11, ad-swish/swish-12, ad-swish/swish-13 |
| `swm` | ad-swish/swish-6, ad-swish/swish-7, ad-swish/swish-9, ad-swish/swish-4, ad-rpg/battle_swing, ad-rpg/battle_swing3 |
| `swh` | ad-battle/swish_4, ad-swish/swish-3, ad-swish/swish-8, ad-rpg/battle_swing2 |
| `swr` | ad-battle/swish_2 |
| `spin` | ad-battle/swish_3 |
| `slice` | rd-rpg/blade_01, rd-rpg/blade_02, rd-rpg/blade_03 |
| `draw` | ad-rpg/battle_sword-unsheathe3, ad-rpg/battle_sword-unsheathe4, ad-rpg/battle_sword-unsheathe5 |
| `clash` | rd-metalwood/metal_hit_04, rd-metalwood/metal_hit_05, rd-metalwood/hammer_03, rd-break/metal_hit_06, rd-metalwood/metal_hit_01 |
| `clang` | rd-metalwood/metal_sheet_01, rd-break/metal_hit_03, rd-break/metal_hit_04, rd-metalwood/metal_sheet_04 |
| `clunk` | rd-break/metal_hit_05, rd-100b/metal_hit_01, rd-metalwood/metal_slam_01, rd-100a/metal_01 |
| `ring` | ad-rpg/inventory_metal-ringing, rd-100a/bell_02 |
| `tink` | ad-rpg/inventory_metal-small2, rd-break/metal_falling_04, rd-100b/metal_06, rd-break/metal_hit_01 |
| `armor` | ad-rpg/inventory_chainmail1, ad-rpg/inventory_chainmail2, ad-rpg/inventory_armor-light |
| `scrap` | rd-break/metal_falling_02, rd-metalwood/metal_falling_01 |
| `knock` | rd-metalwood/wood_hit_05, rd-metalwood/wood_hit_07, rd-break/wood_hit_01, rd-metalwood/wood_hit_06 |
| `snap` | rd-metalwood/wood_breaking_01, rd-break/wood_breaking_03, rd-break/wood_breaking_04, rd-break/breaking_02 |
| `bones` | rd-metalwood/wood_falling_02, rd-metalwood/wood_falling_04, rd-metalwood/wood_falling_06, rd-rpg/item_wood_01 |
| `creak` | rd-metalwood/wood_squeak_01, rd-metalwood/wood_squeak_02, kn-rpg/creak3 |
| `bow` | ad-battle/Bow |
| `spring` | rd-100a/spring_05, rd-100a/spring_07 |
| `beast` | ad-rpg/gutteral-beast_mnstr1, ad-rpg/gutteral-beast_mnstr12, ad-rpg/gutteral-beast_mnstr15, ad-rpg/gutteral-beast_mnstr10, ad-rpg/gutteral-beast_mnstr3 |
| `growl` | ad-rpg/gutteral-beast_mnstr4, ad-rpg/gutteral-beast_mnstr6, ad-rpg/gutteral-beast_mnstr7, ad-rpg/gutteral-beast_mnstr9, ad-rpg/gutteral-beast_mnstr13 |
| `wolf` | ad-rpg/misc_wolfman, ad-rpg/gutteral-beast_mnstr8, ad-rpg/gutteral-beast_mnstr2 |
| `ogre` | ad-rpg/ogre_ogre1, ad-rpg/ogre_ogre2, ad-rpg/ogre_ogre3, ad-rpg/ogre_ogre4, ad-rpg/ogre_ogre5 |
| `shade` | ad-rpg/shade_shade1, ad-rpg/shade_shade2, ad-rpg/shade_shade3, ad-rpg/shade_shade5, ad-rpg/shade_shade14 |
| `wail` | ad-rpg/shade_shade6, ad-rpg/shade_shade10, ad-rpg/shade_shade12, ad-rpg/shade_shade13 |
| `slime` | ad-rpg/slime_slime1, ad-rpg/slime_slime3, ad-rpg/slime_slime4, ad-rpg/slime_slime5, ad-rpg/slime_slime10 |
| `splat` | ad-rpg/slime_slime6, ad-rpg/slime_slime8, ad-rpg/slime_slime9, rd-water/slime_08 |
| `spit` | rd-creature1/spit_01, rd-creature1/spit_03, rd-creature1/spit_02 |
| `bug` | rd-creature1/bug_02, rd-creature1/bug_03, rd-creature2/bug_10, rd-creature2/bug_13 |
| `yelp` | rd-creature1/hurt_01, rd-creature1/hurt_03, rd-creature2/die_01, rd-creature2/die_02 |
| `troll` | rd-creature1/troll_02, rd-creature1/troll_03, rd-creature1/troll_01 |
| `groan` | rd-creature1/monster_03, rd-creature1/monster_06, rd-creature1/grunt_03, rd-creature1/grunt_05 |
| `scream` | rd-creature1/scream_02, rd-creature2/monster_13, rd-creature1/scream_01 |
| `breath` | rd-creature1/breath, rd-creature2/breath_02 |
| `splash` | rd-water/splash_02, rd-water/splash_12, rd-water/splash_13, rd-water/splash_08 |
| `drip` | rd-water/splash_15, rd-water/splash_06, rd-water/splash_14 |
| `plop` | rd-water/splash_09, rd-water/splash_10, rd-water/splash_03 |
| `bubble` | rd-water/bubble_01, rd-water/bubble_02, ad-rpg/inventory_bubble, ad-rpg/inventory_bubble3 |
| `rock` | rd-break/rock_breaking_01, rd-break/rock_falling_09, rd-break/rock_falling_02 |
| `rubble` | rd-rpg/stones_01, rd-rpg/stones_02, rd-rpg/stones_03, rd-break/rock_falling_01 |
| `pebble` | rd-rpg/stones_04, rd-break/rock_falling_04, rd-break/rock_falling_05 |
| `glass` | rd-break/glass_breaking_03, rd-break/glass_breaking_04, rd-break/glass_falling_03 |
| `chime` | rd-100b/glass_01, rd-100b/glass_04, rd-break/glass_hit_01, rd-100a/glass_02 |
| `bang` | rd-bang/bang_02, rd-bang/bang_07, rd-bang/bang_05 |
| `boom` | rd-bang/cannon_01, rd-bang/cannon_04, rd-bang/bang_03 |
| `shot` | rd-bang/shot_01, rd-100a/explosion |
| `thunder` | rd-100b/thunder_01 |
| `fire` | rd-rpg/spell_fire_07, rd-rpg/spell_fire_02, rd-rpg/spell_fire_06 |
| `spell` | rd-rpg/spell_01, rd-rpg/spell_02, ad-rpg/battle_magic1 |
| `air` | rd-100b/air_02, rd-100b/air_03 |
| `gong` | rd-100a/gong_01 |
| `bell` | rd-100a/bell_01 |
| `coin` | rd-rpg/item_coins_01, rd-rpg/item_coins_02, kn-rpg/handleCoins2, ad-rpg/inventory_coin3 |
| `gem` | rd-rpg/item_gem_02, rd-rpg/item_gem_03, rd-rpg/item_stone_02 |
| `wood` | rd-rpg/item_wood_03, rd-rpg/wood_02, rd-rpg/item_wood_02 |
| `latch` | kn-rpg/metalLatch, rd-rpg/lock_02, rd-rpg/lock_01 |
| `tick` | kn-ui/switch10, kn-ui/switch11, kn-ui/rollover4 |
| `tock` | kn-ui/click3, kn-ui/rollover5, kn-ui/click1 |
| `page` | kn-rpg/bookFlip2, kn-rpg/bookFlip3 |
| `door` | kn-rpg/doorOpen_1, kn-rpg/doorClose_4 |
| `lid` | rd-metalwood/door_open_01, rd-metalwood/wood_misc_06, rd-metalwood/wood_misc_03 |
