# Exo-Manager – Spilguide og dokumentation

[English](SPIELANLEITUNG.en.md) · [Deutsch](SPIELANLEITUNG.md) · [Français](SPIELANLEITUNG.fr.md) · [Español](SPIELANLEITUNG.es.md) · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · [Klingon](SPIELANLEITUNG.tlh.md) · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · [Suomi](SPIELANLEITUNG.fi.md) · [Polski](SPIELANLEITUNG.pl.md) · **Dansk** · [Nederlands](SPIELANLEITUNG.nl.md) · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · [Slovenščina](SPIELANLEITUNG.sl.md) · [Čeština](SPIELANLEITUNG.cs.md) · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · [Hrvatski](SPIELANLEITUNG.hr.md)

Denne guide beskriver, hvordan man spiller Exo-Manager, hvilke regler der gælder, og hvordan grænsefladen er organiseret.

![Titelbillede: En natkoloni på Kepler-442 f](../images/titelbild.jpg)

## 1. Målet med spillet

Du leder en koloni på en fremmed planet. Når du bekæmper sult, vandmangel, iltmangel, strømmangel, sygdomme og vilde dyr, vokser din boplads fra runde til runde.

- **Kampagne:** tre missioner, der låser op efter hinanden.
  - **Landing** (tutorial): mål 60 indbyggere, en kort introduktion til terræn, aflejringer og forbindelser.
  - **Udbrud:** mål 75 indbyggere, start med forberedte bygninger og et hegn.
  - **Udholdenhed:** mål 90 indbyggere, en stor koloni under hårde forhold.
- **Fri leg:** sandkasse uden et missionsmål. Fra 100 indbyggere tæller målet som nået, men du kan blive ved med at bygge.
- **Multiplayer:** 2-4 spillere på en delt planet. Antallet af runder kommer fra spiltilstanden (hurtig 8, standard 16, hård 24) Derefter spiller I sammen, og der er ingen enkelt vinder.

En mission er vundet, så snart målgruppen er nået. Det går tabt, når ingen indbygger længere er i live.

## 2. Startskærm

Startskærmen åbner med et lille "Velkommen". Vælg derefter dit sprog med sprogknapperne (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). Med arabisk og hebraisk kører grænsefladen fra højre mod venstre. Hvis browseren ikke rapporterer noget understøttet sprog, er engelsk valgt som standard.

Vælg derefter en af ​​tre muligheder:

- **Ny enkeltspiller:** åbner opsætningen for en ny koloni. Der angiver du dit navn og koloninavn, vælger en planet og en spiltilstand til frit spil og starter kampagnen eller frit spil. Uden en konto vises login eller kontooprettelse først.
- **Fortsæt enkeltspiller:** åbner dine gemte spil med automatisk lagring og op til 10 egne lagringspladser pr. konto. Spillet gemmer automatisk efter næsten hver handling. Med "Gem" opretter du din egen slot. Uden en konto vises login først.
- **Multiplayer-tilstand:** åbner multiplayer-siden. Der opretter du et rum eller tilslutter dig med en værelseskode. Værten vælger spiltilstanden, når du opretter rummet. På den offentliggjorte hjemmeside kører multiplayer uden din egen server; lokalt skal du bruge `node server.js`.

Flere oplysninger:

- **Konti:** opret en konto eller log ind med brugernavn og kode. Koden vises én gang og fungerer som en adgangskode. Hold det sikkert. Konti og gemmer findes kun i browseren (localStorage). Hvis du sletter browserdataene, er de væk. Multiplayer behøver ikke en konto.
- **Kampagne:** liste over missioner med fremskridt. En mission låses først op, efter at den forrige er vundet.
- **Spiltilstand:** i frit spil og multiplayer vælger du Hurtig, Standard eller Hård. Tilstanden indstiller startressourcer og forbrug, og i multiplayer også antallet af runder; kampagnen har faste værdier.
- **Guide på startsiden:** knappen "Læs spilguiden" mellem sprogvalget og de tre spillemuligheder åbner guiden på det valgte sprog uden at starte et spil.
- **Guide i spillet:** "Guide"-knappen øverst i overskriften åbner spilguiden på det valgte sprog uden at forlade spillet. Luk den med "Luk", `Esc` eller et klik ved siden af.
- **Sprog:** startskærmen viser 44 sprogknapper; med arabisk og hebraisk kører grænsefladen fra højre mod venstre. I spillet ændrer du sproget øverst til højre. "Tilbage" vender tilbage fra et hvilket som helst undervindue til startskærmen.

## 3. Planeterne

Hver planet har sit eget terræn, sine egne aflejringer og sin egen vandkilde.

| Planet | Atmosfære | Vand | Dyr | Særlige funktioner |
| --- | --- | --- | --- | --- |
| Kepler-442 b | tynd, med ilt | is | ja | vindmøller fungerer, hegn er nødvendigt, balancerede aflejringer |
| Gaia-7 | åndbar | damme | ja | dampumper på damfliser, lidt rigere aflejringer, færre kratere |
| Erebus-9 | tæt, uden ilt | dybe brønde | ingen | dybe brøndpumper, mange kratere, rige malmforekomster, intet hegn nødvendigt |
| Nyx-4 | ingen | is | ingen | vindmøller låst, strøm kommer kun fra basen og solpaneler, rige siliciumaflejringer, intet hegn nødvendigt |

Terræntyper: **klippe**, **regolit**, **sand**, **krater** og, på Gaia-7, **dam**. Kratere er altid låst. Aflejringer er **malm**, **silicium** og **is** (kun på isplaneter). Hver indbetaling kan kun bygges på én gang; antallet af indskud på kortet er begrænset.

## 4. Hvordan man styrer spillet

- **Mus eller finger:** Vælg en kategori i byggelinjen, klik derefter på et byggekort, og klik derefter på en flise på kortet. Ved at klikke på en eksisterende bygning åbnes bygningsinformationen.
- **Annuller:** `Esc` eller et andet klik på det samme byggekort.
- **Genvejstaster:** `1` til `6` vælg byggekortene for den åbne kategori. `N` starter næste runde.
- **Kort efter tastatur:** tryk på `Tab` for at fokusere kortet, brug piletasterne til at flytte markøren og `Enter` eller `Space` for at bygge videre på eller vælge flisen. Tryk på `M` eller brug knappen "Gå til kort" for at hoppe tilbage til kortet hvor som helst.
- **Skærmlæser og fokus:** `Tab` når alle knapper, felter og kortet; det første fokus er "Spring til hovedindhold". Synlige fokuskonturer viser den aktuelle position. Statusbjælker, statusmeddelelser og feltet under kortmarkøren er mærket til skærmlæsere. Når kortet får fokus og ved hver markørbevægelse, læses flisen gennem en separat meddelelse. Planet- og bygningskategorier kan ændres med piletasterne.
- **Mobil:** på smalle skærme sidder byggelinjen direkte under kortet; balance og sidebjælke følger nedenfor. Tekst og knapper er større for bedre læsbarhed og berøringskontrol. I vejledningen (Landingsmission) sidder vejledningsassistenten på smalle skærme direkte under kortet, mellem kortet og byggebjælken; på store skærme bliver den i sidebjælken.
- Genvejstaster virker kun under et kørende spil og ikke mens du skriver i et inputfelt.
- **Kortzoom og panorering:** Kortet er 22 × 18 fliser; ved 100 % ser du 16 × 12 fliser og skal bevæge dig hen over kortet. Brug musehjulet, en bevægelse med to fingre eller tasterne `+` og `−` til at zoome ind og ud af kortet (op til 300 %). Træk kortet med venstre, højre eller midterste museknap (eller en finger) for at flytte visningen, også ved 100 %. De gennemsigtige pileknapper i toppen, bunden, venstre og højre kant flytter kortet med én flise hver. Knapperne nederst til højre på kortet viser zoomniveauet og nulstiller det til 100 % med et enkelt klik (tast `0`).

## 5. Sådan fungerer en runde

En runde kører i en fast rækkefølge, så snart du trykker på "Næste runde" eller skriver `N`:

1. Bygninger producerer og forbruger råvarer, energi og vand.
2. Mad og ilt forbruges; mangel sænker tilfredshed og sundhed. Medicin indtages kun under infektioner.
3. Hændelser kan ske (dyreangreb, infektioner, uheld, hændelser og pandemier).
4. Alder og fødsler: voksne bliver ældre og dør af alderdom; børn bliver voksne efter 3 omgange og stifter så familie. Fødsler fortsætter selv med fuld bolig.
5. Vedligeholdelse: hver bygning betaler 1 metal hver anden runde, forskudt: halvdelen af ​​bygningerne betaler denne runde, den anden halvdel næste runde. Uden metal slides bygningen og bliver en ruin ved 0 %.
6. Omgangen øges med én.

**prognosen** og **balancen** til højre viser, hvad der vil ske inden runden. Tiplinjen under kortet forklarer fejl og konsekvenser.

## 6. Råvarer og indikatorer

**Spiltilstande (frit spil og multiplayer):** tilstanden skalerer startressourcerne og forbruget pr. person. Antallet af runder gælder kun i multiplayer; frit spil har ingen rundegrænse. Kampagnen bruger faste værdier.

| Mode | Runder (multiplayer) | Start ressourcer | Forbrug pr. person |
| --- | --- | --- | --- |
| Hurtig | 8 | ×1,5 (270 O₂, 390 mad, 360 vand, 120 energi, 90 metal, 12 halvledere) | × 1,0 |
| Standard | 16 | ×1,0 (180 O₂, 260 mad, 240 vand, 80 energi, 60 metal, 8 halvledere) | × 0,6 |
| Hård | 24 | ×0,8 (144 O₂, 208 mad, 192 vand, 64 energi, 48 metal, 6 halvledere) | × 0,6 |

Startressourcefaktoren gælder også for medicin, malm, silicium og is (Standard: 4 / 2 / 2 / 2). Forbrug pr. person gælder for mad, vand og ilt og er rundet op; bygningsvedligeholdelse og forbrug af levesteder forbliver uændret. Kampagnen bruger ×1.0.

- **O₂ (ilt):** hver indbygger trækker vejret 1 O₂ pr. runde (gange tilstandsfaktoren), og hvert habitat har brug for 1 O₂ ekstra. Hvis bestanden falder til 0, dør en indbygger.
- **Mad:** voksne spiser 2, børn 1 mad pr. runde (gange tilstandsfaktoren). En mangel sænker tilfredshed og sundhed.
- **Vand:** voksne har brug for 2, børn 1 vand pr. runde (gange tilstandsfaktoren). Vand når kun indbyggere i basen og i forbundne levesteder. Hvert habitat har brug for 1 vand, og drivhuse og klinikker forbruger også vand. Hvis der ikke er nok vand, bliver folk først forsynet, så boliger, så drivhuse og klinikker.
- **Energi:** basen leverer 20 energi pr. runde. Under en energimangel arbejder faciliteterne på halv effekt. Efter et kometnedslag formørker støv himlen i 3 runder: Solpaneler producerer derefter ingen strøm, og kun vindmøller og levesteder forsyner kolonien (på planeter uden atmosfære er det kun basen og levestederne, der gør det).
- **Medicin og sundhed:** klinikken producerer medicin og løfter sundheden. Medicin beskytter mod infektioner.
- **Malm, silicium, is:** udvundet i miner og i issugeren og forarbejdet i smelter, halvlederanlæg og vandværk.
- **Metal og halvledere:** byggemateriale til næsten alle bygninger og til reparationer.
- **Spildevand og affald:** spildevand kommer fra mennesker og hjem, affald fra mennesker og driftsanlæg. For meget spildevand øger infektionsrisikoen, for meget spild sænker hygiejnen.

## 7. Bygninger

Bygninger låses op ved at spille: i starten er kun Ilt-habitat fri (plus forbindelsesbrikker). Den første bygning låser de næste bygninger op; ruiner forbliver ulåste. Ilt-habitat → Habitat, Drivhus, Sikkerhedshegn, Solcellepanel, Vandbehandlingsanlæg, Issuger/Dybbrøndspumpe/Damvandspumpe; Solcellepanel → Vindmølle; Habitat → Malmmine; Malmmine → Siliciumbrud, Smelteværk; Siliciumbrud + Smelteværk → Halvlederfabrik; Habitat + Drivhus → Klinik og laboratorium; Vandbehandlingsanlæg + Habitat → Spildevandsrensningsanlæg; Drivhus + Vandbehandlingsanlæg → Genbrugsstation; Halvlederfabrik + Klinik og laboratorium → Forskningslaboratorium.

Alle bygninger har brug for en forbindelse til basen, undtagen selve basen. Bygninger direkte ved siden af ​​basen eller ved siden af ​​en tilsluttet bygning forbindes automatisk. Til mellemrum lægger du **forbindelsesfliser** (2 metal). En tilslutningsflise bærer sti, strømkabel og vandrør sammen. Bygninger giver forbindelsen videre. Bygninger rives aldrig ned; ved 0 % tilstand er de ruiner og kan repareres.

Værdier gælder pr. runde. "Mangel" betyder energimangel (halv effekt).

| Bygning | Koste | Arbejdere | Effekt | Forbrug | Terræn |
| --- | --- | --- | --- | --- | --- |
| Habitat | 6 metal, 1 halvleder | 0 | +15 energi, +10 bolig, +2 tilfredshed | 1 02, 1 vand | rock, regolith |
| Ilt-habitat | 6 metal, 2 halvledere | 2 | +40 O₂ (mangel: +20) | 6 energi | klippe |
| Drivhus | 5 metal, 1 halvleder | 2 | +40 mad, +3 O₂ (mangel: +20, +0) | 10 vand, 6 energi | regolith, sand |
| Klinik og laboratorium | 8 metal, 2 halvledere | 2 | +2 medicin, +3 sundhed (mangel: +0) | 4 vand, 4 energi | rock, regolith |
| Solcellepanel | 4 metal, 2 halvledere | 1 | +25 energi | – | sand, regolit |
| Vindmølle | 5 metal, 1 halvleder | 1 | +20 energi (kun med atmosfære) | – | rock, regolith |
| Malmmine | 6 metal | 2 | +8 malm (mangel: +4) | 6 energi | sten, regolit med malm |
| Siliciumbrud | 6 metal | 2 | +3 silicium (mangel: +2) | 6 energi | sand, regolit med silicium |
| Issuger | 5 metal | 2 | +4 is (mangel: +2) | 6 energi | sten, regolith med is |
| Smelteværk | 6 metal | 2 | op til 5 kørsler: 4 malm → 6 metal (mangel: 2 malm → 3 metal) | 6 energi | rock, regolith |
| Halvlederfabrik | 8 metal | 2 | op til 5 kørsler: 4 silicium → 1 halvleder | 6 energi | rock, regolith |
| Vandbehandlingsanlæg | 6 metal, 1 halvleder | 2 | op til 5 kørsler: +20 vand pr. løbetur (mangel: +10); is: 2 is pr. løb; flydende planeter: 1 kørsel pr. pumpe | 6 energi | rock, regolith |
| Dybbrøndspumpe | 5 metal | 2 | leverer 1 løb råvand til et vandværk | 6 energi | sten, regolit, sand (Erebus-9) |
| Damvandspumpe | 5 metal | 2 | leverer 1 løb råvand til et vandværk | 6 energi | Kun damfliser (Gaia-7) |
| Spildevandsrensningsanlæg | 8 metal, 1 halvleder | 2 | renser 120 spildevand → 80 vand (mangel: 60 → 40) | 6 energi | klippe |
| Genbrugsstation | 8 metal, 1 halvleder | 2 | renser 60 affald → 2 metal (mangel: 30 affald → 0 metal) | 6 energi | rock, regolith |
| Forbindelse | 2 metal | 0 | sti, kabel og rør på én flise | – | intet krater, ingen dam |
| Sikkerhedshegn | 4 metal | 0 | lukker kolonien med hegnsfliser, bygninger og markkant | – | gratis fliser (ingen krater, ingen dam) eller bygning (også på en dam) |

Vedligeholdelse: hver driftsbygning betaler 1 metal hver anden omgang. Uden metal øges sliddet. Reparation koster 1 metal pr. påbegyndt 20 % af manglende stand, højst 5 metal.

### Hegnsregler

- Hegnsfliser forbinder til nabo hegnsfliser og til bygninger.
- Et hegn på en bygning og en bygning på en hegnsflise er tilladt. Begge tæller som en væg.
- Der lukkes et hegn, der ender ved markkanten.
- Kolonien er sikker, når basen og alle bygninger ligger inde i et lukket område, og der stadig er fri jord udenfor. Et enkelt hegn på et hjørne lukker intet.
- På planeter uden dyr (Erebus-9, Nyx-4) er der ikke behov for hegn.

## 8. Befolkning og arbejdere

- **Bolig:** basen byder på 50 pladser, hver habitat +10. Displayet viser belægning og hygiejne. 80–100 % af den leverede kapacitet tæller som optimalt og giver tilfredshed. Over det er overbelægning og sænker tilfredshed, sundhed og hygiejne.
- **Vand og boliger:** et usammenhængende habitat tæller ikke som leveret. Indbyggernes vandbehov afhænger af de forsynede mennesker.
- **Børn, alder og fødsler:** voksne ældes med 1 hver runde og dør af alderdom efter 30 runder (startpopulationen er jævnt fordelt over dette spænd). Fødsler fortsætter altid – også uden fri bolig; boliger begrænser dem ikke. Før hver runde viser prognosen, hvor mange fødsler man kan forvente, og hvor mange voksne der dør af alderdom. Børn bliver voksne efter 3 omgange. Fødsler pauser kun under mangel, med tilfredshed under 50, helbred under 40 eller under en pandemi.
- **Overbelægning:** fødsler uden ny bolig forårsager overbelægning. Det koster tilfredshed, sundhed og hygiejne; ekstrem overbefolkning fører til sundhedssammenbrud. Nye levesteder eller en politik, der sænker fødsler, hjælper.
- **Balanceret dødelighed:** Målet er en balance mellem fødsler og dødsfald i alderdommen. Familie rejser fødsler; Kønsopdeling og prævention sænker dem.
- **Arbejdere:** hver bygning har brug for arbejdere (se tabel). Hvis de voksne ikke rækker til alle job, fungerer alle faciliteter forholdsmæssigt svagere (effektivitet = voksne ÷ job). Karantænepolitikken sænker produktionen af ​​alle faciliteter til 45 %. Bygningsoplysningerne viser det faktiske udbytte og procentdelen.
- **Affald og hygiejne:** mennesker og kørende faciliteter producerer affald. Genbrugsstationen renser den. Over 100 affald, hygiejne falder; med meget affald falder helbredet også.

## 9. Politik

Du vælger én politik til enhver tid. Det gælder med det samme til næste runde.

| Politik | Effekt |
| --- | --- |
| Balanceret | Ingen fordele eller ulemper |
| Forsyning | +2 mad, +2 vand, +1 O₂ pr. runde |
| Udvidelse | +25 % malm, silicium, is, metal og halvledere (rundet op) |
| Sikkerhed | +2 sundhed, dyreangreb 2 niveauer svagere, infektioner kræver 1 medicin mindre (mindst 1) |
| Familie | +50 % fødselsfremgang, +1 tilfredshed pr. runde |
| Kønsopdeling | −50 % fødselsfremgang, −2 tilfredshed pr. runde (modstykke til familie) |
| Prævention | −75 % fødselsfremgang, −3 tilfredshed pr. runde (politisk værktøj mod overbefolkning) |
| Karantæne | −55 % output (alle faciliteter kører med 45 % output), −4 tilfredshed pr. runde; bremser pandemier og forkorter udbrud |

## 10. Begivenheder

På planeter med dyr kan dyr angribe. Et lukket hegn holder dem ude. Infektioner koster medicin og sundhed; klinikker og hygiejnehjælp. Missionerne har faste begivenheder i visse runder; prognosen viser, hvad der truer i den aktuelle runde.

Små historier kan ramme kolonien når som helst: en arbejdsulykke, et farligt spil, en morder, en eksploderende bygning eller et iltlæk. Nogle af dem dræber beboere. Sikkerhedspolitikken sænker risikoen for hændelser, og vagterne fanger en morder. En pandemi bryder ud uden en vaccine og varer flere omgange. Uden isolation dræber det beboere hver runde. Karantænepolitikken bremser spredningen, forkorter udbruddet og reducerer dødsfaldene til en brøkdel – men alle faciliteter arbejder derefter med kun 45 % output (-55 % produktivitet), og tilfredsheden falder med 4 pr. runde. Fødsler holder pause under en pandemi.

Et kometnedslag formørker himlen i 3 runder: Solpaneler producerer ingen strøm, og kun vindmøller og habitater leverer stadig energi (på planeter uden atmosfære er det kun basen og habitaterne, der gør det). Et jordskælv beskadiger mange bygninger på én gang; nogle bliver ruiner og skal repareres. Sikkerhedspolitikken reducerer risikoen for begge dele.

Lykkebegivenheder er det positive modstykke til hændelser. Der er højst én lykke pr. runde, og aldrig i samme runde som en hændelse, dyreangreb, infektion eller pandemi. Et fragtskib fra Jorden bringer mad, vand og slik – tilfredsheden stiger. En høstvelsignelse giver mere mad. Et meteorregn giver metal og halvledere. Et bryllupsboom løfter tilfredshed og fødselsfremgang. En spontan festival vækker tilfredshed og koster noget mad. Et medicinsk team fra Jorden bringer medicin og forbedrer sundheden. Trusselspanelet viser chancen i sit eget indlæg kaldet held; der er ingen held i selvstudiet.

## 11. Multiplayer

1. Åbn den offentliggjorte hjemmeside <https://exo-manager.freebuff.site>. Multiplayer-serveren er allerede inkluderet der. Start det lokalt med `node server.js` og åbn spillet via serveradressen (f.eks. `http://localhost:3000`).
2. Indtast dit navn på startskærmen under "Multiplayer", vælg planet, antal spillere (2–4) og spiltilstand og tryk på "Opret rum". Du får en værelseskode på 5 tegn.
3. De andre spillere deltager med værelseskoden.
4. Værten starter spillet.

Regler i multiplayer:

- Alle spiller på den samme planet. Hver brik og hver indbetaling kan kun bruges af én spiller. Indskud har en delt bestand og udvindes af alle spillere sammen.
- Hver spiller har deres egen base og spiltilstand. Du bygger i dit eget område; serveren kontrollerer hver handling.
- **Handel:** Tilbyd råvarer eller accepter et tilbud. Op til 5 åbne tilbud pr. spiller er mulige. Retfærdige handler giver +3 tilfredshed til begge sider; ensidige tilbud koster afsenderen 5 tilfredshed.
- **Runder:** når du er færdig, skal du trykke på "Klar til næste runde". Runden starter så snart alle er klar. En spiller, der ikke sender noget livstegn i mere end 15 sekunder (f.eks. fordi browseren er lukket), tæller som klar og blokerer ikke runden. Hvis alle spillere er væk, fortsætter ingen runde.
- Antallet af runder kommer fra spiltilstanden: Hurtig 8, Standard 16, Hård 24. Efter sidste runde vurderes kolonierne sammen; der er ingen enkelt vinder.
- Ingen konto nødvendig: Multiplayer husker din plads i browseren. Efter en genindlæsning (F5) vender du automatisk tilbage til det samme rum og din plads, så længe spillet kører.
- **Sessionslink:** i lobbyen og under spillet kopierer "Kopiér sessionslink" et link, der indeholder rumkoden og din personlige adgang. Åbn den i den samme eller en anden browser (f.eks. en anden fane eller enhed) for at fortsætte som den samme afspiller. Adgangen sidder i URL-fragmentet efter `#` og sendes ikke til serveren som en del af adressen; spillet sender det kun i `Authorization`-headeren eller anmodningsteksten. Del ikke linket med andre spillere, ellers vil de overtage din plads.

## 12. Lagring af spil og konti

- Spillet gemmer automatisk i browseren efter hver handling.
- Med "Gem" opretter du også din egen gemme (op til 10).
- Konti er bundet lokalt til browseren: brugernavn og 8-tegns kode (format `XXXX-XXXX`). Koden behandles som en adgangskode og vises kun én gang.
- Multiplayer-rum og spiltilstande gemmes på serveren (lokalt i mappen `data/`, på webstedet i D1-databasen); browseren husker kun din plads og session.

## 13. Tips til dine første skridt

1. Byg først et levested for mere bolig og tilfredshed.
2. Sørg for strøm (solcelleanlæg eller vindmølle) og en vandkilde med et vandanlæg.
3. Byg et drivhus til mad og et ilthabitat, før lagrene løber tør.
4. Forbind bygninger i en kæde eller placer dem direkte ved siden af ​​hinanden.
5. Opbevar metal til vedligeholdelse og reparationer.
6. På planeter med dyr skal du bygge et lukket hegn omkring basen og alle bygninger, før de første dyreangreb kommer.
7. Tjek vejrudsigten og tiplinjen før hver runde.
8. Hold reserver til en pandemi: Karantæne bremser sygdommen, men koster meget produktion. Sikkerhedspolitikken reducerer risikoen for hændelser.
9. På planeter med en atmosfære skal du bygge vindmøller som strømreserve: under kometstøv er solarrays inaktive i 3 runder. Opbevar metal til reparationer efter et jordskælv.

## 14. Teknisk struktur (for udviklere)

- `js/logic.js` indeholder regler og beregninger og kører også i Node (til server og test).
- `js/render.js` tegner kortet. Langsomme animationer kører via en timer i stedet for hvert billede.
- `js/main.js` forbinder interface, input, spiltilstand og multiplayer.
- `server.js` bruger kun indbyggede noder (`http`, `fs`, `path`, `crypto`, `zlib`) og leverer sikkerhedsheadere inklusive indholdssikkerhedspolitik. Den er beregnet til lokal leg og test.
- `worker.js` bringer det samme spil og den samme multiplayer API til Freebuff Sites (Cloudflare Worker). Der er lokaler gemt i D1-databasen `DB`.
- Multiplayer-slutpunkter: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. Beskeder til liveopdateringer kører via Server-Sent Events (stream), tokenet går i `Authorization`-headeren.
- Lagerplacering af lokale multiplayer-data: `data/multiplayer.json` (kan ændres via `EXO_DATA_DIR`).
- `scripts/build.js` samler scripts fra `js/` til `js/app.bundle.js` uden afhængigheder og fjerner kommentarer, indrykning og tomme linjer; strenge, skabelonstrenge, regulære udtryk og linjeskift forbliver uændrede. Sprogpakkerne i `js/lang/` er ikke bundtet; de indlæses én ad gangen ved start, og når sproget ændres. Kør `node scripts/build.js` efter hver ændring af scripts eller tekster.
- Guiden i spillet og startskærmknappen "Læs spilguiden" (mellem sprogvalg og afspilningsmuligheder) indlæser Markdown-filerne fra `docs/` (på hjemmesiden under `/docs/`); en lille renderer i `js/main.js` gør dem til sikker HTML.
- Versionering: `VERSION`, `CHANGELOG.md` og Git tags `vMAJOR.MINOR.PATCH` (se README).

## 15. Licens

Exo-Manager – Copyright © 2026 Digiseb. Gratis software under GNU General Public License, version 3 (`GPL-3.0-only`). Se [`LICENSE`](../LICENSE).
