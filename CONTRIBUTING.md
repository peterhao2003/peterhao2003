# Working on Count Carmine

This page is for people who want to change the game. If you only want to play, see `README.md`.

## What is in each folder

| Folder | What it is |
| --- | --- |
| `count-carmine/` | The game. `index.html` is the whole game, `server.py` is its small web server, `start-game.command` starts both. |
| `count-carmine-backups/` | One copy of every version that was ever released, numbered in order. Do not edit these. |
| `count-carmine-saves/` | Dated copies of saves, and a `READ-ME.txt` about how saves work. Your own saves appear here when you play. |
| `count-carmine-tests/` | The tests (`suite/`) and the tools that run them (`kit/`). `kit/work/` holds the notes and edit lists of each feature. |
| `count-carmine-work/` | Older unfinished work from 2026-12-08. |
| `Weapon-RPG/` | A placeholder for a future project. It holds a README only. |

## Getting the code

Open a terminal and run:

```sh
git clone https://github.com/peterhao2003/peterhao2003.git count-carmine-all
cd count-carmine-all
```

The first line downloads the project into a new folder named `count-carmine-all`. The second moves you into that folder.

## Making a change

1. Get the newest version first:

   ```sh
   git switch main
   git pull
   ```

2. Make a branch, which is your own line of work, so `main` keeps working:

   ```sh
   git switch -c short-name-of-your-change
   ```

3. Make your changes and try the game. Then save them as a commit:

   ```sh
   git add .
   git commit -m "Say what changed in one line"
   ```

4. Send your branch to GitHub:

   ```sh
   git push -u origin short-name-of-your-change
   ```

5. On GitHub, open a pull request. That asks for the change to be looked at before it joins `main`.

The game is one large file, `count-carmine/index.html`. Two people who change the same lines at the same time get a conflict, so say what you are working on before you start.

## Versions

The version number is the `VERSION` line near the top of the script in `index.html`. New features raise the middle number, fixes raise the last one. A test build carries a stage, for example `1.7.0-beta.1`. The stages (beta, pre, rc, release), the tags and the title-screen label are described in `CLAUDE.md`. Each final release also gets a numbered copy in `count-carmine-backups/`.

## Team rules

- Every change goes through a pull request. The owner (`peterhao2003`) approves it before it joins `main`.
- GitHub enforces the first half of that since 2026-12-18: a rule named "Protect main" refuses direct pushes to `main`, force-pushes and deleting the branch. A change made in GitHub's web editor is offered as a new branch with a pull request.
- Before you start, tell the owner what you are going to work on, so two people never edit the same part of `index.html` at once.
- Play the game and check that your change works before you send it.
- Only the owner raises the version number and makes a release.

## Running the tests

The tests need a Mac with Google Chrome and `python3`. From the project folder:

```sh
count-carmine-tests/kit/suite-run.sh count-carmine/index.html
```

That runs every test in `count-carmine-tests/kit/suite/` on the game and prints one line per test. A few checks play long random fights (`sniper`, `count-new-moves`) and fail very rarely on any version: run that one file again with `kit/run.sh` before you believe a single failure. A failure that repeats is real.

The other tools in `count-carmine-tests/kit/` are described in its `README.txt`: `run.sh` runs one test, `film.sh` and `shot.sh` take pictures of the game. `base.html` there is a snapshot of the game that the tools use when you name no page.

## Updating the public play link

Players open <https://peterhao2003.github.io/count-carmine-game/>. That page is the file `index.html` of a second repository, `peterhao2003/count-carmine-game`. It does not follow `main` by itself: after a tested change is merged, the owner (or a helper he asks) copies `count-carmine/index.html` there, commits, and checks that the live page has the same sha256 as the file on `main`. Untested builds never go there, because real players and their saves are on that link.

## What is not in the repository

- **Live saves.** Git ignores `count-carmine-saves/save1.json` to `save4.json`, so your save never replaces anyone else's.
- **Leftovers from test runs:** copies of the game page, screenshots and Chrome's temporary folders. Running the tests makes them again.
- **The version-by-version history before 2026-12-16.** This repository starts fresh from version 1.6.2. The owner keeps the older history.

Never commit passwords or secret keys.
