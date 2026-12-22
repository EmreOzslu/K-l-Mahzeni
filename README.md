<p align="right"><strong>English</strong> &nbsp;·&nbsp; <a href="README.tr.md">Türkçe</a></p>

<p align="center"><a href="https://ashbelow-beta.shy-hat-b0af.workers.dev/signin.html"><img src="og-beta1.jpg" width="100%" alt="Ashbelow · Beta 1. Closed beta cover."></a></p>

<p align="center"><strong>Season I &nbsp; / &nbsp; Ashfall</strong><br>
<em>A dark fantasy action RPG by Emre Can Özuslu</em></p>

<p align="center"><a href="https://ashbelow-beta.shy-hat-b0af.workers.dev/signin.html"><img src="docs/readme/play-en.svg" width="230" height="48" alt="Play in browser"></a></p>

<p align="center"><a href="https://github.com/EmreOzslu/K-l-Mahzeni/releases/tag/apk-latest">Android APK</a> &nbsp;·&nbsp; <a href="editor/README.md">Asset Workshop</a> &nbsp;·&nbsp; <a href="docs/ash-studio/README.md">Ash Studio</a> &nbsp;·&nbsp; <a href="docs/oto/CHANGELOG.md">Patch notes</a> &nbsp;·&nbsp; <a href="docs/wiki/">World wiki</a></p>

<p align="center"><img src="docs/readme/ozet-en.png" width="100%" alt="250 floors across 50 realms · 8 classes and 48 ascension paths · parties of four and the Ash Arena · browser and Android, with touch, keyboard and gamepad."></p>

## Current web release

- **[Play in browser](https://ashbelow-beta.shy-hat-b0af.workers.dev/signin.html)**: Ashbelow’s full closed beta. Use an approved Google account; progress syncs to the Brorest server. No invite code is needed.
- **[Owner preview](https://kul-mahzeni-kapali-beta.emreco.chatgpt.site/)**: separate, private preview for the owner.
- **[Public demo](https://kul-mahzeni.shy-hat-b0af.workers.dev/)**: the first two dungeons are open without an account. Finish the second dungeon to request access by email in the game.
- **[Ashbelow equipment catalogue](https://kul-mahzeni.shy-hat-b0af.workers.dev/assets/ashcatalog/)**: browse all 1,200 class-slot designs with model-derived icons, rarity and existing drop rules.
- **[Approval dashboard](https://ashbelow-beta.shy-hat-b0af.workers.dev/yonetim)**: the owner manages tester access and can revoke it without deleting saves.
- **[Release report and agent handoff](docs/WEB_RELEASE.md)**: deployment, permissions, tests and known limits. The old GitHub Pages site is retired. The workshop and wiki have separate documentation; the Android package is linked above.

## Ash Studio

[Studio index](docs/ash-studio/README.md) · [Asset and decision catalog](docs/ash-studio/registry.json) · [Agent integration](tools/ash-integration/README.md)

Game runtime, studio tools and releases stay separate. Start with the index, and use the existing file claims for parallel work.

## AshEngine

[3D workshop](editor/README.md) · [Prompt workbench](tools/ash-brief/README.md) · [Developer guide](docs/AGENT_QUICK.md)

The workshop edits animations and assets. The workbench turns long requests into short task briefs; it does not modify the game.

AshEngine brings the 3D animation studio and ten workshops together. To open it, run this command from the repository root, then [open the local editor](http://127.0.0.1:8080/editor/ashengine.html).

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

## The iron cage

In the square of Ash Fortress, an iron cage hangs over the well. Step inside alone or bring a party of up to four. Below you are 250 floors, a new realm every five, and a decision after each haul: take the loot home or risk one more descent.

<p align="center"><img src="docs/readme/kasaba.jpg" width="100%" alt="Gameplay view of the cage lift in the centre of Ash Fortress."><br><sub>Ash Fortress &nbsp; / &nbsp; The lift in the square · Earlier beta build</sub></p>

## Eight classes

<p align="center"><img src="docs/readme/siniflar-en.jpg" width="100%" alt="The eight classes: Ash Knight (Rage), Storm Witch (Mana), Shadow Hunter (Focus), Blood Priest (Spirit), Iron Arbalist (Powder), Ash Lancer (Focus), Chain Warden (Tension) and Mirror Dancer (Rhythm). The Ash Knight and the Storm Witch are marked as open in the web preview."></p>

The **Chain Warden** pulls enemies into reach. The **Mirror Dancer** leaves a reflection where she stood. Choose from eight classes and 48 ascension paths: a path at level 50 and a divinity at level 100, each with a rule of its own that changes how the class plays. Each class has 20 equipment looks, from the first pieces you find to the rare gear you bring back.

In the web preview, the **Ash Knight** and the **Storm Witch** are open, and the other six classes are marked *coming soon* there.

## The descent

<p align="center"><img src="docs/readme/inis-en.png" width="100%" alt="Diagram of one realm: from the cage lift in Ash Fortress through floors one to five, with a safe room and a turning point, and a depth streak meter rising from ×1.00 to ×1.60."></p>

Every realm of five floors has a rhythm. One floor holds a **turning point**: a Realm Warden with two guards and a chest behind them. Another holds a **safe room**, where health and mana return while no enemy is near. Both are chosen from the floor number, so everyone in a party meets the same realm.

Going deeper without a trip home builds a **depth streak** that adds 8% loot quantity for each floor, up to 60%. Take a **contract** before you descend to raise the stakes further. In **One Life** mode, a fallen character becomes a ghost.

## Combat

<p align="center"><img src="docs/readme/dovus-en.png" width="100%" alt="Four combat notes: perfect dodge, break, element-coloured warnings and impact."></p>

- Time a **perfect dodge** for a slowed moment and a guaranteed critical counter.
- Watch for a weak point and **break** an elite enemy’s guard before the next break gets harder.
- **Read the warning**: ground markers carry their element’s colour, and dangerous swings glow just before they land.
- Share a room code to form a party, or meet another player in the arena.

## Gear and loot

<p align="center"><img src="docs/readme/iscilik-en.png" width="100%" alt="Chart of the six craftsmanship tiers at item levels 10, 25, 40, 60, 80 and 100, giving +1, +6, +16, +36, +64 and +100."></p>

<p align="center"><img src="docs/readme/ganimet-en.png" width="100%" alt="The seven rarities from Normal to Divine. Legendary follows a two-hour and Unique a ten-hour clock of active play."></p>

Equipment grows in **craftsmanship** as its item level rises, and the rarest colours arrive at a steady pace rather than by luck alone. Standard bosses now aim at set chances for Rare, Legendary and Unique items instead of showering them.

## Recent work

<p align="center"><img src="docs/readme/mahzen-oncesonra-en.jpg" width="100%" alt="The same dungeon room before and after the December 2026 update to walls, fog, contact shadows and mobile combat markers."></p>

| Area | What changed in December 2026 |
| --- | --- |
| **Web preview** | The Ash Knight and the Storm Witch are open in the browser. |
| **Ash Knight** | Walking, running, turns and stops adapted from motion capture; reworked Shield Charge, Ash Charge and Battle Cry; a cloak that settles over the armour. |
| **Combat** | Impact sparks where the blow lands, directional recoil, element-coloured warnings and a glow before dangerous swings. |
| **Interface** | A health orb with a low-health warning, a slim experience bar, and manual equipping by default on phones. |
| **Equipment** | Six craftsmanship tiers by item level, with ornaments that grow on the two web classes. |
| **Loot** | Set boss loot targets and active-play clocks for Legendary and Unique drops. |
| **Dungeon** | Turning points and safe rooms in every realm, the depth streak, and new walls, fog and contact shadows. |
| **Performance** | Phones start on the Ultra clarity preset. On 90 Hz and faster screens, Auto frame rate tries the screen’s own rate and returns to 60 before it lowers image quality. |

Many of these changes are new and still being tuned. The [patch notes](docs/oto/CHANGELOG.md) list each released build.

## The world of Ostrel

The **[Ashbelow wiki](docs/wiki/)** is a player's guide to the story and the world, written in Turkish. It has a clickable map of the West Coast and Ash Keep, a cross-section of the well with all 50 realms, the five chapter bosses, the eight classes, the factions and the main characters. Story secrets stay hidden until you choose to reveal them, so you can read it before you play.

## Start playing

**[Open the web game](https://kul-mahzeni-kapali-beta.emreco.chatgpt.site/)** on desktop or turn your phone or tablet to landscape. On iPhone or iPad, open Safari and choose **Share → Add to Home Screen** for a shortcut. For Android, the [APK release](https://github.com/EmreOzslu/K-l-Mahzeni/releases/tag/apk-latest) includes the installer, `KulMahzeni.apk`. The APK and web builds can update at different times.

**Keyboard** &nbsp; `WASD` move · `Shift` dodge · `Space` and `1–4` skills · `Q` / `E` potions. Touch and gamepad controls are also available. Use the in-game language switch to change the game’s language.

<details>
<summary><strong>Development</strong> · Source, tools and roadmap</summary>

Ashbelow runs on vanilla JavaScript and three.js r147. Edit the [source](src/README.md), then regenerate the web entry point with the [build tool](tools/build.py).

The [Asset Workshop](editor/README.md) runs in the browser. It holds a 3D pose studio for the eight heroes, a library of 900 motion-capture previews and a reference board for animation feedback.

[Repository map](docs/README.md) · [Developer guide](docs/AGENT_QUICK.md) · [Roadmap](docs/plan/README.md) · [Design system](docs/tasarim/README.md) · [Report an issue](https://github.com/EmreOzslu/K-l-Mahzeni/issues)

</details>

<p align="center"><img src="docs/readme/ayirici.svg" width="100%" alt=""></p>

### Credits and rights

Emre Can Özuslu created Ashbelow with AI assistance on parts of the code, artwork, sound effects and voice-over. The [asset credits](assets/CREDITS.md) list documented sources and terms for third-party material. Some character and workshop motion is adapted from the [ACCAD Open Motion Project](https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data) at The Ohio State University under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

<sub>© 2025–2026 Emre Can Özuslu. All rights reserved. Public access does not grant an open-source license. See the [project license](LICENSE) and the [three.js MIT notice](vendor/three-r147/LICENSE). Third-party materials retain their own terms. No affiliation or endorsement is implied.</sub>
