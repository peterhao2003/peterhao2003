# Count Carmine desktop app

The game in its own window for Windows, macOS and Linux. It is a [Tauri 2](https://tauri.app) shell (Rust) around `count-carmine/index.html`. The game file is not changed for the app and the app has no game code of its own.

## Build it on your machine

You need Node and Rust.

```sh
cd count-carmine-app
npm install
npm run build          # a normal build, unsigned updates off
npm run dev            # run it without bundling
```

`scripts/prep.js` runs first. It copies `../count-carmine/index.html` into `dist/` (the folder the app loads) and writes the game's version into `src-tauri/tauri.conf.json`. `dist/` is not committed.

A build for one OS only works on that OS (a Mac builds the Mac app). The GitHub workflow builds the other two.

## Version: the app and the web game are the same number

There is one version, in `count-carmine/version.json`. `python3 scripts/version.py set <version>` writes it and copies it into `tauri.conf.json`. The game reads `version.json` when it starts (the build copies the file next to `index.html` in `dist/`), so the app, its installers and the title screen all show the same text (for example `1.9.0`, or `1.9.0-beta.1` shown as "v1.9.0 Beta 1").

- The app carries its own copy of the game. It does not load the web one, so it also works offline.
- The web game (GitHub Pages) and the app are separate builds of the same file. They match when they are built from the same commit.
- The release tag is only a name (a date such as `2026.12.22-app` works). The updater compares the version inside the app, so a new build is offered to installed apps only when `VERSION` is higher than theirs.
- As the project rules say, only the owner changes `VERSION`, tags and releases.

## Updates

The app checks GitHub when it starts (release builds only). If a newer version exists it asks "Update now?", installs it and restarts. "Later" does nothing and it asks again next start. If there is no network or no release yet, it stays quiet.

- Updates are signed. The public key is in `tauri.conf.json`. The private key is kept off the repo (a file on the owner's computer and a GitHub secret).
- GitHub's own "latest release" link skips pre-releases, so the app reads a fixed address instead: `releases/download/updater/latest.json`. The workflow's last job puts the newest `latest.json` there (a release named `updater`, not a download).
- Pre-release ordering follows semver: `beta.1` < `beta.2` < `pre.1` < `rc.1` < final. That matches the project's stage order (the words sort the same way as letters).
- macOS builds are not signed with an Apple certificate yet. The first start needs right-click, then Open. Updating from inside the app should still work, because the app checks its own signature, but it was not tested.
- Windows shows a SmartScreen warning on first install for the same reason.

If the private key is lost, installed apps can never update again. A new key means everyone installs by hand once.

## Release steps (owner)

1. Run `python3 scripts/version.py set <version>` in a pull request and merge it.
2. Create the release with a tag that ends in `-app` (a date such as `2026.12.22-app`) or starts with `v`: `gh release create 2026.12.22-app --target main --title ... --notes-file ...`. The tag is only a name; the version inside the app is `VERSION`. If the release already exists and no build ran, start one: `gh workflow run build-app.yml -f tag=2026.12.22-app`.
3. The workflow `.github/workflows/build-app.yml` builds:
   - Windows: `Count-Carmine.exe` (NSIS installer). No `.msi`: it cannot have a version like `beta.1`.
   - macOS: `Count-Carmine.dmg`, one file that runs on Apple Silicon and Intel.
   - Linux: `Count-Carmine.AppImage`.
   - The file names have no version in them (so a download link never changes). The version is the release's tag and title. The update files use the same names (`.app.tar.gz`, `.sig`) and `latest.json` points at them.
4. They appear on a GitHub Release, marked "pre-release" while the version has a stage.
5. Record it: `python3 scripts/version.py shipped tauri <version>` in a pull request (`platforms.tauri` in `count-carmine/version.json`).

One time setup: in the repository's Settings, Secrets, add `TAURI_SIGNING_PRIVATE_KEY` (the whole text of the private key file) and `TAURI_SIGNING_PRIVATE_KEY_PASSWORD` (empty for the current key).

## Links

The game has no links at the moment (until 2.6.1 the row of contributors under it led to the project's GitHub page). Should it open one in a new tab again: a webview has no tabs, so `src-tauri/src/lib.rs` catches that (`on_new_window`) and opens the link in the default browser. Only `http` and `https` links open.

## Saves

The game keeps saves in the webview's `localStorage`, as in a browser. The Python save server (`server.py`) is not used and not needed.

That storage can be lost (a reinstall, cleaning tools, a changed app id). So the app also keeps a file copy:

- `src-tauri/mirror.js` runs before the game starts. It writes the game's `cc_*` keys to a file after each change (one second and a half after the last one, and when the page closes) and puts them back at start if the webview has no saves of its own. It never merges: it restores only into an empty store, so a new save is never overwritten by an old copy.
- The file is `saves-mirror.json` in the app's data folder, with one dated copy per day (the last 7 are kept):
  - macOS: `~/Library/Application Support/io.github.peterhao2003.countcarmine/`
  - Windows: `%APPDATA%\io.github.peterhao2003.countcarmine\`
  - Linux: `~/.local/share/io.github.peterhao2003.countcarmine/`
- Keep the app `identifier` and `useHttpsScheme: false` as they are. Changing either gives the webview a different storage, and the saves seem gone (the file copy would bring them back).
- Browser saves do not move over by themselves. Use the game's Save code to copy a save into the app.
- The Save tab's cloud text ("Sync needs Claude") is the game's own and is shown in the app too. Fixing the wording needs a change in `index.html`, which this work leaves alone.

## What was tested

- Mac: builds, starts and keeps running. Not checked by clicking through the game in the window.
- The save mirror: its script was run against a fake storage (restore only into an empty store, no overwrite, skipped keys, flush on page close) and its file code has a Rust test (`cargo test` in `src-tauri`). It was not seen working inside the real window.
- Updater and workflow: the signed update files are made on a Mac. The workflow, the Windows and Linux builds and the update from a real release were not run yet. The first tag is the real test.

wrote by Claude
