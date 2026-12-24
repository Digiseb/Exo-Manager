# Exo-Manager – Spelguide och dokumentation

[English](SPIELANLEITUNG.en.md) · [Deutsch](SPIELANLEITUNG.md) · [Français](SPIELANLEITUNG.fr.md) · [Español](SPIELANLEITUNG.es.md) · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · [Klingon](SPIELANLEITUNG.tlh.md) · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · **Svenska** · [Suomi](SPIELANLEITUNG.fi.md) · [Polski](SPIELANLEITUNG.pl.md) · [Dansk](SPIELANLEITUNG.da.md) · [Nederlands](SPIELANLEITUNG.nl.md) · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · [Slovenščina](SPIELANLEITUNG.sl.md) · [Čeština](SPIELANLEITUNG.cs.md) · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · [Hrvatski](SPIELANLEITUNG.hr.md)

Den här guiden beskriver hur man spelar Exo-Manager, vilka regler som gäller och hur gränssnittet är organiserat.

![Titelbild: En nattkoloni på Kepler-442 f](../images/titelbild.jpg)

## 1. Målet med spelet

Du leder en koloni på en främmande planet. Bekämpa hunger, vattenbrist, syrebrist, strömbrist, sjukdomar och vilda djur, din bosättning växer från omgång till omgång.

- **Kampanj:** tre uppdrag som låser upp ett efter ett.
  - **Landning** (handledning): mål 60 invånare, en kort introduktion till terräng, avlagringar och förbindelser.
  - **Utbrott:** rikta in sig på 75 invånare, börja med iordningställda byggnader och ett staket.
  - **Uthållighet:** mål 90 invånare, en stor koloni under svåra förhållanden.
- **Fritt spel:** sandlåda utan ett uppdragsmål. Från 100 invånare räknas målet som uppnått, men du kan fortsätta bygga.
- **Multiplayer:** 2–4 spelare på en delad planet. Antalet omgångar kommer från spelläget (snabb 8, standard 16, hård 24) Sedan spelar ni tillsammans, och det finns ingen enskild vinnare.

Ett uppdrag är vunnet så snart målpopulationen är nådd. Den går förlorad när ingen invånare längre lever.

## 2. Startskärm

Startskärmen öppnas med ett litet "Välkommen". Välj sedan ditt språk med språkknapparna (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). Med arabiska och hebreiska går gränssnittet från höger till vänster. Om webbläsaren inte rapporterar att språket stöds är engelska valt som standard.

Välj sedan ett av tre alternativ:

- **Ny singelspelare:** öppnar inställningarna för en ny koloni. Där anger du ditt namn och koloninamn, väljer en planet och ett spelläge för fritt spel, och startar kampanjen eller fritt spel. Utan ett konto visas inloggning eller kontoskapande först.
- **Fortsätt enspelare:** öppnar dina sparade spel med autospara och upp till 10 egna sparplatser per konto. Spelet sparas automatiskt efter nästan varje åtgärd. Med "Spara" skapar du din egen slot. Utan ett konto visas inloggningen först.
- **Multiplayer-läge:** öppnar flerspelarsidan. Där skapar du ett rum eller går med med en rumskod. Värden väljer spelläge när du skapar rummet. På den publicerade webbplatsen körs multiplayer utan din egen server; lokalt behöver du `node server.js`.

Mer information:

- **Konton:** skapa ett konto eller logga in med användarnamn och kod. Koden visas en gång och fungerar som ett lösenord. Håll det säkert. Konton och sparningar finns bara i webbläsaren (localStorage). Om du raderar webbläsardata är de borta. Multiplayer behöver inget konto.
- **Kampanj:** lista över uppdrag med framsteg. Ett uppdrag låses upp först efter att det föregående har vunnits.
- **Spelläge:** i fritt spel och multiplayer väljer du Fast, Standard eller Hard. Läget ställer in startresurser och förbrukning, och i multiplayer även antalet omgångar; kampanjen har fasta värden.
- **Guide på startsidan:** knappen "Läs spelguiden" mellan språkvalet och de tre spelalternativen öppnar guiden på det valda språket utan att starta ett spel.
- **Guide i spelet:** "Guide"-knappen längst upp i rubriken öppnar spelguiden på det valda språket utan att lämna spelet. Stäng den med "Stäng", `Esc` eller ett klick bredvid den.
- **Språk:** startskärmen visar 44 språkknappar; med arabiska och hebreiska går gränssnittet från höger till vänster. I spelet ändrar du språk uppe till höger. "Tillbaka" återgår från vilket underfönster som helst till startskärmen.

## 3. Planeterna

Varje planet har sin egen terräng, sina egna avlagringar och sin egen vattenkälla.

| Planet | Atmosfär | Vatten | Djur | Specialfunktioner |
| --- | --- | --- | --- | --- |
| Kepler-442 b | tunn, med syre | is | ja | vindkraftverk fungerar, staket behövs, balanserade avlagringar |
| Gaia-7 | andas | dammar | ja | dammpumpar på dammplattor, lite rikare avlagringar, färre kratrar |
| Erebus-9 | tät, utan syre | djupa brunnar | inga | djupa brunnspumpar, många kratrar, rika malmfyndigheter, inget staket behövs |
| Nyx-4 | ingen | is | inga | vindkraftverk låsta, ström kommer bara från basen och solpaneler, rika kiselavlagringar, inget staket behövs |

Terrängtyper: **sten**, **regolit**, **sand**, **krater** och, på Gaia-7, **damm**. Kratrar är alltid låsta. Fyndigheterna är **malm**, **kisel** och **is** (endast på isplaneter). Varje insättning kan endast byggas på en gång; antalet insättningar på kartan är begränsat.

## 4. Hur man styr spelet

- **Mus eller finger:** i byggfältet välj en kategori, klicka sedan på ett byggkort och klicka sedan på en bricka på kartan. Genom att klicka på en befintlig byggnad öppnas byggnadsinformationen.
- **Avbryt:** `Esc` eller ett annat klick på samma byggkort.
- **Snabbtangenter:** `1` till `6` välj byggkort för den öppna kategorin. `N` börjar nästa omgång.
- **Karta med tangentbord:** tryck på `Tab` för att fokusera kartan, använd piltangenterna för att flytta markören och `Enter` eller `Space` för att bygga på eller välja brickan. Tryck på `M` eller använd knappen "Gå till karta" för att hoppa tillbaka till kartan var som helst.
- **Skärmläsare och fokus:** `Tab` når alla knappar, fält och kartan; det första fokuset är "Hoppa över till huvudinnehåll". Synliga fokuskonturer visar den aktuella positionen. Förloppsindikatorer, statusmeddelanden och fältet under kartmarkören är märkta för skärmläsare. När kartan får fokus och vid varje markörrörelse läses brickan genom ett separat meddelande. Planet- och byggnadskategorier kan ändras med piltangenterna.
- **Mobil:** på smala skärmar sitter byggfältet direkt under kartan; balans och sidofält följer nedan. Text och knappar är större för bättre läsbarhet och pekkontroll. I handledningen (Landningsuppdraget) sitter handledningsassistenten på smala skärmar direkt under kartan, mellan kartan och byggfältet; på stora skärmar stannar den i sidofältet.
- Snabbtangenter fungerar bara under ett pågående spel och inte när du skriver i ett inmatningsfält.
- **Zooma och panorera kartan:** Kartan är 22 × 18 brickor; vid 100 % ser du 16 × 12 brickor och måste flytta över kartan. Använd mushjulet, en gest med två fingrar eller knapparna `+` och `−` för att zooma in och ut ur kartan (upp till 300 %). Dra kartan med vänster-, höger- eller mellersta musknappen (eller ett finger) för att flytta vyn, också med 100 %. De genomskinliga pilknapparna i den övre, nedre, vänstra och högra kanten flyttar kartan med en ruta vardera. Knapparna längst ner till höger på kartan visar zoomnivån och återställer den till 100 % med ett klick (knapp `0`).

## 5. Hur en runda fungerar

En omgång körs i en fast ordning så fort du trycker på "Nästa omgång" eller skriver `N`:

1. Byggnader producerar och förbrukar råvaror, energi och vatten.
2. Mat och syre förbrukas; brister sänker tillfredsställelse och hälsa. Medicin konsumeras endast under infektioner.
3. Händelser kan inträffa (djurattacker, infektioner, oväntade händelser, incidenter och pandemier).
4. Ålder och födslar: vuxna blir äldre och dör av ålderdom; barn blir vuxna efter 3 omgångar och bildar sedan familjer. Förlossningarna fortsätter även med fullt boende.
5. Underhåll: varje byggnad betalar 1 metall varannan omgång, förskjutet: hälften av byggnaderna betalar denna omgång, den andra hälften nästa omgång. Utan metall slits byggnaden och blir en ruin vid 0 %.
6. Omgången ökar med ett.

**prognosen** och **balansen** till höger visar vad som kommer att hända inför omgången. Ledtråden under kartan förklarar fel och konsekvenser.

## 6. Råvaror och indikatorer

**Spellägen (fritt spel och multiplayer):** läget skalar startresurserna och förbrukningen per person. Antalet omgångar gäller endast i multiplayer; fritt spel har ingen rundagräns. Kampanjen använder fasta värden.

| Läge | Omgångar (flerspelare) | Startresurser | Förbrukning per person |
| --- | --- | --- | --- |
| Snabb | 8 | ×1,5 (270 O₂, 390 mat, 360 vatten, 120 energi, 90 metall, 12 halvledare) | × 1,0 |
| Standard | 16 | ×1,0 (180 O₂, 260 mat, 240 vatten, 80 energi, 60 metall, 8 halvledare) | ×0,6 |
| Hård | 24 | ×0,8 (144 O₂, 208 mat, 192 vatten, 64 energi, 48 metall, 6 halvledare) | ×0,6 |

Startresursfaktorn gäller även medicin, malm, kisel och is (Standard: 4 / 2 / 2 / 2). Förbrukningen per person gäller mat, vatten och syre och är avrundad; byggnadsskötsel och konsumtion av livsmiljöer förblir oförändrade. Kampanjen använder ×1.0.

- **O₂ (syre):** varje invånare andas 1 O₂ per runda (gånger lägesfaktorn), och varje livsmiljö behöver 1 O₂ extra. Om beståndet faller till 0 dör en invånare.
- **Mat:** vuxna äter 2, barn 1 mat per runda (ggr lägesfaktorn). Brist sänker tillfredsställelse och hälsa.
- **Vatten:** vuxna behöver 2, barn 1 vatten per runda (ggr lägesfaktorn). Vatten når endast invånare i basen och i sammanhängande livsmiljöer. Varje livsmiljö behöver 1 vatten, och växthus och kliniker förbrukar också vatten. Om vattnet inte räcker till, tillförs människor först, sedan hem, sedan växthus och kliniker.
- **Energi:** basen levererar 20 energi per omgång. Under en energibrist arbetar anläggningar på halv effekt. Efter ett kometnedslag mörknar damm himlen i 3 omgångar: solpaneler producerar då ingen ström, och bara vindkraftverk och livsmiljöer försörjer kolonin (på planeter utan atmosfär gör bara basen och livsmiljöerna det).
- **Medicin och hälsa:** kliniken producerar medicin och höjer hälsan. Medicin skyddar mot infektioner.
- **Malm, kisel, is:** utvinns i gruvor och i isextraktorn och bearbetas i smältverket, halvledarverket och vattenverket.
- **Metall och halvledare:** byggmaterial för nästan alla byggnader och för reparationer.
- **Avloppsvatten och avfall:** avloppsvatten kommer från människor och hem, avfall från människor och driftanläggningar. För mycket avloppsvatten ökar infektionsrisken, för mycket avfall sänker hygienen.

## 7. Bebyggelse

Byggnader låses upp genom att spela: vid starten är endast Syremiljö ledig (plus anslutningsbrickor). Den första byggnaden låser upp nästa byggnader; ruiner förblir olåsta. Syremiljö → Habitat, Växthus, Säkerhetsstängsel, Solpaneler, Vattenreningsverk, Issug/Djupbrunnspump/Dammvattenpump; Solpaneler → Vindkraftverk; Habitat → Malmgruva; Malmgruva → Kiselbrott, Smältverk; Kiselbrott + Smältverk → Halvledarfabrik; Habitat + Växthus → Klinik och laboratorium; Vattenreningsverk + Habitat → Avloppsreningsverk; Växthus + Vattenreningsverk → Återvinningsstation; Halvledarfabrik + Klinik och laboratorium → Forskningslaboratorium.

Alla byggnader behöver en anslutning till basen, förutom själva basen. Byggnader direkt intill basen eller bredvid en ansluten byggnad ansluts automatiskt. För luckor lägger du **anslutningsplattor** (2 metall). En anslutningsplatta bär bana, strömkabel och vattenrör tillsammans. Byggnader för vidare kopplingen. Byggnader rivs aldrig; vid 0 % skick är de ruiner och kan repareras.

Värden gäller per omgång. "Brist" betyder energibrist (halv effekt).

| Byggnad | Kosta | Arbetare | Effekt | Konsumtion | Terräng |
| --- | --- | --- | --- | --- | --- |
| Habitat | 6 metall, 1 halvledare | 0 | +15 energi, +10 bostäder, +2 tillfredsställelse | 1 O2, 1 vatten | rock, regolit |
| Syremiljö | 6 metall, 2 halvledare | 2 | +40 O₂ (brist: +20) | 6 energi | sten |
| Växthus | 5 metall, 1 halvledare | 2 | +40 mat, +3 O₂ (brist: +20, +0) | 10 vatten, 6 energi | regolit, sand |
| Klinik och laboratorium | 8 metall, 2 halvledare | 2 | +2 medicin, +3 hälsa (brist: +0) | 4 vatten, 4 energi | rock, regolit |
| Solpaneler | 4 metall, 2 halvledare | 1 | +25 energi | – | sand, regolit |
| Vindkraftverk | 5 metall, 1 halvledare | 1 | +20 energi (endast med atmosfär) | – | rock, regolit |
| Malmgruva | 6 metall | 2 | +8 malm (brist: +4) | 6 energi | sten, regolit med malm |
| Kiselbrott | 6 metall | 2 | +3 kisel (brist: +2) | 6 energi | sand, regolit med kisel |
| Issug | 5 metall | 2 | +4 is (brist: +2) | 6 energi | sten, regolit med is |
| Smältverk | 6 metall | 2 | upp till 5 körningar: 4 malm → 6 metall (brist: 2 malm → 3 metall) | 6 energi | rock, regolit |
| Halvledarfabrik | 8 metall | 2 | upp till 5 körningar: 4 kisel → 1 halvledare | 6 energi | rock, regolit |
| Vattenreningsverk | 6 metall, 1 halvledare | 2 | upp till 5 körningar: +20 vatten per körning (brist: +10); is: 2 is per körning; flytande planeter: 1 körning per pump | 6 energi | rock, regolit |
| Djupbrunnspump | 5 metall | 2 | levererar 1 körning råvatten till en vattenanläggning | 6 energi | sten, regolit, sand (Erebus-9) |
| Dammvattenpump | 5 metall | 2 | levererar 1 körning råvatten till en vattenanläggning | 6 energi | Endast dammplattor (Gaia-7) |
| Avloppsreningsverk | 8 metall, 1 halvledare | 2 | renar 120 avloppsvatten → 80 vatten (brist: 60 → 40) | 6 energi | sten |
| Återvinningsstation | 8 metall, 1 halvledare | 2 | renar 60 avfall → 2 metall (brist: 30 avfall → 0 metall) | 6 energi | rock, regolit |
| Anslutning | 2 metall | 0 | bana, kabel och rör på en bricka | – | ingen krater, ingen damm |
| Säkerhetsstängsel | 4 metall | 0 | stänger kolonin med staketplattor, byggnader och åkerkant | – | gratis kakel (ingen krater, ingen damm) eller byggnad (även på en damm) |

Underhåll: varje driftsbyggnad betalar 1 metall varannan omgång. Utan metall ökar slitaget. Reparation kostar 1 metall per påbörjad 20 % av saknat skick, högst 5 metall.

### Stängselregler

- Staketplattor ansluter till angränsande staketplattor och till byggnader.
- Ett staket på en byggnad och en byggnad på en staketskiva är tillåtna. Båda räknas som en vägg.
- Där stängs ett staket som slutar vid åkerkanten.
- Kolonin är säker när basen och alla byggnader ligger inom ett slutet område och det fortfarande finns ledig mark utanför. Ett enda staket på ett hörn stänger ingenting.
- På planeter utan djur (Erebus-9, Nyx-4) behövs inget staket.

## 8. Befolkning och arbetare

- **Bostäder:** basen erbjuder 50 platser, varje livsmiljö +10. Displayen visar beläggning och hygien. 80–100 % av den levererade kapaciteten räknas som optimal och ger tillfredsställelse. Därutöver är trångboddhet och sänker tillfredsställelse, hälsa och hygien.
- **Vatten och bostäder:** en osammanhängande livsmiljö räknas inte som tillförd. Invånarnas vattenbehov beror på de tillförda människorna.
- **Barn, ålder och födslar:** vuxna åldras med 1 varje omgång och dör av ålderdom efter 30 omgångar (startpopulationen är jämnt fördelad över detta spann). Förlossningarna fortsätter alltid – även utan gratis bostad; bostäder begränsar dem inte. Inför varje omgång visar prognosen hur många födslar man kan förvänta sig och hur många vuxna som dör av ålderdom. Barn blir vuxna efter 3 omgångar. Förlossningar pausar endast under brist, med tillfredsställelse under 50, hälsa under 40 eller under en pandemi.
- **Trångboddhet:** förlossningar utan ny bostad orsakar trångboddhet. Det kostar tillfredsställelse, hälsa och hygien; extrem överbefolkning leder till hälsokollaps. Nya livsmiljöer eller en politik som sänker födseln hjälper.
- **Balanserad dödlighet:** målet är en balans mellan födslar och dödsfall av ålderdom. Familj föder födslar; Könssegregation och preventivmedel sänker dem.
- **Arbetare:** varje byggnad behöver arbetare (se tabell). Om de vuxna inte räcker till för alla jobb, fungerar alla anläggningar proportionellt svagare (effektivitet = vuxna ÷ jobb). Karantänpolicyn sänker produktionen av alla anläggningar till 45 %. Byggnadsinformationen visar den faktiska avkastningen och procentsatsen.
- **Avfall och hygien:** människor och driftanläggningar producerar avfall. Återvinningsstationen städar den. Över 100 avfall, hygien faller; med väldigt mycket avfall faller hälsan också.

## 9. Politik

Du väljer en policy när som helst. Det gäller omgående till nästa omgång.

| Politik | Effekt |
| --- | --- |
| Balanserad | Inga fördelar eller nackdelar |
| Leverans | +2 mat, +2 vatten, +1 O₂ per omgång |
| Expansion | +25 % malm, kisel, is, metall och halvledare (avrundat) |
| Säkerhet | +2 hälsa, djurangrepp 2 nivåer svagare, infektioner behöver 1 medicin mindre (minst 1) |
| Familj | +50 % födelseframsteg, +1 tillfredsställelse per omgång |
| Könssegregering | −50 % födelseframsteg, −2 tillfredsställelse per omgång (motsvarighet till familjen) |
| Preventivmedel | −75 % födelseframsteg, −3 tillfredsställelse per omgång (politiskt verktyg mot överbefolkning) |
| Karantän | −55 % produktion (alla anläggningar körs med 45 % effekt), −4 nöjdhet per omgång; bromsar pandemier och förkortar utbrott |

## 10. Händelser

På planeter med djur kan djur attackera. Ett stängt staket håller dem utanför. Infektioner kostar medicin och hälsa; kliniker och hygienhjälp. Uppdragen har fasta händelser i vissa omgångar; prognosen visar vad som hotar i den aktuella omgången.

Små historier kan drabba kolonin när som helst: en arbetsplatsolycka, en farlig lek, en mördare, en exploderande byggnad eller en syreläcka. Några av dem dödar invånare. Säkerhetspolicyn minskar risken för incidenter och vakterna fångar en mördare. En pandemi bryter ut utan vaccin och varar flera omgångar. Utan isolering dödar det invånare varje omgång. Karantänpolicyn bromsar spridningen, förkortar utbrottet och minskar dödsfallen till en bråkdel – men alla anläggningar arbetar då med endast 45 % produktion (−55 % produktivitet) och nöjdheten sjunker med 4 per omgång. Förlossningar pausar under en pandemi.

En kometnedslag gör himlen mörkare i 3 omgångar: solpaneler producerar ingen ström och endast vindkraftverk och livsmiljöer levererar fortfarande energi (på planeter utan atmosfär gör bara basen och livsmiljöerna det). En jordbävning skadar många byggnader samtidigt; en del blir ruiner och måste repareras. Säkerhetspolicyn minskar risken för båda.

Lycka till händelser är den positiva motsvarigheten till incidenter. Det finns högst en lycka per omgång, och aldrig i samma omgång som en incident, djurattack, infektion eller pandemi. Ett fraktfartyg från jorden tar med sig mat, vatten och godis – tillfredsställelsen stiger. En skördevälsignelse ger mer mat. En meteorregn ger metall och halvledare. En bröllopsboom lyfter tillfredsställelse och förlossningsframsteg. En spontan festival höjer tillfredsställelsen och kostar en del mat. Ett medicinskt team från jorden tar med medicin och förbättrar hälsan. Hotpanelen visar chansen i sitt eget inlägg som heter good fortune; det finns ingen lycka i handledningen.

## 11. Multiplayer

1. Öppna den publicerade webbplatsen <https://exo-manager.freebuff.site>. Flerspelarservern är redan inkluderad där. Lokalt, starta det med `node server.js` och öppna spelet via serveradressen (t.ex. `http://localhost:3000`).
2. På startskärmen under "Multiplayer", skriv in ditt namn, välj planet, antal spelare (2–4) och spelläge och tryck på "Skapa rum". Du får en rumskod på 5 tecken.
3. De andra spelarna går med med rumskoden.
4. Värden startar spelet.

Regler i multiplayer:

- Alla spelar på samma planet. Varje bricka och varje insättning kan endast användas av en spelare. Insättningar har ett delat lager och bryts av alla spelare tillsammans.
- Varje spelare har sin egen bas och spelstatus. Du bygger i ditt eget område; servern kontrollerar varje åtgärd.
- **Handel:** erbjuda råvaror eller acceptera ett erbjudande. Upp till 5 öppna erbjudanden per spelare är möjliga. Rättvisa byten ger +3 tillfredsställelse till båda sidor; ensidiga erbjudanden kostar avsändaren 5 tillfredsställelse.
- **Omgångar:** när du är klar trycker du på "Redo för nästa omgång". Omgången startar så fort alla är redo. En spelare som inte skickar något livstecken på mer än 15 sekunder (t.ex. för att webbläsaren är stängd) räknas som redo och blockerar inte omgången. Om alla spelare är borta fortsätter ingen omgång.
- Antalet omgångar kommer från spelläget: Fast 8, Standard 16, Hard 24. Efter sista rundan bedöms kolonierna tillsammans; det finns ingen enskild vinnare.
- Inget konto behövs: multiplayer kommer ihåg din plats i webbläsaren. Efter en omladdning (F5) återgår du automatiskt till samma rum och din plats så länge spelet pågår.
- **Sessionslänk:** i lobbyn och under spelet kopierar "Kopiera sessionslänk" en länk som innehåller rumskoden och din personliga åtkomst. Öppna den i samma eller en annan webbläsare (t.ex. en annan flik eller enhet) för att fortsätta som samma spelare. Åtkomsten sitter i URL-fragmentet efter `#` och skickas inte till servern som en del av adressen; spelet skickar det bara i `Authorization`-huvudet eller förfrågan. Dela inte länken med andra spelare, annars kommer de att ta över din plats.

## 12. Spara spel och konton

- Spelet sparas automatiskt i webbläsaren efter varje åtgärd.
- Med "Spara" skapar du även din egen spara (upp till 10).
- Konton är bundna lokalt till webbläsaren: användarnamn och 8-teckens kod (format `XXXX-XXXX`). Koden behandlas som ett lösenord och visas endast en gång.
- Flerspelarrum och speltillstånd lagras på servern (lokalt i mappen `data/`, på webbplatsen i D1-databasen); webbläsaren kommer bara ihåg din plats och session.

## 13. Tips för dina första steg

1. Bygg först en livsmiljö för fler bostäder och tillfredsställelse.
2. Förse ström (solpanel eller vindturbin) och en vattenkälla med en vattenanläggning.
3. Bygg ett växthus för mat och en syremiljö innan lagren tar slut.
4. Koppla ihop byggnader i en kedja eller placera dem direkt bredvid varandra.
5. Behåll metall för underhåll och reparationer.
6. På planeter med djur, bygg ett stängt staket runt basen och alla byggnader innan de första djurattackerna kommer.
7. Kontrollera prognosen och ledtråden före varje omgång.
8. Håll reserver för en pandemi: Karantän bromsar sjukdomen men kostar mycket produktion. Säkerhetspolicyn minskar risken för incidenter.
9. På planeter med en atmosfär, bygg vindkraftverk som en kraftreserv: under kometdamm är solpaneler inaktiva i 3 omgångar. Behåll metall för reparationer efter en jordbävning.

## 14. Teknisk struktur (för utvecklare)

- `js/logic.js` innehåller regler och beräkningar och körs även i Node (för server och tester).
- `js/render.js` ritar kartan. Långsamma animationer körs via en timer istället för varje bildruta.
- `js/main.js` ansluter gränssnitt, ingång, spelstatus och multiplayer.
- `server.js` använder endast inbyggda noder (`http`, `fs`, `path`, `crypto`, `zlib`) och levererar säkerhetsrubriker inklusive innehållssäkerhetspolicy. Den är avsedd för lokal lek och tester.
- `worker.js` ger samma spel och samma multiplayer API till Freebuff Sites (Cloudflare Worker). Rum lagras där i D1-databasen `DB`.
- Slutpunkter för flera spelare: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. Meddelanden för liveuppdateringar körs via Server-Sent Events (ström), token går i `Authorization`-huvudet.
- Lagringsplats för lokala flerspelardata: `data/multiplayer.json` (kan ändras via `EXO_DATA_DIR`).
- `scripts/build.js` buntar ihop skripten från `js/` till `js/app.bundle.js` utan beroenden och tar bort kommentarer, indrag och tomma rader; strängar, mallsträngar, reguljära uttryck och radbrytningar förblir oförändrade. Språkpaketen i `js/lang/` är inte paketerade; de laddas en i taget vid start och när språket ändras. Kör `node scripts/build.js` efter varje ändring av skript eller texter.
- Guiden i spelet och startskärmsknappen "Läs spelguiden" (mellan språkvalet och spelalternativen) laddar Markdown-filerna från `docs/` (på webbplatsen under `/docs/`); en liten renderare i `js/main.js` förvandlar dem till säker HTML.
- Versionering: `VERSION`, `CHANGELOG.md` och Git-taggar `vMAJOR.MINOR.PATCH` (se README).

## 15. Licens

Exo-Manager – Copyright © 2026 Digiseb. Fri programvara under GNU General Public License, version 3 (`GPL-3.0-only`). Se [`LICENSE`](../LICENSE).
