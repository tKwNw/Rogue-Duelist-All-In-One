# Rogue Duelist All-in-One

> [!WARNING]
> **All-in-One includes Universal CPU Overhaul and enables it by default. Do not load both mods together.** If you use All-in-One, disable the standalone CPU mod in Mods and restart the game.

A modular collection for Yu-Gi-Oh! Rogue Duelist. Includes five eras, Shadow Relics, Adaptive Shop and optional CPU improvements.

[Download v2.1.4](https://github.com/tKwNw/Rogue-Duelist-All-In-One/releases/download/v2.1.4/Rogue_Duelist_All_In_One_2.1.4.zip) · [Release notes](https://github.com/tKwNw/Rogue-Duelist-All-In-One/releases/tag/v2.1.4) · [VirusTotal ZIP report](https://www.virustotal.com/gui/file/8715fce02a1c71d53dcee4bc0a4b21d521b935f7805354b65706c17e2aaf54c2/detection) · [Changelog](#changelog)

Tested with Rogue Duelist 0.2.64. VirusTotal limits inspection of files inside this large archive.

<details>
<summary>SHA-256 for Rogue_Duelist_All_In_One_2.1.4.zip</summary>

`8715fce02a1c71d53dcee4bc0a4b21d521b935f7805354b65706c17e2aaf54c2`

</details>

## Which mod should I use?

| Mod | When to use it | VirusTotal |
| --- | --- | --- |
| [All-in-One](https://github.com/tKwNw/Rogue-Duelist-All-In-One) | Add eras, campaign content, relics, shop settings and optional CPU improvements. | [v2.1.4](https://www.virustotal.com/gui/file/8715fce02a1c71d53dcee4bc0a4b21d521b935f7805354b65706c17e2aaf54c2/detection) |
| [Universal CPU Overhaul](https://github.com/tKwNw/Rogue-Duelist-CPU-Overhaul) | Improve opponent decisions when playing without All-in-One. | [v1.1.14](https://www.virustotal.com/gui/file/e5d09cc61f18a9ebccb4d2600b59251c349b3889ecf3ba2f062a6fc1e85f5a7f/detection) |
| [Automatic Card Compatibility](https://github.com/tKwNw/Rogue-Duelist-Card-Compatibility) | Resolve overlapping cards when running multiple supported mods. | [v2.2.3](https://www.virustotal.com/gui/file/6c76fea06863137a05296b82eca435771088e01af2beeb6a8a2c10e7ef55b439/detection) |

## How it works

Choose which eras to add between runs. GX, 5D’s, ZEXAL, ARC-V and VRAINS bring cards, themed opponents, packs, relics and achievements. With every module active the package includes 8,186 card entries, 916 relics and 507 packs.

| Setting | What changes |
| --- | --- |
| Adaptive Shop | Light, Balanced and Strong favor stock that fits your deck. Balanced is the default. Off restores the usual odds. |
| Difficulty | Normal uses standard rules. Hard gives opponents extra LP and gives bosses a relic. Expert doubles the LP bonuses, adds a relic to each opponent and uses Expert AI. |
| Relic Expansion | Adds more run effects, including Shadow Relics that pair a benefit with a penalty. |
| Extra Monster Zones | Enabled with ZEXAL, ARC-V or VRAINS. You can also enable them separately for other Link mods. |
| Total ATK Display | Shows combined attack power during duels. |
| Universal CPU Overhaul | Improves decisions for vanilla and compatible custom opponents. Use the built-in option and leave the standalone mod off. |

Use **Settings → Display → Language** for English, German, Spanish, French, Italian, Japanese or Korean. Translations are unofficial and AI-assisted. The same All-in-One ZIP works in the game and Mod Maker.

### Using the standalone mods

**Universal CPU Overhaul** works with vanilla and compatible custom duelists. It plans summons, keeps materials for follow-up plays and weighs removal, defense and deck-out risk. It leaves deck lists unchanged.

**Automatic Card Compatibility** goes first in the load order. It creates managed **[Auto]** copies for overlapping card mods while preserving the originals. Before removing it, turn on **Restore original configuration**, restart in modded mode and keep that setting on until the helper is disabled.

## Install from GitHub

1. Back up your saves between runs.
2. Open **Mods** and paste the repository address below.
3. Choose **Install from link**. Review the mod details and choose **Trust and install** if you trust the code.
4. Enable the mod and restart the game. Choose **Start modded** again.

```text
https://github.com/tKwNw/Rogue-Duelist-All-In-One
```

For manual installation, download the mod ZIP attached to a release and open it through **Mods → Install a mod…**. Leave it zipped. GitHub's source code archives do not contain the mod.

## Updates

If you installed an older ZIP without GitHub updates, install the current release once using the steps above. In **Mods**, turn on **Update automatically** to opt in. When updating from an earlier version, the game keeps your settings and clears code trust. In **Mods**, review the updated mod and choose **Trust** if you trust the new code. Restart in modded mode.

For Tag Duels, both players should use the same game version, mod versions, load order and options.

## Changelog

Release history from the bundled mod manifests, newest first within each mod.

### All-in-One

#### 2.1.4 · 2026-12-17

- potential Apple fix

#### 2.1.3 · 2026-12-17

##### Relic activations

- Use the gold relic button to see available activations. A count appears when several relics are ready. In portrait mode the button sits beside the relic strip.
- Review the relic’s name and effect before deciding. Mandatory prompts have a single continue action. Continuous bonuses stay active without interrupting the duel.
- Relic actions now use their own labels in prompts, chain displays and the duel log. A monster used by the game to carry a relic effect keeps its own playable responses. This includes Cyberse Gadget’s revival alongside Cynet Crossguard.

##### GX starting relics

Five new relics bring the full collection to **916**. Blair’s alternate deck starts with an existing relic.

| Duelist | Alternate deck | Starting relic |
| --- | --- | --- |
| Yubel | Fiend Offering | Eternal Devotion |
| Bastion Misawa | Cloud Chamber | Fog Castle |
| Tyranno Hassleberry | Tyranno Infiltration | Tyranno Stampede |
| Sartorius Kumar | Barrier Conquest | Bent Coin Fortune |
| Jim “Crocodile” Cook | Megarock Reserve | Block Dragon Mania |
| Blair Flannigan | Judgment at Dawn | Wulf’s Trail Marker |

##### Decks and draft pools

- Yubel’s Fiend Offering now features Phantom Skyblaster alongside Raviel, Lord of Phantasms, Evil HERO Infernal Prodigy and Sangan. Its draft pool grows from 25 to 28 distinct cards. The preview and draft priorities reflect the new lineup.
- Playmaker and Ai start with Transcode Talker in Decode Talker and Firewall Dragon in Cynet Ritual.
- Decode Talker gains seven rare draft options — Code Talker Inverted, Encode Talker, Excode Talker, Powercode Talker, Shootingcode Talker, Decode Talker Extended and Accesscode Talker. Cynet Ritual gains Firewall eXceed Dragon and Firewall Dragon Darkfluid.
- Corrected excess copies in four Bastion Misawa and Sherry LeBlanc opponent decks and 13 base-game opponent lists, including cards that share a name.

##### Display, languages and card choices

- Both relic panels show Shadow Relic benefits and penalties on separate lines. Revised relic names and effect wording across the collection, with updates for German, Spanish, French, Italian, Japanese and Korean.
- Added a fallback for 74 opponent portraits on Apple devices.
- Tapping your Extra Deck through the face-up Pendulum count opens the full pile. Your opponent’s face-down cards stay hidden.
- Salamangreat Coyote’s menu distinguishes Special Summoning a monster in Defense Position from adding a card to your hand. Its activation timing is unchanged.

#### 2.1.2 · 2026-12-17

- Install from the GitHub repository link once. You can then turn on automatic updates in Mods.

#### 2.1.1 · 2026-12-17

- Rebalanced 20 Shadow Relics, including The King's Tax and Ritualistic Fusion.
- Added Adaptive Shop with four settings. Balanced is the default.
- Adaptive Shop now offers matching singles and boosters more often. Relic rates are unchanged.
- Adjusted themed opponent decks and improved CPU combo planning across tiers.
- Adjusted card pools, packs and opponent decks across all five eras. Later support moves to crossovers. Anime cards and Sunvine Sowing stay available.

#### 2.1.0 · 2026-12-16

- Use the same ZIP in the game and Mod Maker.
- Updated nine Shadow Relics, opponent decks and starter and personal packs.
- The CPU plans combos, saves materials and uses optional effects more often.
- Added German, Italian, Japanese and Korean. Translations are unofficial and AI-assisted.

#### 2.0.6 · 2026-12-16

- French and Spanish are built in. Switch in Settings > Display > Language. Disable the standalone translation pack.
- Fixed Borrowed Engine material selection and the order of Extra Deck choices for seven relics.
- Improved shop material rewards across module combinations and made fallback rewards visible.

#### 2.0.5 · 2026-12-16

- Opening Act now swaps either scale during your Main Phase. Four-Dimension Playbill searches a Pendulum Monster and rewards a follow-up summon with a draw.
- Fixed the Damage Step prompt for Blackwing - Kalut the Moon Shadow.
- Ritual decks find Lesser Key of Solomon materials more often with Relic Expansion enabled.
- Added 18 illustrated token frames and kept token art available when other eras are disabled.
- Reduced artwork block sizes and added a retry for storage errors during module setup.

#### 2.0.4 · 2026-12-15

- Added optional Hard and Expert campaign difficulty. Normal remains the default.
- Added 65 deck-weighted opponent relics with separate boss pairing checks and improved CPU choices.
- Relay Baton now offers Power, Defense or Skip. Power grants up to 1,500 ATK while face-up.
- Fixed summoning card artwork spilling outside token frames in Defense Position and wide field slots.

#### 2.0.3 · 2026-12-15

- Start with an empty profile, then activate selected modules after restart. Group artwork to reduce storage overhead.
- Load portraits and pack covers from existing files. Show module changes in progress. Correct Simoon and Gale decisions.

#### 2.0.2 · 2026-12-15

- Mod Maker now keeps a single copy of each card picture on export.
- Edit all three starter decks in Mod Maker. Enabled eras determine which decks are available.
- Universal CPU Overhaul VII is included and enabled by default. Universal Card Compatibility stays separate.
- Adds starter relics, clearer relic choices, pack cover fixes and standard loading for six smaller boosters.

#### 2.0.0 · 2026-12-15

- Choose five eras, Relic Expansion, Total ATK Display and Extra Monster Zones in Options between runs.
- Choose and confirm a summon method when multiple methods are legal.
- Crow Hogan uses Blackwing support in place of Against the Wind in all 48 opponent decks.
- Regular collection relics share a base weight. Shop themes follow your current deck as it changes.

### Universal CPU Overhaul

#### 1.1.14 · 2026-12-17

- Install from the GitHub repository link once. You can then turn on automatic updates in Mods.

#### 1.1.13 · 2026-12-16

- Improved combo planning, material selection, optional effects, relic decisions and play against Maiden in Love. Uses cards already available in the duel.

#### 1.1.12 · 2026-12-15

- Prefer the Normal Summon option for Simoon and use an available Gale Special Summon before passing with Simoon.

#### 1.1.11 · 2026-12-15

- CPU Overhaul VII improves battle decisions, removal priorities and deck-out awareness.

#### 1.1.10 · 2026-12-14

- CPU Overhaul VI improves finishing plays, defensive reactions, summoning, revival, effect targeting and battle positions. Includes the Neos fixes.
- Optional for vanilla and compatible third-party opponents. Keeps custom CPU controllers and card hints.

#### 1.1.9 · 2026-12-14

- CPU Overhaul V improves battle positioning, effect-based attacks and recognition of lethal counterdamage.
- Yubel can stay in Attack Position or use Limit Reverse to evolve. Supported Superheavy Samurai can use DEF when attacking.
- Works with vanilla and third-party opponents. Disable Optional Vanilla CPU or Universal CPU 1.1.6 first. Update Universal 1.1.7 or 1.1.8 in place.

### Automatic Card Compatibility

#### 2.2.3 · 2026-12-17

- Install from the GitHub repository link once. You can then turn on automatic updates in Mods.
