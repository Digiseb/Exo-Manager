# Exo-Manager – Sprievodca hrou a dokumentácia

[English](SPIELANLEITUNG.en.md) · [Deutsch](SPIELANLEITUNG.md) · [Français](SPIELANLEITUNG.fr.md) · [Español](SPIELANLEITUNG.es.md) · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · [Klingon](SPIELANLEITUNG.tlh.md) · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · [Suomi](SPIELANLEITUNG.fi.md) · [Polski](SPIELANLEITUNG.pl.md) · [Dansk](SPIELANLEITUNG.da.md) · [Nederlands](SPIELANLEITUNG.nl.md) · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · **Slovenčina** · [Slovenščina](SPIELANLEITUNG.sl.md) · [Čeština](SPIELANLEITUNG.cs.md) · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · [Hrvatski](SPIELANLEITUNG.hr.md)

Táto príručka popisuje, ako hrať Exo-Manager, ktoré pravidlá platia a ako je usporiadané rozhranie.

![Titulný obrázok: Nočná kolónia na Keplerovi-442 b](../images/titelbild.jpg)

## 1. Cieľ hry

Vediete kolóniu na cudzej planéte. V boji proti hladu, nedostatku vody, kyslíka, energie, chorôb a divokých zvierat sa vaša osada rozrastá z kola na kolo.

- **Kampaň:** tri misie, ktoré sa odomykajú jedna po druhej.
  - **Pristátie** (návod): cieľ 60 obyvateľov, krátky úvod do terénu, ložísk a spojení.
  - **Únik:** zacieľte na 75 obyvateľov, začnite s pripravenými budovami a plotom.
  - **Výdrž:** cieľ 90 obyvateľov, veľká kolónia v ťažkých podmienkach.
- **Hra zadarmo:** pieskovisko bez cieľa misie. Od 100 obyvateľov sa cieľ počíta ako dosiahnutý, ale môžete pokračovať v budovaní.
- **Multiplayer:** 2–4 hráči na spoločnej planéte. Počet kôl vychádza z herného režimu (Rýchlych 8, Štandardných 16, Ťažkých 24) Potom hráte spolu a neexistuje jeden víťaz.

Misia je vyhraná hneď po dosiahnutí cieľovej populácie. Stratí sa, keď už nie je nažive žiadny obyvateľ.

## 2. Úvodná obrazovka

Úvodná obrazovka sa otvorí s malým „Vitajte“. Potom vyberte jazyk pomocou tlačidiel jazyka (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). V arabčine a hebrejčine prebieha rozhranie sprava doľava. Ak prehliadač nehlási žiadny podporovaný jazyk, predvolene je vybratá angličtina.

Potom vyberte jednu z troch možností:

- **Nový hráč pre jedného hráča:** otvorí nastavenie pre novú kolóniu. Tam si nastavíte svoje meno a názov kolónie, vyberiete si planétu a herný režim pre voľnú hru a spustíte kampaň alebo voľnú hru. Bez účtu sa najskôr zobrazí prihlásenie alebo vytvorenie účtu.
- **Pokračovať pre jedného hráča:** otvorí vaše uložené hry s automatickým ukladaním a až 10 vlastnými ukladacími priestormi na účet. Hra sa automaticky ukladá takmer po každej akcii. Pomocou „Uložiť“ si vytvoríte vlastný slot. Bez účtu sa najskôr zobrazí prihlásenie.
- **Režim pre viacerých hráčov:** otvorí stránku hry pre viacerých hráčov. Tam vytvoríte miestnosť alebo sa pripojíte pomocou kódu miestnosti. Pri vytváraní miestnosti si hostiteľ zvolí herný režim. Na zverejnenej webovej stránke beží multiplayer bez vlastného servera; lokálne potrebujete `node server.js`.

Viac informácií:

- **Účty:** vytvorte si účet alebo sa prihláste pomocou používateľského mena a kódu. Kód sa zobrazí raz a funguje ako heslo. Udržujte to v bezpečí. Účty a uloženia existujú iba v prehliadači (localStorage). Ak odstránite údaje prehliadača, budú preč. Multiplayer nepotrebuje účet.
- **Kampaň:** zoznam misií s postupom. Misia sa odomkne až po vyhraní predchádzajúcej.
- **Herný režim:** vo voľnej hre a hre pre viacerých hráčov si vyberiete rýchly, štandardný alebo tvrdý. Režim nastavuje štartovacie zdroje a spotrebu a v multiplayeri aj počet kôl; kampaň má pevné hodnoty.
- **Sprievodca na úvodnej stránke:** tlačidlo „Prečítať sprievodcu hrou“ medzi výberom jazyka a tromi možnosťami prehrávania otvorí sprievodcu vo vybranom jazyku bez spustenia hry.
- **Sprievodca v hre:** tlačidlo „Sprievodca“ v hornej časti hlavičky otvorí sprievodcu hrou vo vybranom jazyku bez opustenia hry. Zatvorte ho pomocou „Zavrieť“, `Esc` alebo kliknutím vedľa neho.
- **Jazyk:** úvodná obrazovka zobrazuje 44 jazykových tlačidiel; s arabčinou a hebrejčinou prebieha rozhranie sprava doľava. V hre meníte jazyk vpravo hore. "Späť" sa vráti z ľubovoľného podokna na úvodnú obrazovku.

## 3. Planéty

Každá planéta má svoj vlastný terén, svoje ložiská a vlastný zdroj vody.

| Planéta | Atmosféra | Voda | Zvieratá | Špeciálne vlastnosti |
| --- | --- | --- | --- | --- |
| Kepler-442 b | tenké, s kyslíkom | ľad | áno | veterné turbíny fungujú, je potrebný plot, vyrovnané vklady |
| Gaia-7 | priedušná | rybníky | áno | jazierkové čerpadlá na jazierkových kachličkách, o niečo bohatšie nánosy, menej kráterov |
| Erebus-9 | hustá, bez kyslíka | hlboké studne | č | čerpadlá z hlbokých studní, veľa kráterov, bohaté ložiská rudy, plot netreba |
| Nyx-4 | žiadny | ľad | č | veterné turbíny zamknuté, energia pochádza len zo základne a solárnych polí, bohaté kremíkové usadeniny, netreba plot |

Typy terénu: **skalnatý**, **regolit**, **piesok**, **kráter** a na Gaia-7 **rybník**. Krátery sú vždy zamknuté. Náleziská sú **ruda**, **kremík** a **ľad** (iba na ľadových planétach). Každý vklad môže byť postavený iba raz; počet vkladov na mape je obmedzený.

## 4. Ako ovládať hru

- **Myš alebo prst:** na paneli stavieb vyberte kategóriu, potom kliknite na kartu stavby a potom kliknite na dlaždicu na mape. Kliknutím na existujúcu budovu otvoríte informácie o budove.
- **Zrušiť:** `Esc` alebo ďalšie kliknutie na rovnakú stavebnú kartu.
- **Klávesové skratky:** `1` až `6` vyberte zostavovacie karty otvorenej kategórie. `N` začína ďalšie kolo.
- **Mapa pomocou klávesnice:** stlačte `Tab` pre zameranie mapy, použite šípky na pohyb kurzora a `Enter` alebo `Space` na stavanie alebo výber dlaždice. Stlačte `M` alebo použite tlačidlo „Prejsť na mapu“ na skok späť na mapu odkiaľkoľvek.
- **Čítačka obrazovky a zameranie:** `Tab` dosiahne všetky tlačidlá, polia a mapu; prvé zameranie je „Preskočiť na hlavný obsah“. Viditeľné obrysy zaostrenia zobrazujú aktuálnu polohu. Ukazovatele priebehu, stavové správy a pole pod mapovým kurzorom sú označené pre čítačky obrazovky. Keď sa mapa zameria a pri každom pohybe kurzora sa dlaždica prečíta prostredníctvom samostatného oznámenia. Kategórie planét a budov je možné zmeniť pomocou šípok.
- **Mobil:** na úzkych obrazovkách je panel zostavy umiestnený priamo pod mapou; rovnováha a bočný panel nasledujú nižšie. Text a tlačidlá sú väčšie pre lepšiu čitateľnosť a dotykové ovládanie. V tutoriále (pristávacia misia) sedí asistent tutoriálu na úzkych obrazovkách priamo pod mapou, medzi mapou a stavacou lištou; na veľkých obrazovkách zostáva v bočnom paneli.
- Klávesové skratky fungujú iba počas spustenej hry a nie počas písania do vstupného poľa.
- **Priblíženie a posúvanie mapy:** Mapa má 22 × 18 dlaždíc; pri 100 % vidíte 16 × 12 dlaždíc a musíte sa pohybovať po mape. Na priblíženie a oddialenie mapy použite koliesko myši, gesto dvoma prstami alebo klávesy `+` a `−` (až o 300 %). Potiahnutím mapy ľavým, pravým alebo stredným tlačidlom myši (alebo jedným prstom) posuniete zobrazenie, tiež o 100 %. Priehľadné tlačidlá šípok na hornom, dolnom, ľavom a pravom okraji posúvajú mapu každé o jednu dlaždicu. Tlačidlá v pravom dolnom rohu mapy zobrazujú úroveň priblíženia a jedným kliknutím ho vynulujú na 100 % (kláves `0`).

## 5. Ako funguje kolo

Kolo prebieha v pevnom poradí, akonáhle stlačíte „Ďalšie kolo“ alebo napíšete `N`:

1. Budovy vyrábajú a spotrebúvajú suroviny, energiu a vodu.
2. Jedlo a kyslík sa spotrebúvajú; nedostatok nižšia spokojnosť a zdravie. Liek sa konzumuje iba počas infekcií.
3. Môžu nastať udalosti (útoky zvierat, infekcie, neočakávané udalosti, incidenty a pandémie).
4. Vek a pôrody: dospelí starnú a zomierajú na starobu; deti sa po 3 kolách stanú dospelými a potom si založia rodiny. Pôrody pokračujú aj pri plnom bývaní.
5. Údržba: každá budova platí 1 kov každé dve kolá, striedavo: polovica budov platí toto kolo, druhá polovica ďalšie kolo. Bez kovu sa budova opotrebováva a stáva sa ruinou pri 0 %.
6. Kolo sa zvýši o jeden.

**Predpoveď** a **zostatok** vpravo ukazujú, čo sa stane pred kolom. Nápovedná čiara pod mapou vysvetľuje chyby a dôsledky.

## 6. Suroviny a ukazovatele

**Herné režimy (voľná hra a multiplayer):** režim upravuje počiatočné zdroje a spotrebu na osobu. Počet kôl platí len v multiplayeri; voľná hra nemá žiadne okrúhle obmedzenie. Kampaň používa pevné hodnoty.

| Režim | Kolá (pre viacerých hráčov) | Štartovacie zdroje | Spotreba na osobu |
| --- | --- | --- | --- |
| Rýchlo | 8 | ×1,5 (270 O₂, 390 jedlo, 360 voda, 120 energia, 90 kov, 12 polovodičov) | × 1,0 |
| Štandardné | 16 | ×1,0 (180 O₂, 260 jedlo, 240 voda, 80 energia, 60 kov, 8 polovodičov) | ×0,6 |
| Ťažko | 24 | ×0,8 (144 O₂, 208 jedlo, 192 voda, 64 energia, 48 kov, 6 polovodičov) | ×0,6 |

Faktor počiatočného zdroja platí aj pre lieky, rudu, kremík a ľad (Štandard: 4/2/2/2). Spotreba na osobu sa vzťahuje na potraviny, vodu a kyslík a zaokrúhľuje sa nahor; údržba a spotreba biotopov zostávajú nezmenené. Kampaň používa ×1,0.

- **O₂ (kyslík):** každý obyvateľ dýcha 1 O₂ za kolo (krát faktor režimu) a každý biotop potrebuje 1 O₂ navyše. Ak zásoba klesne na 0, obyvateľ zomrie.
- **Jedlo:** dospelí jedia 2, deti 1 jedlo za kolo (krát faktor režimu). Nedostatok znižuje spokojnosť a zdravie.
- **Voda:** dospelí potrebujú 2, deti 1 vodu na kolo (krát faktor režimu). Voda sa dostáva len k obyvateľom v základni a v prepojených biotopoch. Každý biotop potrebuje 1 vodu a skleníky a kliniky tiež spotrebujú vodu. Ak voda nestačí, najprv sú zásobovaní ľudia, potom domy, potom skleníky a kliniky.
- **Energia:** základňa dodáva 20 energie na kolo. Počas nedostatku energie zariadenia pracujú na polovičný výkon. Po dopade kométy prach stmavne oblohu na 3 kolá: solárne polia potom nevyrábajú žiadnu energiu a kolóniu zásobujú iba veterné turbíny a biotopy (na planétach bez atmosféry len základňa a biotopy).
- **Medicína a zdravie:** klinika vyrába lieky a zvyšuje zdravie. Lieky chránia pred infekciami.
- **Ruda, kremík, ľad:** ťažené v baniach a v extraktore ľadu a spracovávané v hutách, polovodičových závodoch a vodárenských závodoch.
- **Kov a polovodiče:** stavebný materiál pre takmer všetky budovy a na opravy.
- **Odpadová voda a odpad:** odpadová voda pochádza od ľudí a domácností, odpad od ľudí a prevádzkových zariadení. Príliš veľa odpadovej vody zvyšuje riziko infekcie, príliš veľa odpadu znižuje hygienu.

## 7. Budovy

Budovy sa odomykajú hraním: na začiatku je voľný iba kyslíkový biotop (plus dlaždice na pripojenie). Prvá zostava odomkne ďalšie budovy; ruiny zostávajú odomknuté. Kyslíkové prostredie → Habitat, skleník, Bezpečnostný plot, Pole solárnych panelov, Úpravňa vody, Extraktor ľadu/Čerpadlo hlbokej studne/Vodné čerpadlo v jazierku; Pole solárnych panelov → Veterná turbína; Habitat → Rudná baňa; Rudná baňa → Kremíkový lom, Taviareň; Kremíkový lom + Taviareň → Továreň na polovodiče; Habitat + skleník → Klinika a laboratórium; Úpravňa vody + Habitat → Čistiareň odpadových vôd; skleník + Úpravňa vody → Recyklačná stanica; Továreň na polovodiče + Klinika a laboratórium → Výskumné laboratórium.

Všetky budovy potrebujú spojenie so základňou, okrem samotnej základne. Budovy priamo pri základni alebo vedľa pripojenej budovy sa pripájajú automaticky. Pre medzery položíte **spojovacie dlaždice** (2 kovové). Spojovacia dlaždica nesie spolu cestu, napájací kábel a vodovodné potrubie. Budovy odovzdávajú spojenie ďalej. Budovy sa nikdy nebúrajú; v 0 % stave sú to ruiny a dajú sa opraviť.

Hodnoty platia pre každé kolo. „Nedostatok“ znamená nedostatok energie (polovičný výkon).

| Budovanie | náklady | Robotníci | Effect | Spotreba | Terén |
| --- | --- | --- | --- | --- | --- |
| Habitat | 6 kovov, 1 polovodič | 0 | +15 energie, +10 bývanie, +2 spokojnosť | 1 O₂, 1 voda | skala, regolit |
| Kyslíkový biotop | 6 kovov, 2 polovodiče | 2 | +40 O₂ (nedostatok: +20) | 6 energie | skala |
| skleník | 5 kovových, 1 polovodič | 2 | +40 potravín, +3 O₂ (nedostatok: +20, +0) | 10 voda, 6 energia | regolit, piesok |
| Klinika a laboratórium | 8 kovov, 2 polovodiče | 2 | +2 lieky, +3 zdravie (nedostatok: +0) | 4 voda, 4 energia | skala, regolit |
| Pole solárnych panelov | 4 kovové, 2 polovodiče | 1 | +25 energie | – | piesok, regolit |
| Veterná turbína | 5 kovových, 1 polovodič | 1 | +20 energie (iba s atmosférou) | – | skala, regolit |
| Rudná baňa | 6 kov | 2 | +8 rudy (nedostatok: +4) | 6 energie | skala, regolit s rudou |
| Kremíkový lom | 6 kov | 2 | +3 kremíka (nedostatok: +2) | 6 energie | piesok, regolit s kremíkom |
| Extraktor ľadu | 5 kov | 2 | +4 ľad (nedostatok: +2) | 6 energie | skala, regolit s ľadom |
| Taviareň | 6 kov | 2 | až 5 chodov: 4 rudy → 6 kovov (nedostatok: 2 rudy → 3 kovy) | 6 energie | skala, regolit |
| Továreň na polovodiče | 8 kov | 2 | až 5 cyklov: 4 kremík → 1 polovodič | 6 energie | skala, regolit |
| Úpravňa vody | 6 kovov, 1 polovodič | 2 | do 5 jázd: +20 vody na jednu jazdu (nedostatok: +10); ľad: 2 ľady na beh; kvapalné planéty: 1 chod na čerpadlo | 6 energie | skala, regolit |
| Čerpadlo hlbokej studne | 5 kov | 2 | dodáva 1 cyklus surovej vody pre vodáreň | 6 energie | skala, regolit, piesok (Erebus-9) |
| Vodné čerpadlo v jazierku | 5 kov | 2 | dodáva 1 cyklus surovej vody pre vodáreň | 6 energie | len jazierkové dlaždice (Gaia-7) |
| Čistiareň odpadových vôd | 8 kovov, 1 polovodič | 2 | čistí 120 odpadových vôd → 80 vody (nedostatok: 60 → 40) | 6 energie | skala |
| Recyklačná stanica | 8 kovov, 1 polovodič | 2 | vyčistí 60 odpadu → 2 kovy (nedostatok: 30 odpadu → 0 kovov) | 6 energie | skala, regolit |
| Spojenie | 2 kovové | 0 | cesta, kábel a potrubie na jednej dlaždici | – | žiadny kráter, žiadne jazierko |
| Bezpečnostný plot | 4 kovové | 0 | uzatvára kolóniu plotovými dlaždicami, budovami a okrajom poľa | – | voľná dlaždica (žiadny kráter, žiadne jazierko) alebo budova (aj na jazierku) |

Údržba: každá prevádzková budova platí 1 kov každé dve kolá. Bez kovu sa zvyšuje opotrebovanie. Oprava stojí 1 kov za začatý 20 % chýbajúceho stavu, najviac 5 kovov.

### Pravidlá plotu

- Plotové škridly nadväzujú na susedné plotové škridly a na budovy.
- Plot na stavbe a stavba na plotovej škridli sú povolené. Obe sa počítajú ako stena.
- Je tam uzavretý plot, ktorý končí na okraji poľa.
- Kolónia je bezpečná, keď základňa a všetky budovy ležia v uzavretej oblasti a vonku je stále voľná pôda. Jediný plot na rohu nič neuzatvára.
- Na planétach bez zvierat (Erebus-9, Nyx-4) nie je potrebný žiadny plot.

## 8. Obyvateľstvo a robotníci

- **Bývanie:** základňa ponúka 50 miest, každý biotop +10. Displej zobrazuje obsadenosť a hygienu. 80–100 % dodanej kapacity sa považuje za optimálnu a prináša spokojnosť. Nad tým je preplnenosť a klesá spokojnosť, zdravie a hygiena.
- **Voda a bývanie:** nepripojené biotopy sa nepočítajú ako zásobované. Potreba vody obyvateľov závisí od zásobovaných ľudí.
- **Deti, vek a narodení:** dospelí starnú o 1 každé kolo a zomierajú na starobu po 30 kolách (počiatočná populácia je v tomto rozpätí rovnomerne rozložená). Pôrody vždy pokračujú – aj bez voľného bývania; bývanie ich neobmedzuje. Pred každým kolom predpoveď ukazuje, koľko pôrodov možno očakávať a koľko dospelých zomrie na starobu. Deti sa stanú dospelými po 3 kolách. Pôrody sa pozastavujú len pri nedostatku, so spokojnosťou pod 50, zdravím pod 40 alebo počas pandémie.
- **Preľudnenosť:** pôrody bez nového bývania spôsobujú preľudnenosť. Stojí to spokojnosť, zdravie a hygiena; extrémne preľudnenie vedie k zdravotnému kolapsu. Pomáhajú nové biotopy alebo politika, ktorá znižuje pôrodnosť.
- **Vyrovnaná úmrtnosť:** cieľom je vyváženosť narodení a úmrtí v starobe. Rodina rodí; Rodová segregácia a kontrola pôrodnosti ich znižujú.
- **Robotníci:** každá budova potrebuje robotníkov (pozri tabuľku). Ak dospelí nestačia na všetky zamestnania, všetky zariadenia fungujú úmerne slabšie (efektívnosť = dospelí ÷ pracovné miesta). Politika karantény znižuje výkon všetkých zariadení na 45 %. Informácie o budove zobrazujú skutočný výnos a percento.
- **Odpad a hygiena:** ľudia a bežiace zariadenia produkujú odpad. Recyklačná stanica to čistí. Nad 100 odpadov hygiena klesá; s veľkým množstvom odpadu klesá aj zdravie.

## 9. Politika

Kedykoľvek si vyberiete jednu politiku. Platí okamžite pre ďalšie kolo.

| politika | Effect |
| --- | --- |
| Vyvážené | Žiadne výhody ani nevýhody |
| Dodávka | +2 jedlo, +2 voda, +1 O₂ za kolo |
| Rozšírenie | +25 % rudy, kremíka, ľadu, kovu a polovodičov (zaokrúhlené nahor) |
| bezpečnosť | +2 zdravie, útoky zvierat o 2 úrovne slabšie, infekcie potrebujú o 1 liek menej (aspoň 1) |
| Rodina | +50 % priebeh pôrodu, +1 spokojnosť za kolo |
| Rodová segregácia | −50 % priebeh pôrodu, −2 spokojnosť za kolo (náprotivok Family) |
| Antikoncepcia | −75 % priebeh pôrodu, −3 spokojnosť za kolo (politický nástroj proti preľudneniu) |
| Karanténa | −55 % výkon (všetky zariadenia bežia na 45 % výkon), −4 spokojnosť za kolo; spomaľuje pandémie a skracuje ich vypuknutie |

## 10. Udalosti

Na planétach so zvieratami môžu zvieratá útočiť. Uzavretý plot ich drží vonku. Infekcie stoja lieky a zdravie; kliniky a hygienická pomoc. Misie majú pevne stanovené udalosti v určitých kolách; predpoveď ukazuje, čo hrozí v aktuálnom kole.

Malé príbehy môžu kolóniu zasiahnuť kedykoľvek: nehoda na pracovisku, nebezpečná hra, vrah, explodujúca budova alebo únik kyslíka. Niektorí z nich zabíjajú obyvateľov. Bezpečnostná politika znižuje riziko incidentov a stráže chytia vraha. Pandémia vypukne bez vakcíny a trvá niekoľko kôl. Bez izolácie zabíja obyvateľov každé kolo. Politika karantény spomaľuje šírenie, skracuje prepuknutie a obmedzuje úmrtia na zlomok – ale všetky zariadenia potom pracujú len na 45 % výkon (-55 % produktivita) a spokojnosť klesá o 4 za kolo. Pôrodné pauzy počas pandémie.

Náraz kométy zatemní oblohu na 3 kolá: solárne polia nevyrábajú žiadnu energiu a energiu stále dodávajú iba veterné turbíny a biotopy (na planétach bez atmosféry to robí len základňa a biotopy). Zemetrasenie poškodí veľa budov naraz; niektoré sa stávajú ruinami a musia byť opravené. Bezpečnostná politika znižuje riziko oboch.

Šťastné udalosti sú pozitívnym protipólom incidentov. V každom kole je najviac jedno šťastie a nikdy nie v tom istom kole ako incident, útok zvierat, infekcia alebo pandémia. Nákladná loď zo Zeme prináša jedlo, vodu a sladkosti – spokojnosť stúpa. Požehnanie úrody prináša viac jedla. Meteorický roj vytvára kov a polovodiče. Svadobný boom zvyšuje spokojnosť a priebeh pôrodu. Spontánny festival vyvoláva spokojnosť a stojí nejaké jedlo. Lekársky tím zo Zeme prináša lieky a zlepšuje zdravie. Panel hrozieb zobrazuje šancu vo svojom vlastnom zázname s názvom šťastie; v tutoriále nie je šťastie.

## 11. Multiplayer

1. Otvorte zverejnenú webovú stránku <https://exo-manager.freebuff.site>. Server pre viacerých hráčov je tam už zahrnutý. Lokálne ju začnite s `node server.js` a otvorte hru cez adresu servera (napr. `http://localhost:3000`).
2. Na úvodnej obrazovke pod „Multiplayer“ zadajte svoje meno, vyberte planétu, počet hráčov (2–4) a herný režim a stlačte „Vytvoriť miestnosť“. Získate 5-miestny kód izby.
3. Ostatní hráči sa pridajú s kódom miestnosti.
4. Hostiteľ začína hru.

Pravidlá v hre pre viacerých hráčov:

- Všetci hrajú na rovnakej planéte. Každú dlaždicu a každý vklad môže použiť iba jeden hráč. Vklady majú spoločnú zásobu a ťažia ich všetci hráči spoločne.
- Každý hráč má svoju vlastnú základňu a herný stav. Staviate vo vlastnej oblasti; server kontroluje každú akciu.
- **Obchod:** ponúknite suroviny alebo prijmite ponuku. K dispozícii je až 5 otvorených ponúk na hráča. Čestné výmeny dávajú obom stranám +3 spokojnosti; jednostranné ponuky stoja odosielateľa 5 spokojnosti.
- **Kolá:** Keď skončíte, stlačte „Pripravený na ďalšie kolo“. Kolo začína hneď, ako sú všetci pripravení. Hráč, ktorý nepošle žiadne známky života dlhšie ako 15 sekúnd (napr. preto, že je zatvorený prehliadač), sa počíta ako pripravený a neblokuje kolo. Ak sú všetci hráči preč, žiadne kolo nepokračuje.
- Počet kôl pochádza z herného režimu: Fast 8, Standard 16, Hard 24. Po poslednom kole sa kolónie hodnotia spoločne; neexistuje jeden víťaz.
- Nie je potrebný žiadny účet: hra pre viacerých hráčov si pamätá vaše miesto v prehliadači. Po opätovnom načítaní (F5) sa automaticky vrátite do tej istej miestnosti a na svoje miesto, kým hra beží.
- **Odkaz na reláciu:** v lobby a počas hry „Kopírovať odkaz na reláciu“ skopíruje odkaz, ktorý obsahuje kód miestnosti a váš osobný prístup. Ak chcete pokračovať ako rovnaký prehrávač, otvorte ho v rovnakom alebo inom prehliadači (napr. na inej karte alebo zariadení). Prístup sa nachádza vo fragmente URL za `#` a nie je odoslaný na server ako súčasť adresy; hra ho odošle iba v hlavičke `Authorization` alebo v tele žiadosti. Nezdieľajte odkaz s ostatnými hráčmi, inak vám prevezmú miesto.

## 12. Ukladanie hier a účtov

- Hra sa po každej akcii automaticky uloží do prehliadača.
- Pomocou "Uložiť" si tiež vytvoríte svoje vlastné uloženie (až 10).
- Účty sú lokálne viazané na prehliadač: používateľské meno a 8-miestny kód (formát `XXXX-XXXX`). Kód sa považuje za heslo a zobrazí sa iba raz.
- Miestnosti pre viacerých hráčov a herné situácie sú uložené na serveri (lokálne v priečinku `data/`, na webovej stránke v databáze D1); prehliadač si pamätá iba vaše sedadlo a reláciu.

## 13. Tipy pre vaše prvé kroky

1. Najprv postavte biotop pre viac bývania a spokojnosti.
2. Poskytnite energiu (solárne pole alebo veterná turbína) a vodný zdroj s vodnou elektrárňou.
3. Postavte skleník na jedlo a kyslíkový biotop skôr, ako sa minú zásoby.
4. Spojte budovy v reťazci alebo ich umiestnite priamo vedľa seba.
5. Kov si ponechajte na údržbu a opravy.
6. Na planétach so zvieratami postavte okolo základne a všetkých budov uzavretý plot, kým prídu prvé útoky zvierat.
7. Pred každým kolom skontrolujte predpoveď a radu.
8. Udržujte rezervy pre pandémiu: Karanténa spomaľuje chorobu, ale stojí veľa produkcie. Bezpečnostná politika znižuje riziko incidentov.
9. Na planétach s atmosférou postavte veterné turbíny ako rezervu energie: počas kométového prachu sú solárne polia nečinné 3 kolá. Kov si ponechajte na opravy po zemetrasení.

## 14. Technická štruktúra (pre vývojárov)

- `js/logic.js` obsahuje pravidlá a výpočty a tiež beží v Node (pre server a testy).
- `js/render.js` nakreslí mapu. Pomalé animácie sa spúšťajú pomocou časovača namiesto každej snímky.
- `js/main.js` spája rozhranie, vstup, stav hry a multiplayer.
- `server.js` používa iba vstavané prvky Node (`http`, `fs`, `path`, `crypto`, `zlib`) a poskytuje hlavičky zabezpečenia vrátane politiky zabezpečenia obsahu. Je určený na lokálne hranie a testy.
- `worker.js` prináša rovnakú hru a rovnaké API pre viacerých hráčov na stránky Freebuff (Cloudflare Worker). Izby sú tam uložené v databáze D1 `DB`.
- Koncové body pre viacerých hráčov: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. Správy pre živé aktualizácie sa spúšťajú prostredníctvom Server-Sent Events (stream), token sa nachádza v hlavičke `Authorization`.
- Miesto uloženia lokálnych dát pre viacerých hráčov: `data/multiplayer.json` (zmeniteľné cez `EXO_DATA_DIR`).
- `scripts/build.js` spája skripty z `js/` do `js/app.bundle.js` bez závislostí a odstraňuje komentáre, odsadenie a prázdne riadky; reťazce, reťazce šablón, regulárne výrazy a zalomenia riadkov zostávajú nezmenené. Jazykové balíčky v `js/lang/` nie sú spojené; načítavajú sa po jednom pri spustení a pri zmene jazyka. Spustite `node scripts/build.js` po každej zmene skriptov alebo textov.
- Sprievodca v hre a tlačidlo na úvodnej obrazovke „Prečítať si sprievodcu hrou“ (medzi výberom jazyka a možnosťami hry) načítajú súbory Markdown z `docs/` (na webovej stránke pod `/docs/`); malý renderer v `js/main.js` ich premení na bezpečný HTML.
- Verzia: `VERSION`, `CHANGELOG.md` a značky Git `vMAJOR.MINOR.PATCH` (pozri README).

## 15. Licencia

Exo-Manager – Copyright © 2026 Digiseb. Slobodný softvér pod GNU General Public License, verzia 3 (`GPL-3.0-only`). Pozri [`LICENSE`](../LICENSE).
