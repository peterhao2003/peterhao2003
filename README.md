# Count Carmine: The Velvet Duel

A sword action game that runs in your browser. You cross twenty-two sky islands, then storm the castle to face Count Carmine, a vampire who fights back harder in every phase.

**Version:** 1.7.0 Beta 1 (the play link below may be a version behind)

## Play

**In your browser:** <https://peterhao2003.github.io/count-carmine-game/>. Nothing to install, anyone with the link can play.

**On your own computer** (needs `python3`): on this page press the green **Code** button, choose **Download ZIP** and unzip it. Open a terminal in the unzipped folder and run:

```sh
cd count-carmine
python3 server.py
```

Then open <http://localhost:3400> in your browser. Keep the terminal open while you play. On a Mac you can also double-click `count-carmine/start-game.command`, which does the same and opens the browser for you (macOS may ask you to allow it the first time).

On a phone or tablet, touch buttons appear under the game.

## Controls

| Key | What it does |
| --- | --- |
| **A** / **D** | Move |
| **W** | Jump (press again in the air to double jump) |
| **S** | Drop through platforms |
| **C** | Dash |
| **E** | Attack, open chests, pull daggers out |
| **R** | Heavy attack (in the air: an Air Smash, or a Sky Shot with the bow) |
| **F** | Block. Tap it just as a hit lands to parry |
| **Q** | Throw knives (daggers, the trident, or blood orbs with the rapier as a vampire) |
| **X** | Throw the Throwing Shield |
| **G** | Weapon skill. Hold it for a longer, stronger version |
| **V** | Change the bow's lock-on |
| **1** / **2** | Swap between the two weapons you carry |
| **I** | Inventory |
| **Tab** | Camp |
| **O** | Sound on or off |
| **Enter** | Skip a journey or a scene |

The title screen has a full **How to play** page, and the button under the game opens the same text.

## How a run works

- You start with the sword. Forges turn iron (dropped by knights) and wood (dropped by goblins) into the other weapons, and can enhance a weapon for the rest of the run.
- After each island you pick one of three boons and choose where to go next.
- While foes remain on an island, the camp only lets you spend skill points. Clear the island to change weapons, armor, perks, relics or race.
- Mini bosses and Count Carmine read how you fight. Stay in the air too long and they answer with a move that reaches you there, so fight them from the floor.
- From island 4 on, an island may be flooded: you swim, and your air runs out.
- Every weapon has its own finishing move for a beaten boss.

## Difficulty

You choose a difficulty each time you start a run: **Easy**, **Normal**, **Hard** or **God**. Count Carmine drops his rapier only when you beat him on Hard or God.

## Saves

The game keeps four separate saves, and each can have a password. It saves by itself every minute and at every island. The camp's **Save** tab also has save codes, so you can carry a save to another device by hand. A password is a simple lock, not real security, and a forgotten password cannot be recovered.

## Contributors

YuYu9372, peterhao2003 and Claude, shown under the game. Want to help build it? See `CONTRIBUTING.md`.

## License

MIT License. See `LICENSE`.
