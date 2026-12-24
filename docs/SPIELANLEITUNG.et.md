# Exo-Manager – mängujuhend ja dokumentatsioon

[English](SPIELANLEITUNG.en.md) · [Deutsch](SPIELANLEITUNG.md) · [Français](SPIELANLEITUNG.fr.md) · [Español](SPIELANLEITUNG.es.md) · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · [Klingon](SPIELANLEITUNG.tlh.md) · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · [Suomi](SPIELANLEITUNG.fi.md) · [Polski](SPIELANLEITUNG.pl.md) · [Dansk](SPIELANLEITUNG.da.md) · [Nederlands](SPIELANLEITUNG.nl.md) · **Eesti** · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · [Slovenščina](SPIELANLEITUNG.sl.md) · [Čeština](SPIELANLEITUNG.cs.md) · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · [Hrvatski](SPIELANLEITUNG.hr.md)

See juhend kirjeldab, kuidas Exo-Manager mängida, millised reeglid kehtivad ja kuidas liides on korraldatud.

![Tiitelpilt: Öine koloonia Kepler-442 b](../images/titelbild.jpg)

## 1. Mängu eesmärk

Sa juhid kolooniat võõral planeedil. Võideldes nälja, veepuuduse, hapnikupuuduse, elektripuuduse, haiguste ja metsloomadega, kasvab teie asula ringist ringi.

- **Kampaania:** kolm missiooni, mis avanevad üksteise järel.
  - **Maandumine** (õpetus): sihtmärk 60 elanikku, lühike maastiku, lademete ja ühenduste tutvustus.
  - **Murre:** sihtige 75 elanikku, alustage ettevalmistatud hoonetest ja aiast.
  - **Vastupidavus:** sihtige 90 elanikku, rasketes tingimustes suur koloonia.
- **Tasuta mängimine:** liivakast ilma missiooni sihtmärgita. Alates 100 elanikust loetakse eesmärk saavutatuks, kuid võite jätkata ehitamist.
- **Mitmemängija:** 2–4 mängijat ühisel planeedil. Ringide arv tuleb mängurežiimist (Fast 8, Standard 16, Hard 24) Seejärel mängite koos ja ühtset võitjat ei ole.

Missioon võidetakse kohe, kui sihtrühm on saavutatud. See on kadunud, kui ükski elanik pole enam elus.

## 2. Avaekraan

Avakuvale ilmub väike "Tere tulemast". Seejärel valige keelenuppudega (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). Araabia ja heebrea keeles kulgeb liides paremalt vasakule. Kui brauser teatab, et keelt ei toetata, on vaikimisi valitud inglise keel.

Seejärel valige üks kolmest valikust:

- **Uus üksikmängija:** avab uue koloonia seadistuse. Seal määrate oma nime ja koloonia nime, valite tasuta mängimiseks planeedi ja mängurežiimi ning alustate kampaaniat või tasuta mängimist. Ilma kontota kuvatakse esimesena sisselogimine või konto loomine.
- **Jätka üksikmängijaga:** avab teie salvestatud mängud automaatse salvestamise ja kuni 10 oma salvestuspesaga konto kohta. Mäng salvestab automaatselt pärast peaaegu iga tegevust. "Salvesta" abil saate luua oma pesa. Ilma kontota ilmub kõigepealt sisselogimine.
- **Mitme mängija režiim:** avab mitme mängijaga mängu lehe. Seal loote ruumi või liitute ruumi koodiga. Peremees valib ruumi loomisel mängurežiimi. Avaldatud veebisaidil töötab mitmikmäng ilma teie serverita; kohapeal vajate `node server.js`.

Rohkem infot:

- **Kontod:** looge konto või logige sisse kasutajanime ja koodiga. Koodi näidatakse üks kord ja see töötab paroolina. Hoidke seda turvaliselt. Kontod ja salvestused eksisteerivad ainult brauseris (localStorage). Kui kustutate brauseri andmed, on need kadunud. Mitmikmäng ei vaja kontot.
- **Kampaania:** edenevate missioonide loend. Missioon avaneb alles siis, kui eelmine on võidetud.
- **Mängurežiim:** tasuta mängus ja mitme mängijaga mängus saate valida kiire, standardse või raske. Režiim määrab algressursid ja tarbimise ning mitmikmängus ka voorude arvu; kampaanial on fikseeritud väärtused.
- **Juhend avalehel:** nupp "Loe mängujuhendit" keelevaliku ja kolme mänguvaliku vahel avab juhendi valitud keeles ilma mängu alustamata.
- **Juhend mängus:** päise ülaosas olev nupp "Juhend" avab mängujuhise valitud keeles ilma mängust lahkumata. Sulgege see nupuga „Sule”, `Esc` või klõpsuga selle kõrval.
- **Keel:** alguskuval on 44 keelenuppu; araabia ja heebrea keeles kulgeb liides paremalt vasakule. Mängus muudate keelt paremas ülanurgas. "Tagasi" naaseb mis tahes alamaknast avakuvale.

## 3. Planeedid

Igal planeedil on oma maastik, oma maardlad ja oma veeallikas.

| Planeet | Atmosfäär | Vesi | Loomad | Eriomadused |
| --- | --- | --- | --- | --- |
| Kepler-442 sünd | õhuke, hapnikuga | jää | jah | tuulikud töötavad, vaja piirdeaeda, tasakaalustatud maardlad |
| Gaia-7 | hingav | tiigid | jah | tiigipumbad tiigiplaatidel, veidi rikkamad ladestused, vähem kraatreid |
| Erebus-9 | tihe, ilma hapnikuta | sügavad kaevud | ei | süvakaevupumbad, palju kraatreid, rikkalikud maagimaardlad, tara pole vaja |
| Nyx-4 | mitte ühtegi | jää | ei | tuuleturbiinid lukus, toide tuleb ainult baasist ja päikesepaneelidest, rikkalikud ränimaardlad, tara pole vaja |

Maastikutüübid: **kalju**, **regoliit**, **liiv**, **kraater** ja Gaia-7-l **tiik**. Kraatrid on alati lukus. Maardlad on **maak**, **räni** ja **jää** (ainult jääplaneetidel). Igale hoiusele saab ehitada ainult üks kord; hoiuste arv kaardil on piiratud.

## 4. Kuidas mängu juhtida

- **Hiir või sõrm:** valige ehitusribal kategooria, seejärel klõpsake ehituskaardil ja seejärel kaardil paanil. Olemasoleval hoonel klõpsamine avab hoone teabe.
- **Tühista:** `Esc` või mõni muu klõps samal ehituskaardil.
- **Kiirklahvid:** `1` kuni `6` valige avatud kategooria ehituskaardid. `N` alustab järgmist vooru.
- **Kaardistamine klaviatuuriga:** vajutage kaardi teravustamiseks klahvi `Tab`, kursori liigutamiseks kasutage nooleklahve ja paanile ehitamiseks või valimiseks klahvi `Enter` või `Space`. Vajutage `M` või kasutage nuppu "Mine kaardile", et suvalisest kohast kaardile tagasi hüpata.
- **Ekraanilugeja ja fookus:** `Tab` jõuab kõikidele nuppudele, väljadele ja kaardile; esimene fookus on "Jäta põhisisu juurde". Nähtavad fookuse piirjooned näitavad praegust asukohta. Edenemisribad, olekuteated ja kaardikursori all olev väli on tähistatud ekraanilugejate jaoks. Kui kaart saab fookuse ja iga kursori liigutuse korral, loetakse plaat läbi eraldi teate. Planeetide ja hoonete kategooriaid saab muuta nooleklahvidega.
- **Mobiil:** kitsastel ekraanidel asub ehitusriba otse kaardi all; tasakaal ja külgriba järgivad allpool. Tekst ja nupud on parema loetavuse ja puutetundliku juhtimise tagamiseks suuremad. Õpetuses (maandumismissioon) istub õpetuse assistent kitsastel ekraanidel otse kaardi all, kaardi ja koostamisriba vahel; suurtel ekraanidel jääb see külgribale.
- Kiirklahvid töötavad ainult jooksva mängu ajal, mitte sisestusväljale tippimise ajal.
- **Kaardi suum ja panoraam:** Kaart on 22 × 18 paaniga; 100% juures näete 16 × 12 paani ja peate kaardil liikuma. Kasutage kaarti sisse ja välja suumimiseks (kuni 300%) hiire ratast, kahe sõrme liigutust või klahve `+` ja `−`. Lohistage kaarti hiire vasaku, parema või keskmise nupuga (või ühe sõrmega), et vaadet liigutada ka 100% ulatuses. Läbipaistvad noolenupud üla-, ala-, vasak- ja paremas servas liigutavad kaarti iga paani võrra. Kaardi paremas alanurgas olevad nupud näitavad suumitaset ja lähtestavad selle ühe klõpsuga 100% (klahv `0`).

## 5. Kuidas ring töötab

Ring jookseb fikseeritud järjekorras kohe, kui vajutate nuppu "Järgmine ring" või sisestate `N`:

1. Hooned toodavad ja tarbivad toorainet, energiat ja vett.
2. Tarbitakse toitu ja hapnikku; puudus vähendab rahulolu ja tervist. Ravimit tarbitakse ainult infektsioonide ajal.
3. Võib juhtuda sündmusi (loomade rünnakud, nakkused, ootamatud juhtumid, intsidendid ja pandeemiad).
4. Vanus ja sünnid: täiskasvanud vananevad ja surevad vanadusse; lapsed saavad täiskasvanuks 3 ringi peale ja siis loovad pere. Sünnitused jätkuvad ka täiselamuga.
5. Hooldus: iga hoone maksab 1 metalli iga kahe ringi tagant, astmeliselt: pooled hooned maksavad seda ringi, teine ​​pool järgmise ringi. Ilma metallita hoone kulub ja muutub 0% juures varemeteks.
6. Ring suureneb ühe võrra.

Parempoolne **prognoos** ja **saldo** näitavad, mis saab enne vooru. Kaardi all olev vihjerida selgitab vigu ja tagajärgi.

## 6. Tooraine ja näitajad

**Mängurežiimid (tasuta mängimine ja mitmikmäng):** režiim skaleerib algressursse ja tarbimist inimese kohta. Raundide arv kehtib ainult mitmikmängus; tasuta mängul pole ringipiirangut. Kampaanias kasutatakse fikseeritud väärtusi.

| Režiim | Raundid (mitme mängijaga) | Algallikad | Tarbimine inimese kohta |
| --- | --- | --- | --- |
| Kiire | 8 | × 1,5 (270 O₂, 390 toitu, 360 vett, 120 energiat, 90 metalli, 12 pooljuhti) | × 1,0 |
| Standardne | 16 | × 1,0 (180 O₂, 260 toitu, 240 vett, 80 energiat, 60 metalli, 8 pooljuhti) | ×0,6 |
| Raske | 24 | ×0,8 (144 O₂, 208 toitu, 192 vett, 64 energiat, 48 metalli, 6 pooljuhti) | ×0,6 |

Algressursitegur kehtib ka meditsiini, maagi, räni ja jää kohta (Standard: 4/2/2/2). Tarbimine inimese kohta kehtib toidu, vee ja hapniku kohta ning ümardatakse ülespoole; hoonete hooldus ja elupaikade tarbimine jäävad muutumatuks. Kampaania kasutab ×1.0.

- **O₂ (hapnik):** iga elanik hingab 1 O₂ ringis (kordudes režiimitegurist) ja iga elupaik vajab täiendavat 1 O₂. Kui aktsia langeb 0-ni, sureb elanik.
- **Toit:** täiskasvanud söövad 2, lapsed 1 toidu ringi kohta (kordudes režiimifaktoriga). Puudus vähendab rahulolu ja tervist.
- **Vesi:** täiskasvanud vajavad 2, lapsed 1 vett ringi kohta (korrutades režiimitegurit). Vesi jõuab vaid aluspõhja ja sellega seotud elupaikade elanikeni. Iga elupaik vajab 1 vett, vett tarbivad ka kasvuhooned ja kliinikud. Kui vett ei piisa, varustatakse esmalt inimesed, seejärel kodud, seejärel kasvuhooned ja kliinikud.
- **Energia:** alus varustab 20 energiat ringi kohta. Energiapuuduse ajal töötavad rajatised poole võimsusega. Pärast komeedi kokkupõrget tumestab tolm taevast kolmeks ringiks: siis ei tooda päikesepaneelid elektrit ning kolooniat varustavad ainult tuuleturbiinid ja elupaigad (atmosfäärita planeetidel ainult baas ja elupaigad).
- **Meditsiin ja tervis:** kliinik toodab ravimeid ja tõstab tervist. Meditsiin kaitseb infektsioonide eest.
- **Maak, räni, jää:** kaevandatakse kaevandustes ja jää ekstraktoris ning töödeldakse sulatus-, pooljuhtide- ja veetehases.
- **Metall ja pooljuhid:** ehitusmaterjal peaaegu kõikidele hoonetele ja remondiks.
- **Reovesi ja jäätmed:** reovesi pärineb inimestelt ja kodudest, jäätmed inimestelt ja käitavatelt rajatistelt. Liiga palju reovett suurendab nakatumisohtu, liiga palju jäätmeid vähendab hügieeni.

## 7. Hooned

Hooned avatakse mängides: alguses on tasuta ainult Hapniku elupaik (pluss ühendusplaadid). Esimene ehitis avab järgmised hooned; varemed jäävad lukustamata. Hapniku elupaik → Elupaik, Kasvuhoone, Turvatara, Päikesepaneelide massiiv, Veepuhastusjaam, Jäätõmbaja/Süvakaevu pump/Tiigi veepump; Päikesepaneelide massiiv → Tuuleturbiin; Elupaik → Maagikaevandus; Maagikaevandus → Ränikarjäär, Sulatustehas; Ränikarjäär + Sulatustehas → Pooljuhtide tehas; Elupaik + Kasvuhoone → Kliinik ja labor; Veepuhastusjaam + Elupaik → Reoveepuhasti; Kasvuhoone + Veepuhastusjaam → Taaskasutusjaam; Pooljuhtide tehas + Kliinik ja labor → Uurimislabor.

Kõik hooned vajavad ühendust alusega, välja arvatud alus ise. Vahetult aluse kõrval või ühendatud hoone kõrval olevad hooned ühendatakse automaatselt. Vahede jaoks paigaldage **ühendusplaadid** (2 metallist). Ühendusplaat kannab teed, toitekaablit ja veetoru koos. Hooned annavad ühendust edasi. Hooneid ei lammutata kunagi; 0 % seisukorras on need varemed ja neid saab parandada.

Väärtused kehtivad vooru kohta. "Nappus" tähendab energiapuudust (pool võimsust).

| Hoone | Maksumus | Töölised | Mõju | Tarbimine | Maastik |
| --- | --- | --- | --- | --- | --- |
| Elupaik | 6 metalli, 1 pooljuht | 0 | +15 energiat, +10 eluase, +2 rahulolu | 1 O₂, 1 vesi | kivi, regoliit |
| Hapniku elupaik | 6 metalli, 2 pooljuhti | 2 | +40 O₂ (puudus: +20) | 6 energiat | kivi |
| Kasvuhoone | 5 metalli, 1 pooljuht | 2 | +40 toitu, +3 O₂ (puudus: +20, +0) | 10 vett, 6 energiat | regoliit, liiv |
| Kliinik ja labor | 8 metalli, 2 pooljuhti | 2 | +2 ravimit, +3 tervist (puudus: +0) | 4 vett, 4 energiat | kivi, regoliit |
| Päikesepaneelide massiiv | 4 metalli, 2 pooljuhti | 1 | +25 energiat | – | liiv, regoliit |
| Tuuleturbiin | 5 metalli, 1 pooljuht | 1 | +20 energiat (ainult atmosfääriga) | – | kivi, regoliit |
| Maagikaevandus | 6 metallist | 2 | +8 maaki (puudus: +4) | 6 energiat | kivi, regoliit maagiga |
| Ränikarjäär | 6 metallist | 2 | +3 räni (puudus: +2) | 6 energiat | liiv, regoliit räniga |
| Jäätõmbaja | 5 metallist | 2 | +4 jääd (puudus: +2) | 6 energiat | kivi, regoliit jääga |
| Sulatustehas | 6 metallist | 2 | kuni 5 korda: 4 maaki → 6 metalli (puudus: 2 maaki → 3 metalli) | 6 energiat | kivi, regoliit |
| Pooljuhtide tehas | 8 metallist | 2 | kuni 5 käiku: 4 räni → 1 pooljuht | 6 energiat | kivi, regoliit |
| Veepuhastusjaam | 6 metalli, 1 pooljuht | 2 | kuni 5 jooksu: +20 vett jooksu kohta (puudus: +10); jää: 2 jääd jooksu kohta; vedelplaneedid: 1 käitamine pumba kohta | 6 energiat | kivi, regoliit |
| Süvakaevu pump | 5 metallist | 2 | varustab veetehasele 1 jooksu toorvett | 6 energiat | kivi, regoliit, liiv (Erebus-9) |
| Tiigi veepump | 5 metallist | 2 | varustab veetehasele 1 jooksu toorvett | 6 energiat | Ainult tiigiplaat (Gaia-7) |
| Reoveepuhasti | 8 metalli, 1 pooljuht | 2 | puhastab 120 reovett → 80 vett (puudus: 60 → 40) | 6 energiat | kivi |
| Taaskasutusjaam | 8 metalli, 1 pooljuht | 2 | puhastab 60 jäätmeid → 2 metalli (puudus: 30 jäätmeid → 0 metalli) | 6 energiat | kivi, regoliit |
| Ühendus | 2 metallist | 0 | tee, kaabel ja toru ühel plaadil | – | pole kraatrit ega tiiki |
| Turvatara | 4 metallist | 0 | sulgeb koloonia aiaplaatide, hoonete ja põlluservaga | – | tasuta plaat (pole kraatrit, pole tiiki) või hoone (ka tiigil) |

Hooldus: iga töötav hoone maksab 1 metalli iga kahe ringi järel. Ilma metallita kulumine suureneb. Remont maksab 1 metall iga alustatud 20% puuduvast seisukorrast, maksimaalselt 5 metalli.

### Piirdeaia reeglid

- Aiaplaadid ühendatakse naaberaia plaatide ja hoonetega.
- Lubatud on piirdeaed hoonel ja hoone aiaplaadil. Mõlemad loetakse seinaks.
- Seal on suletud piirdeaed, mis lõpeb põlluservaga.
- Koloonia on turvaline, kui baas ja kõik hooned asuvad kinnisel alal ning väljas on veel vaba maad. Üksainus tara nurgal ei sulge midagi.
- Loomadeta planeetidel (Erebus-9, Nyx-4) pole tara vaja.

## 8. Rahvastik ja töötajad

- **Eluase:** baasis on 50 kohta, iga elupaik +10. Ekraan näitab hõivatust ja hügieeni. 80–100% pakutavast võimsusest loetakse optimaalseks ja pakuvad rahulolu. Üle selle on ülerahvastatus ja see vähendab rahulolu, tervist ja hügieeni.
- **Vesi ja eluase:** ühendamata elupaika ei loeta tarnituks. Elanike veevajadus sõltub varutud inimestest.
- **Lapsed, vanus ja sünnid:** täiskasvanud vananevad iga ringiga 1 aasta võrra ja surevad vanadusse pärast 30 ringi (alguspopulatsioon jaguneb sellel ajavahemikul ühtlaselt). Sünnitused jätkuvad alati – ka ilma tasuta eluasemeta; eluase neid ei piira. Enne iga vooru näitab prognoos, mitu sündi on oodata ja kui palju täiskasvanuid sureb vanadusse. Lapsed saavad täiskasvanuks pärast 3 ringi. Sünnitused peatuvad ainult puuduse ajal, rahuloluga alla 50, tervisega alla 40 või pandeemia ajal.
- **Ülerahvastatus:** ilma uue eluasemeta sünnid põhjustavad ülerahvastatust. See maksab rahulolu, tervist ja hügieeni; äärmuslik ülerahvastus viib tervise kokkuvarisemiseni. Abiks on uued elupaigad või sündimust vähendav poliitika.
- **Tasakaalustatud suremus:** eesmärk on sündide ja vanadussurmade tasakaal. Perekond kasvatab sünnitajaid; Sooline segregatsioon ja sündimuskontroll vähendavad neid.
- **Töölised:** iga hoone vajab töölisi (vt tabelit). Kui täiskasvanutest ei piisa kõikideks töödeks, töötavad kõik rajatised proportsionaalselt nõrgemalt (efektiivsus = täiskasvanud ÷ töökohad). Karantiinipoliitika alandab kõigi rajatiste toodangut 45%-ni. Hooneteave näitab tegelikku saagikust ja protsenti.
- **Jäätmed ja hügieen:** inimesed ja töötavad rajatised toodavad jäätmeid. Taaskasutusjaam puhastab selle. Üle 100 jäätmete hügieen langeb; väga suure raiskamisega langeb ka tervis.

## 9. Poliitika

Saate igal ajal valida ühe poliitika. See kehtib kohe järgmiseks vooruks.

| poliitika | Mõju |
| --- | --- |
| Tasakaalustatud | Ei mingeid eeliseid ega miinuseid |
| Pakkumine | +2 toitu, +2 vett, +1 O₂ ringi kohta |
| Laienemine | +25% maak, räni, jää, metall ja pooljuhid (ümardatult) |
| Ohutus | +2 tervist, loomarünnakud 2 taset nõrgemad, infektsioonid vajavad 1 ravimit vähem (vähemalt 1) |
| Perekond | +50% sünnituse edenemist, +1 rahulolu ringi kohta |
| Sooline segregatsioon | −50% sünnituse edenemist, −2 rahulolu vooru kohta (vastavalt perekonnale) |
| Sünnituskontroll | −75% sündimuse edenemine, −3 rahulolu vooru kohta (poliitiline vahend ülerahvastatuse vastu) |
| Karantiin | −55% väljund (kõik rajatised töötavad 45% võimsusega), −4 rahulolu vooru kohta; aeglustab pandeemiaid ja lühendab puhanguid |

## 10. Sündmused

Loomadega planeetidel võivad loomad rünnata. Kinnine tara hoiab neid eemal. Infektsioonid maksavad ravimeid ja tervist; abistavad kliinikud ja hügieen. Missioonidel on teatud voorudes fikseeritud sündmused; prognoos näitab, mis praeguses voorus ähvardab.

Väikesed lood võivad kolooniat tabada igal ajal: tööõnnetus, ohtlik mäng, mõrvar, plahvatuslik hoone või hapnikuleke. Mõned neist tapavad elanikke. Ohutuspoliitika vähendab intsidentide riski ja valvurid tabavad mõrvari. Pandeemia puhkeb ilma vaktsiinita ja kestab mitu ringi. Ilma isolatsioonita tapab see elanikke igal ringil. Karantiinipoliitika aeglustab levikut, lühendab haiguspuhangut ja vähendab surmajuhtumite arvu murdosani – kuid kõik rajatised töötavad siis vaid 45% võimsusega (–55% tootlikkus) ja rahulolu langeb 4 korda ringi kohta. Sünnitus peatub pandeemia ajal.

Komeedi kokkupõrge tumestab taeva kolmeks vooruks: päikesemassiivid ei tooda energiat ning energiat varustavad endiselt ainult tuuleturbiinid ja elupaigad (atmosfäärita planeetidel ainult baas ja elupaigad). Maavärin kahjustab paljusid hooneid korraga; mõned muutuvad varemeteks ja need tuleb parandada. Ohutuspoliitika vähendab mõlema riski.

Õnnelikud sündmused on juhtumite positiivne vaste. Ühes voorus on maksimaalselt üks õnn ja mitte kunagi samasse vooru kui intsidendi, loomarünnaku, nakkuse või pandeemiaga. Kaubalaev Maalt toob toitu, vett ja maiustusi – rahulolu tõuseb. Lõikusõnnistus toob rohkem toitu. Meteoorisadu annab metalli ja pooljuhte. Pulmabuum tõstab rahulolu ja sünnituse edenemist. Spontaanne festival tekitab rahulolu ja maksab natuke süüa. Meditsiinimeeskond Maalt toob ravimeid ja parandab tervist. Ohupaneel näitab võimalust oma kirjes, mida nimetatakse õnneks; õpetuses pole õnne.

## 11. Mitmikmäng

1. Avage avaldatud veebisait <https://exo-manager.freebuff.site>. Mitme mängijaga server on seal juba kaasas. Kohalikult käivitage see numbriga `node server.js` ja avage mäng serveri aadressi kaudu (nt `http://localhost:3000`).
2. Sisesta avakuval “Mitmemängija” all oma nimi, vali planeet, mängijate arv (2–4) ja mängurežiim ning vajuta “Loo tuba”. Saate 5-kohalise toakoodi.
3. Teised mängijad liituvad ruumi koodiga.
4. Peremees alustab mängu.

Mitmikmängu reeglid:

- Kõik mängivad samal planeedil. Iga klotsi ja iga sissemakset saab kasutada ainult üks mängija. Hoiustel on jagatud aktsia ja need kaevandavad kõik mängijad koos.
- Igal mängijal on oma baas ja mängu olek. Ehitate oma piirkonnas; server kontrollib iga toimingut.
- **Kaubelge:** pakkuge toorainet või nõustuge pakkumisega. Ühe mängija kohta on võimalik kuni 5 avatud pakkumist. Õiglased vahetused annavad mõlemale poolele +3 rahulolu; ühepoolsed pakkumised võtavad saatjalt 5 rahulolu.
- **Ringid:** kui olete lõpetanud, vajutage "Valmis järgmiseks ringiks". Ring algab kohe, kui kõik on valmis. Mängija, kes rohkem kui 15 sekundi jooksul endast elumärki ei saada (nt brauseri sulgemise tõttu), loetakse valmisolekuks ja vooru ei blokeeri. Kui kõik mängijad on eemal, siis ükski ring ei jätku.
- Ringide arv tuleneb mängurežiimist: Fast 8, Standard 16, Hard 24. Pärast viimast vooru hinnatakse kolooniaid koos; ühtset võitjat ei ole.
- Kontot pole vaja: mitmikmäng jätab teie koha brauseris meelde. Pärast uuesti laadimist (F5) naasete automaatselt samasse ruumi ja oma kohale, kuni mäng kestab.
- **Seansi link:** fuajees ja mängu ajal kopeerib "Kopeeri seansi link" lingi, mis sisaldab ruumi koodi ja teie isiklikku juurdepääsu. Sama mängijana jätkamiseks avage see samas või teises brauseris (nt teises vahekaardis või seadmes). Juurdepääs asub URL-i fragmendis pärast `#` ja seda ei saadeta serverisse aadressi osana; mäng saadab selle ainult päises `Authorization` või päringu kehas. Ärge jagage linki teiste mängijatega, vastasel juhul võtavad nad teie koha üle.

## 12. Mängude ja kontode salvestamine

- Mäng salvestatakse pärast iga toimingut automaatselt brauserisse.
- "Salvesta" abil saate luua ka oma salvestamise (kuni 10).
- Kontod seotakse lokaalselt brauseriga: kasutajanimi ja 8-kohaline kood (vorming `XXXX-XXXX`). Koodi käsitletakse paroolina ja seda näidatakse ainult üks kord.
- Mitmikmänguruumid ja mängude olekud salvestatakse serverisse (kohalikult kaustas `data/`, veebisaidil D1 andmebaasis); brauser mäletab ainult teie istekohta ja seanssi.

## 13. Näpunäiteid esimesteks sammudeks

1. Esmalt looge elupaik, kus oleks rohkem eluaset ja rahulolu.
2. Varustage veejaamaga toide (päikesepatarei või tuuleturbiin) ja veeallikas.
3. Enne varude lõppemist ehitage kasvuhoone toidu ja hapniku elupaiga jaoks.
4. Ühendage hooned ketti või asetage need otse üksteise kõrvale.
5. Hoidke metalli hoolduseks ja remondiks.
6. Loomadega planeetidel ehitage enne esimeste loomade rünnakute saabumist aluse ja kõigi hoonete ümber suletud tara.
7. Enne iga vooru kontrollige prognoosi ja vihjejoont.
8. Hoidke pandeemia jaoks reserve: Karantiin aeglustab haigust, kuid maksab palju tootmist. Ohutuspoliitika vähendab intsidentide riski.
9. Atmosfääriga planeetidele ehitage võimsusreserviks tuuleturbiinid: komeedi tolmu ajal on päikesemassiivid jõude 3 ringi. Hoidke metalli pärast maavärinat remondiks.

## 14. Tehniline struktuur (arendajatele)

- `js/logic.js` sisaldab reegleid ja arvutusi ning töötab ka sõlmes (serveri ja testide jaoks).
- `js/render.js` joonistab kaardi. Aeglased animatsioonid käitatakse iga kaadri asemel taimeriga.
- `js/main.js` ühendab liidese, sisendi, mängu oleku ja mitme mängijaga mängu.
- `server.js` kasutab ainult sisseehitatud sõlme (`http`, `fs`, `path`, `crypto`, `zlib`) ja pakub turvapäiseid, sealhulgas sisu turvapoliitikat. See on mõeldud kohalikuks mängimiseks ja testimiseks.
- `worker.js` toob sama mängu ja sama mitme mängijaga API Freebuffi saitidele (Cloudflare Worker). Ruumid salvestatakse seal D1 andmebaasis `DB`.
- Mitme mängijaga mängu lõpp-punktid: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. Reaalajas värskenduste sõnumid jooksevad serveri saadetud sündmuste (voo) kaudu, märk läheb päisesse `Authorization`.
- Kohalike mitme mängijaga andmete salvestuskoht: `data/multiplayer.json` (muudatav `EXO_DATA_DIR` kaudu).
- `scripts/build.js` koondab skriptid kategooriatest `js/` kategooriatesse `js/app.bundle.js` ilma sõltuvusteta ning eemaldab kommentaarid, taande ja tühjad read; stringid, mallistringid, regulaaravaldised ja reavahetused jäävad muutumatuks. `js/lang/` keelepaketid ei ole komplekteeritud; need laaditakse ükshaaval alguses ja keele muutumisel. Käivitage `node scripts/build.js` pärast iga skriptide või teksti muutmist.
- Mängusisene juhend ja avaekraani nupp "Loe mängujuhendit" (keelevaliku ja mänguvalikute vahel) laadivad Markdowni failid aadressilt `docs/` (veebisaidil jaotise `/docs/` all); `js/main.js` väike renderdaja muudab need turvaliseks HTML-iks.
- Versioonide koostamine: `VERSION`, `CHANGELOG.md` ja Git-sildid `vMAJOR.MINOR.PATCH` (vt README).

## 15. Litsents

Exo-Manager – Autoriõigus © 2026 Digiseb. Tasuta tarkvara GNU üldise avaliku litsentsi versiooni 3 (`GPL-3.0-only`) alusel. Vaadake [`LICENSE`](../LICENSE).
