# Exo-Manager – Vodnik po igri in dokumentacija

[English](SPIELANLEITUNG.en.md) · [Deutsch](SPIELANLEITUNG.md) · [Français](SPIELANLEITUNG.fr.md) · [Español](SPIELANLEITUNG.es.md) · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · [Klingon](SPIELANLEITUNG.tlh.md) · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · [Suomi](SPIELANLEITUNG.fi.md) · [Polski](SPIELANLEITUNG.pl.md) · [Dansk](SPIELANLEITUNG.da.md) · [Nederlands](SPIELANLEITUNG.nl.md) · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · **Slovenščina** · [Čeština](SPIELANLEITUNG.cs.md) · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · [Hrvatski](SPIELANLEITUNG.hr.md)

Ta priročnik opisuje, kako igrati Exo-Manager, katera pravila veljajo in kako je organiziran vmesnik.

![Naslovna slika: Nočna kolonija na Kepler-442 b](../images/titelbild.jpg)

## 1. Cilj igre

Vodiš kolonijo na tujem planetu. V boju proti lakoti, pomanjkanju vode, kisika, elektrike, boleznim in divjim živalim vaše naselje raste iz kroga v krog.

- **Kampanja:** tri misije, ki se odklepajo ena za drugo.
  - **Pristanek** (tutorial): cilj 60 prebivalcev, kratek uvod v teren, nahajališča in povezave.
  - **Breakout:** ciljajte na 75 prebivalcev, začnite s pripravljenimi zgradbami in ograjo.
  - **Vzdržljivost:** ciljajte na 90 prebivalcev, veliko kolonijo v težkih razmerah.
- **Brezplačna igra:** peskovnik brez tarče misije. Od 100 prebivalcev se šteje, da je cilj dosežen, vendar lahko nadaljujete z gradnjo.
- **Več igralcev:** 2–4 igralci na skupnem planetu. Število krogov izhaja iz igralnega načina (hitro 8, standardno 16, težko 24) Nato igrate skupaj in ni enega zmagovalca.

Misija je osvojena takoj, ko je dosežena ciljna populacija. Izgubi se, ko noben prebivalec ni več živ.

## 2. Začetni zaslon

Začetni zaslon se odpre z majhnim "Dobrodošli". Nato izberite svoj jezik z jezikovnimi gumbi (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). Pri arabščini in hebrejščini vmesnik poteka od desne proti levi. Če brskalnik ne poroča o podprtem jeziku, je privzeto izbrana angleščina.

Nato izberite eno od treh možnosti:

- **Nov igralec za enega igralca:** odpre nastavitev za novo kolonijo. Tam nastavite svoje ime in ime kolonije, izberete planet in način igre za brezplačno igranje ter začnete kampanjo ali brezplačno igranje. Brez računa se najprej prikaže prijava ali ustvarjanje računa.
- **Nadaljuj z enim igralcem:** odpre vaše shranjene igre s samodejnim shranjevanjem in do 10 lastnimi režami za shranjevanje na račun. Igra se samodejno shrani po skoraj vsakem dejanju. Z "Shrani" ustvarite svojo režo. Brez računa se najprej prikaže prijava.
- **Način za več igralcev:** odpre stran za več igralcev. Tam ustvarite sobo ali se pridružite s kodo sobe. Gostitelj izbere način igre pri ustvarjanju sobe. Na objavljeni spletni strani igra za več igralcev teče brez lastnega strežnika; lokalno potrebujete `node server.js`.

Več informacij:

- **Računi:** ustvarite račun ali se prijavite z uporabniškim imenom in kodo. Koda se prikaže enkrat in deluje kot geslo. Naj bo varno. Računi in shranjevanja obstajajo samo v brskalniku (localStorage). Če izbrišete podatke brskalnika, jih ni več. Igra za več igralcev ne potrebuje računa.
- **Kampanja:** seznam misij z napredkom. Misija se odklene šele po zmagi prejšnje.
- **Igralni način:** pri brezplačni igri in igri za več igralcev izberete Hitro, Standardno ali Trdo. Način določa začetne vire in porabo, v igri za več igralcev pa tudi število rund; akcija ima fiksne vrednosti.
- **Vodnik na začetni strani:** gumb »Preberite vodnik po igri« med izbiro jezika in tremi možnostmi igranja odpre vodnik v izbranem jeziku brez začetka igre.
- **Vodnik v igri:** gumb "Vodnik" na vrhu glave odpre vodnik po igri v izbranem jeziku, ne da bi zapustil igro. Zaprite ga z "Zapri", `Esc` ali s klikom zraven.
- **Jezik:** začetni zaslon prikazuje 44 jezikovnih gumbov; pri arabščini in hebrejščini vmesnik poteka od desne proti levi. V igri spremenite jezik zgoraj desno. »Nazaj« se vrne iz katerega koli podokna na začetni zaslon.

## 3. Planeti

Vsak planet ima svoj teren, svoja nahajališča in svoj vodni vir.

| Planet | Vzdušje | voda | Živali | Posebne lastnosti |
| --- | --- | --- | --- | --- |
| Kepler-442 b | tanek, s kisikom | led | ja | vetrne elektrarne delujejo, potrebna ograja, uravnoteženi nanosi |
| Gaja-7 | dihanje | ribniki | ja | črpalke za ribnike na ploščicah za ribnike, nekoliko bogatejši nanosi, manj kraterjev |
| Erebus-9 | gosto, brez kisika | globoki vodnjaki | št | črpalke za globoke vrtine, veliko kraterjev, bogata nahajališča rude, ograja ni potrebna |
| Nyx-4 | nič | led | št | vetrne turbine zaklenjene, energija prihaja samo iz baze in solarnih nizov, bogata nahajališča silicija, ograja ni potrebna |

Tipi terena: **skala**, **regolit**, **pesek**, **krater** in na Gaia-7 **ribnik**. Kraterji so vedno zaklenjeni. Nahajališča so **ruda**, **silicij** in **led** (samo na ledenih planetih). Vsak depozit se lahko gradi samo enkrat; število depozitov na zemljevidu je omejeno.

## 4. Kako nadzorovati igro

- **Miška ali prst:** v gradbeni vrstici izberite kategorijo, nato kliknite gradbeno kartico in nato kliknite ploščico na zemljevidu. S klikom na obstoječo zgradbo se odprejo informacije o zgradbi.
- **Prekliči:** `Esc` ali drug klik na isti gradbeni kartici.
- **Bližnjične tipke:** `1` do `6` izberite gradbene kartice odprte kategorije. `N` začne naslednji krog.
- **Zemljevid s tipkovnico:** pritisnite `Tab` za fokusiranje zemljevida, uporabite puščične tipke za premikanje kazalca in `Enter` ali `Space` za nadgradnjo ali izbiro ploščice. Pritisnite `M` ali uporabite gumb "Pojdi na zemljevid", da skočite nazaj na zemljevid od kjer koli.
- **Bralnik zaslona in fokus:** `Tab` doseže vse gumbe, polja in zemljevid; prvi fokus je "Preskoči na glavno vsebino". Vidni obrisi fokusa prikazujejo trenutni položaj. Vrstice napredka, sporočila o stanju in polje pod kazalcem zemljevida so označeni za bralnike zaslona. Ko zemljevid prejme fokus in ob vsakem premiku kazalca se ploščica prebere skozi ločeno obvestilo. Kategorije planetov in zgradb lahko spreminjate s puščičnimi tipkami.
- **Mobilne naprave:** na ozkih zaslonih je gradbena vrstica neposredno pod zemljevidom; ravnovesje in stranska vrstica sledita spodaj. Besedilo in gumbi so večji za boljšo berljivost in upravljanje na dotik. V vadnici (pristajalna misija) pomočnik vadnice sedi na ozkih zaslonih neposredno pod zemljevidom, med zemljevidom in gradbeno vrstico; na velikih zaslonih ostane v stranski vrstici.
- Bližnjične tipke delujejo samo med igro, ki teče, in ne, ko tipkate v polje za vnos.
- **Povečava in premikanje zemljevida: ** Zemljevid ima 22 × 18 ploščic; pri 100 % vidite 16 × 12 ploščic in se morate premikati po zemljevidu. Uporabite kolešček miške, potezo z dvema prstoma ali tipki `+` in `−` za povečavo in pomanjšanje zemljevida (do 300 %). Povlecite zemljevid z levim, desnim ali srednjim gumbom miške (ali enim prstom), da premaknete pogled, tudi pri 100 %. Prosojni puščični gumbi na zgornjem, spodnjem, levem in desnem robu premikajo zemljevid za vsako ploščico. Gumbi v spodnjem desnem kotu zemljevida prikazujejo stopnjo povečave in jo z enim klikom ponastavijo na 100 % (tipka `0`).

## 5. Kako krog deluje

Krog teče v določenem vrstnem redu takoj, ko pritisnete "Naslednji krog" ali vnesete `N`:

1. Zgradbe proizvajajo in porabljajo surovine, energijo in vodo.
2. Porabita se hrana in kisik; pomanjkanje zmanjšuje zadovoljstvo in zdravje. Zdravilo se uporablja le ob okužbah.
3. Dogodki se lahko zgodijo (napadi živali, okužbe, nepričakovani dobički, incidenti in pandemije).
4. Starost in rojstva: odrasli se starajo in umirajo zaradi starosti; otroci po 3 krogih postanejo odrasli in si nato ustvarijo družine. Rojstva se nadaljujejo tudi pri polnem stanovanju.
5. Vzdrževanje: vsaka zgradba plača 1 kovino vsaka dva kroga, razporejeno: polovica zgradb plača ta krog, druga polovica naslednji krog. Brez kovine se stavba pri 0 % obrabi in postane ruševina.
6. Krog se poveča za eno.

**Napoved** in **bildo** na desni kažeta, kaj se bo dogajalo pred krogom. Namig pod zemljevidom pojasnjuje napake in posledice.

## 6. Surovine in indikatorji

**Načini igre (brezplačna igra in igra za več igralcev):** način spreminja začetne vire in porabo na osebo. Število krogov velja samo v igri za več igralcev; brezplačna igra nima okrogle omejitve. Kampanja uporablja fiksne vrednosti.

| Način | krogi (več igralcev) | Začetni viri | Poraba na osebo |
| --- | --- | --- | --- |
| hitro | 8 | ×1,5 (270 O₂, 390 hrana, 360 voda, 120 energija, 90 kovina, 12 polprevodnikov) | ×1,0 |
| Standardno | 16 | ×1,0 (180 O₂, 260 hrana, 240 voda, 80 energija, 60 kovina, 8 polprevodnikov) | ×0,6 |
| težko | 24 | ×0,8 (144 O₂, 208 hrana, 192 voda, 64 energija, 48 kovina, 6 polprevodnikov) | ×0,6 |

Faktor začetnega vira velja tudi za zdravila, rudo, silicij in led (Standard: 4 / 2 / 2 / 2). Poraba na osebo velja za hrano, vodo in kisik in je zaokrožena navzgor; vzdrževanje zgradb in poraba habitatov ostaneta nespremenjena. Kampanja uporablja ×1.0.

- **O₂ (kisik):** vsak prebivalec vdihne 1 O₂ na krog (pomnoženo s faktorjem načina) in vsak življenjski prostor potrebuje dodaten 1 O₂. Če zaloga pade na 0, prebivalec umre.
- **Hrana:** odrasli pojedo 2, otroci 1 hrano na rundo (krat faktor načina). Pomanjkanje zmanjšuje zadovoljstvo in zdravje.
- **Voda:** odrasli potrebujejo 2, otroci 1 vodo na rundo (krat faktor načina). Voda doseže samo prebivalce v dnu in v povezanih habitatih. Vsak habitat potrebuje 1 vodo, vodo pa porabijo tudi rastlinjaki in klinike. Če vode ni dovolj, se najprej oskrbijo ljudje, potem domovi, nato rastlinjaki in klinike.
- **Energija:** baza dobavlja 20 energije na krog. Ob pomanjkanju energije objekti delujejo s polovično močjo. Po trku kometa prah zatemni nebo za 3 kroge: solarni nizi takrat ne proizvajajo energije in samo vetrne turbine in habitati oskrbujejo kolonijo (na planetih brez atmosfere samo osnova in habitati).
- **Zdravilo in zdravje:** klinika proizvaja zdravila in krepi zdravje. Zdravilo ščiti pred okužbami.
- **Ruda, silicij, led:** pridobljeni v rudnikih in v napravi za pridobivanje ledu ter obdelani v talilnici, tovarni polprevodnikov in vodni tovarni.
- **Kovina in polprevodniki:** gradbeni material za skoraj vse zgradbe in za popravila.
- **Odpadna voda in odpadki:** odpadna voda izvira iz ljudi in domov, odpadki iz ljudi in tekočih objektov. Preveč odpadne vode poveča tveganje za okužbo, preveč odpadkov znižuje higieno.

## 7. Zgradbe

Zgradbe se odklenejo z igranjem: na začetku je brezplačen le Kisikov habitat (plus ploščice za povezavo). Prva zgradba odklene naslednje zgradbe; ruševine ostanejo odklenjene. Kisikov habitat → Habitat, Rastlinjak, Varnostna ograja, Niz sončnih celic, Čistilna naprava za vodo, Ekstraktor ledu/Črpalka za globok vodnjak/Črpalka za ribnik; Niz sončnih celic → Vetrna turbina; Habitat → Rudnik; Rudnik → Kamnolom silicija, Topilnica; Kamnolom silicija + Topilnica → Tovarna polprevodnikov; Habitat + Rastlinjak → Klinika in laboratorij; Čistilna naprava za vodo + Habitat → Čistilna naprava za odpadne vode; Rastlinjak + Čistilna naprava za vodo → Reciklažna postaja; Tovarna polprevodnikov + Klinika in laboratorij → Raziskovalni laboratorij.

Vse zgradbe potrebujejo povezavo z bazo, razen same baze. Zgradbe neposredno ob bazi ali ob povezani stavbi se povežejo samodejno. Za reže položite **priključne ploščice** (2 kovinski). Povezovalna ploščica povezuje pot, napajalni kabel in vodovodno cev skupaj. Zgradbe prenašajo povezavo naprej. Zgradbe se nikoli ne rušijo; pri 0 % stanju so ruševine in jih je mogoče popraviti.

Vrednosti veljajo za krog. "Pomanjkanje" pomeni pomanjkanje energije (polovična moč).

| Stavba | Stroški | delavci | Učinek | Poraba | Teren |
| --- | --- | --- | --- | --- | --- |
| Habitat | 6 kovin, 1 polprevodnik | 0 | +15 energija, +10 stanovanje, +2 zadovoljstvo | 1 O₂, 1 voda | skala, regolit |
| Kisikov habitat | 6 kovin, 2 polprevodnika | 2 | +40 O₂ (primanjkljaj: +20) | 6 energija | rock |
| Rastlinjak | 5 kovin, 1 polprevodnik | 2 | +40 hrana, +3 O₂ (pomanjkanje: +20, +0) | 10 voda, 6 energija | regolit, pesek |
| Klinika in laboratorij | 8 kovin, 2 polprevodnika | 2 | +2 zdravilo, +3 zdravje (pomanjkanje: +0) | 4 voda, 4 energija | skala, regolit |
| Niz sončnih celic | 4 kovine, 2 polprevodnika | 1 | +25 energije | – | pesek, regolit |
| Vetrna turbina | 5 kovin, 1 polprevodnik | 1 | +20 energije (samo z atmosfero) | – | skala, regolit |
| Rudnik | 6 kovina | 2 | +8 ruda (pomanjkanje: +4) | 6 energija | kamnina, regolit z rudo |
| Kamnolom silicija | 6 kovina | 2 | +3 silicij (pomanjkanje: +2) | 6 energija | pesek, regolit s silicijem |
| Ekstraktor ledu | 5 kovina | 2 | +4 led (pomanjkanje: +2) | 6 energija | skala, regolit z ledom |
| Topilnica | 6 kovina | 2 | do 5 tekov: 4 rude → 6 kovin (pomanjkanje: 2 rude → 3 kovine) | 6 energija | skala, regolit |
| Tovarna polprevodnikov | 8 kovina | 2 | do 5 izvedb: 4 silicij → 1 polprevodnik | 6 energija | skala, regolit |
| Čistilna naprava za vodo | 6 kovin, 1 polprevodnik | 2 | do 5 tekov: +20 vode na tek (primanjkljaj: +10); led: 2 ledu na tek; tekoči planeti: 1 zagon na črpalko | 6 energija | skala, regolit |
| Črpalka za globok vodnjak | 5 kovina | 2 | dobavi 1 dotok surove vode za vodno tovarno | 6 energija | kamen, regolit, pesek (Erebus-9) |
| Črpalka za ribnik | 5 kovina | 2 | dobavi 1 dotok surove vode za vodno tovarno | 6 energija | samo ploščica za ribnik (Gaia-7) |
| Čistilna naprava za odpadne vode | 8 kovin, 1 polprevodnik | 2 | očisti 120 odpadne vode → 80 vode (pomanjkanje: 60 → 40) | 6 energija | rock |
| Reciklažna postaja | 8 kovin, 1 polprevodnik | 2 | očisti 60 odpadkov → 2 kovine (pomanjkanje: 30 odpadkov → 0 kovin) | 6 energija | skala, regolit |
| Priključek | 2 kovinski | 0 | pot, kabel in cev na eni ploščici | – | brez kraterja, brez ribnika |
| Varnostna ograja | 4 kovinski | 0 | zapre kolonijo z ograjo, zgradbami in robom polja | – | brezplačna ploščica (brez kraterja, brez ribnika) ali zgradba (tudi na ribniku) |

Vzdrževanje: vsaka delujoča zgradba plača 1 kovino vsaki dve rundi. Brez kovine se obraba poveča. Popravilo stane 1 kovina na začeto 20 % manjkajočega stanja, največ 5 kovin.

### Pravila ograje

- Ograjni strešniki se povezujejo s sosednjimi ograjnimi strešniki in na objekte.
- Dovoljena je ograja na objektu in objekt na pločniku. Oboje šteje kot zid.
- Tam je zaprta ograja, ki se konča na robu polja.
- Kolonija je varna, ko ležijo baza in vse zgradbe znotraj zaprtega območja in je zunaj še vedno prosto zemljišče. Ena sama ograja na vogalu ne zapre ničesar.
- Na planetih brez živali (Erebus-9, Nyx-4) ograja ni potrebna.

## 8. Prebivalstvo in delavci

- **Ohišje:** baza ponuja 50 mest, vsak habitat +10. Zaslon prikazuje zasedenost in higieno. 80–100 % dobavljene zmogljivosti velja za optimalno in daje zadovoljstvo. Poleg tega je prenatrpanost in niža zadovoljstvo, zdravje in higiena.
- **Voda in stanovanje:** nepovezan habitat ne šteje kot dobavljen. Potrebe prebivalcev po vodi so odvisne od oskrbe ljudi.
- **Otroci, starost in rojstva:** odrasli se v vsakem krogu postarajo za 1 in umrejo zaradi starosti po 30 krogih (začetna populacija je enakomerno porazdeljena v tem obdobju). Rojstva se vedno nadaljujejo – tudi brez brezplačnega stanovanja; stanovanje jih ne omejuje. Pred vsakim krogom napoved pokaže, koliko rojstev pričakujemo in koliko odraslih umre zaradi starosti. Otroci postanejo odrasli po 3 krogih. Rojstva se ustavijo le ob pomanjkanju, pri zadovoljstvu pod 50, zdravju pod 40 ali med pandemijo.
- **Prenaseljenost:** rojstva brez novih stanovanj povzročajo prezasedenost. Stane zadovoljstvo, zdravje in higiena; ekstremna prenaseljenost vodi v zdravstveni kolaps. Pomagajo novi habitati ali politika, ki znižuje rojstva.
- **Uravnotežena umrljivost:** cilj je ravnovesje rojstev in smrti v starosti. Družina dviguje rojstva; Ločevanje po spolu in nadzor nad rojstvom jih zmanjšujeta.
- **Delavci:** vsaka stavba potrebuje delavce (glej tabelo). Če odraslih ni dovolj za vsa delovna mesta, vsi objekti delujejo sorazmerno šibkeje (učinkovitost = odrasli ÷ delovna mesta). Politika karantene zniža proizvodnjo vseh objektov na 45 %. Informacije o zgradbi prikazujejo dejanski donos in odstotek.
- **Odpadki in higiena:** ljudje in obratujoči objekti proizvajajo odpadke. Reciklažna postaja ga očisti. Nad 100 odpadki pade higiena; z veliko odpadkov pade tudi zdravje.

## 9. Politika

Kadarkoli izberete eno politiko. Uporabi se takoj za naslednji krog.

| Politika | Učinek |
| --- | --- |
| Uravnotežen | Brez prednosti ali slabosti |
| Dobava | +2 hrana, +2 voda, +1 O₂ na krog |
| Razširitev | +25 % rude, silicija, ledu, kovin in polprevodnikov (zaokroženo navzgor) |
| Varnost | +2 zdravje, živalski napadi 2 stopnji šibkejši, okužbe potrebujejo 1 zdravilo manj (vsaj 1) |
| Družina | +50 % napredek poroda, +1 zadovoljstvo na krog |
| Ločevanje po spolu | −50 % napredek pri rojstvu, −2 zadovoljstva na krog (proti družini) |
| Nadzor nad rojstvom | −75 % napredek rojstva, −3 zadovoljstvo na krog (politično orodje proti prenaseljenosti) |
| Karantena | −55 % izhod (vsi objekti delujejo s 45 % izhodom), −4 zadovoljstvo na krog; upočasni pandemije in skrajša izbruhe |

## 10. Dogodki

Na planetih z živalmi lahko živali napadajo. Zaprta ograja jih zadržuje ven. Okužbe stanejo zdravila in zdravje; ambulante in higienska pomoč. Misije imajo določene dogodke v določenih krogih; napoved kaže, kaj grozi v tekočem krogu.

Majhne zgodbe lahko kadar koli prizadenejo kolonijo: nesreča na delovnem mestu, nevarna igra, morilec, eksplozivna zgradba ali uhajanje kisika. Nekateri od njih ubijejo prebivalce. Varnostna politika zmanjša tveganje za incidente in stražarji ujamejo morilca. Pandemija izbruhne brez cepiva in traja več krogov. Brez izolacije ubije prebivalce vsako rundo. Politika karantene upočasni širjenje, skrajša izbruh in zmanjša število smrti na delček – vendar vsi objekti nato delujejo le s 45-odstotnim izkoristkom (–55-odstotna produktivnost), zadovoljstvo pa pade za 4 na krog. Med pandemijo se porodi prekinejo.

Trk kometa zatemni nebo za 3 kroge: sončni nizi ne proizvajajo energije in le vetrne turbine in habitati še vedno dobavljajo energijo (na planetih brez atmosfere le osnova in habitati). Potres poškoduje veliko zgradb hkrati; nekateri postanejo ruševine in jih je treba popraviti. Varnostna politika zmanjšuje tveganje obojega.

Srečni dogodki so pozitiven nasprotnik incidentov. V vsakem krogu je največ ena sreča in nikoli v istem krogu kot incident, napad živali, okužba ali pandemija. Tovorna ladja z Zemlje pripelje hrano, vodo in sladkarije – zadovoljstvo se poveča. Blagoslov žetve prinese več hrane. Meteorski dež daje kovine in polprevodnike. Poročni bum dviguje zadovoljstvo in napredek rojstva. Spontani festival dvigne zadovoljstvo in nekaj stane. Zdravstvena ekipa z Zemlje prinaša zdravila in izboljšuje zdravje. Plošča z grožnjami prikazuje priložnost v lastnem vnosu, imenovanem sreča; v vadnici ni sreče.

## 11. Igra za več igralcev

1. Odprite objavljeno spletno mesto <https://exo-manager.freebuff.site>. Strežnik za več igralcev je tam že vključen. Lokalno jo zaženite z `node server.js` in odprite igro prek naslova strežnika (npr. `http://localhost:3000`).
2. Na začetnem zaslonu pod "Multiplayer" vnesite svoje ime, izberite planet, število igralcev (2–4) in način igre ter pritisnite "Create room". Prejmete 5-mestno kodo sobe.
3. Ostali igralci se pridružijo s kodo sobe.
4. Gostitelj začne igro.

Pravila v igri za več igralcev:

- Vsi igrajo na istem planetu. Vsako ploščico in vsak depozit lahko uporabi samo en igralec. Depoziti imajo skupno zalogo in jih rudarijo vsi igralci skupaj.
- Vsak igralec ima svojo bazo in stanje igre. Gradite na svojem območju; strežnik preveri vsako dejanje.
- **Trgovina:** ponudite surovine ali sprejmite ponudbo. Na igralca je možnih do 5 odprtih ponudb. Poštene izmenjave dajo +3 zadovoljstva obema stranema; enostranske ponudbe pošiljatelju vzamejo 5 zadovoljstva.
- **Kroge:** ko končate, pritisnite »Pripravljen za naslednji krog«. Krog se začne takoj, ko so vsi pripravljeni. Igralec, ki ne daje znakov življenja več kot 15 sekund (npr. ker je brskalnik zaprt), se šteje kot pripravljen in ne blokira runde. Če so vsi igralci odsotni, se krog ne nadaljuje.
- Število krogov izhaja iz načina igre: Fast 8, Standard 16, Hard 24. Po zadnjem krogu se kolonije ocenjujejo skupaj; ni enega zmagovalca.
- Račun ni potreben: igra za več igralcev si zapomni vaš sedež v brskalniku. Po ponovnem nalaganju (F5) se samodejno vrnete v isto sobo in na svoj sedež, dokler igra poteka.
- **Povezava do seje:** v preddverju in med igro »Kopiraj povezavo do seje« kopira povezavo, ki vsebuje kodo sobe in vaš osebni dostop. Odprite ga v istem ali drugem brskalniku (npr. drugem zavihku ali napravi), da nadaljujete kot isti igralec. Dostop je v fragmentu URL-ja za `#` in ni poslan strežniku kot del naslova; igra ga pošlje samo v glavi `Authorization` ali telesu zahteve. Ne delite povezave z drugimi igralci, sicer bodo prevzeli vaše mesto.

## 12. Shranjevanje iger in računov

- Igra se samodejno shrani v brskalnik po vsakem dejanju.
- S "Shrani" ustvarite tudi lastno shranjevanje (do 10).
- Računi so vezani lokalno na brskalnik: uporabniško ime in 8-mestna koda (oblika `XXXX-XXXX`). Koda se obravnava kot geslo in se prikaže samo enkrat.
- Sobe za več igralcev in stanja igre so shranjeni na strežniku (lokalno v mapi `data/`, na spletni strani v bazi podatkov D1); brskalnik si zapomni le vaš sedež in sejo.

## 13. Nasveti za prve korake

1. Najprej zgradite življenjski prostor za več stanovanj in zadovoljstva.
2. Zagotovite električno energijo (sončna elektrarna ali vetrna turbina) in vodni vir z vodno elektrarno.
3. Zgradite rastlinjak za hrano in kisikov habitat, preden zaloge zmanjkajo.
4. Povežite zgradbe v verigo ali jih postavite neposredno eno poleg druge.
5. Hranite kovino za vzdrževanje in popravila.
6. Na planetih z živalmi zgradite zaprto ograjo okoli baze in vseh zgradb, preden pride do prvih napadov živali.
7. Pred vsakim krogom preverite napoved in vrstico z namigi.
8. Hranite rezerve za pandemijo: karantena upočasni bolezen, vendar stane veliko proizvodnje. Varnostna politika zmanjšuje tveganje za incidente.
9. Na planetih z atmosfero zgradite vetrne turbine kot rezervo moči: med kometnim prahom sončni nizi mirujejo 3 kroge. Hranite kovino za popravila po potresu.

## 14. Tehnična struktura (za razvijalce)

- `js/logic.js` vsebuje pravila in izračune ter deluje tudi v Node (za strežnik in teste).
- `js/render.js` nariše zemljevid. Počasne animacije se izvajajo prek časovnika namesto vsake sličice.
- `js/main.js` povezuje vmesnik, vnos, stanje igre in več igralcev.
- `server.js` uporablja samo vgrajene funkcije Node (`http`, `fs`, `path`, `crypto`, `zlib`) in zagotavlja varnostne glave, vključno s politiko varnosti vsebine. Namenjen je lokalnemu igranju in testom.
- `worker.js` prinaša isto igro in isti API za več igralcev na spletna mesta Freebuff (Cloudflare Worker). Sobe so tam shranjene v bazi podatkov D1 `DB`.
- Končne točke za več igralcev: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. Sporočila za posodobitve v živo se izvajajo prek dogodkov, poslanih s strežnika (tok), žeton gre v glavo `Authorization`.
- Lokacija shranjevanja lokalnih podatkov za več igralcev: `data/multiplayer.json` (spremenljivo prek `EXO_DATA_DIR`).
- `scripts/build.js` združi skripte iz `js/` v `js/app.bundle.js` brez odvisnosti in odstrani komentarje, zamike in prazne vrstice; nizi, nizi predlog, regularni izrazi in prelomi vrstic ostanejo nespremenjeni. Jezikovni paketi v `js/lang/` niso združeni; nalagajo se ena za drugo ob zagonu in ob spremembi jezika. Zaženite `node scripts/build.js` po vsaki spremembi skriptov ali besedil.
- Vodnik v igri in gumb na začetnem zaslonu »Preberite vodnik po igri« (med izbiro jezika in možnostmi igranja) naložita datoteke Markdown iz `docs/` (na spletnem mestu pod `/docs/`); majhen upodabljalnik v `js/main.js` jih spremeni v varen HTML.
- Različice: `VERSION`, `CHANGELOG.md` in oznake Git `vMAJOR.MINOR.PATCH` (glejte README).

## 15. Licenca

Exo-Manager – Copyright © 2026 Digiseb. Prosta programska oprema pod splošno javno licenco GNU, različica 3 (`GPL-3.0-only`). Glej [`LICENSE`](../LICENSE).
