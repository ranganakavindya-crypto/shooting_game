# Black Pine

A realistic soldier action game that runs in the browser, made for phones and computers.

![Black Pine](screenshot.jpg)

Parachute into a pine forest, lead your squad and finish one mission after another.

**Content note:** guns and a little blood. Not for young children.

## Controls

| Action | Phone | Computer |
| --- | --- | --- |
| Walk | Left thumb | W A S D |
| Run | Push the stick far up | Shift |
| Look | Right thumb | Mouse |
| Shoot | Automatic, or hold Fire | Left mouse button |
| Aim | Aim button | Right mouse button |
| Do things (open, free, plant, revive, drive) | Yellow button | F |
| Dodge roll | Runner button | Space |
| Grenade | Grenade button | G |
| Medkit | Plus button | H |
| Build | Hammer button | B, then 1 2 3 |
| Reload | Reload button | R |
| Change gun | Swap button | 1 to 4, or wheel |
| Third or first person | Eye button | V |

## Made for phones

- **Move and resize every button** in Settings, or switch the whole layout for left-handed play.
- **Full screen and sideways** by itself when you press Start, where the phone allows it.
- **Three graphics levels.** Auto picks one and lowers it if the phone struggles. Save battery limits the game to 30 pictures a second.
- **Installs like an app and works offline** once it is online on GitHub Pages. On Android, use "Install on this phone" in the menu. On iPhone, open it in Safari and choose Share, then Add to Home Screen.
- **Short lessons** the first time you play.

## What you can do

- **Eight missions:** steal plans, free a prisoner, hold the base, catch a supply drop, take the village, blow up targets, stop the commander and bring back the power.
- **Squad:** a teammate follows you, and freed prisoners join. Revive them when they fall.
- **Loot** boxes for scrap, medkits and grenades.
- **Build** sandbags, mines and auto guns.
- **Drive** a buggy around the map.
- **Five kinds of enemy:** riflemen, raiders, snipers, heavies and a commander.
- **Day, sunset, rain, mist and night.**
- **Locker:** 6 soldiers, 8 uniforms, 9 hats, 6 guns and 9 gun skins to unlock with coins.
- **Easy, Normal and Hard.**

## Run it

Open `index.html` in a browser. There is nothing to install or build.

To put it online with GitHub Pages: **Settings > Pages > Deploy from a branch > main > / (root) > Save**.

## Change it

- `kit.js` has the lists of guns, skins, soldiers, uniforms and hats, with their prices.
- `game.js` has the enemies, things to build and upgrades at the top. The missions are in the list called `MISSIONS`.

All textures, models and sounds are made by the code. `models.js` holds ready-made copies of the soldiers so phones start faster.
After changing the game, raise the number in the first line of code in `sw.js` so installed copies update.
Fonts: Saira Stencil One and Sofia Sans Condensed (SIL Open Font License, see `fonts/OFL.txt`). Progress is saved in the player's own browser.
3D graphics use [three.js](https://threejs.org) r160 (MIT licence), included as `three.min.js`.
