# Count Carmine: The Velvet Duel

Everything about the game in one place: the game itself, a copy of every version, save copies, tests and work notes.

This repository is public. Anyone can see the code and copy it under the MIT License (see `LICENSE`).

**Game version in this repository:** 1.7.0 Beta 1 (`1.7.0-beta.1`), the same as the play link below

**Play online:** <https://peterhao2003.github.io/count-carmine-game/> (anyone with the link can play). That page comes from a second, public repository, `count-carmine-game`, which holds a copy of `count-carmine/index.html` and nothing else. After a release, the owner copies the new `index.html` there.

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

## Running the game

You need a Mac with `python3` (type `python3 --version` in a terminal to check).

Double-click `count-carmine/start-game.command`. It starts the game's server and opens the game in your browser at <http://localhost:3400>. Only your own computer can reach that address.

Your progress is kept in `count-carmine-saves/save1.json` to `save4.json`. Git ignores those files, so your save never replaces anyone else's.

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

The version number is the `VERSION` line near the top of the script in `index.html`. New features raise the middle number, fixes raise the last one. Each release also gets a numbered copy in `count-carmine-backups/`.

## Team rules

- Every change goes through a pull request. The owner (`peterhao2003`) approves it before it joins `main`.
- Before you start, tell the owner what you are going to work on, so two people never edit the same part of `index.html` at once.
- Play the game and check that your change works before you send it.
- Only the owner raises the version number and makes a release.

## Running the tests

The tests do not run from a fresh download yet. They only run on the owner's Mac for now.

Four tools in `count-carmine-tests/kit/` (`run.sh`, `suite-run.sh`, `film.sh`, `shot.sh`) start with a line `B=...` that names a temporary folder on the owner's Mac. To run the tests elsewhere, that line has to name your own `count-carmine-tests/kit` folder instead, and you need Google Chrome. Then:

```sh
count-carmine-tests/kit/suite-run.sh count-carmine/index.html
```

## What is not here

- **Live saves.** See "Running the game" above.
- **Leftovers from test runs:** copies of the game page, screenshots and Chrome's temporary folders. Running the tests makes them again.
- **The version-by-version history before 2026-12-16.** This repository starts fresh from version 1.6.2. The owner keeps the older history.

Never commit passwords or secret keys.

## License

The code and files in this repository are released under the MIT License. See the `LICENSE` file.
