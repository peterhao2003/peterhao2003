# Count Carmine: The Velvet Duel

A single-file browser game: the whole game is `count-carmine/index.html` (canvas + a little DOM). It also ships as a desktop app (`count-carmine-app/`, Tauri). `README.md` is for players; this file is for the people and the Claudes who change it.

How each part of the game works is in [`docs/game-notes.md`](docs/game-notes.md), loaded at the end of this file. Read the section for the part you change first.

## Rules for every change
- **Start from the newest `main`.** Run `git fetch` and look at `git status -sb` before you start and again before you push. `main` moves without your pull request (the owner merges often). If you are behind: `git pull` on `main`, and `git merge main` into your branch.
- **Branch and pull request, always.** Never push to `main`. GitHub refuses it anyway since 2026-12-18 (the rule "Protect main": no direct pushes, no force-pushes, no deleting it). The owner (`peterhao2003`) approves and merges.
- **Say what you are working on before you start.** The game is one large file, and two edits to the same lines conflict.
- **Play it before you send it.** Check that the change works in the game, and run the tests that touch it.
- **Only the owner raises the version, tags and releases.** See Versions below.
- **`count-carmine-backups/` is history.** Do not edit it.
- **Never commit secrets or live saves** (`count-carmine-saves/save[1-4].json`).

## Folders

| Path | What it is |
| --- | --- |
| `count-carmine/` | The game: `index.html` (all of it), `version.json` (**the only place the version is written**, written by `scripts/version.py`), `server.py` (the local save server), `start-game.command` (starts both). |
| `count-carmine-app/` | The desktop app (Tauri) that wraps the game for Windows, macOS and Linux. Its own `README.md`. |
| `scripts/version.py` | Sets and checks the version everywhere it is written. |
| `scripts/carmine-hand/` | The source of the handwriting font of the menus and the tool that builds it. |
| `docs/game-notes.md` | How each part of the game works, one section per feature. |
| `docs/pictures/` | The pictures of `README.md`, the project's front page. Bring the README up to date with every release. |
| `count-carmine-tests/` | The tests (`kit/suite/`) and the tools that run them (`kit/`). `kit/work/` holds each feature's notes and edit lists. |
| `count-carmine-backups/` | A numbered copy of every released version. Read-only. |
| `count-carmine-saves/` | Dated copies of saves and a `READ-ME.txt`. Your live saves appear here when you play (ignored by git). |
| `count-carmine-work/` | Older unfinished work from 2026-12-08. |
| `Weapon-RPG/` | A placeholder for a future project (README only). |

## Making a change
```sh
git switch main && git pull                  # the newest main
git switch -c short-name-of-your-change      # your own branch
# change, play, test
git add <files> && git commit -m "Say what changed in one line"
git push -u origin short-name-of-your-change # then open a pull request on GitHub
```

## Versions

### The number: MAJOR.MINOR.PATCH
- **MAJOR** (`2.0.0`): breaks something players rely on: old saves, a removed feature, controls that work differently.
- **MINOR** (`1.8.0`): a new feature. Everything that worked still works.
- **PATCH** (`1.7.1`): fixes and small changes, no new feature.

### Release stages
A test build carries a stage after the number. Oldest to final: beta, pre, rc, release.

| Version | Title screen shows | Meaning |
| --- | --- | --- |
| `1.8.0-beta.1` | v1.8.0 Beta 1 | first test build for a small group |
| `1.8.0-pre.1` | v1.8.0 Pre-Release 1 | later test build, close to final |
| `1.8.0-rc.1` | v1.8.0 RC 1 | release candidate: only fixes from here |
| `1.8.0` | v1.8.0 | final release |

- The stage words are `beta`, `pre` and `rc`, lowercase. The number after the stage (`.1`, `.2`) counts builds of that stage. Nothing else is allowed: no `alpha`, no `-beta` without a number.
- Any stage is a pre-release: its GitHub Release is marked "pre-release" and the title screen draws it in gold. A final release is drawn in cream (`drawTitle`).
- Git tags are the version with a `v`: `v1.8.0-beta.1`.
- A stage comes before its final release: `1.7.0-beta.1` is older than `1.7.0`. `v1.7.0` was released before stages existed, so the next build must be numbered above it (`1.7.1-...` or `1.8.0-...`). `scripts/version.py check` warns while the version is below the newest tag.

### Where the version is written
**Only in `count-carmine/version.json`.** Do not write a version number anywhere else: not in `index.html` (the game and the app read `version.json` when they start, and the title screen shows it), not in a README, not in a workflow. `count-carmine-app/src-tauri/tauri.conf.json` is a copy that the script keeps in step, and the badge on the front page (`docs/pictures/version.svg`, shown by `README.md`) is drawn by it. **Never edit `version.json` or `tauri.conf.json` by hand, and never put a `const VERSION = '...'` back into `index.html`.** Every version change goes through the script:

```sh
python3 scripts/version.py set 1.8.0-beta.1   # owner only: raise the version
python3 scripts/version.py check              # do they all agree? (every pull request runs this)
```

`version.json` looks like this:

```json
{
  "version": "1.8.0-beta.1",
  "number": "1.8.0",
  "stage": "beta",
  "build": 1,
  "prerelease": true,
  "label": "v1.8.0 Beta 1",
  "platforms": {
    "web":   { "version": "1.7.0-beta.1", "where": "https://peterhao2003.github.io/count-carmine-game/ ..." },
    "tauri": { "version": null,           "where": "GitHub Releases of peterhao2003/peterhao2003 ..." }
  }
}
```

- The top part (`version` to `label`) is the version in the code on this branch. `stage` is `release` for a final release.
- `platforms` says what each platform **really has right now**, which can lag behind: `web` is the public play link, `tauri` is the desktop app's latest GitHub Release. `null` means never shipped. Change it only after shipping (see Shipping), with `python3 scripts/version.py shipped <web|tauri> <version>`.
- The check (`.github/workflows/version-check.yml`, on every pull request and on `main`) fails when `version.json` and `tauri.conf.json` disagree, when `index.html` writes a version number into the page or stops reading `version.json`, when the version is not MAJOR.MINOR.PATCH with an allowed stage, or when a platform claims a version newer than the code. A red check means: do not edit `version.json` by hand, run the script. The app's build (`build-app.yml`, `count-carmine-app/scripts/prep.js`) runs the same check.

### Version rules
- Raising the version, tagging and releasing are the owner's job. Change the version only when the owner has asked for it, with `set`, in the pull request.
- `VERSION = '...'` in `count-carmine/server.py` is the save server's own number, not the game's, and is not in `version.json`. Never put a stage in it: `start-game.command` compares it as plain numbers.
- Before 1.7.0 there were no stages: `v1.6.2` and `v1.7.0` are plain releases. This repository starts at 1.6.2; the owner keeps the older history.
- A final release gets a numbered copy in `count-carmine-backups/`. Test builds do not, unless the owner asks.

## Shipping
- **Web** (the public play link, https://peterhao2003.github.io/count-carmine-game/): the `index.html` of a second repository, `peterhao2003/count-carmine-game`. It does not follow `main`. After a tested change is merged, the owner (or a helper the owner asks) copies `count-carmine/index.html` **and `count-carmine/version.json`** there (the page reads the version from the file next to it, so both go together), commits, and checks that the live page has the same sha256 as the file on `main`. Then `python3 scripts/version.py shipped web <version>` in a pull request. Untested builds never go there: real players and their saves are on that link.
- **Desktop app** (tauri): pushing a tag that starts with `v` or ends with `-app` (a date such as `2026.12.22-app` works: the tag is only a name, the version is in `version.json`) runs `.github/workflows/build-app.yml`, which builds Windows, macOS and Linux, publishes a GitHub Release (a pre-release while there is a stage) and the update feed installed apps read. Then `python3 scripts/version.py shipped tauri <version>` in a pull request. More in `count-carmine-app/README.md`.

## Run and test
- **Play:** `count-carmine/start-game.command` starts the game on http://localhost:3400 and keeps saves in `count-carmine-saves/`.
- **A second copy that must not touch your saves:** `PORT=5402 CC_SAVES=/some/other/folder python3 -I count-carmine/server.py`.
- **Tests:** `count-carmine-tests/kit/suite-run.sh count-carmine/index.html` (a Mac with Google Chrome and `python3`) runs every test in `kit/suite/`, one line each. The kit's tools find their own folder, so they run from any copy of the project. `kit/base.html` is a snapshot of the game for the tools; refresh it from `count-carmine/index.html` before building on it. `kit/README.txt` describes the other tools (`run.sh` one test, `film.sh` and `shot.sh` pictures).
- **Rare failures:** a few checks play long random fights (`sniper`, `count-new-moves`) and fail very rarely on any version. Run that one file again with `kit/run.sh` before you believe a single failure. A failure that repeats is real.
- **Speed:** `run.sh` draws in software, so its timings say little about real play. `kit/run-gpu.sh` is the same tool with the Mac's graphics card switched on; `kit/gpu-frames.js` times single frames with it.

## Game notes
@docs/game-notes.md


!! Read toclaude.txt everytimg
!! git pull everytime 
