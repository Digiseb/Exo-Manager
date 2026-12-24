# Exo-Manager – Žaidimo vadovas ir dokumentacija

[English](SPIELANLEITUNG.en.md) · [Deutsch](SPIELANLEITUNG.md) · [Français](SPIELANLEITUNG.fr.md) · [Español](SPIELANLEITUNG.es.md) · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · [Klingon](SPIELANLEITUNG.tlh.md) · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · [Suomi](SPIELANLEITUNG.fi.md) · [Polski](SPIELANLEITUNG.pl.md) · [Dansk](SPIELANLEITUNG.da.md) · [Nederlands](SPIELANLEITUNG.nl.md) · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · **Lietuvių** · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · [Slovenščina](SPIELANLEITUNG.sl.md) · [Čeština](SPIELANLEITUNG.cs.md) · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · [Hrvatski](SPIELANLEITUNG.hr.md)

Šiame vadove aprašoma, kaip žaisti Exo-Manager, kokios taisyklės taikomos ir kaip sutvarkyta sąsaja.

![Titulinis vaizdas: Naktinė kolonija Kepler-442 b](../images/titelbild.jpg)

## 1. Žaidimo tikslas

Jūs vadovaujate kolonijai svetimoje planetoje. Kovojant su badu, vandens trūkumu, deguonies trūkumu, energijos stygiumi, ligomis ir laukiniais gyvūnais, jūsų gyvenvietė auga iš rato į ratą.

- **Kampanija:** trys viena po kitos atrakinamos misijos.
  - **Nusileidimas** (mokomoji programa): 60 gyventojų, trumpas įvadas į reljefą, telkinius ir jungtis.
  - **Išsilaužimas:** taikykite į 75 gyventojus, pradėkite nuo paruoštų pastatų ir tvoros.
  - **Ištvermė:** taikykite į 90 gyventojų, didelę koloniją sunkiomis sąlygomis.
- **Laisvas žaidimas:** smėlio dėžė be misijos taikinio. Nuo 100 gyventojų tikslas laikomas pasiektu, bet jūs galite ir toliau kurti.
- **Kelių žaidėjų:** 2–4 žaidėjai bendroje planetoje. Raundų skaičius gaunamas iš žaidimo režimo (greitas 8, standartinis 16, sunkus 24) Tada žaidžiate kartu ir nėra vieno nugalėtojo.

Misija laimima, kai tik pasiekiama tikslinė populiacija. Ji prarandama, kai nebegyva nė vieno gyventojo.

## 2. Pradžios ekranas

Pradžios ekranas atidaromas su mažu „Sveiki atvykę“. Tada kalbos mygtukais (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). Su arabų ir hebrajų kalbomis sąsaja veikia iš dešinės į kairę. Jei naršyklė praneša, kad nepalaikoma kalba, pagal numatytuosius nustatymus pasirenkama anglų kalba.

Tada pasirinkite vieną iš trijų parinkčių:

- **Naujas vienas žaidėjas:** atidaro naujos kolonijos sąranką. Čia nustatote savo vardą ir kolonijos pavadinimą, pasirenkate planetą ir žaidimo režimą nemokamai žaisti ir pradedate kampaniją arba nemokamą žaidimą. Jei neturite paskyros, pirmiausia pasirodo prisijungimas arba paskyros sukūrimas.
- **Tęsti vieno žaidėjo žaidimą:** atidaromi jūsų išsaugoti žaidimai su automatiniu išsaugojimu ir iki 10 savo įrašymo vietų vienoje paskyroje. Žaidimas automatiškai išsaugo beveik po kiekvieno veiksmo. Naudodami „Išsaugoti“ sukuriate savo lizdą. Jei neturite paskyros, pirmiausia pasirodo prisijungimas.
- **Kelių žaidėjų režimas:** atidaromas kelių žaidėjų puslapis. Ten sukuriate kambarį arba prisijungiate naudodami kambario kodą. Kurdamas kambarį šeimininkas pasirenka žaidimo režimą. Paskelbtoje svetainėje kelių žaidėjų režimas veikia be jūsų serverio; vietoje jums reikia `node server.js`.

Daugiau informacijos:

- **Paskyros:** susikurkite paskyrą arba prisijunkite naudodami vartotojo vardą ir kodą. Kodas rodomas vieną kartą ir veikia kaip slaptažodis. Saugokite. Paskyros ir išsaugojimai egzistuoja tik naršyklėje (localStorage). Jei ištrinsite naršyklės duomenis, jų nebėra. Kelių žaidėjų paskyrai nereikia.
- **Kampanija:** pažangos misijų sąrašas. Misija atrakinama tik laimėjus ankstesnę.
- **Žaidimo režimas:** nemokamai žaidžiant ir kelių žaidėjų režimu pasirenkate greitą, standartinį arba sudėtingą. Režimas nustato pradinius išteklius ir suvartojimą, o kelių žaidėjų žaidime taip pat raundų skaičių; kampanija turi fiksuotas vertes.
- **Vadovas pradžios puslapyje:** mygtukas „Skaityti žaidimo vadovą“ tarp kalbos pasirinkimo ir trijų žaidimo parinkčių atveria vadovą pasirinkta kalba nepradėjus žaidimo.
- **Žaidimo vadovas:** antraštės viršuje esantis mygtukas „Vadovas“ atveria žaidimo vadovą pasirinkta kalba neišėjus iš žaidimo. Uždarykite jį mygtuku „Uždaryti“, `Esc` arba spustelėkite šalia jo.
- **Kalba:** pradžios ekrane rodomi 44 kalbų mygtukai; su arabų ir hebrajų kalbomis sąsaja vyksta iš dešinės į kairę. Žaidime jūs pakeičiate kalbą viršutiniame dešiniajame kampe. „Atgal“ grįžta iš bet kurio antrinio lango į pradžios ekraną.

## 3. Planetos

Kiekviena planeta turi savo reljefą, savo telkinius ir savo vandens šaltinį.

| Planeta | Atmosfera | Vanduo | Gyvūnai | Ypatingos savybės |
| --- | --- | --- | --- | --- |
| Kepleris-442 gim | plonas, su deguonimi | ledas | taip | veikia vėjo jėgainės, reikalinga tvora, subalansuoti indėliai |
| Gaia-7 | kvėpuojantis | tvenkiniai | taip | tvenkinių siurbliai ant tvenkinio plytelių, šiek tiek turtingesnės nuosėdos, mažiau kraterių |
| Erebus-9 | tankus, be deguonies | gilių šulinių | ne | gilių gręžinių siurbliai, daug kraterių, gausūs rūdos telkiniai, nereikia tvoros |
| Nyx-4 | jokios | ledas | ne | vėjo turbinos užrakintos, energija tiekiama tik iš pagrindo ir saulės kolektorių, daug silicio telkinių, nereikia tvoros |

Reljefo tipai: **uola**, **regolitas**, **smėlis**, **krateris** ir Gaia-7 **tvenkinys**. Krateriai visada užrakinti. Nuosėdos yra **rūdos**, **silicio** ir **ledo** (tik ledo planetose). Kiekvienas indėlis gali būti pastatytas tik vieną kartą; indėlių skaičius žemėlapyje ribotas.

## 4. Kaip valdyti žaidimą

- **Pelė arba pirštas:** kūrimo juostoje pasirinkite kategoriją, tada spustelėkite kūrimo kortelę, tada spustelėkite plytelę žemėlapyje. Spustelėjus esamą pastatą, atidaroma pastato informacija.
- **Atšaukti:** `Esc` arba kitas tos pačios versijos kortelės paspaudimas.
- **Spartieji klavišai:** nuo `1` iki `6` pasirinkite atviros kategorijos kūrimo korteles. `N` pradeda kitą turą.
- **Žemėlapis pagal klaviatūrą:** paspauskite `Tab`, kad sufokusuotumėte žemėlapį, naudokite rodyklių klavišus, kad perkeltumėte žymeklį, ir `Enter` arba `Space`, kad sukurtumėte arba pasirinktumėte plytelę. Paspauskite `M` arba naudokite mygtuką „Eiti į žemėlapį“, kad sugrįžtumėte į žemėlapį iš bet kurios vietos.
- **Ekrano skaitytuvas ir fokusavimas:** `Tab` pasiekia visus mygtukus, laukus ir žemėlapį; pirmasis dėmesys skiriamas „Pereiti prie pagrindinio turinio“. Matomi židinio kontūrai rodo dabartinę padėtį. Eigos juostos, būsenos pranešimai ir laukas po žemėlapio žymekliu yra pažymėti ekrano skaitytuvams. Kai žemėlapis sufokusuojamas ir po kiekvieno žymeklio judesio, plytelė skaitoma atskiru pranešimu. Planetų ir pastatų kategorijas galima keisti rodyklių klavišais.
- **Mobilusis:** siauruose ekranuose kūrimo juosta yra tiesiai po žemėlapiu; balansas ir šoninė juosta yra žemiau. Tekstas ir mygtukai yra didesni, kad būtų geriau skaitoma ir valdoma lietimu. Mokymo programoje (Nusileidimo misija) mokymo programos asistentas sėdi siauruose ekranuose tiesiai po žemėlapiu, tarp žemėlapio ir kūrimo juostos; dideliuose ekranuose jis lieka šoninėje juostoje.
- Spartieji klavišai veikia tik žaidžiant žaidimą, o ne tada, kai rašote įvesties lauką.
- **Žemėlapio mastelio keitimas ir slinkimas:** Žemėlapį sudaro 22 × 18 plytelės; 100 % matote 16 × 12 plyteles ir turite judėti žemėlapyje. Naudokite pelės ratuką, dviejų pirštų gestą arba `+` ir `−` klavišus, kad priartintumėte ir atitoltumėte žemėlapį (iki 300 %). Vilkite žemėlapį kairiuoju, dešiniuoju arba viduriniu pelės mygtuku (arba vienu pirštu), kad perkeltumėte vaizdą, taip pat 100 %. Skaidrūs rodyklių mygtukai viršuje, apačioje, kairėje ir dešinėje perkelia žemėlapį po vieną plytelę. Žemėlapio apačioje dešinėje esantys mygtukai rodo mastelio keitimo lygį ir vienu spustelėjimu iš naujo nustato jį iki 100 % (klavišas `0`).

## 5. Kaip veikia raundas

Raundas vyksta nustatyta tvarka, kai tik paspausite „Kitas raundas“ arba įvedate `N`:

1. Pastatai gamina ir vartoja žaliavas, energiją ir vandenį.
2. Vartojamas maistas ir deguonis; trūkumas mažina pasitenkinimą ir sveikatą. Vaistai vartojami tik infekcijų metu.
3. Gali įvykti įvykiai (gyvūnų atakos, infekcijos, netikėti kritimai, incidentai ir pandemijos).
4. Amžius ir gimimai: suaugę žmonės sensta ir miršta nuo senatvės; vaikai tampa suaugusiais po 3 turų ir tada kuria šeimas. Gimdymai tęsiasi net ir turint pilną būstą.
5. Priežiūra: už kiekvieną pastatą mokama po 1 metalą kas du ratus, išskirstyta: pusė pastatų moka šį etapą, kita pusė – kitą etapą. Be metalo pastatas susidėvi ir tampa griuvėsiais 0 %.
6. Turas padidėja vienu.

**prognozė** ir **balansas** dešinėje rodo, kas nutiks prieš raundą. Užuominų eilutė po žemėlapiu paaiškina klaidas ir pasekmes.

## 6. Žaliavos ir rodikliai

**Žaidimo režimai (nemokamas žaidimas ir kelių žaidėjų režimas):** režimu nustatomi pradiniai ištekliai ir suvartojimas vienam asmeniui. Raundų skaičius taikomas tik kelių žaidėjų žaidimui; nemokamas žaidimas neturi ratų limito. Kampanijoje naudojamos fiksuotos vertės.

| Režimas | Raundai (keliems žaidėjams) | Pradiniai ištekliai | Vartojimas vienam asmeniui |
| --- | --- | --- | --- |
| Greitai | 8 | × 1,5 (270 O₂, 390 maisto, 360 vandens, 120 energijos, 90 metalo, 12 puslaidininkių) | × 1,0 |
| Standartinis | 16 | ×1,0 (180 O₂, 260 maisto, 240 vandens, 80 energijos, 60 metalo, 8 puslaidininkių) | ×0,6 |
| Sunku | 24 | ×0,8 (144 O₂, 208 maistas, 192 vanduo, 64 energija, 48 metalas, 6 puslaidininkiai) | ×0,6 |

Pradinis išteklių koeficientas taip pat taikomas vaistams, rūdai, siliciui ir ledui (standartas: 4/2/2/2). Suvartojimas vienam asmeniui taikomas maistui, vandeniui ir deguoniui ir yra apvalinamas; pastatų priežiūra ir buveinių vartojimas nesikeičia. Kampanija naudoja ×1.0.

- **O₂ (deguonis):** kiekvienas gyventojas per ratą įkvepia 1 O₂ (daugiau nei režimo koeficientas), o kiekvienai buveinei reikia papildomo 1 O₂. Jei atsarga nukrenta iki 0, gyventojas miršta.
- **Maistas:** suaugusieji valgo 2, vaikai 1 maistą per raundą (režimo koeficiento kartojimas). Trūkumas mažina pasitenkinimą ir sveikatą.
- **Vanduo:** suaugusiems reikia 2, vaikams 1 vandens per ratą (padauginus režimo koeficientą). Vanduo pasiekia tik pagrindo ir sujungtų buveinių gyventojus. Kiekvienai buveinei reikia 1 vandens, šiltnamiai ir klinikos taip pat vartoja vandenį. Jei vandens neužtenka, pirmiausia tiekiami žmonės, po to namai, tada šiltnamiai ir klinikos.
- **Energija:** bazė tiekia 20 energijos per ratą. Energijos trūkumo metu įrenginiai dirba puse energijos. Po kometos smūgio dulkės temdo dangų 3 raundus: tada saulės masyvai negamina energijos, o koloniją aprūpina tik vėjo turbinos ir buveinės (planetose be atmosferos tik bazė ir buveinės).
- **Medicina ir sveikata:** klinika gamina vaistus ir kelia sveikatą. Vaistas apsaugo nuo infekcijų.
- **Rūda, silicis, ledas:** išgaunamas kasyklose ir ledo ekstraktoriuje bei apdorojamas lydykloje, puslaidininkių gamykloje ir vandens gamykloje.
- **Metalas ir puslaidininkiai:** statybinė medžiaga beveik visiems pastatams ir remontui.
- **Nuotekos ir atliekos:** nuotekos patenka iš žmonių ir namų, atliekos iš žmonių ir veikiančių įrenginių. Per daug nuotekų padidina infekcijos riziką, per daug atliekų sumažina higieną.

## 7. Pastatai

Pastatai atrakinami žaidžiant: pradžioje nemokama tik Deguonies buveinė (plius jungčių plytelės). Pirmasis pastatas atrakina kitus pastatus; griuvėsiai lieka neužrakinti. Deguonies buveinė → Buveinė, Šiltnamis, Apsauginė tvora, Saulės baterijų masyvas, Vandens valymo įrenginys, Ledo ekstraktorius/Giluminio šulinio siurblys/Tvenkinio vandens siurblys; Saulės baterijų masyvas → Vėjo turbina; Buveinė → Rūdos kasykla; Rūdos kasykla → Silicio karjeras, Lydymo įmonė; Silicio karjeras + Lydymo įmonė → Puslaidininkių gamykla; Buveinė + Šiltnamis → Klinika ir laboratorija; Vandens valymo įrenginys + Buveinė → Nuotekų valymo įrenginys; Šiltnamis + Vandens valymo įrenginys → Perdirbimo stotis; Puslaidininkių gamykla + Klinika ir laboratorija → Tyrimų laboratorija.

Visiems pastatams reikia jungties prie pagrindo, išskyrus pačią bazę. Pastatai, esantys tiesiai prie pagrindo arba šalia prijungto pastato, prijungiami automatiškai. Tarpams klijuokite **jungiamąsias plyteles** (2 metalines). Jungiamojoje plytelėje yra kelias, maitinimo kabelis ir vandens vamzdis. Pastatai perduoda ryšį. Pastatai niekada nėra griaunami; 0 % būklės jie yra griuvėsiai ir gali būti suremontuoti.

Vertės taikomos vienam raundui. „Trūkumas“ reiškia energijos trūkumą (pusė galios).

| Pastatas | Kaina | Darbininkai | Efektas | Vartojimas | Reljefas |
| --- | --- | --- | --- | --- | --- |
| Buveinė | 6 metaliniai, 1 puslaidininkis | 0 | +15 energijos, +10 būsto, +2 pasitenkinimas | 1 O₂, 1 vandens | uola, regolitas |
| Deguonies buveinė | 6 metaliniai, 2 puslaidininkiai | 2 | +40 O₂ (trūkumas: +20) | 6 energijos | uola |
| Šiltnamis | 5 metaliniai, 1 puslaidininkis | 2 | +40 maisto, +3 O₂ (trūkumas: +20, +0) | 10 vandens, 6 energijos | regolitas, smėlis |
| Klinika ir laboratorija | 8 metaliniai, 2 puslaidininkiai | 2 | +2 vaistai, +3 sveikata (trūkumas: +0) | 4 vanduo, 4 energija | uola, regolitas |
| Saulės baterijų masyvas | 4 metaliniai, 2 puslaidininkiai | 1 | +25 energijos | – | smėlis, regolitas |
| Vėjo turbina | 5 metaliniai, 1 puslaidininkis | 1 | +20 energijos (tik su atmosfera) | – | uola, regolitas |
| Rūdos kasykla | 6 metalas | 2 | +8 rūda (trūkumas: +4) | 6 energijos | uola, regolitas su rūda |
| Silicio karjeras | 6 metalas | 2 | +3 silicio (trūkumas: +2) | 6 energijos | smėlis, regolitas su siliciu |
| Ledo ekstraktorius | 5 metalas | 2 | +4 ledo (trūkumas: +2) | 6 energijos | uola, regolitas su ledu |
| Lydymo įmonė | 6 metalas | 2 | iki 5 paleidimų: 4 rūdos → 6 metalo (trūkumas: 2 rūdos → 3 metalo) | 6 energijos | uola, regolitas |
| Puslaidininkių gamykla | 8 metalas | 2 | iki 5 paleidimų: 4 silicio → 1 puslaidininkis | 6 energijos | uola, regolitas |
| Vandens valymo įrenginys | 6 metaliniai, 1 puslaidininkis | 2 | iki 5 bėgimų: +20 vandens vienam bėgimui (trūksta: +10); ledas: 2 ledai vienam bėgimui; skystos planetos: 1 paleidimas vienam siurbliui | 6 energijos | uola, regolitas |
| Giluminio šulinio siurblys | 5 metalas | 2 | tiekia 1 kartą neapdoroto vandens vandens gamyklai | 6 energijos | uola, regolitas, smėlis (Erebus-9) |
| Tvenkinio vandens siurblys | 5 metalas | 2 | tiekia 1 kartą žalio vandens vandens gamyklai | 6 energijos | Tik tvenkinio plytelės (Gaia-7) |
| Nuotekų valymo įrenginys | 8 metaliniai, 1 puslaidininkis | 2 | išvalo 120 nuotekų → 80 vandens (trūksta: 60 → 40) | 6 energijos | uola |
| Perdirbimo stotis | 8 metaliniai, 1 puslaidininkis | 2 | išvalo 60 atliekų → 2 metalo (trūksta: 30 atliekų → 0 metalo) | 6 energijos | uola, regolitas |
| Ryšys | 2 metalas | 0 | kelias, kabelis ir vamzdis ant vienos plytelės | – | nei kraterio, nei tvenkinio |
| Apsauginė tvora | 4 metalas | 0 | uždaro koloniją tvoros plytelėmis, pastatais ir lauko pakraščiu | – | nemokama plytelė (be kraterio, be tvenkinio) arba pastatas (taip pat ir ant tvenkinio) |

Priežiūra: kiekvienas eksploatuojamas pastatas moka 1 metalą kas du ratus. Be metalo, susidėvėjimas didėja. Remontas kainuoja 1 metalą už pradėtą ​​20 % trūkstamos būklės, daugiausia 5 metalo.

### Tvoros taisyklės

- Tvoros plytelės jungiasi su kaimyninėmis tvoros plytelėmis ir pastatais.
- Leidžiama tvora ant pastato ir pastatas ant tvoros plytelių. Abu laikomi siena.
- Ten uždaryta tvora, kuri baigiasi lauko pakraščiu.
- Kolonija yra saugi, kai bazė ir visi pastatai yra uždaroje teritorijoje, o lauke dar yra laisvos žemės. Viena tvora ant kampo nieko neuždaro.
- Planetose be gyvūnų (Erebus-9, Nyx-4) tvora nereikalinga.

## 8. Gyventojai ir darbuotojai

- **Būstas:** bazėje yra 50 vietų, kiekviena buveinė +10. Ekrane rodomas užimtumas ir higiena. 80–100 % tiekiamų pajėgumų yra optimalūs ir teikia pasitenkinimą. Virš to yra perpildymas ir sumažėja pasitenkinimas, sveikata ir higiena.
- **Vanduo ir būstas:** nesusijusi buveinė nepriskiriama. Gyventojų vandens poreikis priklauso nuo tiekiamų žmonių.
- **Vaikai, amžius ir gimimai:** suaugusieji pasensta 1 m. kiekvieną raundą ir miršta nuo senatvės po 30 raundų (pradinė populiacija pasiskirsto tolygiai per šį laikotarpį). Gimdymai visada tęsiasi – net ir be nemokamo būsto; būstas jų neriboja. Prieš kiekvieną turą prognozė rodo, kiek gimdymų laukiama ir kiek suaugusiųjų miršta nuo senatvės. Vaikai tampa suaugusiais po 3 raundų. Gimdymai sustoja tik stygiaus metu, kai pasitenkinimas yra mažesnis nei 50, sveikata iki 40 metų arba pandemijos metu.
- **Perpildymas:** gimdymai be naujo būsto sukelia perpildymą. Tai kainuoja pasitenkinimą, sveikatą ir higieną; didelis gyventojų perteklius veda prie sveikatos žlugimo. Padeda naujos buveinės arba politika, mažinanti gimstamumą.
- **Subalansuotas mirtingumas:** tikslas – gimimų ir mirčių senatvės pusiausvyra. Šeima augina gimusius; Lyčių segregacija ir gimstamumo kontrolė juos mažina.
- **Darbininkai:** kiekviename pastate reikia darbuotojų (žr. lentelę). Jei suaugusiųjų neužtenka visiems darbams, visos patalpos veikia proporcingai silpniau (efektyvumas = suaugusiųjų ÷ darbai). Karantino politika sumažina visų patalpų našumą iki 45%. Pastato informacija rodo faktinį derlių ir procentą.
- **Atliekos ir higiena:** žmonės ir veikiantys įrenginiai gamina atliekas. Perdirbimo stotis ją išvalo. Virš 100 atliekų krenta higiena; su labai daug atliekų krenta ir sveikata.

## 9. Politika

Galite pasirinkti vieną politiką bet kuriuo metu. Jis taikomas iš karto kitam etapui.

| politika | Efektas |
| --- | --- |
| Subalansuota | Jokių privalumų ar trūkumų |
| Tiekimas | +2 maistas, +2 vanduo, +1 O₂ per ratą |
| Išplėtimas | +25 % rūdos, silicio, ledo, metalo ir puslaidininkių (suapvalinta) |
| Sauga | +2 sveikata, gyvūnų užpuolimai 2 lygiais silpnesni, infekcijoms reikia 1 vaistu mažiau (bent 1) |
| Šeima | +50 % gimimo progresas, +1 pasitenkinimas per raundą |
| Lyčių segregacija | – 50 % gimimo pažanga, – 2 pasitenkinimas per raundą (atitinkamai šeimai) |
| Gimimo kontrolė | – 75 % gimimo progresas, – 3 pasitenkinimas per raundą (politinė priemonė prieš gyventojų perteklių) |
| Karantinas | −55 % našumo (visi įrenginiai veikia 45 % našumu), − 4 pasitenkinimas per raundą; sulėtina pandemijas ir sutrumpina protrūkius |

## 10. Renginiai

Planetose su gyvūnais gyvūnai gali pulti. Uždara tvora juos išlaiko. Infekcijos kainuoja vaistus ir sveikatą; padeda klinikos ir higiena. Misijos turi fiksuotus įvykius tam tikrais etapais; prognozė rodo, kas gresia dabartiniame ture.

Koloniją bet kuriuo metu gali ištikti nedidelės istorijos: nelaimingas atsitikimas darbo vietoje, pavojingas žaidimas, žmogžudys, sprogus pastatas ar deguonies nuotėkis. Kai kurie iš jų žudo gyventojus. Saugos politika sumažina incidentų riziką, o sargybiniai sugauna žudiką. Pandemija prasideda be vakcinos ir trunka keletą raundų. Be izoliacijos jis žudo gyventojus kiekvieną kartą. Karantino politika sulėtina plitimą, sutrumpina protrūkį ir sumažina mirčių skaičių iki dalies, tačiau tada visos patalpos dirba tik 45 % našumu (–55 % našumas), o pasitenkinimas sumažėja 4 per raundą. Gimdymas pandemijos metu sustoja.

Kometos smūgis temdo dangų 3 raundams: saulės energijos masyvai negamina energijos, o tik vėjo turbinos ir buveinės tiekia energiją (planetose be atmosferos tiekia tik bazė ir buveinės). Žemės drebėjimas sugadina daug pastatų vienu metu; kai kurie tampa griuvėsiais ir turi būti suremontuoti. Saugos politika sumažina abiejų riziką.

Sėkmės įvykiai yra teigiamas incidentų atitikmuo. Viename raunde yra daugiausiai vienas laimė, ir jis niekada nepatenka į incidentą, gyvūnų užpuolimą, infekciją ar pandemiją. Krovininis laivas iš Žemės atveža maisto, vandens ir saldumynų – pasitenkinimas kyla. Derliaus palaiminimas atneša daugiau maisto. Meteorų lietus išskiria metalą ir puslaidininkius. Vestuvių bumas padidina pasitenkinimą ir gimdymo pažangą. Spontaniškas festivalis kelia pasitenkinimą ir kainuoja šiek tiek maisto. Medikų komanda iš Žemės atveža vaistus ir gerina sveikatą. Grėsmių skydelis rodo šansą savo įraše, vadinamame sėkme; pamokoje nėra sėkmės.

## 11. Kelių žaidėjų

1. Atidarykite paskelbtą svetainę <https://exo-manager.freebuff.site>. Ten jau yra kelių žaidėjų serveris. Vietoje paleiskite jį su `node server.js` ir atidarykite žaidimą naudodami serverio adresą (pvz., `http://localhost:3000`).
2. Pradžios ekrane skiltyje „Multiplayer“ įveskite savo vardą, pasirinkite planetą, žaidėjų skaičių (2–4) ir žaidimo režimą bei paspauskite „Sukurti kambarį“. Gaunate 5 simbolių kambario kodą.
3. Kiti žaidėjai prisijungia su kambario kodu.
4. Šeimininkas pradeda žaidimą.

Kelių žaidėjų žaidimo taisyklės:

- Visi žaidžia toje pačioje planetoje. Kiekvieną plytelę ir kiekvieną indėlį gali panaudoti tik vienas žaidėjas. Indėliai turi bendrą atsargą ir juos iškasa visi žaidėjai kartu.
- Kiekvienas žaidėjas turi savo bazę ir žaidimo būseną. Statote savo teritorijoje; serveris tikrina kiekvieną veiksmą.
- **Prekyba:** siūlykite žaliavas arba priimkite pasiūlymą. Galimi iki 5 atvirų pasiūlymų vienam žaidėjui. Sąžiningi mainai duoda +3 pasitenkinimo abiem pusėms; vienpusiai pasiūlymai atima iš siuntėjo 5 pasitenkinimo.
- **Raundai:** kai baigsite, paspauskite "Pasiruošę kitam turui". Turas prasideda, kai tik visi bus pasiruošę. Žaidėjas, kuris nesiunčia gyvybės ženklo ilgiau nei 15 sekundžių (pvz., dėl to, kad naršyklė uždaryta), laikomas pasiruošusiu ir neblokuoja raundo. Jei visi žaidėjai yra išvykę, raundas netęsiamas.
- Raundų skaičius gaunamas iš žaidimo režimo: Fast 8, Standard 16, Hard 24. Po paskutinio raundo kolonijos vertinamos kartu; nėra vieno nugalėtojo.
- Paskyros nereikia: kelių žaidėjų režimas įsimena jūsų vietą naršyklėje. Po perkrovimo (F5) jūs automatiškai grįžtate į tą patį kambarį ir savo vietą, kol žaidimas vyksta.
- **Seanso nuoroda:** fojė ir žaidimo metu „Kopijuoti seanso nuorodą“ nukopijuoja nuorodą, kurioje yra kambario kodas ir jūsų asmeninė prieiga. Atidarykite jį toje pačioje ar kitoje naršyklėje (pvz., kitame skirtuke ar įrenginyje), kad galėtumėte tęsti kaip tas pats grotuvas. Prieiga yra URL fragmente po `#` ir nėra siunčiama į serverį kaip adreso dalis; žaidimas jį siunčia tik `Authorization` antraštėje arba užklausos turinyje. Nesidalinkite nuoroda su kitais žaidėjais, nes jie užims jūsų vietą.

## 12. Žaidimų ir paskyrų išsaugojimas

- Žaidimas automatiškai išsaugomas naršyklėje po kiekvieno veiksmo.
- Su „Išsaugoti“ taip pat sukuriate savo išsaugojimą (iki 10).
- Paskyros yra susietos lokaliai su naršykle: vartotojo vardas ir 8 simbolių kodas (formatas `XXXX-XXXX`). Kodas laikomas slaptažodžiu ir rodomas tik vieną kartą.
- Kelių žaidėjų kambariai ir žaidimų būsenos saugomi serveryje (lokaliai aplanke `data/`, svetainėje D1 duomenų bazėje); naršyklė prisimena tik jūsų vietą ir seansą.

## 13. Pirmųjų žingsnių patarimai

1. Pirmiausia sukurkite buveinę, kad galėtumėte daugiau būsto ir pasitenkinimo.
2. Suteikite galią (saulės masyvą arba vėjo turbiną) ir vandens šaltinį su vandens įrenginiu.
3. Prieš baigiant atsargoms, pastatykite šiltnamį maistui ir deguonies buveinei.
4. Sujunkite pastatus grandine arba pastatykite juos tiesiai vienas šalia kito.
5. Laikykite metalą techninei priežiūrai ir remontui.
6. Planetose su gyvūnais pastatykite uždarą tvorą aplink bazę ir visus pastatus prieš ateinant pirmiesiems gyvūnų išpuoliams.
7. Prieš kiekvieną turą patikrinkite prognozę ir užuominų eilutę.
8. Turėkite atsargų pandemijai: karantinas lėtina ligą, bet kainuoja daug gamybos. Saugos politika sumažina incidentų riziką.
9. Planetose, turinčiose atmosferą, kaip galios rezervą statykite vėjo turbinas: kometos dulkių metu saulės masyvai neveikia 3 raundus. Laikykite metalą remontui po žemės drebėjimo.

## 14. Techninė struktūra (kūrėjams)

- `js/logic.js` yra taisyklės ir skaičiavimai, taip pat veikia mazge (serveriui ir bandymams).
- `js/render.js` piešia žemėlapį. Lėtos animacijos paleidžiamos naudojant laikmatį, o ne kiekvieną kadrą.
- `js/main.js` sujungia sąsają, įvestį, žaidimo būseną ir kelių žaidėjų režimą.
- `server.js` naudoja tik įtaisytuosius mazgus (`http`, `fs`, `path`, `crypto`, `zlib`) ir pateikia saugos antraštes, įskaitant turinio saugos politiką. Jis skirtas vietiniams žaidimams ir bandymams.
- `worker.js` pateikia tą patį žaidimą ir tą patį kelių žaidėjų API į „Freebuff Sites“ („Cloudflare Worker“). Patalpos yra saugomos D1 duomenų bazėje `DB`.
- Kelių žaidėjų galiniai taškai: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. Tiesioginių atnaujinimų pranešimai vykdomi per serverio išsiųstus įvykius (srautas), prieigos raktas patenka į `Authorization` antraštę.
- Vietinių kelių žaidėjų duomenų saugojimo vieta: `data/multiplayer.json` (keičiama naudojant `EXO_DATA_DIR`).
- `scripts/build.js` sujungia scenarijus iš `js/` į `js/app.bundle.js` be priklausomybių ir pašalina komentarus, įtraukas ir tuščias eilutes; eilutės, šablonų eilutės, reguliarūs posakiai ir eilučių lūžiai lieka nepakitę. Kalbų paketai `js/lang/` nėra sugrupuoti; jie įkeliami po vieną pradedant ir pasikeitus kalbai. Paleiskite `node scripts/build.js` po kiekvieno scenarijaus ar teksto pakeitimo.
- Žaidimo vadovas ir pradžios ekrano mygtukas „Skaityti žaidimo vadovą“ (tarp kalbos pasirinkimo ir žaidimo parinkčių) įkelia „Markdown“ failus iš `docs/` (svetainėje po `/docs/`); mažas atvaizdavimo įrenginys `js/main.js` paverčia juos saugiu HTML.
- Versijų kūrimas: `VERSION`, `CHANGELOG.md` ir Git žymos `vMAJOR.MINOR.PATCH` (žr. README).

## 15. Licencija

Exo-Manager – Autorių teisės © 2026 Digiseb. Nemokama programinė įranga pagal GNU bendrąją viešąją licenciją, 3 versija (`GPL-3.0-only`). Žr. [`LICENSE`](../LICENSE).
