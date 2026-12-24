# Exo-Manager – Spelgids en documentatie

[English](SPIELANLEITUNG.en.md) · [Deutsch](SPIELANLEITUNG.md) · [Français](SPIELANLEITUNG.fr.md) · [Español](SPIELANLEITUNG.es.md) · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · [Klingon](SPIELANLEITUNG.tlh.md) · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · [Suomi](SPIELANLEITUNG.fi.md) · [Polski](SPIELANLEITUNG.pl.md) · [Dansk](SPIELANLEITUNG.da.md) · **Nederlands** · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · [Slovenščina](SPIELANLEITUNG.sl.md) · [Čeština](SPIELANLEITUNG.cs.md) · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · [Hrvatski](SPIELANLEITUNG.hr.md)

Deze handleiding beschrijft hoe je Exo-Manager speelt, welke regels van toepassing zijn en hoe de interface is georganiseerd.

![Titelafbeelding: Een nachtkolonie op Kepler-442 b](../images/titelbild.jpg)

## 1. Doel van het spel

Je leidt een kolonie op een buitenaardse planeet. Door honger, watertekorten, zuurstoftekorten, stroomtekorten, ziekten en wilde dieren te bestrijden, groeit je nederzetting van ronde tot ronde.

- **Campagne:** drie missies die de een na de ander worden ontgrendeld.
  - **Landing** (tutorial): target 60 inwoners, een korte introductie over terrein, afzettingen en verbindingen.
  - **Breakout:** richt zich op 75 inwoners, begin met voorbereide gebouwen en een hek.
  - **Endurance:** target 90 inwoners, een grote kolonie onder zware omstandigheden.
- **Gratis spelen:** sandbox zonder missiedoel. Vanaf 100 inwoners geldt het doel als bereikt, maar je kunt blijven bouwen.
- **Multiplayer:** 2-4 spelers op een gedeelde planeet. Het aantal rondes komt van de spelmodus (Snel 8, Standaard 16, Hard 24) Daarna spelen jullie samen, en er is geen enkele winnaar.

Een missie wordt gewonnen zodra de doelpopulatie is bereikt. Het gaat verloren als er geen bewoner meer in leven is.

## 2. Startscherm

Het startscherm wordt geopend met een klein "Welkom". Kies vervolgens uw taal met de taalknoppen (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). Bij Arabisch en Hebreeuws loopt de interface van rechts naar links. Als de browser geen ondersteunde taal meldt, wordt Engels standaard geselecteerd.

Kies dan één van de drie opties:

- **Nieuwe singleplayer:** opent de setup voor een nieuwe kolonie. Daar stel je je naam en kolonienaam in, kies je een planeet en een spelmodus voor gratis spelen en start je de campagne of gratis spelen. Zonder account verschijnt eerst inloggen of het maken van een account.
- **Doorgaan met één speler:** opent uw opgeslagen spellen met automatisch opslaan en tot 10 eigen opslagplaatsen per account. Het spel wordt na bijna elke actie automatisch opgeslagen. Met ‘Opslaan’ creëer je je eigen slot. Zonder account verschijnt inloggen eerst.
- **Multiplayer-modus:** opent de multiplayer-pagina. Daar maak je een kamer aan of sluit je aan met een kamercode. De gastheer kiest de spelmodus bij het maken van de kamer. Op de gepubliceerde website draait multiplayer zonder je eigen server; lokaal heb je `node server.js` nodig.

Meer informatie:

- **Accounts:** maak een account aan of log in met gebruikersnaam en code. De code wordt eenmalig getoond en werkt als wachtwoord. Houd het veilig. Accounts en opgeslagen bestanden bestaan ​​alleen in de browser (localStorage). Als u de browsergegevens verwijdert, zijn ze verdwenen. Multiplayer heeft geen account nodig.
- **Campagne:** lijst met missies met voortgang. Een missie wordt pas ontgrendeld nadat de vorige is gewonnen.
- **Spelmodus:** in gratis spelen en multiplayer kies je Snel, Standaard of Hard. De modus stelt de startbronnen en het verbruik in, en in multiplayer ook het aantal rondes; de campagne heeft vaste waarden.
- **Gids op de startpagina:** de knop "Lees de spelgids" tussen de taalkeuze en de drie speelopties opent de gids in de geselecteerde taal zonder een spel te starten.
- **Gids in het spel:** de knop "Gids" bovenaan de kop opent de spelgids in de geselecteerde taal zonder het spel te verlaten. Sluit het met "Sluiten", `Esc` of een klik ernaast.
- **Taal:** het startscherm toont 44 taalknoppen; bij Arabisch en Hebreeuws loopt de interface van rechts naar links. In het spel verander je rechtsboven de taal. "Terug" keert vanuit elk subvenster terug naar het startscherm.

## 3. De planeten

Elke planeet heeft zijn eigen terrein, zijn eigen afzettingen en zijn eigen waterbron.

| Planeet | Sfeer | Water | Dieren | Speciale kenmerken |
| --- | --- | --- | --- | --- |
| Kepler-442 geb | dun, met zuurstof | ijs | Ja | windturbines werken, hek nodig, evenwichtige afzettingen |
| Gaia-7 | ademend | vijvers | Ja | vijverpompen op vijvertegels, iets rijkere afzettingen, minder kraters |
| Erebus-9 | dicht, zonder zuurstof | diepe putten | Nee | diepe putpompen, veel kraters, rijke ertsafzettingen, geen hek nodig |
| Nyx-4 | geen | ijs | Nee | windturbines vergrendeld, stroom komt alleen van de basis en zonnepanelen, rijke siliciumafzettingen, geen hek nodig |

Terreintypen: **rots**, **regolith**, **zand**, **krater** en, op Gaia-7, **vijver**. Kraters zijn altijd op slot. Deposito's zijn **erts**, **silicium** en **ijs** (alleen op ijsplaneten). Op elke storting kan slechts één keer worden voortgebouwd; het aantal afzettingen op de kaart is beperkt.

## 4. Hoe je het spel bestuurt

- **Muis of vinger:** kies in de bouwbalk een categorie, klik vervolgens op een bouwkaart en klik vervolgens op een tegel op de kaart. Als u op een bestaand gebouw klikt, wordt de gebouwinfo geopend.
- **Annuleren:** `Esc` of klik nog een keer op dezelfde bouwkaart.
- **Sneltoetsen:** `1` tot `6` selecteer de buildkaarten van de open categorie. `N` start de volgende ronde.
- **Kaart via toetsenbord:** druk op `Tab` om de kaart scherp te stellen, gebruik de pijltjestoetsen om de cursor te verplaatsen en `Enter` of `Space` om op de tegel voort te bouwen of deze te selecteren. Druk op `M` of gebruik de knop "Ga naar kaart" om overal terug naar de kaart te gaan.
- **Schermlezer en focus:** `Tab` bereikt alle knoppen, velden en de kaart; de eerste focus is "Ga naar de hoofdinhoud". Zichtbare focuscontouren geven de huidige positie weer. Voortgangsbalken, statusberichten en het veld onder de kaartcursor zijn gelabeld voor schermlezers. Wanneer de kaart focus krijgt en bij elke cursorbeweging wordt de tegel gelezen via een aparte aankondiging. Planeet- en gebouwcategorieën kunnen worden gewijzigd met de pijltjestoetsen.
- **Mobiel:** op smalle schermen bevindt de bouwbalk zich direct onder de kaart; balans en zijbalk volgen hieronder. Tekst en knoppen zijn groter voor betere leesbaarheid en aanraakbediening. In de tutorial (Landingsmissie) zit de tutorial-assistent op smalle schermen direct onder de kaart, tussen de kaart en de bouwbalk; op grote schermen blijft het in de zijbalk staan.
- Sneltoetsen werken alleen tijdens een actief spel en niet terwijl u in een invoerveld typt.
- ** Kaartzoom en pannen: ** De kaart is 22 × 18 tegels; bij 100% zie je 16 × 12 tegels en moet je over de kaart bewegen. Gebruik het muiswiel, een gebaar met twee vingers of de toetsen `+` en `−` om in en uit te zoomen op de kaart (tot 300%). Versleep de kaart met de linker-, rechter- of middelste muisknop (of één vinger) om de weergave te verplaatsen, ook met 100%. De transparante pijlknoppen aan de boven-, onder-, linker- en rechterrand verplaatsen de kaart elk één tegel. De knoppen rechtsonder op de kaart tonen het zoomniveau en zetten dit met één klik terug op 100% (toets `0`).

## 5. Hoe een ronde werkt

Een ronde loopt in een vaste volgorde zodra je op "Volgende ronde" drukt of `N` typt:

1. Gebouwen produceren en verbruiken grondstoffen, energie en water.
2. Voedsel en zuurstof worden geconsumeerd; tekorten verlagen de tevredenheid en de gezondheid. Medicijnen worden alleen geconsumeerd tijdens infecties.
3. Er kunnen gebeurtenissen plaatsvinden (aanvallen van dieren, infecties, meevallers, incidenten en pandemieën).
4. Leeftijd en geboorten: volwassenen worden ouder en sterven van ouderdom; kinderen worden na 3 rondes volwassen en stichten vervolgens een gezin. Geboorten gaan door, zelfs als de huisvesting volledig is.
5. Onderhoud: elk gebouw betaalt elke twee rondes 1 metaal, gespreid: de helft van de gebouwen betaalt deze ronde, de andere helft volgende ronde. Zonder metaal verslijt het gebouw en wordt het bij 0% een ruïne.
6. De ronde wordt met één verhoogd.

De **voorspelling** en het **saldo** aan de rechterkant laten zien wat er vóór de ronde zal gebeuren. De hintlijn onder de kaart legt fouten en gevolgen uit.

## 6. Grondstoffen en indicatoren

**Spelmodi (gratis spelen en multiplayer):** de modus schaalt de startbronnen en het verbruik per persoon. Het aantal rondes geldt alleen voor multiplayer; vrij spelen kent geen rondelimiet. De campagne gebruikt vaste waarden.

| Modus | Rondes (multiplayer) | Startmiddelen | Verbruik per persoon |
| --- | --- | --- | --- |
| Snel | 8 | × 1,5 (270 O₂, 390 voedsel, 360 water, 120 energie, 90 metaal, 12 halfgeleiders) | ×1,0 |
| Standaard | 16 | ×1,0 (180 O₂, 260 voedsel, 240 water, 80 energie, 60 metaal, 8 halfgeleiders) | ×0,6 |
| Moeilijk | 24 | ×0,8 (144 O₂, 208 voedsel, 192 water, 64 energie, 48 metaal, 6 halfgeleiders) | ×0,6 |

De uitgangsbronfactor geldt ook voor medicijnen, erts, silicium en ijs (standaard: 4 / 2 / 2 / 2). Het verbruik per persoon geldt voor voedsel, water en zuurstof en wordt naar boven afgerond; het onderhoud van gebouwen en het verbruik van habitats blijven ongewijzigd. De campagne gebruikt ×1,0.

- **O₂ (zuurstof):** elke bewoner ademt 1 O₂ per ronde in (maal de modusfactor), en elke habitat heeft 1 O₂ extra nodig. Als de voorraad naar 0 daalt, sterft een bewoner.
- **Eten:** volwassenen eten 2, kinderen 1 voedsel per ronde (maal de modusfactor). Een tekort verlaagt de tevredenheid en de gezondheid.
- **Water:** volwassenen hebben er 2 nodig, kinderen 1 water per ronde (maal de modusfactor). Water bereikt alleen bewoners in de basis en in verbonden habitats. Elke habitat heeft 1 water nodig, en kassen en klinieken verbruiken ook water. Als water niet genoeg is, worden eerst mensen bevoorraad, dan huizen, dan kassen en klinieken.
- **Energie:** de basis levert 20 energie per ronde. Bij een energietekort werken installaties op halve kracht. Na een komeetinslag verduistert stof de lucht gedurende 3 rondes: zonnepanelen produceren dan geen stroom, en alleen windturbines en habitats voorzien de kolonie (op planeten zonder atmosfeer doen alleen de basis en habitats dat).
- **Medicijnen en gezondheid:** de kliniek produceert medicijnen en verbetert de gezondheid. Medicijnen beschermen tegen infecties.
- **Erts, silicium, ijs:** gewonnen in mijnen en in de ijsextractor en verwerkt in de smelterij, halfgeleiderfabriek en waterfabriek.
- **Metaal en halfgeleiders:** bouwmateriaal voor vrijwel alle gebouwen en voor reparaties.
- **Afvalwater en afval:** afvalwater is afkomstig van mensen en huizen, afval van mensen en lopende voorzieningen. Te veel afvalwater verhoogt het infectierisico, te veel afval verlaagt de hygiëne.

## 7. Gebouwen

Gebouwen worden ontgrendeld door te spelen: bij aanvang is alleen het zuurstofhabitat gratis (plus verbindingstegels). De eerste build ontgrendelt de volgende gebouwen; ruïnes blijven ontgrendeld. Zuurstofhabitat → Woonhabitat, Kas, Veiligheidshek, Zonnepaneelarray, Waterzuiveringsinstallatie, IJsafzuiger/Diepputpomp/Vijverwaterpomp; Zonnepaneelarray → Windturbine; Woonhabitat → Ertsmijn; Ertsmijn → Siliciumgroeve, Smelterij; Siliciumgroeve + Smelterij → Halfgeleiderfabriek; Woonhabitat + Kas → Kliniek en laboratorium; Waterzuiveringsinstallatie + Woonhabitat → Afvalwaterzuiveringsinstallatie; Kas + Waterzuiveringsinstallatie → Recyclingstation; Halfgeleiderfabriek + Kliniek en laboratorium → Onderzoekslaboratorium.

Alle gebouwen hebben een verbinding met de basis nodig, behalve de basis zelf. Gebouwen direct naast de basis of naast een aangesloten gebouw worden automatisch verbonden. Voor kieren leg je **verbindingstegels** (2 metaal). Een verbindingstegel draagt ​​pad, stroomkabel en waterleiding samen. Gebouwen geven de verbinding door. Gebouwen worden nooit gesloopt; bij 0% staat zijn het ruïnes en kunnen gerepareerd worden.

Waarden gelden per ronde. "Tekort" betekent energietekort (halve kracht).

| Gebouw | Kosten | Werknemers | Effect | Consumptie | Terrein |
| --- | --- | --- | --- | --- | --- |
| Woonhabitat | 6 metaal, 1 halfgeleider | 0 | +15 energie, +10 huisvesting, +2 tevredenheid | 1 O₂, 1 water | rots, regoliet |
| Zuurstofhabitat | 6 metaal, 2 halfgeleiders | 2 | +40 O₂ (tekort: +20) | 6 energie | steen |
| Kas | 5 metaal, 1 halfgeleider | 2 | +40 voedsel, +3 O₂ (tekort: +20, +0) | 10 water, 6 energie | regoliet, zand |
| Kliniek en laboratorium | 8 metaal, 2 halfgeleiders | 2 | +2 medicijnen, +3 gezondheid (tekort: +0) | 4 water, 4 energie | rots, regoliet |
| Zonnepaneelarray | 4 metaal, 2 halfgeleiders | 1 | +25 energie | – | zand, regoliet |
| Windturbine | 5 metaal, 1 halfgeleider | 1 | +20 energie (alleen met atmosfeer) | – | rots, regoliet |
| Ertsmijn | 6 metaal | 2 | +8 erts (tekort: +4) | 6 energie | rots, regoliet met erts |
| Siliciumgroeve | 6 metaal | 2 | +3 silicium (tekort: +2) | 6 energie | zand, regoliet met silicium |
| IJsafzuiger | 5 metaal | 2 | +4 ijs (tekort: +2) | 6 energie | rots, regoliet met ijs |
| Smelterij | 6 metaal | 2 | tot 5 runs: 4 erts → 6 metaal (tekort: 2 erts → 3 metaal) | 6 energie | rots, regoliet |
| Halfgeleiderfabriek | 8 metaal | 2 | tot 5 runs: 4 silicium → 1 halfgeleider | 6 energie | rots, regoliet |
| Waterzuiveringsinstallatie | 6 metaal, 1 halfgeleider | 2 | tot 5 runs: +20 water per run (tekort: +10); ijs: 2 ijs per run; vloeibare planeten: 1 run per pomp | 6 energie | rots, regoliet |
| Diepputpomp | 5 metaal | 2 | levert 1 run ruw water voor een waterplant | 6 energie | rots, regoliet, zand (Erebus-9) |
| Vijverwaterpomp | 5 metaal | 2 | levert 1 run ruw water voor een waterplant | 6 energie | alleen vijvertegel (Gaia-7) |
| Afvalwaterzuiveringsinstallatie | 8 metaal, 1 halfgeleider | 2 | reinigt 120 afvalwater → 80 water (tekort: 60 → 40) | 6 energie | steen |
| Recyclingstation | 8 metaal, 1 halfgeleider | 2 | reinigt 60 afval → 2 metaal (tekort: 30 afval → 0 metaal) | 6 energie | rots, regoliet |
| Verbinding | 2 metaal | 0 | pad, kabel en leiding op één tegel | – | geen krater, geen vijver |
| Veiligheidshek | 4 metaal | 0 | sluit de kolonie af met hektegels, gebouwen en veldrand | – | gratis tegel (geen krater, geen vijver) of gebouw (ook op een vijver) |

Onderhoud: elk operationeel gebouw betaalt elke twee rondes 1 metaal. Zonder metaal neemt de slijtage toe. Reparatiekosten 1 metaal per gestarte 20% van ontbrekende toestand, maximaal 5 metaal.

### Hekregels

- Hektegels sluiten aan op aangrenzende hektegels en op gebouwen.
- Een hek op een gebouw en een gebouw op een hektegel zijn toegestaan. Beide tellen als een muur.
- Een hek dat eindigt aan de veldrand is daar gesloten.
- De kolonie is veilig als de basis en alle gebouwen binnen een afgesloten gebied liggen en er buiten nog vrije grond is. Een enkel hek op een hoek sluit niets af.
- Op planeten zonder dieren (Erebus-9, Nyx-4) is geen hek nodig.

## 8. Bevolking en arbeiders

- **Huisvesting:** de basis biedt 50 plaatsen, elke habitat +10. Het display toont bezetting en hygiëne. 80–100% van de geleverde capaciteit geldt als optimaal en geeft voldoening. Daarboven ontstaat overbevolking, wat de tevredenheid, de gezondheid en de hygiëne verlaagt.
- **Water en huisvesting:** een niet-aangesloten habitat telt niet als geleverd. De waterbehoefte van de inwoners is afhankelijk van de geleverde mensen.
- **Kinderen, leeftijd en geboorten:** volwassenen worden elke ronde 1 jaar ouder en sterven na 30 ronden van ouderdom (de startpopulatie is gelijkmatig verdeeld over deze periode). Geboorten gaan altijd door – zelfs zonder gratis huisvesting; huisvesting beperkt hen niet. Vóór elke ronde laat de voorspelling zien hoeveel geboorten je kunt verwachten en hoeveel volwassenen van ouderdom sterven. Kinderen worden na 3 rondes volwassen. Geboorten pauzeren alleen tijdens tekorten, met een tevredenheid onder de 50, een gezondheid onder de 40 of tijdens een pandemie.
- **Overbevolking:** geboorten zonder nieuwe huisvesting veroorzaken overbevolking. Het kost tevredenheid, gezondheid en hygiëne; extreme overbevolking leidt tot een ineenstorting van de gezondheid. Nieuwe leefgebieden of een beleid dat het aantal geboorten verlaagt, helpen.
- **Evenwichtige sterfte:** het doel is een evenwicht tussen geboorten en sterfgevallen door ouderdom. Familie verhoogt geboorten; Geslachtssegregatie en anticonceptie verlagen deze.
- **Werknemers:** elk gebouw heeft werknemers nodig (zie tabel). Als er niet genoeg volwassenen zijn voor alle banen, werken alle voorzieningen verhoudingsgewijs zwakker (efficiëntie = volwassenen ÷ banen). Het quarantainebeleid verlaagt de output van alle faciliteiten tot 45%. In de gebouwinfo staat het daadwerkelijke rendement en het percentage.
- **Afval en hygiëne:** mensen en exploitatiefaciliteiten produceren afval. Het recyclingstation maakt het schoon. Boven de 100 afval daalt de hygiëne; bij heel veel afval gaat de gezondheid ook achteruit.

## 9. Politiek

U kiest op elk moment één polis. Het geldt direct voor de volgende ronde.

| Beleid | Effect |
| --- | --- |
| Evenwichtig | Geen voor- of nadelen |
| Aanbod | +2 voedsel, +2 water, +1 O₂ per ronde |
| Uitbreiding | +25% erts, silicium, ijs, metaal en halfgeleiders (naar boven afgerond) |
| Veiligheid | +2 gezondheid, aanvallen van dieren 2 niveaus zwakker, infecties hebben 1 medicijn minder nodig (minstens 1) |
| Familie | +50% geboortevoortgang, +1 tevredenheid per ronde |
| Gendersegregatie | −50% geboortevoortgang, −2 tevredenheid per ronde (tegenhanger van Familie) |
| Geboortebeperking | −75% geboortevoortgang, −3 tevredenheid per ronde (politiek instrument tegen overbevolking) |
| Quarantaine | −55% output (alle faciliteiten draaien op 45% output), −4 tevredenheid per ronde; vertraagt ​​pandemieën en verkort uitbraken |

## 10. Evenementen

Op planeten met dieren kunnen dieren aanvallen. Een gesloten hek houdt ze buiten. Infecties kosten medicijnen en gezondheid; klinieken en hygiënehulp. De missies hebben vaste gebeurtenissen in bepaalde rondes; de voorspelling laat zien wat er in de huidige ronde dreigt.

Kleine verhalen kunnen de kolonie op elk moment treffen: een arbeidsongeval, een gevaarlijk spel, een moordenaar, een exploderend gebouw of een zuurstoflek. Sommigen van hen doden bewoners. Het veiligheidsbeleid verlaagt de kans op incidenten en de bewakers pakken een moordenaar op. Zonder vaccin breekt er een pandemie uit die meerdere rondes duurt. Zonder isolatie doodt het elke ronde bewoners. Het quarantainebeleid vertraagt ​​de verspreiding, verkort de uitbraak en brengt het aantal sterfgevallen tot een fractie terug – maar alle faciliteiten werken dan op slechts 45% productie (−55% productiviteit) en de tevredenheid daalt met 4 per ronde. Geboorten pauzeren tijdens een pandemie.

Een komeetinslag verduistert de hemel gedurende 3 ronden: zonnepanelen produceren geen stroom en alleen windturbines en habitats leveren nog energie (op planeten zonder atmosfeer doen alleen de basis en habitats dat). Een aardbeving beschadigt veel gebouwen tegelijk; sommige worden ruïnes en moeten worden gerepareerd. Het veiligheidsbeleid verlaagt het risico van beide.

Geluksgebeurtenissen zijn de positieve tegenhanger van incidenten. Er is maximaal één geluk per ronde, en nooit in dezelfde ronde als een incident, dierenaanval, infectie of pandemie. Een vrachtschip van de aarde brengt voedsel, water en snoep – de tevredenheid stijgt. Een oogstzegening brengt meer voedsel. Een meteorenregen levert metaal en halfgeleiders op. Een huwelijksgolf verhoogt de tevredenheid en de voortgang van de geboorte. Een spontaan festival schept voldoening en kost wat eten. Een medisch team van de aarde brengt medicijnen en verbetert de gezondheid. Het dreigingspaneel toont de kans in zijn eigen inzending genaamd geluk; er is geen geluk in de tutorial.

## 11. Multiplayer

1. Open de gepubliceerde website <https://exo-manager.freebuff.site>. De multiplayer-server is daar al inbegrepen. Start het lokaal met `node server.js` en open het spel via het serveradres (bijvoorbeeld `http://localhost:3000`).
2. Voer op het startscherm onder "Multiplayer" je naam in, kies planeet, aantal spelers (2–4) en spelmodus en druk op "Ruimte creëren". U krijgt een kamercode van 5 tekens.
3. De andere spelers doen mee met de kamercode.
4. De gastheer begint het spel.

Regels in multiplayer:

- Iedereen speelt op dezelfde planeet. Elke tegel en elke storting kan door slechts één speler worden gebruikt. Deposito's hebben een gedeelde voorraad en worden door alle spelers samen gedolven.
- Elke speler heeft zijn eigen basis- en spelstatus. Je bouwt in je eigen omgeving; de server controleert elke actie.
- **Handel:** grondstoffen aanbieden of een bod accepteren. Er zijn maximaal 5 openstaande aanbiedingen per speler mogelijk. Eerlijke ruilen geven +3 tevredenheid aan beide kanten; eenzijdige aanbiedingen kosten de afzender 5 tevredenheid.
- **Rondes:** als je klaar bent, druk je op "Klaar voor de volgende ronde". De ronde begint zodra iedereen klaar is. Een speler die langer dan 15 seconden geen teken van leven verzendt (bijvoorbeeld omdat de browser gesloten is), geldt als gereed en blokkeert de ronde niet. Als alle spelers weg zijn, gaat er geen ronde verder.
- Het aantal rondes komt voort uit de spelmodus: Snel 8, Standaard 16, Hard 24. Na de laatste ronde worden de kolonies samen beoordeeld; er is geen enkele winnaar.
- Geen account nodig: multiplayer onthoudt je stoel in de browser. Na een herlaadbeurt (F5) keer je automatisch terug naar dezelfde kamer en je stoel zolang het spel loopt.
- **Sessielink:** in de lobby en tijdens het spel kopieert "Kopieer sessielink" een link die de kamercode en uw persoonlijke toegang bevat. Open het in dezelfde of een andere browser (bijvoorbeeld een ander tabblad of apparaat) om door te gaan als dezelfde speler. De toegang bevindt zich in het URL-fragment na de `#` en wordt niet als onderdeel van het adres naar de server verzonden; het spel verzendt het alleen in de `Authorization` header of verzoektekst. Deel de link niet met andere spelers, anders nemen zij uw stoel over.

## 12. Spellen en accounts opslaan

- Het spel wordt na elke actie automatisch opgeslagen in de browser.
- Met ‘Opslaan’ creëer je ook je eigen save (maximaal 10).
- Accounts zijn lokaal aan de browser gebonden: gebruikersnaam en code van 8 tekens (formaat `XXXX-XXXX`). De code wordt behandeld als een wachtwoord en wordt slechts één keer getoond.
- Multiplayerkamers en spelstatussen worden op de server opgeslagen (lokaal in de map `data/`, op de website in de D1-database); de browser onthoudt alleen uw stoel en sessie.

## 13. Tips voor je eerste stappen

1. Bouw eerst een leefgebied voor meer huisvesting en tevredenheid.
2. Zorg voor stroom (zonnepanelen of windturbine) en een waterbron met een waterplant.
3. Bouw een kas voor voedsel en een zuurstofhabitat voordat de voorraden opraken.
4. Verbind gebouwen in een ketting of plaats ze direct naast elkaar.
5. Bewaar metaal voor onderhoud en reparaties.
6. Op planeten met dieren bouw je een gesloten hek rond de basis en alle gebouwen voordat de eerste dierenaanvallen komen.
7. Controleer vóór elke ronde de voorspelling en de hintlijn.
8. Houd reserves aan voor een pandemie: Quarantaine vertraagt ​​de ziekte, maar kost veel productie. Het Veiligheidsbeleid verlaagt de kans op incidenten.
9. Op planeten met een atmosfeer kun je windturbines bouwen als energiereserve: tijdens komeetstof staan ​​de zonnepanelen drie rondes stil. Bewaar metaal voor reparaties na een aardbeving.

## 14. Technische structuur (voor ontwikkelaars)

- `js/logic.js` bevat regels en berekeningen en draait ook in Node (voor server en tests).
- `js/render.js` tekent de kaart. Langzame animaties lopen via een timer in plaats van elk frame.
- `js/main.js` verbindt interface, invoer, spelstatus en multiplayer.
- `server.js` gebruikt alleen ingebouwde knooppunten (`http`, `fs`, `path`, `crypto`, `zlib`) en levert beveiligingsheaders inclusief inhoudbeveiligingsbeleid. Het is bedoeld voor lokaal spelen en testen.
- `worker.js` brengt hetzelfde spel en dezelfde multiplayer-API naar Freebuff Sites (Cloudflare Worker). Kamers worden daar opgeslagen in de D1-database `DB`.
- Eindpunten voor meerdere spelers: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. Berichten voor live updates worden uitgevoerd via door de server verzonden gebeurtenissen (stream), het token wordt in de `Authorization` header geplaatst.
- Opslaglocatie van lokale multiplayergegevens: `data/multiplayer.json` (wijzigbaar via `EXO_DATA_DIR`).
- `scripts/build.js` bundelt de scripts van `js/` naar `js/app.bundle.js` zonder afhankelijkheden en verwijdert opmerkingen, inspringingen en lege regels; tekenreeksen, sjabloontekenreeksen, reguliere expressies en regeleinden blijven ongewijzigd. De taalpakketten in `js/lang/` zijn niet gebundeld; ze worden één voor één geladen bij het starten en wanneer de taal verandert. Voer `node scripts/build.js` uit na elke wijziging aan scripts of teksten.
- De in-game gids en de startschermknop "Lees de spelgids" (tussen de taalkeuze en de afspeelopties) laden de Markdown-bestanden vanaf `docs/` (op de website onder `/docs/`); een kleine renderer in `js/main.js` zet ze om in veilige HTML.
- Versiebeheer: `VERSION`, `CHANGELOG.md` en Git-tags `vMAJOR.MINOR.PATCH` (zie README).

## 15. Licentie

Exo-Manager – Copyright © 2026 Digiseb. Gratis software onder de GNU General Public License, versie 3 (`GPL-3.0-only`). Zie [`LICENSE`](../LICENSE).
