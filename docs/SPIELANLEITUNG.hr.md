# Exo-Manager – Vodič za igru ​​i dokumentacija

[English](SPIELANLEITUNG.en.md) · [Deutsch](SPIELANLEITUNG.md) · [Français](SPIELANLEITUNG.fr.md) · [Español](SPIELANLEITUNG.es.md) · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · [Klingon](SPIELANLEITUNG.tlh.md) · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · [Suomi](SPIELANLEITUNG.fi.md) · [Polski](SPIELANLEITUNG.pl.md) · [Dansk](SPIELANLEITUNG.da.md) · [Nederlands](SPIELANLEITUNG.nl.md) · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · [Slovenščina](SPIELANLEITUNG.sl.md) · [Čeština](SPIELANLEITUNG.cs.md) · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · **Hrvatski**

Ovaj vodič opisuje kako igrati Exo-Manager, koja se pravila primjenjuju i kako je organizirano sučelje.

![Naslovna slika: Noćna kolonija na Kepleru-442 b](../images/titelbild.jpg)

## 1. Cilj igre

Vi vodite koloniju na stranoj planeti. Boreći se protiv gladi, nestašice vode, kisika, struje, bolesti i divljih životinja, vaše naselje raste iz kruga u krug.

- **Kampanja:** tri misije koje se otključavaju jedna za drugom.
  - **Slijetanje** (tutorial): ciljati 60 stanovnika, kratko upoznavanje s terenom, naslagama i vezama.
  - **Bijeg:** ciljajte 75 stanovnika, počnite s pripremljenim zgradama i ogradom.
  - **Izdržljivost:** cilj je 90 stanovnika, velika kolonija u teškim uvjetima.
- **Besplatna igra:** sandbox bez cilja misije. Od 100 stanovnika cilj se računa kao postignut, ali možete nastaviti graditi.
- **Multiplayer:** 2-4 igrača na zajedničkom planetu. Broj rundi dolazi iz načina igre (Brzi 8, Standardni 16, Teški 24) Zatim igrate zajedno i nema jednog pobjednika.

Misija se dobiva čim se dosegne ciljna populacija. Izgubljena je kada nijedan stanovnik više nije živ.

## 2. Početni zaslon

Početni zaslon se otvara s malim "Dobrodošli". Zatim odaberite jezik pomoću gumba za jezik (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). S arapskim i hebrejskim sučelje ide s desna na lijevo. Ako preglednik prijavi da nema podržanog jezika, engleski je odabran prema zadanim postavkama.

Zatim odaberite jednu od tri opcije:

- **Novi pojedinačni igrač:** otvara postavke za novu koloniju. Tamo postavljate svoje ime i ime kolonije, birate planet i način igre za besplatno igranje i započinjete kampanju ili besplatno igranje. Bez računa prvo se pojavljuje prijava ili izrada računa.
- **Nastavi za jednog igrača:** otvara vaše spremljene igre s automatskim spremanjem i do 10 vlastitih mjesta za spremanje po računu. Igra se automatski sprema nakon gotovo svake akcije. Sa "Spremi" kreirate svoj vlastiti utor. Bez računa, prijava se pojavljuje prva.
- **Način za više igrača:** otvara stranicu za više igrača. Tamo kreirate sobu ili se pridružite šifrom sobe. Domaćin odabire način igre prilikom kreiranja sobe. Na objavljenoj web stranici igra za više igrača radi bez vlastitog poslužitelja; lokalno trebate `node server.js`.

Više informacija:

- **Računi:** kreirajte račun ili se prijavite s korisničkim imenom i kodom. Kod se prikazuje jednom i funkcionira kao lozinka. Čuvajte ga na sigurnom. Računi i spremanja postoje samo u pregledniku (localStorage). Ako izbrišete podatke preglednika, oni su nestali. Multiplayer ne treba račun.
- **Kampanja:** popis misija s napretkom. Misija se otključava tek nakon što je prethodna osvojena.
- **Način igre:** u besplatnoj igri i igri za više igrača birate Brzi, Standardni ili Teški. Mod postavlja početne resurse i potrošnju, au multiplayeru i broj rundi; kampanja ima fiksne vrijednosti.
- **Vodič na početnoj stranici:** gumb "Pročitajte vodič kroz igru" između izbora jezika i tri opcije igranja otvara vodič na odabranom jeziku bez pokretanja igre.
- **Vodič u igri:** gumb "Vodič" na vrhu zaglavlja otvara vodič kroz igru ​​na odabranom jeziku bez napuštanja igre. Zatvorite ga pomoću "Zatvori", `Esc` ili klikom pored njega.
- **Jezik:** početni zaslon prikazuje 44 jezična gumba; s arapskim i hebrejskim sučelje ide s desna na lijevo. U igrici mijenjate jezik u gornjem desnom kutu. "Natrag" vraća se iz bilo kojeg podprozora na početni zaslon.

## 3. Planeti

Svaki planet ima svoj teren, svoja nalazišta i svoj izvor vode.

| Planeta | Atmosfera | Voda | Životinje | Posebne karakteristike |
| --- | --- | --- | --- | --- |
| Kepler-442 b | tanka, s kisikom | led | Da | vjetroturbine rade, potrebna ograda, uravnoteženi nanosi |
| Gaia-7 | prozračan | ribnjaci | Da | pumpe za ribnjak na pločicama za ribnjak, malo bogatije naslage, manje kratera |
| Erebus-9 | gust, bez kisika | duboki bunari | Ne | pumpe za duboke bušotine, mnogo kratera, bogata nalazišta rude, nije potrebna ograda |
| Nyx-4 | nikakav | led | Ne | vjetroturbine zaključane, snaga dolazi samo iz baze i solarnih polja, bogate naslage silicija, nije potrebna ograda |

Tipovi terena: **stijena**, **regolit**, **pijesak**, **krater** i, na Gaia-7, **jezerce**. Krateri su uvijek zaključani. Ležišta su **ruda**, **silicij** i **led** (samo na ledenim planetima). Svaki depozit se može nadograđivati ​​samo jednom; broj naslaga na karti je ograničen.

## 4. Kako kontrolirati igru

- **Miš ili prst:** na traci za izradu odaberite kategoriju, zatim kliknite karticu za izradu, zatim kliknite pločicu na karti. Klikom na postojeću zgradu otvaraju se informacije o zgradi.
- **Odustani:** `Esc` ili još jedan klik na istu karticu izrade.
- **Tipke prečaca:** `1` do `6` odaberite kartice izrade otvorene kategorije. `N` počinje sljedeći krug.
- **Karta pomoću tipkovnice:** pritisnite `Tab` za fokusiranje karte, koristite tipke sa strelicama za pomicanje pokazivača i `Enter` ili `Space` za nadogradnju ili odabir pločice. Pritisnite `M` ili upotrijebite gumb "Idi na kartu" za povratak na kartu s bilo kojeg mjesta.
- **Čitač zaslona i fokus:** `Tab` dopire do svih gumba, polja i karte; prvi fokus je "Skip to main content". Vidljivi obrisi fokusa pokazuju trenutni položaj. Trake napretka, statusne poruke i polje ispod pokazivača karte označeni su za čitače zaslona. Kada karta dobije fokus i pri svakom pomicanju kursora, pločica se čita kroz zasebnu najavu. Kategorije planeta i zgrada mogu se mijenjati tipkama sa strelicama.
- **Mobilni uređaj:** na uskim zaslonima traka za izradu nalazi se neposredno ispod karte; balans i bočna traka slijede u nastavku. Tekst i gumbi su veći radi bolje čitljivosti i upravljanja dodirom. U tutorialu (misija slijetanja), pomoćnik tutoriala sjedi na uskim zaslonima izravno ispod karte, između karte i trake za izradu; na velikim zaslonima ostaje u bočnoj traci.
- Tipkovni prečaci rade samo tijekom pokrenute igre, a ne dok upisujete polje za unos.
- **Zumiranje i pomicanje karte:** Karta ima 22 × 18 pločica; na 100 % vidite 16 × 12 pločica i morate se kretati po karti. Koristite kotačić miša, pokret s dva prsta ili tipke `+` i `−` za povećavanje i smanjivanje karte (do 300 %). Povucite kartu lijevom, desnom ili srednjom tipkom miša (ili jednim prstom) za pomicanje prikaza, također na 100 %. Prozirni gumbi sa strelicama na vrhu, dnu, lijevom i desnom rubu pomiču kartu za po jednu pločicu. Gumbi u donjem desnom kutu karte prikazuju razinu zumiranja i vraćaju je na 100 % jednim klikom (tipka `0`).

## 5. Kako krug radi

Runda se pokreće fiksnim redoslijedom čim pritisnete "Sljedeća runda" ili upišete `N`:

1. Zgrade proizvode i troše sirovine, energiju i vodu.
2. Troše se hrana i kisik; nedostatak smanjuje zadovoljstvo i zdravlje. Lijek se uzima samo za vrijeme infekcija.
3. Događaji se mogu dogoditi (napadi životinja, infekcije, neočekivani prihodi, incidenti i pandemije).
4. Starost i rađanja: odrasli stare i umiru od starosti; djeca postaju odrasli nakon 3 kruga i tada osnivaju obitelji. Rođenja se nastavljaju čak i uz puno stanovanje.
5. Održavanje: svaka zgrada plaća 1 metal svaka dva kruga, raspoređeno: polovica zgrada plaća ovaj krug, druga polovica sljedeći krug. Bez metala, zgrada se troši i postaje ruševina na 0 %.
6. Runda se povećava za jedan.

**Prognoza** i **bilans** na desnoj strani pokazuju što će se dogoditi prije kola. Redak sa savjetom ispod karte objašnjava pogreške i posljedice.

## 6. Sirovine i indikatori

**Načini igre (besplatna igra i više igrača):** način skalira početne resurse i potrošnju po osobi. Broj rundi primjenjuje se samo u igri za više igrača; besplatna igra nema ograničenje kruga. Kampanja koristi fiksne vrijednosti.

| Način rada | Runde (za više igrača) | Početni resursi | Potrošnja po osobi |
| --- | --- | --- | --- |
| Brzo | 8 | ×1,5 (270 O₂, 390 hrana, 360 voda, 120 energija, 90 metal, 12 poluvodiča) | ×1,0 |
| Standard | 16 | ×1,0 (180 O₂, 260 hrana, 240 voda, 80 energija, 60 metal, 8 poluvodiča) | ×0,6 |
| teško | 24 | ×0,8 (144 O₂, 208 hrana, 192 voda, 64 energija, 48 metal, 6 poluvodiča) | ×0,6 |

Faktor početnih resursa također se odnosi na lijekove, rudu, silicij i led (Standard: 4 / 2 / 2 / 2). Potrošnja po osobi odnosi se na hranu, vodu i kisik i zaokružuje se; održavanje zgrada i potrošnja staništa ostaju nepromijenjeni. Kampanja koristi ×1.0.

- **O₂ (kisik):** svaki stanovnik udiše 1 O₂ po krugu (pomnoženo s faktorom načina), a svako stanište treba dodatnih 1 O₂. Ako dionica padne na 0, stanovnik umire.
- **Hrana:** odrasli jedu 2, djeca 1 hranu po rundi (pomnoženo s faktorom načina rada). Manjak smanjuje zadovoljstvo i zdravlje.
- **Voda:** odrasli trebaju 2, djeca 1 vodu po rundi (pomnoženo s faktorom načina). Voda dopire samo do stanovnika u bazi iu povezanim staništima. Svako stanište treba 1 vodu, a vodu troše i staklenici i klinike. Ako vode nema dovoljno, prvo se opskrbljuju ljudi, zatim domovi, pa staklenici i klinike.
- **Energija:** baza daje 20 energije po krugu. Za vrijeme nedostatka energije objekti rade s pola snage. Nakon udara kometa, prašina zatamni nebo u 3 runde: solarni nizovi tada ne proizvode energiju, a samo vjetroturbine i staništa opskrbljuju koloniju (na planetima bez atmosfere samo baza i staništa).
- **Medicina i zdravlje:** poliklinika proizvodi lijekove i podiže zdravlje. Lijek štiti od infekcija.
- **Ruda, silicij, led:** izvađen u rudnicima i u aparatu za vađenje leda i prerađen u talionici, postrojenju poluvodiča i postrojenju za vodu.
- **Metal i poluvodiči:** građevinski materijal za gotovo sve zgrade i popravke.
- **Otpadne vode i otpad:** otpadne vode dolaze od ljudi i domova, otpad od ljudi i pogona. Previše otpadnih voda povećava rizik od infekcije, previše otpada smanjuje higijenu.

## 7. Građevine

Zgrade se otključavaju igranjem: na početku je besplatno samo Stanište kisika (plus pločice za povezivanje). Prva izgradnja otključava sljedeće zgrade; ruševine ostaju otključane. Stanište kisika → Stanište, Staklenik, Zaštitna ograda, Niz solarnih ploča, Postrojenje za pročišćavanje vode, Ekstraktor leda/Pumpa za duboki bunar/Pumpa za vodu za ribnjak; Niz solarnih ploča → Vjetroturbina; Stanište → Rudnik rude; Rudnik rude → Kamenolom silicija, Talionica; Kamenolom silicija + Talionica → Tvornica poluvodiča; Stanište + Staklenik → Klinika i laboratorij; Postrojenje za pročišćavanje vode + Stanište → Postrojenje za pročišćavanje otpadnih voda; Staklenik + Postrojenje za pročišćavanje vode → Reciklažna stanica; Tvornica poluvodiča + Klinika i laboratorij → Istraživački laboratorij.

Sve zgrade trebaju vezu s bazom, osim same baze. Zgrade neposredno uz bazu ili uz povezanu zgradu povezuju se automatski. Za praznine postavite **spojne pločice** (2 metalne). Spojna pločica nosi put, kabel za napajanje i cijev za vodu zajedno. Zgrade prenose vezu dalje. Zgrade se nikad ne ruše; u 0 % stanju su ruševine i mogu se popraviti.

Vrijednosti se primjenjuju po krugu. "Nedostatak" znači nedostatak energije (pola snage).

| zgrada | trošak | Radnici | Učinak | Potrošnja | Teren |
| --- | --- | --- | --- | --- | --- |
| Stanište | 6 metala, 1 poluvodič | 0 | +15 energija, +10 stanovanje, +2 zadovoljstvo | 1 O₂, 1 voda | stijena, regolit |
| Stanište kisika | 6 metala, 2 poluvodiča | 2 | +40 O₂ (manjak: +20) | 6 energija | stijena |
| Staklenik | 5 metala, 1 poluvodič | 2 | +40 hrana, +3 O₂ (nedostatak: +20, +0) | 10 voda, 6 energija | regolit, pijesak |
| Klinika i laboratorij | 8 metala, 2 poluvodiča | 2 | +2 lijek, +3 zdravlje (manjak: +0) | 4 voda, 4 energija | stijena, regolit |
| Niz solarnih ploča | 4 metala, 2 poluvodiča | 1 | +25 energije | – | pijesak, regolit |
| Vjetroturbina | 5 metala, 1 poluvodič | 1 | +20 energije (samo s atmosferom) | – | stijena, regolit |
| Rudnik rude | 6 metala | 2 | +8 ore (manjak: +4) | 6 energija | stijena, regolit s rudom |
| Kamenolom silicija | 6 metala | 2 | +3 silicij (manjak: +2) | 6 energija | pijesak, regolit sa silicijumom |
| Ekstraktor leda | 5 metala | 2 | +4 led (manjak: +2) | 6 energija | stijena, regolit s ledom |
| Talionica | 6 metala | 2 | do 5 pokreta: 4 rude → 6 metala (manjak: 2 rude → 3 metala) | 6 energija | stijena, regolit |
| Tvornica poluvodiča | 8 metalni | 2 | do 5 izvođenja: 4 silicija → 1 poluvodič | 6 energija | stijena, regolit |
| Postrojenje za pročišćavanje vode | 6 metala, 1 poluvodič | 2 | do 5 vožnji: +20 vode po vožnji (manjak: +10); led: 2 leda po vožnji; tekući planeti: 1 rad po pumpi | 6 energija | stijena, regolit |
| Pumpa za duboki bunar | 5 metala | 2 | opskrbljuje 1 ciklus sirove vode za postrojenje za vodu | 6 energija | stijena, regolit, pijesak (Erebus-9) |
| Pumpa za vodu za ribnjak | 5 metala | 2 | opskrbljuje 1 ciklus sirove vode za postrojenje za vodu | 6 energija | samo pločica za ribnjak (Gaia-7) |
| Postrojenje za pročišćavanje otpadnih voda | 8 metala, 1 poluvodič | 2 | čisti 120 otpadnih voda → 80 voda (manjak: 60 → 40) | 6 energija | stijena |
| Reciklažna stanica | 8 metala, 1 poluvodič | 2 | čisti 60 otpada → 2 metala (manjak: 30 otpada → 0 metala) | 6 energija | stijena, regolit |
| Priključak | 2 metala | 0 | put, kabel i cijev na jednoj pločici | – | nema kratera, nema jezera |
| Zaštitna ograda | 4 metala | 0 | zatvara koloniju ogradnim pločama, zgradama i rubom polja | – | besplatna pločica (bez kratera, bez jezerca) ili zgrada (također na jezercu) |

Održavanje: svaka operativna zgrada plaća 1 metal svake dvije runde. Bez metala, trošenje se povećava. Popravak košta 1 metal po započetom 20 % nedostajućeg stanja, najviše 5 metala.

### Pravila ograde

- Ogradne ploče povezuju se sa susjednim pločicama ograde i zgradama.
- Dopuštena je ograda na zgradi i zgrada na pločici ograde. Oboje se računa kao zid.
- Tu je zatvorena ograda koja završava na rubu terena.
- Kolonija je sigurna kada baza i sve zgrade leže u zatvorenom prostoru, a vani još uvijek ima slobodnog zemljišta. Jedna jedina ograda na uglu ne zatvara ništa.
- Na planetima bez životinja (Erebus-9, Nyx-4) ograda nije potrebna.

## 8. Stanovništvo i radnici

- **Smještaj:** baza nudi 50 mjesta, svako stanište +10. Zaslon prikazuje popunjenost i higijenu. 80–100 % isporučenog kapaciteta smatra se optimalnim i daje zadovoljstvo. Iznad toga je prenapučenost i smanjuje zadovoljstvo, zdravlje i higijenu.
- **Voda i smještaj:** nepovezano stanište ne računa se kao isporučeno. Potrebe stanovništva za vodom ovise o snabdjevenosti stanovništva.
- **Djeca, dob i rođenje:** odrasli stare za 1 svaki krug i umiru od starosti nakon 30 krugova (početna populacija ravnomjerno je raspoređena u ovom rasponu). Rađanja se uvijek nastavljaju – čak i bez besplatnog stanovanja; stanovanje ih ne ograničava. Prije svakog kruga prognoza pokazuje koliko se rođenja može očekivati ​​i koliko odraslih umire od starosti. Djeca postaju odrasli nakon 3 runde. Rađanja pauziraju samo tijekom nestašica, sa zadovoljstvom ispod 50, zdravljem ispod 40 ili tijekom pandemije.
- **Prenapučenost:** rođenja bez novog stambenog prostora uzrokuju prenapučenost. To košta zadovoljstvo, zdravlje i higijena; ekstremna prenaseljenost dovodi do zdravstvenog kolapsa. Nova staništa ili politika koja smanjuje rađanje pomažu.
- **Uravnotežena smrtnost:** cilj je ravnoteža rođenih i umrlih u starijoj dobi. Obitelj podiže rođenje; Rodna segregacija i kontrola rađanja smanjuju ih.
- **Radnici:** svaka zgrada treba radnike (vidi tablicu). Ako odraslih nema dovoljno za sve poslove, svi objekti rade razmjerno slabije (učinkovitost = odrasli ÷ poslovi). Politika karantene smanjuje učinak svih objekata na 45 %. Podaci o zgradi pokazuju stvarni prinos i postotak.
- **Otpad i higijena:** ljudi i pogoni proizvode otpad. Reciklažna stanica ga čisti. Iznad 100 otpada, higijena pada; s jako puno otpada, pada i zdravlje.

## 9. Politika

U svakom trenutku birate jednu policu. Primjenjuje se odmah za sljedeći krug.

| Politika | Učinak |
| --- | --- |
| Uravnoteženo | Bez prednosti ili nedostataka |
| Opskrba | +2 hrane, +2 vode, +1 O₂ po rundi |
| Proširenje | +25 % rude, silicija, leda, metala i poluvodiča (zaokruženo) |
| Sigurnost | +2 zdravlje, napadi životinja 2 razine slabiji, infekcije trebaju 1 lijek manje (barem 1) |
| Obitelj | +50% napretka poroda, +1 zadovoljstvo po rundi |
| Rodna segregacija | −50 % napretka poroda, −2 zadovoljstva po rundi (kontrast obitelji) |
| Kontrola rađanja | −75 % napredak rađanja, −3 zadovoljstva po krugu (politički alat protiv prenapučenosti) |
| Karantena | −55 % učinka (svi objekti rade s 45 % učinka), −4 zadovoljstva po krugu; usporava pandemije i skraćuje izbijanja |

## 10. Događaji

Na planetima sa životinjama, životinje mogu napadati. Zatvorena ograda ih drži vani. Infekcije koštaju lijekove i zdravlje; klinike i higijenska pomoć. Misije imaju fiksne događaje u određenim rundama; prognoza pokazuje što prijeti u trenutnoj rundi.

Male priče mogu pogoditi koloniju bilo kada: nesreća na radnom mjestu, opasna igra, ubojica, zgrada koja eksplodira ili curenje kisika. Neki od njih ubijaju stanovnike. Politika sigurnosti smanjuje rizik od incidenata, a čuvari hvataju ubojicu. Pandemija izbija bez cjepiva i traje nekoliko krugova. Bez izolacije ubija stanovnike svake runde. Politika karantene usporava širenje, skraćuje izbijanje i smanjuje smrtnost na djelić – ali svi objekti tada rade sa samo 45 % učinka (–55 % produktivnosti) i zadovoljstvo pada za 4 po krugu. Zaustavljanje rađanja tijekom pandemije.

Udar kometa zatamni nebo u 3 runde: solarni nizovi ne proizvode energiju i samo vjetroturbine i staništa još uvijek opskrbljuju energijom (na planetima bez atmosfere samo baza i staništa). Potres oštećuje mnoge zgrade odjednom; neki postaju ruševine i moraju se popraviti. Politika sigurnosti smanjuje rizik za oboje.

Događaji dobre sreće pozitivni su pandan incidentima. Postoji najviše jedna sreća po rundi, a nikad u istoj rundi kao incident, napad životinje, infekcija ili pandemija. Teretnjak sa Zemlje donosi hranu, vodu i slatkiše – zadovoljstvo raste. Blagoslov žetve donosi više hrane. Kiša meteora stvara metale i poluvodiče. Procvat vjenčanja podiže zadovoljstvo i napredak rađanja. Spontani festival podiže zadovoljstvo i košta hranu. Medicinski tim sa Zemlje donosi lijekove i poboljšava zdravlje. Ploča prijetnji pokazuje priliku u vlastitom unosu koji se zove dobra sreća; u tutorialu nema sreće.

## 11. Više igrača

1. Otvorite objavljenu web stranicu <https://exo-manager.freebuff.site>. Poslužitelj za više igrača već je tamo uključen. Lokalno je pokrenite s `node server.js` i otvorite igru ​​putem adrese poslužitelja (npr. `http://localhost:3000`).
2. Na početnom ekranu pod "Multiplayer" unesite svoje ime, odaberite planet, broj igrača (2–4) i način igre te pritisnite "Create room". Dobivate šifru sobe od 5 znakova.
3. Ostali igrači pridružuju se šifrom sobe.
4. Domaćin započinje igru.

Pravila u igri za više igrača:

- Svi igraju na istoj planeti. Svaku pločicu i svaki depozit može koristiti samo jedan igrač. Depoziti imaju zajedničku zalihu i rudare ih svi igrači zajedno.
- Svaki igrač ima svoju bazu i stanje igre. Vi gradite u svom području; poslužitelj provjerava svaku radnju.
- **Trgovina:** ponudite sirovine ili prihvatite ponudu. Moguće je do 5 otvorenih ponuda po igraču. Poštene razmjene daju +3 zadovoljstva objema stranama; jednostrane ponude stoje pošiljatelja 5 zadovoljstva.
- **Runde:** kada ste gotovi, pritisnite "Spreman za sljedeću rundu". Runda počinje čim su svi spremni. Igrač koji ne daje znakove života dulje od 15 sekundi (npr. jer je preglednik zatvoren) računa se kao spreman i ne blokira rundu. Ako su svi igrači odsutni, runda se ne nastavlja.
- Broj rundi dolazi iz načina igre: Fast 8, Standard 16, Hard 24. Nakon posljednjeg kruga kolonije se ocjenjuju zajedno; nema jednog pobjednika.
- Račun nije potreban: igra za više igrača pamti vaše mjesto u pregledniku. Nakon ponovnog učitavanja (F5) automatski se vraćate u istu sobu i na svoje mjesto sve dok igra traje.
- **Veza za sesiju:** u predvorju i tijekom igre, "Kopiraj vezu za sesiju" kopira vezu koja sadrži šifru sobe i vaš osobni pristup. Otvorite ga u istom ili drugom pregledniku (npr. drugoj kartici ili uređaju) da nastavite kao isti igrač. Pristup se nalazi u fragmentu URL-a nakon `#` i ne šalje se poslužitelju kao dio adrese; igra ga šalje samo u zaglavlju `Authorization` ili tijelu zahtjeva. Nemojte dijeliti vezu s drugim igračima ili će oni preuzeti vaše mjesto.

## 12. Spremanje igara i računa

- Igra se automatski sprema u preglednik nakon svake akcije.
- Sa "Spremi" također kreirate vlastito spremanje (do 10).
- Računi su vezani lokalno za preglednik: korisničko ime i kod od 8 znakova (format `XXXX-XXXX`). Kod se tretira kao lozinka i prikazuje se samo jednom.
- Sobe za više igrača i stanja igre pohranjuju se na poslužitelju (lokalno u mapi `data/`, na web stranici u D1 bazi podataka); preglednik pamti samo vaše mjesto i sesiju.

## 13. Savjeti za prve korake

1. Prvo izgradite stanište za više stanovanja i zadovoljstva.
2. Osigurajte struju (solarna baterija ili vjetroturbina) i izvor vode s hidroelektranom.
3. Izgradite staklenik za hranu i stanište kisika prije nego što zalihe nestanu.
4. Povežite zgrade u lanac ili ih postavite neposredno jednu do druge.
5. Držite metal za održavanje i popravke.
6. Na planetima sa životinjama izgradite zatvorenu ogradu oko baze i svih zgrada prije nego što dođu prvi napadi životinja.
7. Prije svake runde provjerite prognozu i redak s nagovještajima.
8. Čuvajte rezerve za pandemiju: karantena usporava bolest, ali košta puno proizvodnje. Politika sigurnosti smanjuje rizik od incidenata.
9. Na planetima s atmosferom izgradite vjetroturbine kao rezervu energije: tijekom kometne prašine solarni nizovi miruju 3 kruga. Čuvajte metal za popravke nakon potresa.

## 14. Tehnička struktura (za programere)

- `js/logic.js` sadrži pravila i izračune i također se izvodi u čvoru (za poslužitelj i testove).
- `js/render.js` crta kartu. Spore animacije pokreću se putem mjerača vremena umjesto svakog okvira.
- `js/main.js` povezuje sučelje, unos, stanje igre i više igrača.
- `server.js` koristi samo ugrađene čvorove (`http`, `fs`, `path`, `crypto`, `zlib`) i isporučuje sigurnosna zaglavlja uključujući Sigurnosna pravila sadržaja. Namijenjen je za lokalnu igru ​​i testove.
- `worker.js` donosi istu igru ​​i isti API za više igrača na Freebuff stranice (Cloudflare Worker). Sobe su tamo pohranjene u D1 bazi podataka `DB`.
- Krajnje točke za više igrača: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. Poruke za ažuriranja uživo pokreću se putem događaja poslanih s poslužitelja (stream), token ide u zaglavlje `Authorization`.
- Mjesto pohrane lokalnih podataka za više igrača: `data/multiplayer.json` (promjenjivo putem `EXO_DATA_DIR`).
- `scripts/build.js` grupira skripte iz `js/` u `js/app.bundle.js` bez ovisnosti i uklanja komentare, uvlake i prazne retke; nizovi, nizovi predložaka, regularni izrazi i prijelomi redaka ostaju nepromijenjeni. Jezični paketi u `js/lang/` nisu u paketu; učitavaju se jedan po jedan na početku i kada se jezik promijeni. Pokrenite `node scripts/build.js` nakon svake promjene skripti ili teksta.
- Vodič unutar igre i gumb na početnom zaslonu "Pročitajte vodič za igru" (između izbora jezika i opcija igranja) učitavaju Markdown datoteke s `docs/` (na web stranici pod `/docs/`); mali renderer u `js/main.js` pretvara ih u siguran HTML.
- Verzija: `VERSION`, `CHANGELOG.md` i Git oznake `vMAJOR.MINOR.PATCH` (pogledajte README).

## 15. Licenca

Exo-Manager – Autorska prava © 2026 Digiseb. Besplatni softver pod GNU Općom javnom licencom, verzija 3 (`GPL-3.0-only`). Vidi [`LICENSE`](../LICENSE).
