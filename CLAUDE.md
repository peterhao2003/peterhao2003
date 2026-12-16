# Count Carmine: The Velvet Duel

A single-file browser game (`count-carmine/index.html`, canvas + a little DOM) with its backups, saves, tests and work notes. Read `README.md` first for folders and team rules.

## Rules for every change
- Work on a branch and open a pull request. Never push to `main`. The owner (`peterhao2003`) approves and merges.
- Say what you are working on before you start: the game is one large file, and two edits to the same lines conflict.
- `count-carmine-backups/` is history. Do not edit it.
- Never commit secrets or live saves (`count-carmine-saves/save[1-4].json`).

## Versions and release stages
The version lives in one place: `const VERSION` near the top of the script in `count-carmine/index.html`. Everything else is derived from it.

| `VERSION` | Title screen shows | Meaning |
| --- | --- | --- |
| `1.7.0-beta.1` | v1.7.0 Beta 1 | first test build for a small group |
| `1.7.0-pre.1` | v1.7.0 Pre-Release 1 | later test build, close to final |
| `1.7.0-rc.1` | v1.7.0 RC 1 | release candidate: only fixes from here |
| `1.7.0` | v1.7.0 | final release |

- Order, oldest to final: beta, pre, rc, release. The number after the stage (`.1`, `.2`) counts builds of that stage.
- The stage words are `beta`, `pre` and `rc`, all lowercase. `STAGE_NAMES` next to `VERSION` maps them to the text on screen. An unknown stage word still works and is shown as written.
- `VERSION_STAGE` is `''` for a final release. The title screen draws any stage in gold and a final release in cream (`drawTitle`).
- Git tags carry the same string with a `v`: `v1.7.0-beta.1`. A GitHub Release for any stage but final is marked "pre-release".
- Before 1.7.0 the project had no stages: `v1.6.2` and `v1.7.0` are plain releases.
- `VERSION = '...'` in `count-carmine/server.py` is the save server's own version and is a different number. Never put a stage in it: `start-game.command` compares it as plain numbers.
- Raising the version, tagging and releasing are the owner's job. Change `VERSION` only when the owner has asked for it, and do it in the pull request.
- Pre-release builds do not get a numbered copy in `count-carmine-backups/` unless the owner asks.

## Contributors strip
Bottom right of the title screen, above the version label: `CONTRIB` in `index.html`, drawn by `drawContrib()`. Each entry with a `gh` field shows that GitHub account's current profile picture, fetched from `https://github.com/NAME.png`. An entry without `gh`, or one whose picture has not loaded (offline), shows a coloured circle with the initial. To add a person, add one line to `CONTRIB`.

## Run it locally
- `count-carmine/start-game.command` starts the game on http://localhost:3400 and keeps saves in `count-carmine-saves/`.
- To run a second copy that must not touch your saves: `PORT=5402 CC_SAVES=/some/other/folder python3 -I count-carmine/server.py`.
- The test kit does not run unmodified on another Mac: the `B=` line in `count-carmine-tests/kit/*.sh` names the owner's temporary folder.
