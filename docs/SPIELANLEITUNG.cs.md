# Exo-Manager – Průvodce hrou a dokumentace

[English](SPIELANLEITUNG.en.md) · [Deutsch](SPIELANLEITUNG.md) · [Français](SPIELANLEITUNG.fr.md) · [Español](SPIELANLEITUNG.es.md) · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · [Klingon](SPIELANLEITUNG.tlh.md) · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · [Suomi](SPIELANLEITUNG.fi.md) · [Polski](SPIELANLEITUNG.pl.md) · [Dansk](SPIELANLEITUNG.da.md) · [Nederlands](SPIELANLEITUNG.nl.md) · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · [Slovenščina](SPIELANLEITUNG.sl.md) · **Čeština** · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · [Hrvatski](SPIELANLEITUNG.hr.md)

Tato příručka popisuje, jak hrát Exo-Manager, jaká pravidla platí a jak je organizováno rozhraní.

![Titulní obrázek: Noční kolonie na Kepleru-442 b](../images/titelbild.jpg)

## 1. Cíl hry

Vedete kolonii na cizí planetě. V boji s hladem, nedostatkem vody, kyslíkem, nedostatkem energie, nemocemi a divokými zvířaty roste vaše osada kolo od kola.

- **Kampaň:** tři mise, které se odemykají jedna po druhé.
  - **Přistání** (tutorial): cíl 60 obyvatel, krátké seznámení s terénem, ​​ložisky a spojeními.
  - **Průběh:** zacilte na 75 obyvatel, začněte s připravenými budovami a plotem.
  - **Výdrž:** zaměřte se na 90 obyvatel, což je velká kolonie v těžkých podmínkách.
- **Hra zdarma:** sandbox bez cíle mise. Od 100 obyvatel se cíl počítá jako dosažený, ale můžete pokračovat ve stavbě.
- **Multiplayer:** 2–4 hráči na sdílené planetě. Počet kol vychází z herního režimu (Fast 8, Standard 16, Hard 24) Poté hrajete společně a není jeden vítěz.

Mise je vyhrána, jakmile je dosaženo cílové populace. Ztratí se, když už není naživu žádný obyvatel.

## 2. Úvodní obrazovka

Úvodní obrazovka se otevře s malým "Vítejte". Poté vyberte jazyk pomocí tlačítek jazyků (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). S arabštinou a hebrejštinou běží rozhraní zprava doleva. Pokud prohlížeč nehlásí žádný podporovaný jazyk, je ve výchozím nastavení vybrána angličtina.

Poté vyberte jednu ze tří možností:

- **Nový hráč pro jednoho hráče:** otevře nastavení pro novou kolonii. Zde nastavíte své jméno a název kolonie, vyberete si planetu a herní režim pro volnou hru a spustíte kampaň nebo volnou hru. Bez účtu se nejprve zobrazí přihlášení nebo vytvoření účtu.
- **Pokračovat pro jednoho hráče:** otevře vaše uložené hry s automatickým ukládáním a až 10 vlastními sloty pro ukládání na účet. Hra se automaticky ukládá téměř po každé akci. Pomocí "Uložit" vytvoříte svůj vlastní slot. Bez účtu se nejprve zobrazí přihlášení.
- **Režim pro více hráčů:** otevře stránku hry pro více hráčů. Zde vytvoříte místnost nebo se připojíte pomocí kódu místnosti. Při vytváření místnosti si hostitel zvolí herní režim. Na zveřejněném webu běží multiplayer bez vlastního serveru; lokálně potřebujete `node server.js`.

Další informace:

- **Účty:** vytvořte si účet nebo se přihlaste pomocí uživatelského jména a kódu. Kód se zobrazí jednou a funguje jako heslo. Udržujte to v bezpečí. Účty a ukládání existují pouze v prohlížeči (localStorage). Pokud smažete data prohlížeče, budou pryč. Multiplayer nepotřebuje účet.
- **Kampaň:** seznam misí s postupem. Mise se odemkne až po vyhrání předchozí.
- **Herní režim:** ve volné hře a multiplayeru si vyberete Rychlý, Standardní nebo Těžký. Režim nastavuje výchozí zdroje a spotřebu a v multiplayeru také počet kol; kampaň má pevné hodnoty.
- **Průvodce na úvodní stránce:** Tlačítko „Přečíst průvodce hrou“ mezi výběrem jazyka a třemi možnostmi přehrávání otevře průvodce ve vybraném jazyce, aniž by bylo nutné spouštět hru.
- **Průvodce ve hře:** Tlačítko "Průvodce" v horní části záhlaví otevře průvodce hrou ve zvoleném jazyce, aniž byste museli opustit hru. Zavřete jej pomocí „Zavřít“, `Esc` nebo kliknutím vedle něj.
- **Jazyk:** úvodní obrazovka zobrazuje 44 jazykových tlačítek; s arabštinou a hebrejštinou běží rozhraní zprava doleva. Ve hře změníte jazyk vpravo nahoře. "Zpět" se vrátí z libovolného podokna na úvodní obrazovku.

## 3. Planety

Každá planeta má svůj vlastní terén, svá ložiska a vlastní zdroj vody.

| Planeta | Atmosféra | Voda | Zvířata | Speciální vlastnosti |
| --- | --- | --- | --- | --- |
| Kepler-442 b | tenké, s kyslíkem | led | Ano | větrné turbíny fungují, je potřeba plot, vyrovnané vklady |
| Gaia-7 | prodyšný | rybníky | Ano | jezírková čerpadla na jezírkových dlaždicích, o něco bohatší ložiska, méně kráterů |
| Erebus-9 | hustá, bez kyslíku | hluboké studny | žádný | čerpadla na hluboké studny, mnoho kráterů, bohatá ložiska rudy, plot není potřeba |
| Nyx-4 | žádný | led | žádný | větrné turbíny uzamčeny, energie pochází pouze ze základny a solárních polí, bohaté křemíkové usazeniny, není potřeba plot |

Typy terénu: **kámen**, **regolit**, **písek**, **kráter** a na Gaia-7 **rybník**. Krátery jsou vždy zamčené. Ložiska jsou **ruda**, **křemík** a **led** (pouze na ledových planetách). Každý vklad lze založit pouze jednou; počet vkladů na mapě je omezen.

## 4. Jak ovládat hru

- **Myš nebo prst:** na panelu sestavení vyberte kategorii, klikněte na kartu sestavení a poté klikněte na dlaždici na mapě. Kliknutím na existující budovu otevřete informace o budově.
- **Zrušit:** `Esc` nebo další kliknutí na stejnou kartu sestavení.
- **Klávesové zkratky:** `1` až `6` vyberte karty sestavení otevřené kategorie. `N` začíná další kolo.
- **Mapa pomocí klávesnice:** stiskněte `Tab` pro zaostření mapy, použijte šipky pro pohyb kurzoru a `Enter` nebo `Space` pro stavbu nebo výběr dlaždice. Stiskněte `M` nebo použijte tlačítko „Přejít na mapu“ pro skok zpět na mapu odkudkoli.
- **Čtečka obrazovky a zaměření:** `Tab` dosáhne všech tlačítek, polí a mapy; první zaměření je "Přeskočit na hlavní obsah". Viditelné obrysy zaostření ukazují aktuální pozici. Ukazatele průběhu, stavové zprávy a pole pod mapovým kurzorem jsou označeny pro čtečky obrazovky. Když je mapa zaostřena a při každém pohybu kurzoru, je dlaždice přečtena prostřednictvím samostatného oznámení. Kategorie planet a budov lze změnit pomocí kláves se šipkami.
- **Mobil:** na úzkých obrazovkách je panel sestavení umístěn přímo pod mapou; vyvážení a postranní panel následují níže. Text a tlačítka jsou větší pro lepší čitelnost a dotykové ovládání. V tutoriálu (mise přistání) sedí asistent tutoriálu na úzkých obrazovkách přímo pod mapou, mezi mapou a panelem sestavení; na velkých obrazovkách zůstává v postranním panelu.
- Klávesové zkratky fungují pouze během běžící hry a ne během psaní do vstupního pole.
- **Zvětšení a posouvání mapy:** Mapa má 22 × 18 dlaždic; při 100 % vidíte 16 × 12 dlaždic a musíte se pohybovat po mapě. Použijte kolečko myši, gesto dvěma prsty nebo klávesy `+` a `−` pro přiblížení a oddálení mapy (až o 300 %). Tažením mapy levým, pravým nebo prostředním tlačítkem myši (nebo jedním prstem) posouváte pohled, také o 100 %. Průhledná tlačítka se šipkami na horním, spodním, levém a pravém okraji posouvají mapu každé o jednu dlaždici. Tlačítka v pravém dolním rohu mapy ukazují úroveň přiblížení a resetují ji na 100 % jediným kliknutím (klávesa `0`).

## 5. Jak funguje kolo

Kolo běží v pevném pořadí, jakmile stisknete „Další kolo“ nebo napíšete `N`:

1. Budovy vyrábějí a spotřebovávají suroviny, energii a vodu.
2. Spotřebovává se jídlo a kyslík; nedostatek nižší spokojenost a zdraví. Léky se konzumují pouze při infekcích.
3. Mohou nastat události (útoky zvířat, infekce, neočekávané události, incidenty a pandemie).
4. Věk a narození: dospělí stárnou a umírají stářím; děti se po 3 kolech stanou dospělými a poté zakládají rodiny. Porody pokračují i ​​při plném bydlení.
5. Údržba: každá budova platí 1 kov každé dvě kola, střídavě: polovina budov platí toto kolo, druhá polovina další kolo. Bez kovu se budova opotřebovává a stává se ruinou s 0 %.
6. Kolo se zvýší o jednu.

**předpověď** a **bilance** vpravo ukazují, co se stane před kolem. Nápověda pod mapou vysvětluje chyby a důsledky.

## 6. Suroviny a indikátory

**Herní režimy (volná hra a multiplayer):** režim upravuje počáteční zdroje a spotřebu na osobu. Počet kol platí pouze v multiplayeru; volná hra nemá žádné kolo. Kampaň používá pevné hodnoty.

| Režim | kola (multiplayer) | Počáteční zdroje | Spotřeba na osobu |
| --- | --- | --- | --- |
| Rychle | 8 | ×1,5 (270 O₂, 390 jídlo, 360 voda, 120 energie, 90 kov, 12 polovodičů) | ×1,0 |
| Norma | 16 | ×1,0 (180 O₂, 260 jídlo, 240 voda, 80 energie, 60 kov, 8 polovodičů) | ×0,6 |
| Tvrdý | 24 | ×0,8 (144 O₂, 208 jídlo, 192 voda, 64 energie, 48 kov, 6 polovodičů) | ×0,6 |

Faktor výchozího zdroje platí také pro léky, rudu, křemík a led (Standard: 4 / 2 / 2 / 2). Spotřeba na osobu se vztahuje na jídlo, vodu a kyslík a zaokrouhluje se nahoru; údržba a spotřeba stanovišť zůstávají nezměněny. Kampaň používá ×1,0.

- **O₂ (kyslík):** každý obyvatel dýchá 1 O₂ za kolo (násobek faktoru režimu) a každé stanoviště potřebuje 1 O₂ navíc. Pokud populace klesne na 0, obyvatel zemře.
- **Jídlo:** Dospělí jedí 2, děti 1 jídlo za kolo (krát faktor režimu). Nedostatek snižuje spokojenost a zdraví.
- **Voda:** dospělí potřebují 2, děti 1 vodu na kolo (násobek faktoru režimu). Voda se dostává pouze k obyvatelům v základně a na navazujících stanovištích. Každé stanoviště potřebuje 1 vodu a skleníky a kliniky také spotřebují vodu. Pokud voda nestačí, jsou nejprve zásobováni lidé, pak domy, pak skleníky a kliniky.
- **Energie:** základna dodává 20 energie za kolo. Při nedostatku energie pracují zařízení na poloviční výkon. Po dopadu komety prach ztmaví oblohu na 3 kola: solární pole pak neprodukují žádnou energii a kolonii zásobují pouze větrné turbíny a stanoviště (na planetách bez atmosféry pouze základna a stanoviště).
- **Medicína a zdraví:** klinika vyrábí léky a zvyšuje zdraví. Lék chrání před infekcemi.
- **Ruda, křemík, led:** se těží v dolech a v extraktoru ledu a zpracovává se v hutích, polovodičových závodech a vodárnách.
- **Kov a polovodiče:** stavební materiál pro téměř všechny budovy a pro opravy.
- **Odpadní voda a odpad:** odpadní voda pochází od lidí a domácností, odpad od lidí a běžících zařízení. Příliš mnoho odpadní vody zvyšuje riziko infekce, příliš mnoho odpadu snižuje hygienu.

## 7. Budovy

Budovy se odemykají hraním: na začátku je zdarma pouze Kyslíkové stanoviště (plus destičky připojení). První sestavení odemkne další budovy; ruiny zůstávají odemčené. Kyslíkové stanoviště → Habitat, skleník, Bezpečnostní plot, Pole solárních panelů, Úpravna vody, Extraktor ledu/Čerpadlo pro hluboké studny/Vodní čerpadlo v jezírku; Pole solárních panelů → Větrná turbína; Habitat → Rudný důl; Rudný důl → Křemíkový lom, Tavírna; Křemíkový lom + Tavírna → Továrna na polovodiče; Habitat + skleník → Klinika a laboratoř; Úpravna vody + Habitat → Čistírna odpadních vod; skleník + Úpravna vody → Recyklační stanice; Továrna na polovodiče + Klinika a laboratoř → Výzkumná laboratoř.

Všechny budovy potřebují připojení k základně, kromě základny samotné. Budovy přímo vedle základny nebo vedle připojené budovy jsou připojeny automaticky. Pro mezery položíte **spojovací dlaždice** (2 kovové). Spojovací dlaždice nese cestu, napájecí kabel a vodovodní potrubí dohromady. Budovy předávají spojení dál. Budovy se nikdy nebourají; ve stavu 0 % jsou to ruiny a lze je opravit.

Hodnoty platí pro každé kolo. „Nedostatkem“ se rozumí nedostatek energie (poloviční výkon).

| Budova | Náklady | Dělníci | Účinek | Spotřeba | Terén |
| --- | --- | --- | --- | --- | --- |
| Habitat | 6 kovových, 1 polovodič | 0 | +15 energie, +10 bydlení, +2 spokojenost | 1 O₂, 1 voda | skála, regolit |
| Kyslíkové stanoviště | 6 kovových, 2 polovodiče | 2 | +40 O₂ (nedostatek: +20) | 6 energie | rock |
| skleník | 5 kovových, 1 polovodič | 2 | +40 jídlo, +3 O₂ (nedostatek: +20, +0) | 10 voda, 6 energie | regolit, písek |
| Klinika a laboratoř | 8 kovových, 2 polovodiče | 2 | +2 léky, +3 zdraví (nedostatek: +0) | 4 voda, 4 energie | skála, regolit |
| Pole solárních panelů | 4 kovové, 2 polovodiče | 1 | +25 energie | – | písek, regolit |
| Větrná turbína | 5 kovových, 1 polovodič | 1 | +20 energie (pouze s atmosférou) | – | skála, regolit |
| Rudný důl | 6 kov | 2 | +8 rudy (nedostatek: +4) | 6 energie | skála, regolit s rudou |
| Křemíkový lom | 6 kov | 2 | +3 křemík (nedostatek: +2) | 6 energie | písek, regolit s křem |
| Extraktor ledu | 5 kov | 2 | +4 led (nedostatek: +2) | 6 energie | skála, regolit s ledem |
| Tavírna | 6 kov | 2 | až 5 běhů: 4 rudy → 6 kovů (nedostatek: 2 rudy → 3 kovy) | 6 energie | skála, regolit |
| Továrna na polovodiče | 8 kov | 2 | až 5 běhů: 4 křemík → 1 polovodič | 6 energie | skála, regolit |
| Úpravna vody | 6 kovových, 1 polovodič | 2 | až 5 běhů: +20 vody na běh (nedostatek: +10); led: 2 ledy na běh; kapalné planety: 1 běh na čerpadlo | 6 energie | skála, regolit |
| Čerpadlo pro hluboké studny | 5 kov | 2 | dodává 1 běh surové vody pro vodní závod | 6 energie | skála, regolit, písek (Erebus-9) |
| Vodní čerpadlo v jezírku | 5 kov | 2 | dodává 1 běh surové vody pro vodní závod | 6 energie | Pouze dlaždice do jezírka (Gaia-7) |
| Čistírna odpadních vod | 8 kovových, 1 polovodič | 2 | čistí 120 odpadních vod → 80 vody (nedostatek: 60 → 40) | 6 energie | rock |
| Recyklační stanice | 8 kovových, 1 polovodič | 2 | vyčistí 60 odpadů → 2 kovy (nedostatek: 30 odpadů → 0 kovů) | 6 energie | skála, regolit |
| Připojení | 2 kovové | 0 | cesta, kabel a potrubí na jedné dlaždici | – | žádný kráter, žádný rybník |
| Bezpečnostní plot | 4 kovové | 0 | uzavírá kolonii plotovými dlaždicemi, budovami a okrajem pole | – | volná dlaždice (žádný kráter, žádný rybník) nebo budova (také na rybníku) |

Údržba: každá provozní budova platí 1 kov každé dvě kola. Bez kovu se zvyšuje opotřebení. Oprava stojí 1 kov za započaté 20 % chybějícího stavu, maximálně 5 kovů.

### Pravidla plotu

- Plotové tašky navazují na sousední plotové tašky a na budovy.
- Je povolen plot na stavbě a stavba na plotové tašce. Oba se počítají jako zeď.
- Je tam uzavřen plot, který končí na okraji pole.
- Kolonie je bezpečná, když základna a všechny budovy leží uvnitř uzavřené oblasti a venku je stále volná půda. Jediný plot na rohu nic neuzavře.
- Na planetách bez zvířat (Erebus-9, Nyx-4) není potřeba žádný plot.

## 8. Obyvatelstvo a dělníci

- **Ubytování:** základna nabízí 50 míst, každé stanoviště +10. Displej zobrazuje obsazenost a hygienu. 80–100 % dodávané kapacity se považuje za optimální a přináší spokojenost. Nad tím je přeplněnost a klesá spokojenost, zdraví a hygiena.
- **Voda a bydlení:** nepropojené stanoviště se nepočítá jako zásobované. Potřeba vody obyvatel závisí na zásobovaných lidech.
- **Děti, věk a narození:** dospělí stárnou o 1 každé kolo a umírají stářím po 30 kolech (počáteční populace je v tomto rozpětí rovnoměrně rozložena). Porody vždy pokračují – i bez bydlení zdarma; bydlení je neomezuje. Před každým kolem předpověď ukazuje, kolik porodů lze očekávat a kolik dospělých zemře na stáří. Děti se stanou dospělými po 3 kolech. Porody se pozastavují pouze při nedostatku, se spokojeností pod 50, zdravím pod 40 nebo během pandemie.
- **Přeplněnost:** porody bez nového bydlení způsobují přelidnění. Stojí to spokojenost, zdraví a hygiena; extrémní přelidnění vede ke zdravotnímu kolapsu. Pomáhají nová stanoviště nebo politika snižující porodnost.
- **Vyrovnaná úmrtnost:** cílem je vyváženost narození a úmrtí ve stáří. Rodina rodí; Genderová segregace a antikoncepce je snižují.
- **Dělníci:** každá budova potřebuje dělníky (viz tabulka). Pokud dospělí nestačí na všechna zaměstnání, všechna zařízení pracují úměrně slabší (efektivita = dospělí ÷ zaměstnání). Karanténní politika snižuje výkon všech zařízení na 45 %. Informace o budově ukazují skutečný výnos a procento.
- **Odpad a hygiena:** lidé a běžící zařízení produkují odpad. Recyklační stanice to čistí. Nad 100 odpadů hygiena klesá; s velkým množstvím odpadu klesá i zdraví.

## 9. Politika

Kdykoli si vyberete jednu zásadu. Platí okamžitě pro další kolo.

| Politika | Účinek |
| --- | --- |
| Vyvážený | Žádné výhody ani nevýhody |
| Zásobování | +2 jídlo, +2 voda, +1 O₂ za kolo |
| Rozšíření | +25 % ruda, křemík, led, kov a polovodiče (zaokrouhleno nahoru) |
| Bezpečnost | +2 zdraví, útoky zvířat o 2 úrovně slabší, infekce potřebují o 1 lék méně (alespoň 1) |
| Rodina | +50 % průběh porodu, +1 spokojenost za kolo |
| Genderová segregace | −50 % průběh porodu, −2 spokojenost za kolo (protějšek rodiny) |
| Antikoncepce | −75 % průběh porodu, −3 spokojenost za kolo (politický nástroj proti přelidnění) |
| Karanténa | −55 % výkon (všechna zařízení běží na 45 % výkonu), −4 spokojenost za kolo; zpomaluje pandemie a zkracuje propuknutí |

## 10. Události

Na planetách se zvířaty mohou zvířata útočit. Uzavřený plot je chrání. Infekce stojí léky a zdraví; kliniky a hygienická pomoc. Mise mají pevné události v určitých kolech; předpověď ukazuje, co hrozí v aktuálním kole.

Malé příběhy mohou zasáhnout kolonii kdykoli: nehoda na pracovišti, nebezpečná hra, vrah, explodující budova nebo únik kyslíku. Někteří z nich zabíjejí obyvatele. Bezpečnostní politika snižuje riziko incidentů a stráže chytí vraha. Pandemie vypukne bez vakcíny a trvá několik kol. Bez izolace zabíjí obyvatele každé kolo. Karanténní politika zpomaluje šíření, zkracuje propuknutí a omezuje úmrtí na zlomek – ale všechna zařízení pak pracují pouze na 45 % výkonu (−55 % produktivita) a spokojenost klesá o 4 za kolo. Porodní pauza během pandemie.

Dopad komety ztmaví oblohu na 3 kola: solární pole nevyrábějí žádnou energii a energii stále dodávají pouze větrné turbíny a stanoviště (na planetách bez atmosféry pouze základna a stanoviště). Zemětřesení poškodí mnoho budov najednou; některé se stávají ruinami a musí být opraveny. Bezpečnostní politika snižuje riziko obojího.

Šťastné události jsou pozitivním protějškem incidentů. V každém kole je nanejvýš jedno štěstí a nikdy ve stejném kole jako incident, útok zvířat, infekce nebo pandemie. Nákladní loď ze Země přiváží jídlo, vodu a sladkosti – spokojenost stoupá. Požehnání sklizně přináší více jídla. Meteorický roj dává kov a polovodiče. Svatební boom zvyšuje spokojenost a průběh porodu. Spontánní festival vyvolává spokojenost a stojí nějaké jídlo. Lékařský tým ze Země přináší léky a zlepšuje zdraví. Panel hrozeb ukazuje šanci ve svém vlastním záznamu zvaném štěstí; v tutoriálu není žádné štěstí.

## 11. Multiplayer

1. Otevřete publikovanou webovou stránku <https://exo-manager.freebuff.site>. Server pro více hráčů je tam již zahrnut. Lokálně ji spusťte `node server.js` a otevřete hru pomocí adresy serveru (např. `http://localhost:3000`).
2. Na úvodní obrazovce pod „Multiplayer“ zadejte své jméno, vyberte planetu, počet hráčů (2–4) a herní režim a stiskněte „Vytvořit místnost“. Získáte 5místný kód pokoje.
3. Ostatní hráči se připojí s kódem místnosti.
4. Host začíná hru.

Pravidla v multiplayeru:

- Všichni hrají na stejné planetě. Každou destičku a každý vklad může použít pouze jeden hráč. Vklady mají sdílenou zásobu a těží je všichni hráči společně.
- Každý hráč má svou vlastní základnu a herní stav. Stavíte ve své vlastní oblasti; server kontroluje každou akci.
- **Obchod:** nabídněte suroviny nebo přijměte nabídku. Je možné až 5 otevřených nabídek na hráče. Čestné výměny dávají oběma stranám +3 spokojenosti; jednostranné nabídky stojí odesílatele 5 spokojenosti.
- **Kola:** až budete hotovi, stiskněte "Připraveno na další kolo". Kolo začíná, jakmile jsou všichni připraveni. Hráč, který nevyšle žádné známky života déle než 15 sekund (např. protože je zavřený prohlížeč), se počítá jako připravený a kolo neblokuje. Pokud jsou všichni hráči pryč, žádné kolo nepokračuje.
- Počet kol vychází z herního režimu: Rychlý 8, Standardní 16, Těžký 24. Po posledním kole se kolonie hodnotí společně; není jeden vítěz.
- Není potřeba žádný účet: multiplayer si pamatuje vaše místo v prohlížeči. Po opětovném načtení (F5) se automaticky vrátíte do stejné místnosti a svého sedadla, dokud hra běží.
- **Odkaz na relaci:** v lobby a během hry „Kopírovat odkaz relace“ zkopíruje odkaz, který obsahuje kód místnosti a váš osobní přístup. Otevřete jej ve stejném nebo jiném prohlížeči (např. na jiné kartě nebo zařízení), abyste mohli pokračovat jako stejný přehrávač. Přístup se nachází ve fragmentu URL za `#` a není odeslán na server jako součást adresy; hra jej odešle pouze v hlavičce `Authorization` nebo v těle požadavku. Nesdílejte odkaz s ostatními hráči, nebo ti převezmou vaše místo.

## 12. Ukládání her a účtů

- Hra se po každé akci automaticky uloží do prohlížeče.
- Pomocí „Uložit“ si také vytvoříte vlastní uložení (až 10).
- Účty jsou lokálně svázány s prohlížečem: uživatelské jméno a 8místný kód (formát `XXXX-XXXX`). Kód je považován za heslo a zobrazuje se pouze jednou.
- Místnosti pro více hráčů a herní situace jsou uloženy na serveru (lokálně ve složce `data/`, na webu v databázi D1); prohlížeč si pamatuje pouze vaše sedadlo a relaci.

## 13. Tipy pro vaše první kroky

1. Nejprve postavte stanoviště pro více bydlení a spokojenosti.
2. Zajistěte napájení (solární pole nebo větrná turbína) a vodní zdroj s vodní elektrárnou.
3. Postavte skleník pro potravu a kyslíkové prostředí, než dojdou zásoby.
4. Spojte budovy v řetězci nebo je umístěte přímo vedle sebe.
5. Uschovejte kov pro údržbu a opravy.
6. Na planetách se zvířaty postavte kolem základny a všech budov uzavřený plot, než přijdou první útoky zvířat.
7. Před každým kolem zkontrolujte předpověď a nápovědu.
8. Udržujte rezervy pro pandemii: Karanténa zpomaluje nemoc, ale stojí hodně produkce. Bezpečnostní politika snižuje riziko incidentů.
9. Na planetách s atmosférou postavte větrné turbíny jako rezervu energie: během kometárního prachu jsou solární pole nečinná po dobu 3 kol. Uschovejte kov pro opravy po zemětřesení.

## 14. Technická struktura (pro vývojáře)

- `js/logic.js` obsahuje pravidla a výpočty a také běží v Node (pro server a testy).
- `js/render.js` nakreslí mapu. Pomalé animace běží přes časovač namísto každého snímku.
- `js/main.js` propojuje rozhraní, vstup, stav hry a hru pro více hráčů.
- `server.js` používá pouze vestavěné funkce Node (`http`, `fs`, `path`, `crypto`, `zlib`) a dodává bezpečnostní hlavičky včetně Zásad zabezpečení obsahu. Je určen pro místní hraní a testy.
- `worker.js` přináší stejnou hru a stejné multiplayerové API na Freebuff Sites (Cloudflare Worker). Místnosti jsou tam uloženy v databázi D1 `DB`.
- Koncové body pro více hráčů: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. Zprávy pro živé aktualizace běží prostřednictvím Server-Sent Events (stream), token jde do hlavičky `Authorization`.
- Umístění úložiště místních dat pro více hráčů: `data/multiplayer.json` (lze změnit pomocí `EXO_DATA_DIR`).
- `scripts/build.js` sbalí skripty z `js/` do `js/app.bundle.js` bez závislostí a odstraní komentáře, odsazení a prázdné řádky; řetězce, řetězce šablon, regulární výrazy a zalomení řádků zůstávají nezměněny. Jazykové balíčky v `js/lang/` nejsou součástí balíčku; načítají se jeden po druhém při spuštění a při změně jazyka. Spusťte `node scripts/build.js` po každé změně skriptů nebo textů.
- Průvodce ve hře a tlačítko na úvodní obrazovce „Přečíst průvodce hrou“ (mezi volbou jazyka a možnostmi přehrávání) načítají soubory Markdown z `docs/` (na webu pod `/docs/`); malý renderer v `js/main.js` je změní na bezpečné HTML.
- Verze: `VERSION`, `CHANGELOG.md` a značky Git `vMAJOR.MINOR.PATCH` (viz README).

## 15. Licence

Exo-Manager – Copyright © 2026 Digiseb. Svobodný software pod licencí GNU General Public License, verze 3 (`GPL-3.0-only`). Viz [`LICENSE`](../LICENSE).
