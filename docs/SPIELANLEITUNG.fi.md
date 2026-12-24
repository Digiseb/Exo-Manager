# Exo-Manager – Peliopas ja dokumentaatio

[English](SPIELANLEITUNG.en.md) · [Deutsch](SPIELANLEITUNG.md) · [Français](SPIELANLEITUNG.fr.md) · [Español](SPIELANLEITUNG.es.md) · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · [Klingon](SPIELANLEITUNG.tlh.md) · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · **Suomi** · [Polski](SPIELANLEITUNG.pl.md) · [Dansk](SPIELANLEITUNG.da.md) · [Nederlands](SPIELANLEITUNG.nl.md) · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · [Slovenščina](SPIELANLEITUNG.sl.md) · [Čeština](SPIELANLEITUNG.cs.md) · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · [Hrvatski](SPIELANLEITUNG.hr.md)

Tämä opas kuvaa kuinka pelata Exo-Manager, mitkä säännöt ovat voimassa ja kuinka käyttöliittymä on järjestetty.

![Otsikkokuva: Yösiirtokunta Kepler-442 b](../images/titelbild.jpg)

## 1. Pelin tavoite

Johdat siirtokuntaa vieraalla planeetalla. Taistelut nälkää, vesipulaa, happipulaa, sähköpulaa, sairauksia ja villieläimiä vastaan, siirtokuntasi kasvaa kierroksesta toiseen.

- **Kampanja:** kolme tehtävää, jotka avautuvat peräkkäin.
  - **Laskeutuminen** (opastus): tavoite 60 asukkaalle, lyhyt johdatus maastoon, esiintymisiin ja yhteyksiin.
  - **Breakout:** Tavoittele 75 asukasta, aloita valmiista rakennuksista ja aidasta.
  - **Kestävyys:** Tavoitteena on 90 asukasta, suuri siirtokunta vaikeissa olosuhteissa.
- **Ilmainen peli:** hiekkalaatikko ilman tehtäväkohdetta. 100 asukkaasta lähtien tavoite lasketaan saavutetuksi, mutta rakentamista voi jatkaa.
- **Monipeli:** 2–4 pelaajaa jaetulla planeetalla. Kierrosten määrä tulee pelitilasta (Fast 8, Standard 16, Hard 24) Sen jälkeen pelaatte yhdessä, eikä yksittäistä voittajaa ole.

Tehtävä voitetaan heti, kun kohderyhmä saavutetaan. Se katoaa, kun yksikään asukas ei ole enää elossa.

## 2. Aloitusnäyttö

Aloitusnäyttö avautuu pienellä "Tervetuloa" -tekstillä. Valitse sitten kieli kielipainikkeilla (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). Arabian ja heprean kielellä käyttöliittymä kulkee oikealta vasemmalle. Jos selain ei ilmoita tuettua kieltä, oletusarvoisesti valittuna on englanti.

Valitse sitten yksi kolmesta vaihtoehdosta:

- **Uusi yksinpeli:** avaa uuden siirtokunnan asetukset. Siellä asetat nimesi ja siirtokuntasi nimen, valitset planeetan ja pelitilan ilmaista peliä varten ja aloitat kampanjan tai ilmaisen pelin. Ilman tiliä kirjautuminen tai tilin luominen tulee näkyviin ensimmäisenä.
- **Jatka yksinpeliä:** avaa tallennetut pelisi automaattisella tallennuksella ja jopa 10 omalla tallennuspaikalla tiliä kohden. Peli tallentaa automaattisesti lähes jokaisen toiminnon jälkeen. "Tallenna"-toiminnolla luot oman kolikkopelisi. Ilman tiliä kirjautuminen tulee näkyviin ensimmäisenä.
- **Monipelitila:** avaa moninpelisivun. Siellä luot huoneen tai liityt huonekoodilla. Isäntä valitsee pelitilan luodessaan huonetta. Julkaistulla verkkosivustolla moninpeli toimii ilman omaa palvelinta; paikallisesti tarvitset `node server.js`.

Lisätietoja:

- **Tilit:** Luo tili tai kirjaudu sisään käyttäjänimellä ja koodilla. Koodi näytetään kerran ja toimii salasanana. Pidä se turvassa. Tilit ja tallennukset ovat olemassa vain selaimessa (localStorage). Jos poistat selaimen tiedot, ne katoavat. Moninpeli ei vaadi tiliä.
- **Kampanja:** luettelo edistyneistä tehtävistä. Tehtävä avautuu vasta, kun edellinen on voitettu.
- **Pelitila:** ilmaisessa pelissä ja moninpelissä voit valita Fast, Standard tai Hard. Tila asettaa aloitusresurssit ja kulutuksen sekä moninpelissä myös kierrosten määrän; kampanjalla on kiinteät arvot.
- **Opas aloitussivulla:** "Lue peliopas" -painike kielen valinnan ja kolmen pelivaihtoehdon välissä avaa oppaan valitulla kielellä aloittamatta peliä.
- **Opas pelissä:** "Opas"-painike otsikon yläosassa avaa pelioppaan valitulla kielellä poistumatta pelistä. Sulje se painamalla "Sulje", `Esc` tai napsauttamalla sen vieressä.
- **Kieli:** aloitusnäytössä näkyy 44 kielipainiketta; arabian ja heprean kielellä käyttöliittymä kulkee oikealta vasemmalle. Pelissä vaihdat kieltä oikeassa yläkulmassa. "Takaisin" palaa mistä tahansa aliikkunasta aloitusnäyttöön.

## 3. Planeetat

Jokaisella planeetalla on oma maastonsa, omat esiintymät ja oma vesilähde.

| Planeetta | Tunnelma | Vesi | Eläimet | Erikoisominaisuudet |
| --- | --- | --- | --- | --- |
| Kepler-442 s | ohut, hapella | jäätä | kyllä | tuuliturbiinit toimivat, aita tarvitaan, tasapainotetut kerrostumat |
| Gaia-7 | hengittävä | lampia | kyllä | lampipumput lampilaatoilla, hieman rikkaammat kerrostumat, vähemmän kraattereita |
| Erebus-9 | tiheä, ilman happea | syviä kaivoja | ei | syvät kaivopumput, monet kraatterit, runsaat malmiesiintymät, aitaa ei tarvita |
| Nyx-4 | ei yhtään | jäätä | ei | tuuliturbiinit lukittu, virta tulee vain pohjasta ja aurinkopaneeleista, runsaasti piikerrostumia, aitaa ei tarvita |

Maastotyypit: **kallio**, **regolith**, **hiekka**, **kraatteri** ja Gaia-7:llä **lampi**. Kraatterit ovat aina lukossa. Esiintymät ovat **malmia**, **piitä** ja **jäätä** (vain jääplaneetoilla). Jokainen talletus voidaan rakentaa vain kerran; talletusten määrä kartalla on rajoitettu.

## 4. Kuinka hallita peliä

- **Hiiri tai sormi:** valitse rakennuspalkista luokka, napsauta koontikorttia ja klikkaa sitten kartalla olevaa ruutua. Napsauttamalla olemassa olevaa rakennusta avautuu rakennuksen tiedot.
- **Peruuta:** `Esc` tai toinen klikkaus samaa rakennuskorttia.
- **Pikanäppäimet:** `1` - `6` valitse avoimen luokan koontikortit. `N` aloittaa seuraavan kierroksen.
- **Kartta näppäimistöllä:** paina `Tab` tarkentaaksesi karttaa, käytä nuolinäppäimiä siirtääksesi kohdistinta ja `Enter` tai `Space` rakentaaksesi tai valitaksesi ruudun. Paina `M` tai käytä "Siirry karttaan" -painiketta hypätäksesi takaisin kartalle mistä tahansa.
- **Näytönlukija ja tarkennus:** `Tab` tavoittaa kaikki painikkeet, kentät ja kartan; ensimmäinen painopiste on "Skip to main content". Näkyvät tarkennusääriviivat osoittavat nykyisen sijainnin. Edistymispalkit, tilaviestit ja karttakohdistimen alla oleva kenttä on nimetty näytönlukuohjelmia varten. Kun kartta saa tarkennuksen ja jokaisessa kohdistimen liikkeessä, laatta luetaan erillisellä ilmoituksella. Planeetta- ja rakennusluokkia voidaan muuttaa nuolinäppäimillä.
- **Mobiili:** kapeilla näytöillä rakennuspalkki on suoraan kartan alapuolella; tasapaino ja sivupalkki seuraavat alla. Teksti ja painikkeet ovat suurempia luettavuuden ja kosketusohjauksen parantamiseksi. Opetusohjelmassa (Landing mission) opetusohjelman avustaja istuu kapeilla näytöillä suoraan kartan alapuolella, kartan ja rakennuspalkin välissä; suurilla näytöillä se pysyy sivupalkissa.
- Pikanäppäimet toimivat vain käynnissä olevan pelin aikana, eivät syöttökenttään kirjoittaessasi.
- **Kartan zoomaus ja panorointi:** Kartta on kooltaan 22 × 18 ruutua; 100 %:ssa näet 16 × 12 laattaa ja sinun täytyy liikkua kartan poikki. Käytä hiiren rullaa, kahden sormen elettä tai näppäimiä `+` ja `−` lähentääksesi ja loitontaaksesi karttaa (jopa 300 %). Vedä karttaa hiiren vasemmalla, oikealla tai keskimmäisellä painikkeella (tai yhdellä sormella) siirtääksesi näkymää, myös 100 %. Läpinäkyvät nuolipainikkeet ylä-, ala-, vasemmassa ja oikeassa reunassa siirtävät karttaa yhden ruudun verran. Kartan oikeassa alakulmassa olevat painikkeet näyttävät zoomaustason ja nollaavat sen 100 %:iin yhdellä napsautuksella (näppäin `0`).

## 5. Kuinka kierros toimii

Kierros suoritetaan kiinteässä järjestyksessä heti, kun painat "Seuraava kierros" tai kirjoitat `N`:

1. Rakennukset tuottavat ja kuluttavat raaka-aineita, energiaa ja vettä.
2. Ruokaa ja happea kulutetaan; puute heikentää tyytyväisyyttä ja terveyttä. Lääkkeitä käytetään vain infektioiden aikana.
3. Tapahtumia voi tapahtua (eläinhyökkäykset, infektiot, satunnaiset tapahtumat, vaaratilanteet ja pandemiat).
4. Ikä ja syntymät: aikuiset vanhenevat ja kuolevat vanhuuteen; lapset kasvavat aikuisiksi kolmen kierroksen jälkeen ja perustavat sitten perheen. Synnytys jatkuu täydellä asunnollakin.
5. Ylläpito: jokainen rakennus maksaa 1 metallin joka toinen kierros, porrastettu: puolet rakennuksista maksaa tämän kierroksen, toinen puolet seuraavalla kierroksella. Ilman metallia rakennus kuluu ja tulee raunioiksi 0 %.
6. Kierros kasvaa yhdellä.

Oikealla olevat **ennuste** ja **saldo** osoittavat, mitä tapahtuu ennen kierrosta. Kartan alla oleva vihjerivi selittää virheet ja seuraukset.

## 6. Raaka-aineet ja indikaattorit

**Pelitilat (ilmainen peli ja moninpeli):** tila skaalaa aloitusresurssit ja kulutuksen per henkilö. Kierrosten määrä koskee vain moninpeliä; ilmaisella pelissä ei ole kierrosrajoitusta. Kampanja käyttää kiinteitä arvoja.

| tila | Kierrokset (moninpeli) | Aloitusresurssit | Kulutus per henkilö |
| --- | --- | --- | --- |
| Nopeasti | 8 | ×1,5 (270 O₂, 390 ruokaa, 360 vettä, 120 energiaa, 90 metallia, 12 puolijohdetta) | × 1,0 |
| Vakio | 16 | ×1,0 (180 O₂, 260 ruokaa, 240 vettä, 80 energiaa, 60 metallia, 8 puolijohdetta) | ×0.6 |
| Kovaa | 24 | ×0,8 (144 O₂, 208 ruokaa, 192 vettä, 64 energiaa, 48 metallia, 6 puolijohdetta) | ×0.6 |

Lähtöresurssitekijä koskee myös lääkettä, malmia, piitä ja jäätä (Standard: 4 / 2 / 2 / 2). Kulutus henkilöä kohti koskee ruokaa, vettä ja happea pyöristettynä; rakennusten ylläpito ja elinympäristöjen kulutus pysyvät ennallaan. Kampanja käyttää ×1.0.

- **O₂ (happi):** jokainen asukas hengittää 1 O2 kierrosta kohti (kertakerroin tilatekijä), ja jokainen elinympäristö tarvitsee ylimääräisen 1 O₂. Jos osake laskee nollaan, asukas kuolee.
- **Ruoka:** aikuiset syövät 2, lapset 1 ruoan per kierros (kerroin tilatekijä). Puute heikentää tyytyväisyyttä ja terveyttä.
- **Vesi:** aikuiset tarvitsevat 2, lapset 1 vettä per kierros (kertakerroin tilakerroin). Vesi tavoittaa vain pohjan ja siihen liittyvien elinympäristöjen asukkaat. Jokainen elinympäristö tarvitsee yhden veden, ja myös kasvihuoneet ja klinikat kuluttavat vettä. Jos vesi ei riitä, ihmiset toimitetaan ensin, sitten kodit, sitten kasvihuoneet ja klinikat.
- **Energia:** tukiasema syöttää 20 energiaa kierrosta kohti. Energiapulan aikana tilat toimivat puolella teholla. Komeetan törmäyksen jälkeen pöly pimentää taivasta kolmeksi kierrokseksi: aurinkopaneelit eivät tuota sitten sähköä, ja vain tuuliturbiinit ja elinympäristöt syöttävät siirtomaa (planeetoilla ilman ilmakehää vain tukikohta ja elinympäristöt).
- **Lääketiede ja terveys:** Klinikka tuottaa lääkkeitä ja kohottaa terveyttä. Lääketiede suojaa infektioilta.
- **Malmi, pii, jää:** louhitaan kaivoksissa ja jäänmurtajassa ja käsitellään sulatossa, puolijohdetehtaassa ja vesilaitoksessa.
- **Metalli ja puolijohteet:** rakennusmateriaali lähes kaikkiin rakennuksiin ja korjauksiin.
- **Jätevesi ja jätteet:** Jätevesi tulee ihmisistä ja kodeista, jätevettä ihmisistä ja käynnissä olevista tiloista. Liian paljon jätevettä lisää tartuntariskiä, ​​liian paljon jätettä heikentää hygieniaa.

## 7. Rakennukset

Rakennukset avataan pelaamalla: alussa vain Happiympäristö on ilmainen (plus yhteyslaatat). Ensimmäinen rakennus avaa seuraavat rakennukset; rauniot pysyvät lukitsemattomina. Happiympäristö → Asuinpaikka, Kasvihuone, Turva-aita, Aurinkopaneeliryhmä, Vedenkäsittelylaitos, Jäänlouhintakone/Syvän kaivon pumppu/Lammen vesipumppu; Aurinkopaneeliryhmä → Tuuliturbiini; Asuinpaikka → Malmikaivos; Malmikaivos → Piilouhos, Sulatto; Piilouhos + Sulatto → Puolijohdetehdas; Asuinpaikka + Kasvihuone → Klinikka ja laboratorio; Vedenkäsittelylaitos + Asuinpaikka → Jätevedenpuhdistamo; Kasvihuone + Vedenkäsittelylaitos → Kierrätysasema; Puolijohdetehdas + Klinikka ja laboratorio → Tutkimuslaboratorio.

Kaikki rakennukset tarvitsevat yhteyden alustaan, paitsi itse alusta. Rakennukset suoraan tukikohdan tai yhdistetyn rakennuksen vieressä yhdistetään automaattisesti. Rakoja varten aseta **liitoslaatat** (2 metallia). Liitoslaatta kuljettaa polun, virtakaapelin ja vesiputken yhdessä. Rakennukset välittävät yhteyden. Rakennuksia ei koskaan pureta; 0 % kunnossa ne ovat raunioita ja voidaan korjata.

Arvot ovat voimassa kierrosta kohti. "Puja" tarkoittaa energiapulaa (puolet tehosta).

| Rakentaminen | Maksaa | Työntekijät | Vaikutus | Kulutus | Maasto |
| --- | --- | --- | --- | --- | --- |
| Asuinpaikka | 6 metallia, 1 puolijohde | 0 | +15 energiaa, +10 asumista, +2 tyytyväisyyttä | 1 O₂, 1 vesi | rock, regolith |
| Happiympäristö | 6 metallia, 2 puolijohdetta | 2 | +40 O₂ (pula: +20) | 6 energiaa | rock |
| Kasvihuone | 5 metallia, 1 puolijohde | 2 | +40 ruokaa, +3 O₂ (pula: +20, +0) | 10 vettä, 6 energiaa | regoliitti, hiekka |
| Klinikka ja laboratorio | 8 metallia, 2 puolijohdetta | 2 | +2 lääkettä, +3 terveyttä (pula: +0) | 4 vettä, 4 energiaa | rock, regolith |
| Aurinkopaneeliryhmä | 4 metallia, 2 puolijohdetta | 1 | +25 energiaa | – | hiekka, regoliitti |
| Tuuliturbiini | 5 metallia, 1 puolijohde | 1 | +20 energiaa (vain ilmakehän kanssa) | – | rock, regolith |
| Malmikaivos | 6 metallia | 2 | +8 malmia (pula: +4) | 6 energiaa | kivi, regoliitti malmin kanssa |
| Piilouhos | 6 metallia | 2 | +3 piitä (pula: +2) | 6 energiaa | hiekkaa, regoliittia silikonilla |
| Jäänlouhintakone | 5 metallia | 2 | +4 jäätä (pula: +2) | 6 energiaa | kivi, regoliitti jäällä |
| Sulatto | 6 metallia | 2 | jopa 5 ajoa: 4 malmia → 6 metallia (pula: 2 malmia → 3 metallia) | 6 energiaa | rock, regolith |
| Puolijohdetehdas | 8 metallia | 2 | jopa 5 ajoa: 4 piitä → 1 puolijohde | 6 energiaa | rock, regolith |
| Vedenkäsittelylaitos | 6 metallia, 1 puolijohde | 2 | jopa 5 juoksua: +20 vettä per juoksu (pula: +10); jää: 2 jäätä ajoa kohti; nesteplaneetat: 1 ajo per pumppu | 6 energiaa | rock, regolith |
| Syvän kaivon pumppu | 5 metallia | 2 | toimittaa 1 ajon raakavettä vesilaitokselle | 6 energiaa | kallio, regoliitti, hiekka (Erebus-9) |
| Lammen vesipumppu | 5 metallia | 2 | toimittaa 1 ajon raakavettä vesilaitokselle | 6 energiaa | vain lampilaatta (Gaia-7) |
| Jätevedenpuhdistamo | 8 metallia, 1 puolijohde | 2 | puhdistaa 120 jätevettä → 80 vettä (pula: 60 → 40) | 6 energiaa | rock |
| Kierrätysasema | 8 metallia, 1 puolijohde | 2 | puhdistaa 60 jätettä → 2 metallia (pula: 30 jätettä → 0 metallia) | 6 energiaa | rock, regolith |
| Yhteys | 2 metallia | 0 | polku, kaapeli ja putki yhdellä laatalla | – | ei kraatteria, ei lampia |
| Turva-aita | 4 metallia | 0 | sulkee siirtokunnan aitalaatoilla, rakennuksilla ja pellon reunalla | – | ilmainen laatta (ei kraatteria, ei lampia) tai rakennus (myös lammen päällä) |

Ylläpito: jokainen toimiva rakennus maksaa 1 metallin joka toinen kierros. Ilman metallia kuluminen lisääntyy. Korjaus maksaa 1 metalli per aloitettu 20 % puuttuvasta kunnosta, enintään 5 metallia.

### Aidan säännöt

- Aitalaatat yhdistyvät viereisiin aitalaattoihin ja rakennuksiin.
- Aita rakennuksen päällä ja rakennus aitalaatan päällä ovat sallittuja. Molemmat lasketaan seinäksi.
- Siellä on suljettu aita, joka päättyy pellon reunaan.
- Siirtokunta on turvallinen, kun tukikohta ja kaikki rakennukset sijaitsevat suljetulla alueella ja ulkona on vielä vapaata maata. Yksi aita kulmassa ei sulje mitään.
- Planeetoilla ilman eläimiä (Erebus-9, Nyx-4) aitaa ei tarvita.

## 8. Väestö ja työntekijät

- **Asuminen:** tukikohta tarjoaa 50 paikkaa, kussakin elinympäristössä +10. Näyttö näyttää läsnäolon ja hygienian. 80–100 % toimitetusta kapasiteetista on optimaalinen ja tyydyttää. Sen yläpuolella on ylikansoitus ja heikentää tyytyväisyyttä, terveyttä ja hygieniaa.
- **Vesi ja asuminen:** riippumaton elinympäristö ei lasketa toimitettavaksi. Asukkaiden vedentarve riippuu toimittajista.
- **Lapset, ikä ja syntymät:** aikuiset ikääntyvät 1 vuoden välein ja kuolevat vanhuuteen 30 kierroksen jälkeen (alkupopulaatio jakautuu tasaisesti tälle ajanjaksolle). Synnytys jatkuu aina – jopa ilman ilmaista asuntoa; asuminen ei rajoita niitä. Ennen jokaista kierrosta ennuste näyttää, kuinka monta syntymää on odotettavissa ja kuinka monta aikuista kuolee vanhuuteen. Lapsista tulee aikuisia 3 kierroksen jälkeen. Synnytys pysähtyy vain pula-aikana, tyytyväisyys alle 50, terveys alle 40 tai pandemian aikana.
- **Ahtaus:** Synnytys ilman uutta asuntoa aiheuttaa ylikansoitusta. Se maksaa tyytyväisyyttä, terveyttä ja hygieniaa; äärimmäinen ylikansoitus johtaa terveyden romahdukseen. Uudet elinympäristöt tai syntyvyyttä vähentävä politiikka auttavat.
- **Tasapainoinen kuolleisuus:** Tavoitteena on tasapaino syntyneiden ja vanhuuden kuolleiden välillä. Perhe kasvattaa syntymiä; Sukupuolierottelu ja syntyvyyden valvonta alentavat niitä.
- **Työntekijät:** Jokainen rakennus tarvitsee työntekijöitä (katso taulukko). Jos aikuiset eivät riitä kaikkiin töihin, kaikki tilat toimivat suhteellisesti heikommin (tehokkuus = aikuiset ÷ työt). Karanteenipolitiikka laskee kaikkien tilojen tehon 45 prosenttiin. Rakennustiedoissa näkyy todellinen tuotto ja prosenttiosuus.
- **Jätteet ja hygienia:** ihmiset ja käynnissä olevat tilat tuottavat jätettä. Kierrätysasema puhdistaa sen. Yli 100 jätettä, hygienia laskee; Kun jätettä on paljon, myös terveys heikkenee.

## 9. Politiikka

Voit valita yhden käytännön milloin tahansa. Se koskee heti seuraavaa kierrosta.

| politiikka | Vaikutus |
| --- | --- |
| Tasapainoinen | Ei etuja tai haittoja |
| Tarjonta | +2 ruokaa, +2 vettä, +1 O₂ per kierros |
| Laajennus | +25 % malmia, piitä, jäätä, metallia ja puolijohteita (pyöristettynä ylöspäin) |
| Turvallisuus | +2 terveyttä, eläinhyökkäykset 2 tasoa heikommat, infektiot tarvitsevat 1 lääkkeen vähemmän (vähintään 1) |
| Perhe | +50 % synnytyksen edistyminen, +1 tyytyväisyys per kierros |
| Sukupuolierottelu | −50 % synnytyksen edistymistä, −2 tyytyväisyyttä per kierros (vastine perheelle) |
| Ehkäisy | −75 % syntyvyyden etenemistä, −3 tyytyväisyyttä per kierros (poliittinen työkalu ylikansoitusta vastaan) |
| Karanteeni | −55 % teho (kaikki tilat toimivat 45 % teholla), −4 tyytyväisyyttä per kierros; hidastaa pandemioita ja lyhentää epidemioita |

## 10. Tapahtumat

Planeetoilla, joissa on eläimiä, eläimet voivat hyökätä. Suljettu aita pitää heidät poissa. Infektiot maksavat lääkkeitä ja terveyttä; klinikat ja hygienia auttavat. Tehtävässä on tiettyjä tapahtumia tietyissä kierroksissa; ennuste näyttää mitä uhkaa nykyisellä kierroksella.

Pienet tarinat voivat kohdata siirtomaa milloin tahansa: työtapaturma, vaarallinen peli, murhaaja, räjähtävä rakennus tai happivuoto. Jotkut heistä tappavat asukkaita. Turvallisuuspolitiikka vähentää vaaratilanteiden riskiä, ​​ja vartijat saavat murhaajan kiinni. Pandemia puhkeaa ilman rokotetta ja kestää useita kierroksia. Ilman eristäytymistä se tappaa asukkaita joka kierroksella. Karanteenipolitiikka hidastaa leviämistä, lyhentää epidemian puhkeamista ja vähentää kuolemien määrää murto-osaan – mutta silloin kaikki laitokset toimivat vain 45 %:n teholla (-55 %:n tuottavuus) ja tyytyväisyys laskee 4:llä kierrosta kohden. Synnytys pysähtyy pandemian aikana.

Komeetan törmäys pimentää taivaan kolmeksi kierrokseksi: aurinkopaneelit eivät tuota sähköä ja vain tuuliturbiinit ja elinympäristöt tuottavat edelleen energiaa (planeetoilla ilman ilmakehää vain tukikohta ja elinympäristöt). Maanjäristys vahingoittaa useita rakennuksia kerralla; joistakin tulee raunioita ja ne on korjattava. Turvallisuuspolitiikka vähentää molempien riskiä.

Onnentapahtumat ovat positiivinen vastine tapahtumille. Yhtä kierrosta kohden on korkeintaan yksi onni, eikä koskaan samalla kierroksella tapauksen, eläimen hyökkäyksen, tartunnan tai pandemian kanssa. Rahtilaiva Maasta tuo ruokaa, vettä ja makeisia – tyytyväisyys kasvaa. Sadonkorjuun siunaus tuo lisää ruokaa. Meteorisuihku tuottaa metallia ja puolijohteita. Hääbuumi lisää tyytyväisyyttä ja synnytyksen edistymistä. Spontaani festivaali lisää tyytyväisyyttä ja maksaa jonkin verran ruokaa. Maapallon lääkintäryhmä tuo lääkettä ja parantaa terveyttä. Uhkapaneeli näyttää mahdollisuuden omassa merkinnässään nimeltä onni; opetusohjelmassa ei ole onnea.

## 11. Moninpeli

1. Avaa julkaistu verkkosivusto <https://exo-manager.freebuff.site>. Moninpelipalvelin on jo mukana. Aloita se paikallisesti numerolla `node server.js` ja avaa peli palvelimen osoitteen kautta (esim. `http://localhost:3000`).
2. Kirjoita aloitusnäytön kohtaan "Moninpeli" nimesi, valitse planeetta, pelaajien määrä (2–4) ja pelitila ja paina "Luo huone". Saat 5-merkkisen huonekoodin.
3. Muut pelaajat liittyvät huonekoodilla.
4. Isäntä aloittaa pelin.

Säännöt moninpelissä:

- Kaikki pelaavat samalla planeetalla. Jokaisen laatan ja jokaisen talletuksen voi käyttää vain yksi pelaaja. Talletuksilla on yhteinen osake, ja kaikki pelaajat louhivat niitä yhdessä.
- Jokaisella pelaajalla on oma perus- ja pelitilansa. Rakennat omalla alueellasi; palvelin tarkistaa jokaisen toiminnon.
- **Kauppa:** tarjoa raaka-aineita tai hyväksy tarjous. Jopa 5 avointa tarjousta pelaajaa kohden on mahdollista. Reilut vaihdot antavat +3 tyytyväisyyttä molemmille puolille; yksipuoliset tarjoukset maksavat lähettäjälle 5 tyytyväisyyttä.
- **Kierrokset:** kun olet valmis, paina "Valmis seuraavaan kierrokseen". Kierros alkaa heti, kun kaikki ovat valmiita. Pelaaja, joka ei lähetä elonmerkkiä yli 15 sekuntiin (esim. koska selain on kiinni), lasketaan valmiiksi eikä estä kierrosta. Jos kaikki pelaajat ovat poissa, kierrosta ei jatketa.
- Kierrosten määrä tulee pelitilasta: Fast 8, Standard 16, Hard 24. Viimeisen kierroksen jälkeen siirtokunnat arvioidaan yhdessä; yksittäistä voittajaa ei ole.
- Tiliä ei tarvita: moninpeli muistaa paikkasi selaimessa. Uudelleenlatauksen (F5) jälkeen palaat automaattisesti samaan huoneeseen ja istuimellesi niin kauan kuin peli on käynnissä.
- **Istunnon linkki:** aulassa ja pelin aikana "Kopioi istuntolinkki" kopioi linkin, joka sisältää huonekoodin ja henkilökohtaisen pääsysi. Avaa se samassa tai toisessa selaimessa (esim. toisessa välilehdessä tai laitteessa) jatkaaksesi samana soittimena. Pääsy on URL-osaan numeron `#` jälkeen, eikä sitä lähetetä palvelimelle osana osoitetta; peli lähettää sen vain `Authorization` otsikossa tai pyynnön tekstiosassa. Älä jaa linkkiä muille pelaajille, tai he ottavat paikkasi.

## 12. Pelien ja tilien tallentaminen

- Peli tallentuu automaattisesti selaimeen jokaisen toiminnon jälkeen.
- "Tallenna"-toiminnolla luot myös oman tallennuksen (enintään 10).
- Tilit on sidottu paikallisesti selaimeen: käyttäjätunnus ja 8-merkkinen koodi (muoto `XXXX-XXXX`). Koodia käsitellään salasanana ja se näytetään vain kerran.
- Moninpelihuoneet ja pelitilat tallennetaan palvelimelle (paikallisesti kansioon `data/`, verkkosivuilla D1-tietokannassa); selain muistaa vain istumasi ja istunnon.

## 13. Vinkkejä ensimmäisiin askeleihisi

1. Rakenna ensin elinympäristö lisää asumista ja tyytyväisyyttä.
2. Tarjoa virtaa (aurinkopaneeli tai tuuliturbiini) ja vesilähde vesilaitoksella.
3. Rakenna kasvihuone ruokaan ja happiympäristöön ennen kuin varastot loppuvat.
4. Yhdistä rakennukset ketjuun tai aseta ne suoraan vierekkäin.
5. Säilytä metalli huoltoa ja korjausta varten.
6. Planeetoille, joissa on eläimiä, rakenna suljettu aita tukikohdan ja kaikkien rakennusten ympärille ennen kuin ensimmäiset eläinten hyökkäykset tulevat.
7. Tarkista ennuste ja vihjeviiva ennen jokaista kierrosta.
8. Varaa pandemiaa varten: Karanteeni hidastaa tautia, mutta maksaa paljon tuotantoa. Turvallisuuspolitiikka vähentää vaaratilanteiden riskiä.
9. Rakenna planeetoille, joilla on ilmakehä, tuuliturbiinit tehoreserviksi: komeetan pölyn aikana aurinkopaneelit ovat käyttämättömänä 3 kierrosta. Säilytä metalli korjausta varten maanjäristyksen jälkeen.

## 14. Tekninen rakenne (kehittäjille)

- `js/logic.js` sisältää säännöt ja laskelmat ja toimii myös Nodessa (palvelimelle ja testeille).
- `js/render.js` piirtää kartan. Hitaat animaatiot suoritetaan ajastimen avulla jokaisen ruudun sijaan.
- `js/main.js` yhdistää käyttöliittymän, tulon, pelitilan ja moninpelin.
- `server.js` käyttää vain Solmun sisäänrakennettuja ominaisuuksia (`http`, `fs`, `path`, `crypto`, `zlib`) ja toimittaa suojausotsikot mukaan lukien sisällön suojauskäytännön. Se on tarkoitettu paikalliseen pelaamiseen ja testeihin.
- `worker.js` tuo saman pelin ja saman moninpelisovellusliittymän Freebuff-sivustoille (Cloudflare Worker). Huoneet tallennetaan sinne D1-tietokantaan `DB`.
- Moninpelin päätepisteet: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. Reaaliaikaisten päivitysten viestit suoritetaan palvelimen lähettämien tapahtumien (stream) kautta, merkki menee `Authorization`-otsikkoon.
- Paikallisten moninpelitietojen tallennuspaikka: `data/multiplayer.json` (muutettava painikkeella `EXO_DATA_DIR`).
- `scripts/build.js` niputtaa komentosarjat luvusta `js/` arvoon `js/app.bundle.js` ilman riippuvuuksia ja poistaa kommentit, sisennykset ja tyhjät rivit; merkkijonot, mallimerkkijonot, säännölliset lausekkeet ja rivinvaihdot pysyvät ennallaan. Kohteen `js/lang/` kielipaketteja ei ole niputettu; ne ladataan yksi kerrallaan alussa ja kun kieli vaihtuu. Suorita `node scripts/build.js` jokaisen skriptien tai tekstien muutoksen jälkeen.
- Pelin sisäinen opas ja aloitusnäytön painike "Lue peliopas" (kielen valinnan ja pelivaihtoehtojen välillä) lataa Markdown-tiedostot osoitteesta `docs/` (verkkosivustolla kohdassa `/docs/`); `js/main.js`:n pieni renderöijä muuttaa ne turvalliseksi HTML:ksi.
- Versiointi: `VERSION`, `CHANGELOG.md` ja Git-tunnisteet `vMAJOR.MINOR.PATCH` (katso README).

## 15. Lisenssi

Exo-Manager – Tekijänoikeus © 2026 Digiseb. Ilmainen ohjelmisto GNU General Public License -lisenssillä, versio 3 (`GPL-3.0-only`). Katso [`LICENSE`](../LICENSE).
