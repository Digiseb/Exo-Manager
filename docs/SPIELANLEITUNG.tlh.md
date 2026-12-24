# Exo-Manager – Game Guide (tlhIngan Hol)

[English](SPIELANLEITUNG.en.md) · [Deutsch](SPIELANLEITUNG.md) · [Français](SPIELANLEITUNG.fr.md) · [Español](SPIELANLEITUNG.es.md) · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · **Klingon** · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · [Suomi](SPIELANLEITUNG.fi.md) · [Polski](SPIELANLEITUNG.pl.md) · [Dansk](SPIELANLEITUNG.da.md) · [Nederlands](SPIELANLEITUNG.nl.md) · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · [Slovenščina](SPIELANLEITUNG.sl.md) · [Čeština](SPIELANLEITUNG.cs.md) · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · [Hrvatski](SPIELANLEITUNG.hr.md)

Guidevam jatlh chay' Exo-Manager DagameS, nuq rules lo', 'ej chay' interface ghuHlu'.

![Title image: A night colony on Kepler-442 b](../images/titelbild.jpg)

## 1. Goal of the game

alien yuQDaq kolonI Daghun. Hunger, bIQ puS, O₂ puS, 'energI puS, diseases, wild animals je HIvlu'DI', rond rond je kolonIlIj loQ.

- **Campaign:** wej missions, wa' ret wa' poSlu'.
  - **Landing** (tutorial): 60 ghotpu' target, terrain, deposits, rarmey je qawmoH.
  - **Breakout:** 75 ghotpu' target, ghuHpu'bogh qachmey 'ej veH je tagh.
  - **Endurance:** 90 ghotpu' target, tIn kolonI, hard conditions.
- **Free play:** mission target Hutlh sandbox. 100 ghotpu'vo' target rIn 'e' luqel, 'ach chenmoHlaH taH.
- **Multiplayer:** wa' yuQDaq 2–4 playermey. rondmey game modevo' 'el (Fast 8, Standard 16, Hard 24) ret tay' bISup, 'ej wa' QapwI' tu'be'.

Target ghotpu' DachavDI' mission Davlu'. ghot 'anbe'DI' mission luj.

## 2. Start screen

start screen poSDI' mach "nuqneH" 'ang. vaj Hol Daj wIv: 44 language buttonmey (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). browser Hol Sovbe'DI' English wIvlu'.

vaj wej options wIv:

- **New single player:** chu' kolonI setup poS. ponglIj, kolonI pong je yIghItlh, yuQ 'ej free play game mode wIv, 'ej campaign pagh free play tagh. account HutlhDI' sign-in pagh account creation wa'DIch 'ang.
- **Continue single player:** saved games poS: autosave 'ej accountDaq 10 save slotmey. Hoch action ret game automatic pol. "Save" lo' 'ej personal slot chenmoH. account HutlhDI' sign-in wa'DIch 'ang.
- **Multiplayer mode:** multiplayer page poS. room chenmoH pagh room code lo' 'ej 'el. host room chenmoHDI' game mode wIv. published websiteDaq multiplayer lIj server Hutlh; locally `node server.js` po'.

latlh Sov:

- **Accounts:** account chenmoH pagh username 'ej code lo' 'ej yI'el. code wa'logh 'anglu' 'ej password rur. yIpol. Accounts saved games je browserDaq neH 'oH (localStorage). browser data Qaw'DI' Qaw'lu'. Multiplayer account po'be'.
- **Campaign:** missions list progress je. wa' mission neH Davlu'DI' next mission poS.
- **Game mode:** free play multiplayervaD Fast, Standard pagh Hard wIv. mode starting resources consumption je, multiplayerDaq rondmey je Set; campaign fixed values ghaj.
- **Guide on the start page:** Hol wIv 'ej three play options betweenDaq "Read the game guide" button guide poS, Hol wIvlu'bogh lo' 'ej game taghbe'.
- **Guide in the game:** header DungDaq "Guide" button game guide poS, Hol wIvlu'bogh lo' 'ej game mevbe'. "Close", `Esc`, pagh dan click lo' 'ej SoQmoH.
- **Language:** start screen 44 language buttonmey 'ang. gameDaq nIH DungDaq Hol DachoH. "Back" subwindow Hochvo' start screen cheghmoH.

## 3. The planets

Hoch yuQ terrain joj, deposits joj, bIQ source joj je ghaj.

| Planet | Atmosphere | Water | Animals | Special features |
| --- | --- | --- | --- | --- |
| Kepler-442 b | thin, O₂ ghaj | chuch | 'oH | Wind Turbinemey vum, veH po', balanced deposits |
| Gaia-7 | breathable | pondmey | 'oH | pond tilemeyDaq Pond Pump, rich law' deposits, puS craters |
| Erebus-9 | dense, O₂ Hutlh | deep wellmey | pagh | Deep Well Pump, law' craters, rich ore deposits, veH po'be' |
| Nyx-4 | pagh | chuch | pagh | Wind Turbinemey locked, 'energI waw' Solar Array je neH, rich silicon deposits, veH po'be' |

Terrain types: **nagh**, **regolith**, **sand**, **crater**, 'ej Gaia-7Daq **pond**. Craters reH locked. Deposits: **ore**, **silicon**, **chuch** (chuch yuQmeyDaq neH). Hoch deposit wa'logh neH chenmoHlaH; mapDaq deposits lem.

## 4. Controls

- **Mouse pagh finger:** build barDaq category wIv, vaj build card yIclick, vaj mapDaq tile yIclick. qach yIclickDI' building info poS.
- **Cancel:** `Esc` pagh build card rur yIclickqa'.
- **Hotkeys:** `1`–`6` poSbogh category build cardmey wIv. `N` next rond tagh.
- **Keyboard map:** `Tab` yI'uy 'ej map wIv, arrow keys lo' 'ej cursor vIH, `Enter` pagh `Space` yI'uy 'ej tileDaq chenmoH pagh wIv. `M` yI'uy pagh "Go to map" button lo' 'ej Dat vo' map chegh.
- **Screen reader focus je:** `Tab` Hoch buttonmey, fields, map je chel; wa'DIch focus "Skip to main content". Focus outlines 'ang nuqDaq SoH. Progress bars, status messages, map cursor bIngDaq field je screen readersvaD perlu'. map focus SamDI' 'ej cursor vIHDI' tile pIm announcement lo' 'e' laDlu'. Arrow keys lo' 'ej yuQ building categories DachoH.
- **Mobile:** narrow screensDaq build bar map bIngDaq 'oH; balance sidebar je ret 'el. Text buttonmey je tIn law' readability touch control je Qa'. ghojmoH (Landing mission)Daq tutorial assistant narrow screensDaq map bIngDaq 'oH, map 'ej build bar jojDaq; large screensDaq sidebarDaq 'oHtaH.
- Hotkeys game vumDI' neH vum, 'ej input field DagherDI' vumbe'.
- **map zoom 'ej panning:** map 22 × 18 tiles; 100 %Daq 16 × 12 tiles legh 'ej mapDaq pIHnIS. mouse wheel, two-finger gesture, pagh `+` 'ej `−` keys lo' 'ej map zoom (300 % poQ). left, right, pagh middle mouse button (pagh wa' finger) lo' 'ej map yIdrag; view vIH, 100 %Daq je. transparent arrow buttons map top, bottom, left right je edgeDaq map wa' tile neH vIH. map bottom rightDaq buttons zoom cha' 'ej wa' click 100 % chegh (key `0`).

## 5. Sequence of a round

Rond wa' fixed orderDaq vum, "Next round" yI'uy pagh `N` DaghItlhDI':

1. qachmey raw materials, 'energI, bIQ je chenmoH 'ej lo'.
2. Soj O₂ je lo'lu'; puS satisfaction health je qIH. medIson infectionsDI' neH lo'lu'.
3. events qaStaHlaH (animal attacks, infections, windfalls).
4. births coming of age: puqpu' 3 rondmey ret adultpu' mo' 'ej familymey tagh.
5. Maintenance: Hoch qach 2 rondmey ret 1 metal nob, staggered: rondvam qachmey Half nob, next rond latlh Half nob. metal HutlhDI' qach Qup 'ej 0 %Daq ruin mo'.
6. rond wa' chel.

nIH **forecast** **balance** je rond ret nuq qaStaH 'e' 'ang. map bIng hint line errors consequences je jatlh.

## 6. Raw materials and displays

**Game modes (free play 'ej multiplayer):** mode starting resources 'ej ghot consumption je scales. rondmey multiplayervaD neH lo'; free play rond limit Hutlh. Campaign fixed values lo'.

| Mode | Rounds (multiplayer) | Starting resources | Consumption per person |
| --- | --- | --- | --- |
| Fast | 8 | ×1.5 (270 O₂, 390 Soj, 360 bIQ, 120 'energI, 90 metal, 12 semiconductors) | ×1.0 |
| Standard | 16 | ×1.0 (180 O₂, 260 Soj, 240 bIQ, 80 'energI, 60 metal, 8 semiconductors) | ×0.6 |
| Hard | 24 | ×0.8 (144 O₂, 208 Soj, 192 bIQ, 64 'energI, 48 metal, 6 semiconductors) | ×0.6 |

Starting resource factor medIson, ore, silicon, chuch jeD lo' (Standard: 4 / 2 / 2 / 2). Consumption per person Soj, bIQ, O₂ jeD lo' 'ej rounded up; building upkeep Habitatmey consumption je choHbe'lu'. Campaign ×1.0 lo'.

- **O₂ (oxygen):** Hoch ghot rond wa' O₂ SuS (× mode factor), 'ej Hoch Habitat latlh wa' O₂ po'. stock 0 pejDI' wa' ghot Hegh.
- **Soj:** adultpu' 2 Soj, puqpu' 1 Soj rondDaq ('× mode factor). puS satisfaction health je qIH.
- **bIQ:** adultpu' 2, puqpu' 1 bIQ rondDaq ('× mode factor). bIQ waw'Daq connected HabitatmeyDaq je ghotpu' neH phar. Hoch Habitat wa' bIQ po', Soj qachmey QelI' qachmey je bIQ lo' je. bIQ puSHDI' wa'DIch ghotpu', vaj juHmey, vaj Soj qachmey QelI' qachmey je je.
- **'energI:** waw' Hoch rond 20 'energI nob. 'energI puSDI' facilities half power vum.
- **medIson health je:** QelI' qach medIson chenmoH 'ej health Qa'. medIson infections bot.
- **ore, silicon, chuch:** minemeyDaq chuch extractorDaq je teqlu' 'ej metal Smelter, semiconductor Plant, bIQ Plant jeD vumlu'.
- **metal semiconductors je:** Hoch qach ret 'ej repairs jeD building material.
- **wastewater waste je:** wastewater ghotpu' juHmey jevo' 'el, waste ghotpu' vumbogh facilities jevo' 'el. wastewater law' infection risk ghur, waste law' hygiene qIH.

## 7. Buildings

Qachmey Quch ta' tlhIngan: taghDI' neH oxygen habitation 'oSlu' (je connection tiles). wa'DIch Qach chenmoHlu'bogh latlh Qachmey poSmoH; chagh Qach not hew. O₂ Habitat → Habitat, Soj qach, veH, Solar Array, bIQ Plant, chuch Extractor/Deep Well Pump/Pond Pump; Solar Array → Wind Turbine; Habitat → ore Mine; ore Mine → silicon Quarry, metal Smelter; silicon Quarry + metal Smelter → semiconductor Plant; Habitat + Soj qach → QelI' qach; bIQ Plant + Habitat → wastewater Plant; Soj qach + bIQ Plant → Recycling Station; semiconductor Plant + QelI' qach → Research Lab.

Hoch qachmey waw' rar po', waw' 'oHbe'DI'. waw' tay' pagh rar qach tay' 'oHbogh qachmey automatic rarlu'. gapvaD **rar tilemey** yIlan (2 metal). wa' rar tile He, 'energI cable, bIQ pipe je tay' 'qeng. qachmey rar 'qeng. qachmey reH Qaw'lu'be'; condition 0 %Daq ruin 'oH 'ej tI'laH.

Values rondDaq lo'. "puS" 'energI puS 'oH (half power).

| qach | Cost | vumwI'pu' | Effect | Consumption | Terrain |
| --- | --- | --- | --- | --- | --- |
| Habitat | 6 metal, 1 semiconductor | 0 | +15 'energI, +10 juHmey, +2 satisfaction | 1 O₂, 1 bIQ | nagh, regolith |
| O₂ Habitat | 6 metal, 2 semiconductors | 2 | +40 O₂ (puS: +20) | 6 'energI | nagh |
| Soj qach | 5 metal, 1 semiconductor | 2 | +40 Soj, +3 O₂ (puS: +20, +0) | 10 bIQ, 6 'energI | regolith, sand |
| QelI' qach | 8 metal, 2 semiconductors | 2 | +2 medIson, +3 health (puS: +0) | 4 bIQ, 4 'energI | nagh, regolith |
| Solar Array | 4 metal, 2 semiconductors | 1 | +25 'energI | – | sand, regolith |
| Wind Turbine | 5 metal, 1 semiconductor | 1 | +20 'energI (atmosphere ghajDI' neH) | – | nagh, regolith |
| ore Mine | 6 metal | 2 | +8 ore (puS: +4) | 6 'energI | nagh, regolith (ore ghaj) |
| silicon Quarry | 6 metal | 2 | +3 silicon (puS: +2) | 6 'energI | sand, regolith (silicon ghaj) |
| chuch Extractor | 5 metal | 2 | +4 chuch (puS: +2) | 6 'energI | nagh, regolith (chuch ghaj) |
| metal Smelter | 6 metal | 2 | 5 runs: 4 ore → 6 metal (puS: 2 ore → 3 metal) | 6 'energI | nagh, regolith |
| semiconductor Plant | 8 metal | 2 | 5 runs: 4 silicon → 1 semiconductor | 6 'energI | nagh, regolith |
| bIQ Plant | 6 metal, 1 semiconductor | 2 | 5 runs: +20 bIQ runDaq (puS: +10); chuch: 2 chuch runDaq; liquid yuQmey: 1 run pumpDaq | 6 'energI | nagh, regolith |
| Deep Well Pump | 5 metal | 2 | bIQ PlantvaD 1 run raw bIQ nob | 6 'energI | nagh, regolith, sand (Erebus-9) |
| Pond Pump | 5 metal | 2 | bIQ PlantvaD 1 run raw bIQ nob | 6 'energI | pond tile neH (Gaia-7) |
| wastewater Plant | 8 metal, 1 semiconductor | 2 | 120 wastewater → 80 bIQ Say'moH (puS: 60 → 40) | 6 'energI | nagh |
| Recycling Station | 8 metal, 1 semiconductor | 2 | 60 waste → 2 metal Say'moH (puS: 30 waste → 0 metal) | 6 'energI | nagh, regolith |
| rar | 2 metal | 0 | He, cable, pipe je tile wa'Daq | – | crater pagh, pond pagh |
| veH | 4 metal | 0 | veH tilemey, qachmey, field edge je kolonI SoQ | – | free tile (crater pagh, pond pagh) pagh qach (pondDaq je) |

Maintenance: Hoch vumbogh qach 2 rondmey ret 1 metal nob. metal HutlhDI' wear chel. Repair missing condition 20 % started jeD 1 metal, max 5 metal.

### Fence rules

- veH tilemey veH tile tay' qach tay' je rar.
- qachDaq veH 'ej veH tileDaq qach chaw'lu'. 'oH cha' wall 'oH.
- field edgeDaq rInbogh veH SoQlu' naDev.
- kolonI safe 'oHDI' waw' Hoch qachmey je SoQlu'bogh areaDaq 'oH 'ej HurDaq free land 'an. cornerDaq wa' veH pagh SoQ.
- animalmey Hutlh yuQmeyDaq (Erebus-9, Nyx-4) veH po'be'.

## 8. Population and workers

- **juHmey:** waw' 50 places nob, Hoch Habitat +10. Display occupancy hygiene je 'ang. supplied capacity 80–100 % optimal 'oH 'ej satisfaction nob. latlh overcrowding 'oH 'ej satisfaction, health, hygiene je qIH.
- **bIQ juHmey je:** unconnected Habitat supplied 'oHbe'. ghotpu' bIQ demand supplied ghotpu'vo' 'el.
- **puqpu', quteHbogh je:** adults each round 1 age, 'ej after 30 rounds die of old age (starting population distributed evenly). Births continue even without free housing and cause overcrowding: that costs satisfaction, health and hygiene. A policy such as Birth Control helps against overpopulation. Children become adults after 3 rounds.
- **vumwI'pu':** Hoch qach vumwI'pu' po' (table yIlegh). adultpu' Hoch jobsvaD puSDI' Hoch facilities proportional weaker vum (efficiency = adults ÷ jobs). building info actual yield percentage je 'ang.
- **waste hygiene je:** ghotpu' vumbogh facilities je waste chenmoH. Recycling Station Say'moH. 100 waste latlhDI' hygiene pej; waste law' law'DI' health pej je.

## 9. Politics

reH policy wa' wIv. next rondvaD SIbI' lo'.

| Policy | Effect |
| --- | --- |
| Balanced | advantages disadvantages je pagh |
| Supply | +2 Soj, +2 bIQ, +1 O₂ rondDaq |
| Expansion | +25 % ore, silicon, chuch, metal, semiconductors je (rounded up) |
| Safety | +2 health, animal attacks 2 levels puS, infections 1 medIson puS (min. 1) |
| Family | +50 % birth progress, +1 satisfaction rondDaq |
| Gender Segregation | −50 % birth progress, −2 satisfaction rondDaq (Family counterpart) |
| Birth Control | −75 % births · −3 satisfaction |
| Quarantine | −55 % output, −4 satisfaction; pandemics slows 'ej outbreaks shortens |

## 10. Events

animalmey ghajbogh yuQDaq animalmey HIvlaH. SoQ veH animalmey bot. Infections medIson health je lo'; QelI' qachmey hygiene je Qa'. Missions certain rondmeyDaq fixed events ghaj; forecast current rondDaq nuq ghuH 'e' 'ang.

Small stories colony HIvlaH nIteb: workplace accident, dangerous game, murderer, exploding building pagh oxygen leak. Some residents luHoH. Safety policy incident risk down, 'ej guards murderer catch. Pandemic vaccine Hutlh outbreak, 'ej several rounds lasts. Isolation Hutlh pandemic rondDaq Hoch ghotpu' HoH. Quarantine policy spread slows, outbreak shortens 'ej deaths fraction down – 'ach facilities Hoch 45 % output neH work (−55 % productivity) 'ej satisfaction rondDaq 4 down. Pandemic during births pause.

Comet impact sky 3 rondmey darkens: Solar Arraymey 'energI Hutlh 'ej neH Wind Turbinemey Habitat je 'energI supplI (no atmosphere ghajbogh yuQDaq neH basis Habitat je). Earthquake law' buildings QIH; some ruin moj 'ej tI'nIS. Safety policy risk puS.

Good fortune events are positive events as counterpart to incidents. At most one good fortune per round, 'ej never same round as incident, animal attack, infection pagh pandemic. A freighter from Earth brings food, water and sweets – satisfaction rises. A harvest blessing brings more food. A meteor shower yields metal and semiconductors. A wedding boom lifts satisfaction and birth progress. A spontaneous festival raises satisfaction and costs some food. A medical team from Earth brings medicine and improves health. The threat panel shows the chance in its own entry; no good fortune in the tutorial.

## 11. Multiplayer

1. published website <https://exo-manager.freebuff.site> yIpoSmoH. multiplayer server 'oHDaq 'oHpu'. Locally `node server.js` yItagh 'ej server address lo' 'ej game yIpoSmoH (e.g. `http://localhost:3000`).
2. start screenDaq "Multiplayer" bIngDaq ponglIj yIghItlh, yuQ, playermey (2–4), game mode je wIv, 'ej "Create room" yI'uy. 5-character room code Sam.
3. latlh playermey room code lo' 'ej 'el.
4. host game tagh.

Multiplayer rules:

- Hoch wa' yuQDaq gameS. Hoch tile deposit je wa' player neH lo'laH. Deposits shared stock ghaj 'ej Hoch playermey tay' buq.
- Hoch player joj waw' game state je ghaj. areaDaq chenmoH; server Hoch action legh.
- **Trade:** raw materials offer pagh offer laq. 5 open offers max playerDaq. fair trademey both sides +3 satisfaction nob; one-sided offers sender 5 satisfaction lu'.
- **rondmey:** rInDI' "Ready for next round" yI'uy. Hoch ready mo'DI' rond tagh. 15 seconds latlh yIn sign qonbogh player (e.g. browser SoQmo'lu') ready 'e' luqel 'ej rond botbe'. Hoch playermey DatDI' rond taHbe'.
- rondmey game modevo' 'el: Fast 8, Standard 16, Hard 24. last rond ret kolonImey tay' noHlu'; wa' QapwI' tu'be'.
- account po'be': multiplayer browserDaq seatlIj pol. reload (F5) ret game vum 'e' taHv IS roomDaq seatlIj je automatic chegh.
- **Session link:** lobbyDaq gameDaq je "Copy session link" link copy: room code personal access je ghaj. browser rur pagh browser pImDaq (e.g. tab pIm pagh device pIm) poSmoH 'ej player rur taH. access `#` ret URL fragmentDaq 'oH 'ej address part serverDaq ngeHlu'be'; game `Authorization` header pagh request bodyDaq neH ngeH. link latlh playermeyvaD yIcha'Qo', seatlIj lutI'laH.

## 12. Saving and accounts

- Hoch action ret game browserDaq automatic pol.
- "Save" lo' 'ej personal save chenmoH (10 max).
- Accounts browserDaq locally bound: username 'ej 8-character code (format `XXXX-XXXX`). code password rur 'ej wa'logh neH 'anglu'.
- Multiplayer rooms game states je serverDaq pol (locally `data/` folderDaq, websiteDaq D1 databaseDaq); browser seatlIj sessionlIj je neH qaw'.

## 13. Tips for the start

1. wa'DIch Habitat yIchenmoH: juHmey satisfaction je law'.
2. 'energI (Solar Array pagh Wind Turbine) bIQ source bIQ Plant je yIghuH.
3. Soj qach 'ej O₂ Habitat yIchenmoH, stock pejpa'.
4. qachmey chain rur yIrar pagh tay' yIlan.
5. maintenance repairs jeD metal yIpol.
6. animalmey ghajbogh yuQDaq, wa'DIch animal attacks 'elpa', waw' Hoch qachmey je Dech SoQ veH yIchenmoH.
7. Hoch rond ret forecast hint line je yIlegh.

## 14. Technical structure (for developers)

- `js/logic.js` rules calculations je ghaj 'ej NodeDaq lo' je (server tests jeD).
- `js/render.js` map ghun. Slow animations frame HochDaqbe' timer lo'.
- `js/main.js` interface, input, game state multiplayer je rar.
- `server.js` Node built-ins (`http`, `fs`, `path`, `crypto`, `zlib`) neH lo' 'ej security headers Content Security Policy je nob. local play tests jeD.
- `worker.js` game rur multiplayer API rur je Freebuff Sites (Cloudflare Worker) qem. Rooms D1 database `DB`Daq pol.
- Multiplayer endpoints: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. live update messages Server-Sent Events (stream) lo'; token `Authorization` headerDaq 'el.
- local multiplayer data pol: `data/multiplayer.json` (`EXO_DATA_DIR` lo' 'ej choHlaH).
- `scripts/build.js` scripts `js/`vo' dependencies Hutlh `js/app.bundle.js`Daq rar. Ling packs `js/lang/`Daq rarba' (bundlebe'), taghDI' Hol choHDI' je wa' logh loadlu'. Scripts texts jo' Hoch choHmey: `node scripts/build.js` yIlo'.
- in-game guide 'ej start pageDaq "Read the game guide" button (Hol wIv 'ej three play options betweenDaq) `docs/`vo' Markdown files loads (websiteDaq `/docs/` bIngDaq); `js/main.js`Daq mach renderer safe HTML moH.
- Versioning: `VERSION`, `CHANGELOG.md` 'ej Git tags `vMAJOR.MINOR.PATCH` (README yIlegh).

## 15. License

Exo-Manager – Copyright © 2026 Digiseb. GNU General Public License, version 3 (`GPL-3.0-only`) bIngDaq free software. [`LICENSE`](../LICENSE) yIlegh.
