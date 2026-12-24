# Exo-Manager – Game Guide and Documentation

**English** · [Deutsch](SPIELANLEITUNG.md) · [Français](SPIELANLEITUNG.fr.md) · [Español](SPIELANLEITUNG.es.md) · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · [Klingon](SPIELANLEITUNG.tlh.md) · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · [Suomi](SPIELANLEITUNG.fi.md) · [Polski](SPIELANLEITUNG.pl.md) · [Dansk](SPIELANLEITUNG.da.md) · [Nederlands](SPIELANLEITUNG.nl.md) · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · [Slovenščina](SPIELANLEITUNG.sl.md) · [Čeština](SPIELANLEITUNG.cs.md) · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · [Hrvatski](SPIELANLEITUNG.hr.md)

This guide describes how to play Exo-Manager, which rules apply and how the interface is organised.

![Title image: A night colony on Kepler-442 b](../images/titelbild.jpg)

## 1. Goal of the game

You lead a colony on an alien planet. Fighting hunger, water shortages, oxygen shortages, power shortages, diseases and wild animals, your settlement grows from round to round.

- **Campaign:** three missions that unlock one after another.
  - **Landing** (tutorial): target 60 inhabitants, a short introduction to terrain, deposits and connections.
  - **Breakout:** target 75 inhabitants, start with prepared buildings and a fence.
  - **Endurance:** target 90 inhabitants, a large colony under hard conditions.
- **Free play:** sandbox without a mission target. From 100 inhabitants the target counts as reached, but you can keep building.
- **Multiplayer:** 2–4 players on a shared planet. The number of rounds comes from the game mode (Fast 8, Standard 16, Hard 24); after that you play together: there is no single winner.

A mission is won as soon as the target population is reached. It is lost when no inhabitant is alive anymore.

## 2. Start screen

The start screen opens with a small "Welcome". Then choose your language with the language buttons (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). With Arabic and Hebrew the interface runs from right to left. If the browser reports no supported language, English is selected by default.

Then choose one of three options:

- **New single player:** opens the setup for a new colony. There you set your name and colony name, choose a planet and a game mode for free play, and start the campaign or free play. Without an account, sign-in or account creation appears first.
- **Continue single player:** opens your saved games with the autosave and up to 10 own save slots per account. The game saves automatically after almost every action. With "Save" you create your own slot. Without an account, sign-in appears first.
- **Multiplayer mode:** opens the multiplayer page. There you create a room or join with a room code. The host chooses the game mode when creating the room. On the published website, multiplayer runs without your own server; locally you need `node server.js`.

More information:

- **Accounts:** create an account or sign in with user name and code. The code is shown once and works as a password. Keep it safe. Accounts and saves exist only in the browser (localStorage). If you delete the browser data, they are gone. Multiplayer does not need an account.
- **Campaign:** list of missions with progress. A mission unlocks only after the previous one is won.
- **Game mode:** in free play and multiplayer you choose Fast, Standard or Hard, and in free play also Endless. The mode sets starting resources and consumption, and in multiplayer also the number of rounds; the campaign has fixed values.
- **Guide on the start page:** the "Read the game guide" button between the language choice and the three play options opens the guide in the selected language without starting a game.
- **Guide in the game:** the "Guide" button at the top of the header opens the game guide in the selected language without leaving the game. Close it with "Close", `Esc` or a click next to it.
- **Language:** the start screen shows 44 language buttons; with Arabic and Hebrew the interface runs from right to left. In the game you change the language at the top right. "Back" returns from any subwindow to the start screen.

## 3. The planets

Each planet has its own terrain, its own deposits and its own water source.

| Planet | Atmosphere | Water | Animals | Special features |
| --- | --- | --- | --- | --- |
| Kepler-442 b | thin, with oxygen | ice | yes | wind turbines work, fence needed, balanced deposits |
| Gaia-7 | breathable | ponds | yes | pond pumps on pond tiles, slightly richer deposits, fewer craters |
| Erebus-9 | dense, without oxygen | deep wells | no | deep well pumps, many craters, rich ore deposits, no fence needed |
| Nyx-4 | none | ice | no | wind turbines locked, power comes only from the base and solar arrays, rich silicon deposits, no fence needed |

Terrain types: **rock**, **regolith**, **sand**, **crater** and, on Gaia-7, **pond**. Craters are always locked. Deposits are **ore**, **silicon** and **ice** (only on ice planets). Each deposit can be built on only once; the number of deposits on the map is limited.

## 4. Controls

- **Mouse or finger:** in the build bar choose a category, then click a build card, then click a tile on the map. Clicking an existing building opens the building info.
- **Cancel:** `Esc` or another click on the same build card.
- **Hotkeys:** `1` to `6` select the build cards of the open category. `N` starts the next round.
- **Map by keyboard:** press `Tab` to focus the map, use the arrow keys to move the cursor, and `Enter` or `Space` to build on or select the tile. Press `M` or use the "Go to map" button to jump back to the map from anywhere.
- **Screen reader and focus:** `Tab` reaches all buttons, fields and the map; the first focus is "Skip to main content". Visible focus outlines show the current position. Progress bars, status messages and the field under the map cursor are labelled for screen readers. When the map receives focus and on every cursor move, the tile is read through a separate announcement. Planet and building categories can be changed with the arrow keys.
- **Mobile:** on narrow screens the build bar sits directly below the map; balance and sidebar follow below. Text and buttons are larger for better readability and touch control. In the tutorial (Landing mission), the tutorial assistant sits on narrow screens directly below the map, between the map and the build bar; on large screens it stays in the sidebar.
- Hotkeys work only during a running game and not while you type in an input field.
- **Map zoom and panning:** The map is 22 × 18 tiles; at 100 % you see 16 × 12 tiles and must move across the map. Use the mouse wheel, a two-finger gesture, or the `+` and `−` keys to zoom into and out of the map (up to 300 %). Drag the map with the left, right, or middle mouse button (or one finger) to move the view, also at 100 %. The transparent arrow buttons at the top, bottom, left and right edge move the map by one tile each. The buttons at the bottom right of the map show the zoom level and reset it to 100 % with one click (key `0`).

## 5. Sequence of a round

A round runs in a fixed order as soon as you press "Next round" or type `N`:

1. Buildings produce and consume raw materials, energy and water.
2. Food and oxygen are consumed; shortages lower satisfaction and health. Medicine is consumed only during infections.
3. Events can happen (animal attacks, infections, windfalls, incidents and pandemics).
4. Age and births: adults grow older and die of old age; children become adults after 3 rounds and then start families. Births continue even with full housing.
5. Maintenance: every building pays 1 metal every two rounds, staggered: half of the buildings pay this round, the other half next round. Without metal, the building wears and becomes a ruin at 0 %.
6. The round increases by one.

The **forecast** and the **balance** on the right show what will happen before the round. The hint line below the map explains errors and consequences.

## 6. Raw materials and displays

**Game modes (free play and multiplayer):** the mode scales the starting resources and the consumption per person. The number of rounds applies only in multiplayer; free play has no round limit. The campaign uses fixed values.

| Mode | Rounds (multiplayer) | Starting resources | Consumption per person |
| --- | --- | --- | --- |
| Fast | 8 | ×1.5 (270 O₂, 390 food, 360 water, 120 energy, 90 metal, 12 semiconductors) | ×1.0 |
| Standard | 16 | ×1.0 (180 O₂, 260 food, 240 water, 80 energy, 60 metal, 8 semiconductors) | ×0.6 |
| Hard | 24 | ×0.8 (144 O₂, 208 food, 192 water, 64 energy, 48 metal, 6 semiconductors) | ×0.6 |
| Endless (single player only) | – | ×1.0 (same as Standard) | ×0.6, +6 % per stage |

The starting resource factor also applies to medicine, ore, silicon and ice (Standard: 4 / 2 / 2 / 2). Consumption per person applies to food, water and oxygen and is rounded up; building upkeep and the consumption of habitats stay unchanged. The campaign uses ×1.0.

**Endless mode (free play in single player only):** there is no round limit. Every 8 completed rounds the stage rises, up to stage 11. Per stage, incidents, animal attacks, infections and pandemics become 12 % more likely, consumption per person rises by 6 %, animal attacks become stronger and from stage 3 incidents cost more than one inhabitant (at most 4). The threat panel shows the current stage and the forecast up to the next stage. Multiplayer keeps its fixed number of rounds.

- **O₂ (oxygen):** every inhabitant breathes 1 O₂ per round (times the mode factor), and every habitat needs an extra 1 O₂. If the stock falls to 0, an inhabitant dies.
- **Food:** adults eat 2, children 1 food per round (times the mode factor). A shortage lowers satisfaction and health.
- **Water:** adults need 2, children 1 water per round (times the mode factor). Water reaches only inhabitants in the base and in connected habitats. Each habitat needs 1 water, and greenhouses and clinics also consume water. If water is not enough, people are supplied first, then homes, then greenhouses and clinics.
- **Energy:** the base supplies 20 energy per round. During an energy shortage, facilities work at half power. After a comet impact, dust darkens the sky for 3 rounds: solar arrays then produce no power, and only wind turbines and habitats supply the colony (on planets without an atmosphere only the base and habitats do).
- **Medicine and health:** the clinic produces medicine and raises health. Medicine protects against infections.
- **Ore, silicon, ice:** extracted in mines and in the ice extractor and processed in the smelter, semiconductor plant and water plant.
- **Metal and semiconductors:** building material for almost all buildings and for repairs.
- **Wastewater and waste:** wastewater comes from people and homes, waste from people and running facilities. Too much wastewater raises the infection risk, too much waste lowers hygiene.

## 7. Buildings

Buildings are unlocked by playing: at the start only the Oxygen Habitat is free (plus connection tiles). The first build unlocks the next buildings; ruins stay unlocked. Oxygen Habitat → Habitat, Greenhouse, Safety Fence, Solar Array, Water Plant, Ice Extractor/Deep Well Pump/Pond Pump; Solar Array → Wind Turbine; Habitat → Ore Mine; Ore Mine → Silicon Quarry, Smelter; Silicon Quarry + Smelter → Semiconductor Plant; Habitat + Greenhouse → Clinic & Lab; Water Plant + Habitat → Wastewater Plant; Greenhouse + Water Plant → Recycling Station; Semiconductor Plant + Clinic & Lab → Research Lab.

**Research tree:** research labs produce research points (3 per round with power, 1 without). The points stay until you spend them in the "Research tree" card in the sidebar. There are four branches with two tiers each; tier 2 requires tier 1. Energy: solar arrays produce 25 % more energy; energy grid gives wind turbines and habitats 25 % more energy. Health: vaccine makes pandemics half as likely, 1 round shorter and costs 1 fewer death (at least 1); clinic network gives clinics 50 % more medicine and +1 health each. Yields: mining drills give ore mines, silicon quarries and ice extractors 25 % more; greenhouse techniques give greenhouses 25 % more food and recycling stations 50 % more metal. Building: insulation lowers the need for food, water and oxygen by 20 %; maintenance robots halve the wear from unpaid maintenance. The forecast shows the effect at once. In multiplayer the server checks every purchase.

All buildings need a connection to the base, except the base itself. Buildings directly next to the base or next to a connected building are connected automatically. For gaps you lay **connection tiles** (2 metal). A connection tile carries path, power cable and water pipe together. Buildings pass the connection on. Buildings are never demolished; at 0 % condition they are ruins and can be repaired.

Values apply per round. "Shortage" means energy shortage (half power).

| Building | Cost | Workers | Effect | Consumption | Terrain |
| --- | --- | --- | --- | --- | --- |
| Habitat | 6 metal, 1 semiconductor | 0 | +15 energy, +10 housing, +2 satisfaction | 1 O₂, 1 water | rock, regolith |
| Oxygen Habitat | 6 metal, 2 semiconductors | 2 | +40 O₂ (shortage: +20) | 6 energy | rock |
| Greenhouse | 5 metal, 1 semiconductor | 2 | +40 food, +3 O₂ (shortage: +20, +0) | 10 water, 6 energy | regolith, sand |
| Clinic & Lab | 8 metal, 2 semiconductors | 2 | +2 medicine, +3 health (shortage: +0) | 4 water, 4 energy | rock, regolith |
| Solar Array | 4 metal, 2 semiconductors | 1 | +25 energy | – | sand, regolith |
| Wind Turbine | 5 metal, 1 semiconductor | 1 | +20 energy (only with atmosphere) | – | rock, regolith |
| Ore Mine | 6 metal | 2 | +8 ore (shortage: +4) | 6 energy | rock, regolith with ore |
| Silicon Quarry | 6 metal | 2 | +3 silicon (shortage: +2) | 6 energy | sand, regolith with silicon |
| Ice Extractor | 5 metal | 2 | +4 ice (shortage: +2) | 6 energy | rock, regolith with ice |
| Smelter | 6 metal | 2 | up to 5 runs: 4 ore → 6 metal (shortage: 2 ore → 3 metal) | 6 energy | rock, regolith |
| Semiconductor Plant | 8 metal | 2 | up to 5 runs: 4 silicon → 1 semiconductor | 6 energy | rock, regolith |
| Water Plant | 6 metal, 1 semiconductor | 2 | up to 5 runs: +20 water per run (shortage: +10); ice: 2 ice per run; liquid planets: 1 run per pump | 6 energy | rock, regolith |
| Deep Well Pump | 5 metal | 2 | supplies 1 run of raw water for a Water Plant | 6 energy | rock, regolith, sand (Erebus-9) |
| Pond Pump | 5 metal | 2 | supplies 1 run of raw water for a Water Plant | 6 energy | pond tile only (Gaia-7) |
| Wastewater Plant | 8 metal, 1 semiconductor | 2 | cleans 120 wastewater → 80 water (shortage: 60 → 40) | 6 energy | rock |
| Recycling Station | 8 metal, 1 semiconductor | 2 | cleans 60 waste → 2 metal (shortage: 30 waste → 0 metal) | 6 energy | rock, regolith |
| Connection | 2 metal | 0 | path, cable and pipe on one tile | – | no crater, no pond |
| Safety Fence | 4 metal | 0 | closes the colony with fence tiles, buildings and field edge | – | free tile (no crater, no pond) or building (also on a pond) |

Maintenance: every operational building pays 1 metal every two rounds. Without metal, wear increases. Repair costs 1 metal per started 20 % of missing condition, at most 5 metal.

### Fence rules

- Fence tiles connect to neighbouring fence tiles and to buildings.
- A fence on a building and a building on a fence tile are allowed. Both count as a wall.
- A fence that ends at the field edge is closed there.
- The colony is safe when the base and all buildings lie inside a closed area and there is still free land outside. A single fence on a corner closes nothing.
- On planets without animals (Erebus-9, Nyx-4), no fence is needed.

## 8. Population and workers

- **Housing:** the base offers 50 places, each habitat +10. The display shows occupancy and hygiene. 80–100 % of the supplied capacity count as optimal and give satisfaction. Above that is overcrowding and lowers satisfaction, health and hygiene.
- **Water and housing:** an unconnected habitat does not count as supplied. The water demand of the inhabitants depends on the supplied people.
- **Children, age and births:** adults age by 1 every round and die of old age after 30 rounds (the starting population is spread evenly over this span). Births always continue – even without free housing; housing does not limit them. Before each round the forecast shows how many births to expect and how many adults die of old age. Children become adults after 3 rounds. Births pause only during shortages, with satisfaction below 50, health below 40 or during a pandemic.
- **Overcrowding:** births without new housing cause overcrowding. It costs satisfaction, health and hygiene; extreme overpopulation leads to health collapse. New habitats or a policy that lowers births help.
- **Balanced mortality:** the goal is a balance of births and deaths of old age. Family raises births; Gender Segregation and Birth Control lower them.
- **Workers:** every building needs workers (see table). If the adults are not enough for all jobs, all facilities work proportionally weaker (efficiency = adults ÷ jobs). The Quarantine policy lowers the output of all facilities to 45 %. The building info shows the actual yield and the percentage.
- **Waste and hygiene:** people and running facilities produce waste. The recycling station cleans it. Above 100 waste, hygiene falls; with very much waste, health falls too.

## 9. Politics

You choose one policy at any time. It applies immediately for the next round.

| Policy | Effect |
| --- | --- |
| Balanced | No advantages or disadvantages |
| Supply | +2 food, +2 water, +1 O₂ per round |
| Expansion | +25 % ore, silicon, ice, metal and semiconductors (rounded up) |
| Safety | +2 health, animal attacks 2 levels weaker, infections need 1 medicine less (at least 1) |
| Family | +50 % birth progress, +1 satisfaction per round |
| Gender Segregation | −50 % birth progress, −2 satisfaction per round (counterpart to Family) |
| Birth Control | −75 % birth progress, −3 satisfaction per round (political tool against overpopulation) |
| Quarantine | −55 % output (all facilities run at 45 % output), −4 satisfaction per round; slows pandemics and shortens outbreaks |

## 10. Events

On planets with animals, animals can attack. A closed fence keeps them out. Infections cost medicine and health; clinics and hygiene help. The missions have fixed events in certain rounds; the forecast shows what threatens in the current round.

Small stories can hit the colony at any time: a workplace accident, a dangerous game, a murderer, an exploding building or an oxygen leak. Some of them kill residents. The Safety policy lowers the risk of incidents, and the guards catch a murderer. A pandemic breaks out without a vaccine and lasts several rounds. Without isolation it kills residents every round. The Quarantine policy slows the spread, shortens the outbreak and cuts the deaths to a fraction – but all facilities then work at only 45 % output (−55 % productivity) and satisfaction drops by 4 per round. Births pause during a pandemic.

A comet impact darkens the sky for 3 rounds: solar arrays produce no power and only wind turbines and habitats still supply energy (on planets without an atmosphere only the base and habitats do). An earthquake damages many buildings at once; some become ruins and must be repaired. The Safety policy lowers the risk of both.

Good fortune events are the positive counterpart to incidents. There is at most one good fortune per round, and never in the same round as an incident, animal attack, infection or pandemic. A freighter from Earth brings food, water and sweets – satisfaction rises. A harvest blessing brings more food. A meteor shower yields metal and semiconductors. A wedding boom lifts satisfaction and birth progress. A spontaneous festival raises satisfaction and costs some food. A medical team from Earth brings medicine and improves health. The threat panel shows the chance in its own entry called good fortune; there is no good fortune in the tutorial.

## 11. Multiplayer

1. Open the published website <https://exo-manager.freebuff.site>. The multiplayer server is already included there. Locally, start it with `node server.js` and open the game via the server address (e.g. `http://localhost:3000`).
2. On the start screen under "Multiplayer", enter your name, choose planet, number of players (2–4) and game mode and press "Create room". You get a 5-character room code.
3. The other players join with the room code.
4. The host starts the game.

Rules in multiplayer:

- Everyone plays on the same planet. Each tile and each deposit can be used by only one player. Deposits have a shared stock and are mined by all players together.
- Each player has their own base and game state. You build in your own area; the server checks every action.
- **Trade:** offer raw materials or accept an offer. Fair trades give both sides +3 satisfaction; one-sided offers cost the sender 5 satisfaction. Up to 5 open offers per player are possible.
- **Requests and counter offers:** with "Offer to" you address an offer to everyone or to one player. An offer to you can be accepted or answered with "Counter offer" (resources swapped, recipient is the sender). Only the recipient can accept a targeted offer.
- **Shared research:** each active colony raises the goal by 3 semiconductors (at least 2). With "Contribute 1 semiconductor" you pay in. When the goal is reached, all contributors gain +4 satisfaction; then a new goal starts.
- **Rounds:** when you are done, press "Ready for the next round". The round starts as soon as everyone is ready. A player who sends no sign of life for more than 15 seconds (e.g. because the browser is closed) counts as ready and does not block the round. If all players are away, no round continues.
- The number of rounds comes from the game mode: Fast 8, Standard 16, Hard 24. After the last round, the colonies are judged together; there is no single winner.
- No account needed: multiplayer remembers your seat in the browser. After a reload (F5) you return automatically to the same room and your seat as long as the game is running.
- **Session link:** in the lobby and during the game, "Copy session link" copies a link that contains the room code and your personal access. Open it in the same or another browser (e.g. another tab or device) to continue as the same player. The access sits in the URL fragment after the `#` and is not sent to the server as part of the address; the game sends it only in the `Authorization` header or request body. Do not share the link with other players, or they will take over your seat.

- **Mods:** all players need the same mod files. If the data does not match, the server rejects creating or joining a room.

## 12. Saving and accounts

- The game saves automatically in the browser after every action.
- With "Save" you also create your own save (up to 10).
- "Export saves (JSON)" downloads a backup file with your saves, autosave and profile progress. "Import saves (JSON)" reads such a file again; existing saves stay, and the same state is not added twice.
- Accounts are bound locally to the browser: user name and 8-character code (format `XXXX-XXXX`). The code is treated as a password and shown only once.
- Multiplayer rooms and game states are stored on the server (locally in the `data/` folder, on the website in the D1 database); the browser only remembers your seat and session.
- You can install the game in the browser as an app (PWA) and then play single player without internet; multiplayer needs internet.

## 13. Tips for the start

1. First build a habitat for more housing and satisfaction.
2. Provide power (solar array or wind turbine) and a water source with a water plant.
3. Build a greenhouse for food and an oxygen habitat before stocks run low.
4. Connect buildings in a chain or place them directly next to each other.
5. Keep metal for maintenance and repairs.
6. On planets with animals, build a closed fence around the base and all buildings before the first animal attacks come.
7. Check the forecast and the hint line before every round.
8. Keep reserves for a pandemic: Quarantine slows the disease but costs a lot of production. The Safety policy lowers the risk of incidents.
9. On planets with an atmosphere, build wind turbines as a power reserve: during comet dust solar arrays are idle for 3 rounds. Keep metal for repairs after an earthquake.

## 14. Technical structure (for developers)

- `js/logic.js` contains rules and calculations and also runs in Node (for server and tests).
- `js/render.js` draws the map. Slow animations run via a timer instead of every frame.
- `js/main.js` connects interface, input, game state and multiplayer.
- `server.js` uses only Node built-ins (`http`, `fs`, `path`, `crypto`, `zlib`) and delivers security headers including Content Security Policy. It is intended for local play and tests.
- `worker.js` brings the same game and the same multiplayer API to Freebuff Sites (Cloudflare Worker). Rooms are stored there in the D1 database `DB`.
- Multiplayer endpoints: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. Messages for live updates run via Server-Sent Events (stream), the token goes in the `Authorization` header.
- Storage location of local multiplayer data: `data/multiplayer.json` (changeable via `EXO_DATA_DIR`).
- `scripts/build.js` bundles the scripts from `js/` into `js/app.bundle.js` without dependencies and removes comments, indentation and blank lines; strings, template strings, regular expressions and line breaks stay unchanged. The language packs in `js/lang/` are not bundled; they are loaded one at a time at start and when the language changes. Run `node scripts/build.js` after every change to scripts or texts.
- The in-game guide and the start screen button "Read the game guide" (between the language choice and the play options) load the Markdown files from `docs/` (on the website under `/docs/`); a small renderer in `js/main.js` turns them into safe HTML.
- **Mods (data only, no code):** JSON files in `mods/` change values of existing buildings, change existing planets and add new planets and event cards; examples are included. `node scripts/build.js` writes the files as data to `js/mods-data.js` (for browser and worker), `server.js` reads `mods/*.json` directly (path changeable with `EXO_MODS_DIR`). Invalid files are rejected with file name and message and shown on the start screen; the game keeps running. In multiplayer the server compares the signature of the mod data. Texts from mods are not translated; allowed fields and limits are listed in `README.md`.
- Versioning: `VERSION`, `CHANGELOG.md` and Git tags `vMAJOR.MINOR.PATCH` (see README).

## 15. License

Exo-Manager – Copyright © 2026 Digiseb. Free software under the GNU General Public License, version 3 (`GPL-3.0-only`). See [`LICENSE`](../LICENSE).
