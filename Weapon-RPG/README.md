# Weapon-RPG

A weapon-themed role-playing game.

**Status:** early setup. The game code is not in this repository yet.

## What is in this folder

| File | What it is for |
| --- | --- |
| `README.md` | This guide. Start here. |
| `.gitignore` | Tells git which files to never save (system junk, secret keys, dependency folders). |

## Requirements

TODO: list the language or game engine, and any tools people need to install.

## How to build and run

TODO: add the steps once the game code is here.

## Getting the code

Open a terminal and run:

```sh
git clone https://github.com/peterhao2003/Weapon-RPG.git
cd Weapon-RPG
```

The first line downloads a copy of the project. The second moves you into its folder.

## Contributing

You need to be added as a collaborator on GitHub before you can push. If you are not one, fork the repository (make your own copy on GitHub) and clone your fork instead.

1. Make a branch for your change, so the main copy keeps working:

   ```sh
   git switch -c add-inventory-screen
   ```

2. Make your changes, then save them as a commit:

   ```sh
   git add .
   git commit -m "Add inventory screen"
   ```

3. Send your branch to GitHub:

   ```sh
   git push -u origin add-inventory-screen
   ```

4. On GitHub, open a pull request so the change can be reviewed before it joins `main`.

Never commit passwords or secret keys. Keep them in a file named `.env`, which git ignores in this project.

## License

TODO: choose a license.
