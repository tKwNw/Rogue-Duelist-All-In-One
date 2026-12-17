# Rogue Duelist All-in-One

> [!WARNING]
> **All-in-One includes Universal CPU Overhaul and enables it by default. Do not load both mods together.** If you use All-in-One, disable the standalone CPU mod in Mods and restart the game.

A modular collection for Yu-Gi-Oh! Rogue Duelist. Includes five eras, Shadow Relics, Adaptive Shop and optional CPU improvements.

[Download v2.1.2](https://github.com/tKwNw/Rogue-Duelist-All-In-One/releases/download/v2.1.2/Rogue_Duelist_All_In_One_2.1.2.zip) · [Release notes](https://github.com/tKwNw/Rogue-Duelist-All-In-One/releases/tag/v2.1.2) · [VirusTotal ZIP report](https://www.virustotal.com/gui/file/d0cc376a1a8decfef10f33b18e1e18db2252f0e864e36b3c6e2b5908e44ff09f/detection) · [Changelog](#changelog)

Tested with Rogue Duelist 0.2.64. VirusTotal limits inspection of files inside this large archive.

<details>
<summary>SHA-256 for Rogue_Duelist_All_In_One_2.1.2.zip</summary>

`d0cc376a1a8decfef10f33b18e1e18db2252f0e864e36b3c6e2b5908e44ff09f`

</details>

## Which mod should I use?

| Mod | When to use it | VirusTotal |
| --- | --- | --- |
| [All-in-One](https://github.com/tKwNw/Rogue-Duelist-All-In-One) | Add eras, campaign content, relics, shop settings and optional CPU improvements. | [v2.1.2](https://www.virustotal.com/gui/file/d0cc376a1a8decfef10f33b18e1e18db2252f0e864e36b3c6e2b5908e44ff09f/detection) |
| [Universal CPU Overhaul](https://github.com/tKwNw/Rogue-Duelist-CPU-Overhaul) | Improve opponent decisions when playing without All-in-One. | [v1.1.14](https://www.virustotal.com/gui/file/e5d09cc61f18a9ebccb4d2600b59251c349b3889ecf3ba2f062a6fc1e85f5a7f/detection) |
| [Automatic Card Compatibility](https://github.com/tKwNw/Rogue-Duelist-Card-Compatibility) | Resolve overlapping cards when running multiple supported mods. | [v2.2.3](https://www.virustotal.com/gui/file/6c76fea06863137a05296b82eca435771088e01af2beeb6a8a2c10e7ef55b439/detection) |

## How it works

Choose which eras to add between runs. GX, 5D’s, ZEXAL, ARC-V and VRAINS bring cards, themed opponents, packs, relics and achievements. With every module active the package includes 8,186 card entries, 911 relics and 507 packs.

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

If you installed an older ZIP without GitHub updates, install the current release once using the steps above. In **Mods**, turn on **Update automatically** to opt in. The game may ask you to trust changed code again. Restart after updating.

For Tag Duels, both players should use the same game version, mod versions, load order and options.

## Changelog

Release history from the bundled mod manifests, newest first within each mod.

### All-in-One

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

#### 1.1.8 · 2026-12-14

- CPU Overhaul VI improves finishing plays, defensive reactions, summoning, revival, effect targeting and battle positions. Includes the Neos fixes.
- Added gray token frames using summoner artwork. Removed Black-Market Receipt.
- Updated startup checks for game 0.2.62. Install Card Compatibility Helper 1.0.0 for card overlaps in either load order. Choose Start modded again after a compatibility restart.

#### 1.1.7 · 2026-12-14

- CPU Overhaul V improves battle positioning, effect-based attacks and recognition of lethal counterdamage.
- Yubel can stay in Attack Position or use Limit Reverse to evolve. Supported Superheavy Samurai can use DEF when attacking.

#### 1.1.6 · 2026-12-14

- CPU Overhaul IV improves defensive responses, Timelord decisions, Fusion materials and recovery after repeated passes.
- Saved runs keep duelist identities across compatible pack changes. Added checks for unavailable content and recovery for stalled results screens.
- Added D - Time to Aster Phoenix's Destiny Calling booster as a common.
- Restored printed Link arrows on Dark Templar, Fire Phoenix and The Arrival Cyberse @Ignister.

#### 1.1.5 · 2026-12-14

- Install directly through the mod manager on PC and mobile. Each relic icon is stored separately.
- CPU Overhaul III improves combo planning, summon order, searches, discards and graveyard recovery for modded opponents.
- Revised opponent decks and summon support. Vanilla CPU upgrades are available separately.
- Excluded Alsei, the Sylvan High Protector due to compatibility issues.

#### 1.1.3 · 2026-12-13

- Added unique cropped card artwork for 42 relics.

#### 1.1.2 · 2026-12-13

- The CPU considers visible battle protection, reflected damage, retaliation and forced attacks.
- Improved removal choices against protected monsters and face-up lockdown cards. Uses public information and the CPU’s own cards. No bonus resources.

#### 1.1.1 · 2026-12-13

- Vehicroid Tow Hitch can recover a roid during Main Phase 2 immediately after equipping. Each effect has its own once-per-turn limit.
- Hostile Takeover now calls its resource Credit. Costs and effects are unchanged.

#### 1.1.0 · 2026-12-13

- 28 new deck-exclusive starter relics across five eras. Updated opening decks, card pools and character relics.
- Updated character boosters and signatures. Signature lists have at most five cards.
- Embedded portraits and pack covers, removed the artwork test counter and reduced Black-Market Receipt’s weight by 70%.
- Shark Feeding Channel can detach a material to revive the defeated monster on its owner’s field and let the attacking WATER Xyz attack again.
- Adds Ritual Enjoyer, Sacrifice Me, Bloody Revival and The Fool’s Plan, which fuse into Lesser Key of Solomon. Ritual rewards follow your own turns.
- Adds Assembly Required, Tuning Fork, Overlay Kit and Link Kit. Fuse all four into Mass Production for triple sets from qualifying single-card purchases.

#### 1.0.25 · 2026-12-13

- Jaden/Yubel’s Contact with Neos deck now starts with Miracle Contact instead of Ancient Rules. The same swap applies to the opening booster, personal shop booster and early card offers.

#### 1.0.24 · 2026-12-13

- Tap a highlighted relic to activate it. Review its effect before accepting or declining.
- When one card has several Special Summon options, choose a method and review recognized relic effects before confirming.
- CPU duelists check for Malefic field support and avoid known summons that would immediately destroy the monster without benefit.
- Victory rewards and rerolls can include cards from the defeated custom duelist’s Main and Extra Decks.
- Rooftop Casting Call recognizes named Elemental HERO Effect Monsters used as Fusion Materials for Wildedge.
- Yusei’s new Stardust Ascension secondary deck includes Starlight Echo and a dedicated nine-card booster in the opening draft and shop.
- Feeding Frenzy replaces Honor Salvage Buoy. Shark and Nash can draft two matching Fish pairs. Nash also gets revised signature cards and Silent Honor booster weights.

#### 1.0.23 · 2026-12-13

- Includes all three relic reviews. The latest pass updates 132 effects, rules and descriptions. The 39 menu-only fixes in standalone Relic Expansion already worked here.
- More relics work across deck types. Several effects now let you choose when to take a cost or activate a bonus.
- Relics no longer store cards underneath them. Relic IDs, artwork, fusion recipes and starting assignments are preserved.
- PC and Android use one ZIP. Select Start modded, let setup finish, then select Start modded again after the automatic reload.

#### 1.0.22 · 2026-12-12

- Android now installs All-in-One from 19 grouped files. Setup runs once on the first modded start and reloads the game automatically.
- Card artwork loads on demand at its original quality.

#### 1.0.21 · 2026-12-12

- When a card offers multiple effects, relic actions now display the relic name and description in Choose effect.

#### 1.0.20 · 2026-12-12

- Emergency Escape Pod — Once per turn, if a Kozmo Machine monster you control is destroyed, you may Special Summon 1 banished Kozmo Psychic monster in Defense Position.
- Jaden Yuki gets Wrath of Neo Space and Zane gets Cyber Style.
- Contact with Neos starts with A HERO'S Call, placing Necroshade in your Graveyard each duel.
- Jaden/Yubel gets Kozmo Orbit, Emergency Escape Pod, two themed draft packs and a dedicated 20-card shop booster.
- Quinton keeps Solar Wind and uses Dyson Sphere Orbit as his alternate in every installation.

#### 1.0.18 · 2026-12-12

- Primary, standalone alternate and partner alternate builds have distinct signature cards, names, themes and starting relics per character. Start a new run to use the revised decks.
- Personal boosters give priority cards from both available decks 10% to 30% more relative weight within their rarity. Each purchase still gives seven commons and two rares.
- Shops 1–3 have a 10%, 15% or 20% chance to favor one regular single. This halves in shops 4–6 and stops after that. Keep two different Main Deck signatures selected to qualify. Rerolls give no extra chance.

#### 1.0.17 · 2026-12-12

- Each of the 74 playable duelists has a personal shop booster with a unique cover and 30 cards.
- Each pack costs 35 coins before discounts and gives seven commons and two rares. The pool supports both available starting decks.
- Existing retail boosters and opening drafts remain available.
- Beyond Neo Space includes Yubel, Neos Wiseman, Miracle Fusion and the Wildedge Fusion materials.

#### 1.0.16 · 2026-12-12

- Updated the guaranteed shop booster for 25 duelists to better support their signature cards.
- Jaden, Jaden/Yubel and Supreme King receive Jaden Yuki packs 1, 2 and 3 respectively.
- Added Yubel, Neos Wiseman and Miracle Fusion to Jaden Yuki 2 and all three Jaden/Yubel opening pools.

#### 1.0.15 · 2026-12-12

- Each relic now has its own square illustration. Shared relics use the same picture across packs.
- Replaced repeated pictures and matched icons to the featured card, archetype or effect. Relic effects, progression and starting decks are unchanged.

#### 1.0.14 · 2026-12-12

- Each primary and alternate deck now guarantees three to five distinct signature cards across the Main and Extra Decks. Each card appears once in that set.
- Reworked combinations that needed more cards or duplicate copies. Adjusted loadout names and alternate previews to match the new signature cards.
- Updated starting relics to work with the revised signature cards.
- These changes apply to new runs. Opening draws, booster contents and unlock requirements are unchanged.

#### 1.0.12 · 2026-12-12

- Ojama Brothers now lists Ojama King, Polymerization, Ojama Green, Ojama Yellow and Ojama Black first in the guaranteed draft cards. Shining Angel and Masked Dragon remain included.

#### 1.0.11 · 2026-12-12

- New runs now include more of the materials and summoning cards needed for signature plays. Original guaranteed cards and opening boosters are unchanged.

#### 1.0.10 · 2026-12-12

- Jaden Yuki's Mask Change Relay now guarantees Mask Change in place of Polymerization when starting a new run.

#### 1.0.9 · 2026-12-12

- Added Total ATK 1.2.0. Hold middle mouse to preview both sides. Double middle-click or tap TURN between the LP bars to toggle the display for the duel.
- CURRENT counts attacks remaining, including active extra attacks from cards and relics. The standalone Total ATK mod is optional and can be disabled.

#### 1.0.8 · 2026-12-12

- Resized card and deck images to 288 × 420, fitted booster covers within 300 × 600 and rebuilt small relic icons at 500 × 500.
- Added the missing Challenge Level 6 sleeve artwork for all 74 duelists. Existing unlock requirements are unchanged.
- Added custom duelists and their tier decks to Free Duel. The separate Free Duel Roster test mod is no longer needed.
- Keeps the base game’s duelist order. Each era’s duelists stay in unlock order, even after you unlock them.
- Enabled shared Extra Monster Zones, Link placement and Pendulum scales for Tag runs, the Tag finale and Free Duel Tag. Both partners need matching mods and settings.

#### 1.0.4 · 2026-12-12

- Uses the game’s built-in copies of 7,950 identical card scripts and compresses duelist portraits at their original resolution.

#### 1.0.3 · 2026-12-12

- Used stronger WebP compression to reduce the download size while keeping the original pixel dimensions of card, relic and booster pack artwork. Identical booster covers now share one image.

#### 1.0.2 · 2026-12-12

- Lowered the base shop prices of 121 boosters with fewer than nine cards. Card pools and draw counts are unchanged.
- Restored 27 victory rewards and 9 shop effects from Relic Expansion.
- Crimson Overdrive now applies its damage protection to the follow-up attack.
- Lab Partners now offers its Attribute exchange during Fusion Material selection.
- Ice Rink can select either field. Detachment Ledger limits its bonus to Xyz Material checks. Photon Afterglow checks for a return from temporary banishment.
- Dress Rehearsal now triggers on a Pendulum Summon. Frightfur Cutting Table checks for a legal Fiend Fusion before the exchange.
- Trapwire now supports Altergeist Link Monsters and Extra Monster Zones.

#### 1.0.1 · 2026-12-12

- Sartorius Kumar now starts with Bent Fortune Token instead of Weighted Coins in Turn of a Card.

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

#### 1.1.8 · 2026-12-14

- CPU Overhaul IV improves defensive responses, Timelord decisions, Fusion materials and recovery after repeated passes.
- Works with vanilla and third-party opponents. Disable Optional Vanilla CPU or Universal CPU 1.1.6 first. Update Universal 1.1.7 in place.

#### 1.1.7 · 2026-12-14

- New package ID. Disable or remove Optional Vanilla CPU 1.1.5 or Universal CPU 1.1.6 before enabling this version.
- Extends the optional vanilla CPU to custom opponents.
- Supports reservations for mod authors, respects cpu.json instructions, and skips built-in era AI.

#### 1.1.5 · 2026-12-14

- Optional CPU Overhaul III for vanilla opponents. Works independently. No changes to decks or starting resources.

### Automatic Card Compatibility

#### 2.2.3 · 2026-12-17

- Install from the GitHub repository link once. You can then turn on automatic updates in Mods.

#### 2.2.2 · 2026-12-16

- Restore verified collection card data during automatic setup and explicit restoration. Restart before joining Tag rooms.

#### 2.2.1 · 2026-12-15

- Automatically verify and reverse older built-in duplicate suppression in supported collection profiles.
- Preserve base-game exclusions and selected eras. Stop if backups or installed files fail validation.

#### 2.2.0 · 2026-12-15

- Creates separate compatibility copies without rewriting original package files.
- Other mods can override individual fields, images and trusted Lua scripts on shared collection cards.
- Use Restore original configuration before disabling or removing the helper.
