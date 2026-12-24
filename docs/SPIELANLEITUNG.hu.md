# Exo-Manager – Játék útmutató és dokumentáció

[English](SPIELANLEITUNG.en.md) · [Deutsch](SPIELANLEITUNG.md) · [Français](SPIELANLEITUNG.fr.md) · [Español](SPIELANLEITUNG.es.md) · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · [Klingon](SPIELANLEITUNG.tlh.md) · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · [Suomi](SPIELANLEITUNG.fi.md) · [Polski](SPIELANLEITUNG.pl.md) · [Dansk](SPIELANLEITUNG.da.md) · [Nederlands](SPIELANLEITUNG.nl.md) · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · [Slovenščina](SPIELANLEITUNG.sl.md) · [Čeština](SPIELANLEITUNG.cs.md) · **Magyar** · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · [Hrvatski](SPIELANLEITUNG.hr.md)

Ez az útmutató leírja, hogyan kell játszani a Exo-Manager játékot, milyen szabályok vonatkoznak rájuk, és hogyan épül fel a felület.

![Címkép: Éjszakai kolónia a Kepler-442-n b](../images/titelbild.jpg)

## 1. A játék célja

Te vezetsz egy kolóniát egy idegen bolygón. Küzdve az éhséggel, vízhiánnyal, oxigénhiánnyal, áramhiánnyal, betegségekkel és vadon élő állatokkal, települése körről körre nő.

- **Kampány:** három küldetés, amelyek egymás után nyitják meg a zárat.
  - **Leszállás** (oktatóanyag): 60 lakos megcélzása, rövid bevezető a terepbe, a lerakódásokba és a kapcsolatokba.
  - **Kitörés:** célozzon meg 75 lakost, kezdje előkészített épületekkel és kerítéssel.
  - **Kitartás:** 90 lakost céloz meg, nagy kolóniát nehéz körülmények között.
- **Ingyenes játék:** Sandbox küldetéscél nélkül. 100 lakostól elértnek számít a cél, de lehet építkezni.
- **Többjátékos:** 2–4 játékos egy közös bolygón. A körök száma a játékmódból származik (Gyors 8, Standard 16, Hard 24) Utána együtt játszotok, és nincs egyetlen győztes.

A küldetést azonnal megnyerjük, amint elérjük a célcsoportot. Elvész, amikor már egyetlen lakó sem él.

## 2. Kezdőképernyő

A kezdőképernyő egy kis "Üdvözlöm" üzenettel nyílik meg. Ezután válassza ki a nyelvet a nyelvi gombokkal (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). Arabul és héberül a felület jobbról balra fut. Ha a böngésző nem jelez támogatott nyelvet, akkor alapértelmezés szerint az angol van kiválasztva.

Ezután válasszon egyet a három lehetőség közül:

- **Új egyjátékos:** megnyitja egy új kolónia beállítását. Itt beállíthatja a nevét és a kolónia nevét, kiválaszthat egy bolygót és egy játékmódot a szabad játékhoz, és elindíthatja a kampányt vagy az ingyenes játékot. Fiók nélkül először a bejelentkezés vagy a fiók létrehozása jelenik meg.
- **Tovább egyjátékos:** megnyitja a mentett játékokat az automatikus mentéssel és fiókonként akár 10 saját mentési hellyel. A játék szinte minden művelet után automatikusan ment. A „Mentés” funkcióval létrehozhatja saját slotját. Fiók nélkül először a bejelentkezés jelenik meg.
- **Multiplayer mód:** megnyitja a többjátékos oldalt. Itt létrehozhat egy szobát, vagy csatlakozhat szobakóddal. A házigazda a terem létrehozásakor választja ki a játékmódot. A közzétett webhelyen a többjátékos saját szerver nélkül fut; helyileg `node server.js` kell.

További információ:

- **Fiókok:** hozzon létre egy fiókot, vagy jelentkezzen be felhasználónévvel és kóddal. A kód egyszer megjelenik, és jelszóként működik. Tartsa biztonságban. A fiókok és mentések csak a böngészőben léteznek (localStorage). Ha törli a böngésző adatait, azok eltűnnek. A többjátékoshoz nincs szükség fiókra.
- **Kampány:** küldetések listája előrehaladással. A küldetés csak az előző megnyerése után nyílik meg.
- **Játék mód:** ingyenes játékban és többjátékos módban választhat gyors, normál vagy kemény. A mód beállítja a kezdő erőforrásokat és a fogyasztást, illetve többjátékosban a körök számát is; a kampánynak fix értékei vannak.
- **Útmutató a kezdőoldalon:** A nyelvválasztás és a három játéklehetőség között található "Olvasd el a játékkalauzt" gombbal játék indítása nélkül nyithatod meg az útmutatót a kiválasztott nyelven.
- **Útmutató a játékban:** A fejléc tetején található „Útmutató” gomb a játék elhagyása nélkül megnyitja a játékkalauzt a kiválasztott nyelven. Zárja be a „Bezárás”, `Esc` gombbal vagy a mellette lévő kattintással.
- **Nyelv:** a kezdőképernyőn 44 nyelvi gomb látható; arabul és héberül a felület jobbról balra fut. A játékban a jobb felső sarokban módosíthatod a nyelvet. A "Vissza" bármely alablakból visszatér a kezdőképernyőre.

## 3. A bolygók

Minden bolygónak megvan a maga domborzata, saját lelőhelyei és saját vízforrása.

| Bolygó | Légkör | Víz | Állatok | Különleges jellemzők |
| --- | --- | --- | --- | --- |
| Kepler-442 b | vékony, oxigénnel | jég | igen | szélturbinák működnek, kerítés szükséges, kiegyensúlyozott betétek |
| Gaia-7 | légáteresztő | tavak | igen | tószivattyúk tócserepeken, valamivel gazdagabb lerakódások, kevesebb kráter |
| Erebus-9 | sűrű, oxigén nélkül | mély kutak | nem | mélykútszivattyúk, sok kráter, gazdag érctelepek, kerítés nem szükséges |
| Nyx-4 | egyik sem | jég | nem | a szélturbinák zárva |

Tereptípusok: **szikla**, **regolit**, **homok**, **kráter** és a Gaia-7-en **tó**. A kráterek mindig zárva vannak. A lerakódások **érc**, **szilícium** és **jég** (csak jégbolygókon). Minden betétre csak egyszer lehet építeni; a lerakódások száma a térképen korlátozott.

## 4. Hogyan kell irányítani a játékot

- **Egér vagy ujj:** az összeállítási sávban válasszon kategóriát, majd kattintson egy összeállítási kártyára, majd kattintson egy csempére a térképen. Egy meglévő épületre kattintva megnyílik az épület adatai.
- **Mégse:** `Esc` vagy egy másik kattintás ugyanarra az összeállítási kártyára.
- **Gyorsbillentyűk:** `1` - `6` válassza ki a nyitott kategória összeállítási kártyáit. `N` megkezdi a következő kört.
- **Térkép billentyűzettel:** nyomja meg a `Tab` gombot a térkép fókuszálásához, használja a nyílbillentyűket a kurzor mozgatásához, és az `Enter` vagy `Space` gombot a csempére építéshez vagy annak kiválasztásához. Nyomja meg a `M` gombot, vagy használja az „Ugrás a térképre” gombot, hogy bárhonnan visszaugorjon a térképre.
- **Képernyőolvasó és fókusz:** `Tab` eléri az összes gombot, mezőt és a térképet; az első fókusz a „Ugrás a fő tartalomra”. A látható fókusz körvonalai az aktuális pozíciót mutatják. A folyamatjelző sávok, az állapotüzenetek és a térképkurzor alatti mező a képernyőolvasók számára meg van jelölve. Amikor a térkép fókuszba kerül, és minden kurzormozgásnál a lapkát külön közleményben olvassák fel. A bolygó- és épületkategóriák a nyílbillentyűkkel módosíthatók.
- **Mobil:** keskeny képernyőkön az építési sáv közvetlenül a térkép alatt található; Az egyensúly és az oldalsáv az alábbiakban olvasható. A szöveg és a gombok nagyobbak a jobb olvashatóság és az érintésvezérlés érdekében. Az oktatóprogramban (Leszállási küldetés) az oktatói asszisztens keskeny képernyőkön ül közvetlenül a térkép alatt, a térkép és az összeállítási sáv között; nagy képernyőkön az oldalsávban marad.
- A gyorsbillentyűk csak futó játék közben működnek, beviteli mezőbe gépelés közben nem.
- **Térkép nagyítása és pásztázása:** A térkép 22 × 18 méretű; 100%-nál 16 × 12 lapkát lát, és át kell mozognia a térképen. Használja az egérgörgőt, egy kétujjas mozdulatot vagy a `+` és `−` billentyűket a térkép nagyításához és kicsinyítéséhez (akár 300 %-ig). Húzza a térképet a bal, jobb vagy középső egérgombbal (vagy egy ujjal) a nézet mozgatásához, szintén 100%-ban. A felső, alsó, bal és jobb szélen lévő átlátszó nyílgombok egy-egy csempével mozgatják a térképet. A térkép jobb alsó sarkában található gombok mutatják a nagyítási szintet, és egy kattintással visszaállítják 100%-ra (`0` gomb).

## 5. Hogyan működik egy kör

Egy kör rögzített sorrendben fut, amint megnyomja a "Next round" gombot, vagy beírja a `N`-t:

1. Az épületek nyersanyagokat, energiát és vizet termelnek és fogyasztanak.
2. Élelmiszert és oxigént fogyasztanak; a hiány csökkenti az elégedettséget és az egészséget. A gyógyszert csak fertőzések idején fogyasztják.
3. Események történhetnek (állati támadások, fertőzések, váratlan események, incidensek és járványok).
4. Életkor és születések: a felnőttek megöregednek és öregségbe halnak; a gyerekek 3 kör után felnőttek, majd családot alapítanak. A szülések teljes lakhatás mellett is folytatódnak.
5. Karbantartás: minden épület két körönként 1 fémet fizet, lépcsőzetesen: az épületek fele ebben a körben, a másik fele a következő körben. Fém nélkül az épület 0 %-nál kopik és rommá válik.
6. A kör eggyel nő.

A jobb oldali **előrejelzés** és **egyenleg** megmutatja, mi fog történni a forduló előtt. A térkép alatti tippsor elmagyarázza a hibákat és a következményeket.

## 6. Nyersanyagok és indikátorok

**Játékmódok (szabad játék és többjátékos):** a mód skálázza a kezdő erőforrásokat és a személyenkénti fogyasztást. A körök száma csak többjátékos játék esetén érvényes; az ingyenes játéknak nincs körkorlátja. A kampány rögzített értékeket használ.

| Mód | fordulók (többjátékos) | Kezdő erőforrások | Egy főre jutó fogyasztás |
| --- | --- | --- | --- |
| Gyors | 8 | ×1,5 (270 O₂, 390 élelmiszer, 360 víz, 120 energia, 90 fém, 12 félvezető) | ×1,0 |
| Standard | 16 | × 1,0 (180 O₂, 260 élelmiszer, 240 víz, 80 energia, 60 fém, 8 félvezető) | ×0,6 |
| Kemény | 24 | ×0,8 (144 O₂, 208 élelmiszer, 192 víz, 64 energia, 48 fém, 6 félvezető) | ×0,6 |

A kiindulási erőforrástényező vonatkozik a gyógyszerre, az ércre, a szilíciumra és a jégre is (Szabvány: 4 / 2 / 2 / 2). Az egy főre jutó fogyasztás élelmiszerre, vízre és oxigénre vonatkozik, és felfelé kerekítve van; az épületfenntartás és az élőhelyek fogyasztása változatlan marad. A kampány ×1,0-t használ.

- **O₂ (oxigén):** minden lakó körönként 1 O₂-t lélegz be (a módusfaktor szorzata), és minden élőhelynek plusz 1 O₂-ra van szüksége. Ha az állomány 0-ra esik, egy lakos meghal.
- **Étel:** felnőttek 2, gyerekek 1 ételt esznek körönként (a mód faktor szorzata). A hiány csökkenti az elégedettséget és az egészséget.
- **Víz:** felnőtteknek 2, gyerekeknek 1 vízre van szükségük körönként (az üzemmódtényező szorzata). A víz csak a bázison és a kapcsolódó élőhelyeken jut el a lakókhoz. Minden élőhelynek 1 vízre van szüksége, és az üvegházak és a klinikák is vizet fogyasztanak. Ha a víz nem elég, először az embereket látják el, majd az otthonokat, majd az üvegházakat és a klinikákat.
- **Energia:** az alap 20 energiát szolgáltat körönként. Energiahiány idején a létesítmények fél teljesítményről működnek. Az üstökös becsapódása után a por 3 körre elsötétíti az eget: a napelemek ezután nem termelnek energiát, és csak szélturbinák és élőhelyek látják el a kolóniát (az atmoszféra nélküli bolygókon csak az alap és az élőhelyek).
- **Orvostudomány és egészségügy:** a klinika gyógyszert állít elő és egészséget hoz. Az orvostudomány véd a fertőzések ellen.
- **Érc, szilícium, jég:** bányákban és jégkitermelőben kivonják, majd kohóban, félvezető üzemben és vízműben dolgozzák fel.
- **Fém és félvezetők:** Építőanyag szinte minden épülethez és javításhoz.
- **Szennyvíz és hulladék:** szennyvíz emberekből és otthonokból származik, hulladék pedig emberekből és működő létesítményekből. A túl sok szennyvíz növeli a fertőzés kockázatát, a túl sok hulladék csökkenti a higiéniát.

## 7. Épületek

Az épületek feloldása játékkal történik: kezdetben csak az Oxigén élőhely szabad (plusz kapcsolatlapkák). Az első építmény kinyitja a következő épületeket; a romok nyitva maradnak. Oxigén élőhely → Élőhely, Üvegház, Biztonsági kerítés, Napelem tömb, Víztisztító telep, Jégelszívó/Mélykút szivattyú/Tóvíz szivattyú; Napelem tömb → Szélturbina; Élőhely → Ércbánya; Ércbánya → Szilíciumbánya, Olvasztó üzem; Szilíciumbánya + Olvasztó üzem → Félvezetőgyár; Élőhely + Üvegház → Klinika és laboratórium; Víztisztító telep + Élőhely → Szennyvíztisztító telep; Üvegház + Víztisztító telep → Újrahasznosító állomás; Félvezetőgyár + Klinika és laboratórium → Kutatólaboratórium.

Minden épületnek csatlakoznia kell az alaphoz, kivéve magát a bázist. A közvetlenül a bázis mellett vagy egy kapcsolódó épület melletti épületek automatikusan összekapcsolódnak. A résekhez **csatlakozólapokat** (2 fém) kell lerakni. A csatlakozólapka együtt vezeti az utat, a tápkábelt és a vízvezetéket. Az épületek továbbadják a kapcsolatot. Az épületeket soha nem bontják le; 0 % állapotban romok, javíthatóak.

Az értékek körönként érvényesek. A "hiány" energiahiányt jelent (fél teljesítmény).

| Épület | Költség | Munkások | Hatás | Fogyasztás | Terep |
| --- | --- | --- | --- | --- | --- |
| Élőhely | 6 fém, 1 félvezető | 0 | +15 energia, +10 lakhatás, +2 elégedettség | 1 O₂, 1 víz | szikla, regolit |
| Oxigén élőhely | 6 fém, 2 félvezető | 2 | +40 O₂ (hiány: +20) | 6 energia | szikla |
| Üvegház | 5 fém, 1 félvezető | 2 | +40 étel, +3 O₂ (hiány: +20, +0) | 10 víz, 6 ​​energia | regolit, homok |
| Klinika és laboratórium | 8 fém, 2 félvezető | 2 | +2 gyógyszer, +3 egészség (hiány: +0) | 4 víz, 4 energia | szikla, regolit |
| Napelem tömb | 4 fém, 2 félvezető | 1 | +25 energia | – | homok, regolit |
| Szélturbina | 5 fém, 1 félvezető | 1 | +20 energia (csak légkörrel) | – | szikla, regolit |
| Ércbánya | 6 fém | 2 | +8 érc (hiány: +4) | 6 energia | szikla, regolit érccel |
| Szilíciumbánya | 6 fém | 2 | +3 szilícium (hiány: +2) | 6 energia | homok, regolit szilíciummal |
| Jégelszívó | 5 fém | 2 | +4 jég (hiány: +2) | 6 energia | szikla, regolit jéggel |
| Olvasztó üzem | 6 fém | 2 | akár 5 menet: 4 érc → 6 fém (hiány: 2 érc → 3 fém) | 6 energia | szikla, regolit |
| Félvezetőgyár | 8 fém | 2 | legfeljebb 5 menet: 4 szilícium → 1 félvezető | 6 energia | szikla, regolit |
| Víztisztító telep | 6 fém, 1 félvezető | 2 | 5 futásig: +20 víz futamonként (hiány: +10); jég: futamonként 2 jég; folyékony bolygók: szivattyúnként 1 futás | 6 energia | szikla, regolit |
| Mélykút szivattyú | 5 fém | 2 | 1 menet nyersvizet biztosít egy vízi üzem számára | 6 energia | szikla, regolit, homok (Erebus-9) |
| Tóvíz szivattyú | 5 fém | 2 | 1 menet nyersvizet biztosít egy vízi üzem számára | 6 energia | csak tócsempe (Gaia-7) |
| Szennyvíztisztító telep | 8 fém, 1 félvezető | 2 | 120 szennyvizet tisztít → 80 vizet (hiány: 60 → 40) | 6 energia | szikla |
| Újrahasznosító állomás | 8 fém, 1 félvezető | 2 | megtisztít 60 hulladék → 2 fém (hiány: 30 hulladék → 0 fém) | 6 energia | szikla, regolit |
| Csatlakozás | 2 fém | 0 | út, kábel és cső egy csempén | – | se kráter, se tó |
| Biztonsági kerítés | 4 fém | 0 | kerítéscsempével, épületekkel és mezőszegéllyel zárja le a kolóniát | – | szabad csempe (nincs kráter, nincs tó) vagy épület (tón is) |

Karbantartás: minden működő épület két körönként 1 fémet fizet. Fém nélkül a kopás növekszik. A javítás költsége 1 fém kezdésenként, a hiányzó állapot 20%-a, legfeljebb 5 fém.

### Kerítésszabályok

- A kerítéscsempék a szomszédos kerítéslapokhoz és az épületekhez csatlakoznak.
- Épületen kerítés és kerítéscsempén történő épület megengedett. Mindkettő falnak számít.
- Ott le van zárva egy kerítés, amely a mező szélén végződik.
- A kolónia biztonságban van, ha a bázis és az összes épület egy zárt területen belül van, és még mindig van szabad föld. Egyetlen kerítés a sarkon nem zár be semmit.
- Az állatok nélküli bolygókon (Erebus-9, Nyx-4) nincs szükség kerítésre.

## 8. Népesség és munkavállalók

- **Lakhatás:** a bázis 50 férőhelyet kínál, élőhelyenként +10. A kijelző a foglaltságot és a higiéniát mutatja. A szállított kapacitás 80-100%-a optimálisnak számít, és elégedettséget ad. Ezen felül a túlzsúfoltság, és csökkenti az elégedettséget, az egészséget és a higiéniát.
- **Víz és lakhatás:** a nem összekapcsolt élőhely nem számít szállítottnak. A lakosság vízigénye az ellátottaktól függ.
- **Gyermekek, életkor és születések:** a felnőttek minden körben 1-gyel öregszenek, és 30 kör után idős korban halnak meg (a kiinduló populáció egyenletesen oszlik el ezen az időszakon). A szülés mindig folytatódik – ingyenes lakhatás nélkül is; a lakhatás nem korlátozza őket. Az előrejelzés minden kör előtt megmutatja, hány születés várható, és hány felnőtt hal meg öregség miatt. A gyerekek 3 kör után felnőttek. A születések csak hiány idején, 50 alatti elégedettség, 40 alatti egészségi állapot vagy járvány idején szünetelnek.
- **Túlzsúfoltság:** Az új lakás nélküli születések túlzsúfoltságot okoznak. Elégedettségbe, egészségbe és higiéniába kerül; a rendkívüli túlnépesedés az egészség összeomlásához vezet. Segítenek az új élőhelyek vagy a születések számát csökkentő politika.
- **Kiegyensúlyozott halandóság:** a cél a születések és az időskori halálozások egyensúlya. A család neveli a születéseket; A nemi szegregáció és a születésszabályozás csökkenti őket.
- **Munkások:** minden épületben szükség van munkásokra (lásd a táblázatot). Ha a felnőttek nem elegendőek minden munkára, akkor az összes létesítmény arányosan gyengébben működik (hatékonyság = felnőttek ÷ munkahelyek). A karanténpolitika az összes létesítmény teljesítményét 45%-ra csökkenti. Az épületinformációk a tényleges hozamot és a százalékot mutatják.
- **Hulladék és higiénia:** az emberek és a futó létesítmények hulladékot termelnek. Az újrahasznosító állomás megtisztítja. 100 hulladék felett a higiénia csökken; nagyon sok pazarlás mellett az egészség is romlik.

## 9. Politika

Bármikor választhat egy szabályzatot. Azonnal érvényes a következő fordulóra.

| Politika | Hatás |
| --- | --- |
| Kiegyensúlyozott | Nincs előnye vagy hátránya |
| Ellátás | +2 étel, +2 víz, +1 O₂ körönként |
| Bővítés | +25 % érc, szilícium, jég, fém és félvezetők (felfelé kerekítve) |
| Biztonság | +2 életerő, állati támadások 2 fokozattal gyengébbek, fertőzések esetén 1 gyógyszerrel kevesebb kell (legalább 1) |
| Család | +50% születési előrehaladás, +1 elégedettség körönként |
| Nemi szegregáció | −50%-os születési előrehaladás, −2 elégedettség körönként (a család megfelelője) |
| Születésszabályozás | −75%-os születési előrehaladás, −3 elégedettség körönként (politikai eszköz a túlnépesedés ellen) |
| Karantén | −55%-os teljesítmény (minden létesítmény 45%-os teljesítménnyel működik), −4 elégedettség körönként; lelassítja a járványokat és lerövidíti a járványokat |

## 10. Események

Az állatokkal rendelkező bolygókon az állatok támadhatnak. A zárt kerítés távol tartja őket. A fertőzések orvosságba és egészségügybe kerülnek; a klinikák és a higiénia segítenek. A küldetések bizonyos fordulókban rögzített eseményekkel rendelkeznek; az előrejelzés megmutatja, mi fenyeget az aktuális fordulóban.

Kis történetek bármikor elérhetik a kolóniát: munkahelyi baleset, veszélyes játék, gyilkos, felrobbanó épület vagy oxigénszivárgás. Némelyikük megöli a lakókat. A biztonsági politika csökkenti az incidensek kockázatát, és az őrök elkapnak egy gyilkost. A világjárvány oltás nélkül tör ki, és több körön át tart. Elszigetelődés nélkül minden körben megöli a lakosokat. A karanténpolitika lelassítja a terjedést, lerövidíti a járvány kitörését és töredékére csökkenti a halálozások számát – de ekkor minden létesítmény csak 45%-os teljesítményen (-55%-os termelékenység) működik, és körönként 4-gyel csökken az elégedettség. A születések szünetelnek a világjárvány idején.

Egy üstökös becsapódása 3 körre elsötétíti az eget: a napelemek nem termelnek energiát, és továbbra is csak a szélturbinák és az élőhelyek szolgáltatnak energiát (az atmoszféra nélküli bolygókon csak az alap és az élőhelyek). Egy földrengés egyszerre sok épületet károsít; némelyik romokká válik, és meg kell javítani. A biztonsági irányelv mindkettő kockázatát csökkenti.

A szerencsés események az incidensek pozitív párja. Legfeljebb egy szerencse jár körönként, és soha nem esik ugyanabban a körben, mint egy incidens, állattámadás, fertőzés vagy világjárvány. Egy teherszállító a Földről élelmet, vizet és édességet hoz – nő az elégedettség. A betakarítási áldás több élelmet hoz. A meteorzápor fémeket és félvezetőket eredményez. Az esküvői boom növeli az elégedettséget és a születés előrehaladását. Egy spontán fesztivál megelégedettséget okoz, és némi ételbe kerül. Egy orvosi csapat a Földről hoz gyógyszert és javítja az egészséget. A fenyegetéspanel a jó szerencse nevű bejegyzésében mutatja az esélyt; az oktatóanyagban nincs szerencse.

## 11. Többjátékos

1. Nyissa meg a közzétett webhelyet <https://exo-manager.freebuff.site>. A többjátékos szerver már benne van. Helyileg indítsa el a `node server.js` karakterrel, és nyissa meg a játékot a szerver címén keresztül (pl. `http://localhost:3000`).
2. A kezdőképernyőn a „Multiplayer” alatt írja be a nevét, válassza ki a bolygót, a játékosok számát (2–4) és a játékmódot, majd nyomja meg a „Szoba létrehozása” gombot. 5 karakteres szobakódot kapsz.
3. A többi játékos a szobakóddal csatlakozik.
4. A házigazda kezdi a játékot.

Szabályok többjátékos játékban:

- Mindenki ugyanazon a bolygón játszik. Minden lapkát és befizetést csak egy játékos használhat fel. A betétek megosztott készlettel rendelkeznek, és az összes játékos együtt bányászja.
- Minden játékosnak megvan a saját alap- és játékállapota. A saját területeden építkezel; a szerver minden műveletet ellenőriz.
- **Kereskedelem:** nyersanyagokat ajánl fel vagy fogad el egy ajánlatot. Játékosonként legfeljebb 5 nyitott ajánlat lehetséges. A tisztességes cserék +3 elégedettséget adnak mindkét félnek; az egyoldalú ajánlatok 5 elégedettségbe kerülnek a küldőnek.
- **Körök:** Ha végzett, nyomja meg a "Kész a következő fordulóra" gombot. A kör kezdődik, amint mindenki készen áll. Az a játékos, aki 15 másodpercnél tovább nem küld magáról életjelet (például mert a böngésző be van zárva), késznek számít, és nem blokkolja a kört. Ha minden játékos távol van, nem folytatódik a kör.
- A körök száma a játékmódból származik: Gyors 8, Standard 16, Kemény 24. Az utolsó kör után a kolóniákat együtt értékelik; nincs egyetlen győztes.
- Nincs szükség fiókra: a többjátékos megjegyzi a helyet a böngészőben. Újratöltés után (F5) automatikusan visszatérsz ugyanabba a szobába és a helyedre, amíg a játék fut.
- **Session link:** a hallban és a játék során a „Másolási munkamenet linkje” egy linket másol, amely tartalmazza a szoba kódját és az Ön személyes hozzáférését. Nyissa meg ugyanabban vagy egy másik böngészőben (például egy másik lapon vagy eszközön), hogy ugyanazzal a lejátszóval folytathassa. A hozzáférés a `#` utáni URL-részletben található, és nem a cím részeként kerül elküldésre a szervernek; a játék csak az `Authorization` fejlécben vagy kéréstörzsben küldi el. Ne oszd meg a linket más játékosokkal, különben elfoglalják a helyedet.

## 12. Játékok és fiókok mentése

- A játék minden művelet után automatikusan mentésre kerül a böngészőben.
- A „Mentés” funkcióval saját mentést is létrehozhat (legfeljebb 10).
- A fiókok helyileg a böngészőhöz vannak kötve: felhasználónév és 8 karakteres kód (`XXXX-XXXX` formátum). A kódot a rendszer jelszóként kezeli, és csak egyszer jelenik meg.
- A többjátékos szobákat és a játékállapotokat a szerver tárolja (helyben a `data/` mappában, a weboldalon a D1 adatbázisban); a böngésző csak az ülésre és a munkamenetre emlékszik.

## 13. Tippek az első lépésekhez

1. Először építsen egy élőhelyet a több lakhatásért és az elégedettségért.
2. Biztosítson áramot (napelemes rendszer vagy szélturbina) és vízforrást egy vízművel.
3. Építsen üvegházat az élelemnek és oxigénes élőhelynek, mielőtt a készletek kifogynak.
4. Kösse össze az épületeket láncban, vagy helyezze közvetlenül egymás mellé.
5. Tartsa meg a fémet karbantartáshoz és javításhoz.
6. Állatokat tartalmazó bolygókon építs zárt kerítést a bázis és az összes épület köré, mielőtt az első állati támadások megérkeznének.
7. Minden kör előtt ellenőrizze az előrejelzést és a tippsort.
8. Tartsanak tartalékokat a járványra: A karantén lassítja a betegséget, de sok termelésbe kerül. A biztonsági szabályzat csökkenti az incidensek kockázatát.
9. Az atmoszférájú bolygókon szélturbinákat építsenek erőtartalékként: az üstököspor alatt a napelemek 3 körig tétlenek. Tartsa meg a fémet földrengés utáni javításhoz.

## 14. Műszaki felépítés (fejlesztőknek)

- A `js/logic.js` szabályokat és számításokat tartalmaz, és a Node-ban is fut (kiszolgálóhoz és tesztekhez).
- `js/render.js` megrajzolja a térképet. A lassú animációk minden képkocka helyett időzítőn keresztül futnak.
- `js/main.js` csatlakoztatja az interfészt, a bemenetet, a játék állapotát és a többjátékost.
- A `server.js` csak a csomópont beépített elemeit használja (`http`, `fs`, `path`, `crypto`, `zlib`), és biztonsági fejléceket biztosít, beleértve a Tartalombiztonsági szabályzatot is. Helyi játékra és tesztekre készült.
- A `worker.js` ugyanazt a játékot és ugyanazt a többjátékos API-t hozza a Freebuff Sites-re (Cloudflare Worker). A szobák a D1 adatbázisban `DB` vannak tárolva.
- Többjátékos végpontok: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. Az élő frissítésekhez tartozó üzenetek a szerver által küldött eseményeken (stream) keresztül futnak, a token a `Authorization` fejlécben található.
- A helyi többjátékos adatok tárolási helye: `data/multiplayer.json` (az `EXO_DATA_DIR`-en keresztül módosítható).
- A `scripts/build.js` függőségek nélkül köti össze a szkripteket az `js/` és a `js/app.bundle.js` között, és eltávolítja a megjegyzéseket, a behúzásokat és az üres sorokat; karakterláncok, sablonkarakterláncok, reguláris kifejezések és sortörések változatlanok maradnak. A `js/lang/` nyelvi csomagjai nincsenek kötegben; egyenként töltődnek be induláskor és nyelvváltáskor. Futtassa a `node scripts/build.js` parancsot a szkriptek vagy szövegek minden módosítása után.
- A játékon belüli útmutató és a kezdőképernyő gomb "Olvassa el a játékkalauzt" (a nyelvválasztás és a játéklehetőségek között) betölti a Markdown fájlokat a `docs/` helyről (a webhelyen az `/docs/` alatt); egy kis renderelő a `js/main.js`-ben biztonságos HTML-vé alakítja őket.
- Verziókezelés: `VERSION`, `CHANGELOG.md` és Git címkék `vMAJOR.MINOR.PATCH` (lásd README).

## 15. Engedély

Exo-Manager – Copyright © 2026 Digiseb. Ingyenes szoftver a GNU General Public License 3. verziója alatt (`GPL-3.0-only`). Lásd: [`LICENSE`](../LICENSE).
