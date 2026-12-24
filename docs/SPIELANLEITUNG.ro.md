# Exo-Manager – Ghid de joc și documentație

[English](SPIELANLEITUNG.en.md) · [Deutsch](SPIELANLEITUNG.md) · [Français](SPIELANLEITUNG.fr.md) · [Español](SPIELANLEITUNG.es.md) · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · [Klingon](SPIELANLEITUNG.tlh.md) · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · [Suomi](SPIELANLEITUNG.fi.md) · [Polski](SPIELANLEITUNG.pl.md) · [Dansk](SPIELANLEITUNG.da.md) · [Nederlands](SPIELANLEITUNG.nl.md) · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · [Slovenščina](SPIELANLEITUNG.sl.md) · [Čeština](SPIELANLEITUNG.cs.md) · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · **Română** · [Hrvatski](SPIELANLEITUNG.hr.md)

Acest ghid descrie cum să joci Exo-Manager, ce reguli se aplică și cum este organizată interfața.

![Imagine de titlu: O colonie de noapte pe Kepler-442 b](../images/titelbild.jpg)

## 1. Obiectivul jocului

Conduci o colonie pe o planetă extraterestră. Combaterea foametei, a lipsei de apă, a lipsei de oxigen, a lipsei de energie, a bolilor și a animalelor sălbatice, așezarea dvs. crește din rundă în rundă.

- **Campanie:** trei misiuni care se deblochează una după alta.
  - **Aterizare** (tutorial): vizați 60 de locuitori, o scurtă introducere în teren, depozite și conexiuni.
  - **Breakout:** vizați 75 de locuitori, începeți cu clădiri pregătite și un gard.
  - **Endurance:** vizați 90 de locuitori, o colonie mare în condiții grele.
- **Joc gratuit:** cutie cu nisip fără o țintă de misiune. De la 100 de locuitori, ținta contează ca fiind atinsă, dar poți continua să construiești.
- **Multiplayer:** 2-4 jucători pe o planetă comună. Numărul de runde provine din modul de joc (Fast 8, Standard 16, Hard 24) Apoi jucați împreună și nu există un singur câștigător.

O misiune este câștigată imediat ce populația țintă este atinsă. Se pierde atunci când nici un locuitor nu mai este în viață.

## 2. Ecranul de pornire

Ecranul de pornire se deschide cu un mic „Bun venit”. Apoi alegeți limba cu butoanele de limbă (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). Cu arabă și ebraică, interfața rulează de la dreapta la stânga. Dacă browserul nu raportează nicio limbă acceptată, engleza este selectată implicit.

Apoi alegeți una dintre cele trei opțiuni:

- **Un singur jucător nou:** deschide configurația pentru o nouă colonie. Acolo vă setați numele și numele coloniei, alegeți o planetă și un mod de joc pentru joc gratuit și începeți campania sau jocul gratuit. Fără cont, autentificarea sau crearea contului apare mai întâi.
- **Continuați cu un singur jucător:** vă deschide jocurile salvate cu salvarea automată și până la 10 sloturi de salvare proprii per cont. Jocul se salvează automat după aproape fiecare acțiune. Cu „Salvați” vă creați propriul slot. Fără cont, conectarea apare mai întâi.
- **Modul multiplayer:** deschide pagina multiplayer. Acolo creați o cameră sau vă alăturați cu un cod de cameră. Gazda alege modul de joc la crearea camerei. Pe site-ul web publicat, multiplayer rulează fără propriul server; la nivel local aveți nevoie de `node server.js`.

Mai multe informații:

- **Conturi:** creați un cont sau conectați-vă cu numele de utilizator și codul. Codul este afișat o dată și funcționează ca o parolă. Păstrați-o în siguranță. Conturile și salvările există doar în browser (localStorage). Dacă ștergeți datele browserului, acestea dispar. Multiplayer nu are nevoie de cont.
- **Campanie:** listă de misiuni cu progres. O misiune se deblochează numai după ce cea anterioară este câștigată.
- **Modul de joc:** în joc gratuit și multiplayer, alegeți Rapid, Standard sau Hard. Modul stabilește resursele de pornire și consumul, iar în multiplayer, de asemenea, numărul de runde; campania are valori fixe.
- **Ghid pe pagina de start:** butonul „Citiți ghidul jocului” dintre alegerea limbii și cele trei opțiuni de joc deschide ghidul în limba selectată fără a începe un joc.
- **Ghid în joc:** butonul „Ghid” din partea de sus a antetului deschide ghidul de joc în limba selectată fără a părăsi jocul. Închideți-l cu „Închidere”, `Esc` sau un clic lângă el.
- **Limbă:** ecranul de pornire arată 44 de butoane de limbă; cu arabă și ebraică interfața merge de la dreapta la stânga. În joc schimbi limba în dreapta sus. „Înapoi” revine din orice fereastră secundară la ecranul de pornire.

## 3. Planetele

Fiecare planetă are propriul teren, propriile sale zăcăminte și propria sa sursă de apă.

| Planetă | Atmosferă | Apă | Animale | Caracteristici speciale |
| --- | --- | --- | --- | --- |
| Kepler-442 b | subțire, cu oxigen | gheaţă | Da | turbine eoliene functioneaza, necesar gard, depozite echilibrate |
| Gaia-7 | respirabil | iazuri | Da | pompe de iaz pe gresie de iaz, depozite ceva mai bogate, mai putine cratere |
| Erebus-9 | dens, fără oxigen | fântâni adânci | nu | pompe de puțuri adânci, multe cratere, zăcăminte bogate de minereu, nu este nevoie de gard |
| Nyx-4 | nici unul | gheaţă | nu | Turbinele eoliene blocate, puterea vine doar de la bază și rețele solare, depozite bogate de siliciu, nu este nevoie de gard |

Tipuri de teren: **rocă**, **regolit**, **nisip**, **crater** și, pe Gaia-7, **iaz**. Craterele sunt întotdeauna blocate. Depozitele sunt **minereu**, **siliciu** și **gheață** (numai pe planetele de gheață). Fiecare depozit poate fi construit o singură dată; numărul depozitelor de pe hartă este limitat.

## 4. Cum să controlezi jocul

- **Mouse-ul sau degetul:** în bara de compilare, alegeți o categorie, apoi faceți clic pe un card de construcție, apoi faceți clic pe o placă de pe hartă. Făcând clic pe o clădire existentă, se deschide informațiile despre clădire.
- **Anulează:** `Esc` sau alt clic pe aceeași carte de construcție.
- **Taste rapide:** de la `1` la `6` selectează cardurile de construcție din categoria deschisă. `N` începe runda următoare.
- **Hartă după tastatură:** apăsați `Tab` pentru a focaliza harta, utilizați tastele săgeți pentru a muta cursorul și `Enter` sau `Space` pentru a construi sau selecta țigla. Apăsați `M` sau utilizați butonul „Mergeți la hartă” pentru a reveni la hartă de oriunde.
- **Cititor de ecran și focalizare:** `Tab` ajunge la toate butoanele, câmpurile și harta; primul focus este „Sriți la conținutul principal”. Contururile de focalizare vizibile arată poziția curentă. Barele de progres, mesajele de stare și câmpul de sub cursorul hărții sunt etichetate pentru cititoarele de ecran. Când harta primește focus și la fiecare mișcare a cursorului, țiglă este citită printr-un anunț separat. Categorii de planete și clădiri pot fi schimbate cu tastele săgeți.
- **Mobil:** pe ecranele înguste, bara de compilare se află direct sub hartă; echilibrul și bara laterală urmează mai jos. Textul și butoanele sunt mai mari pentru o mai bună lizibilitate și control la atingere. În tutorial (Misiunea de aterizare), asistentul tutorial stă pe ecrane înguste direct sub hartă, între hartă și bara de construcție; pe ecranele mari rămâne în bara laterală.
- Tastele rapide funcționează numai în timpul unui joc care rulează și nu în timp ce tastați într-un câmp de introducere.
- **Mărire și deplasare a hărții:** Harta are 22 × 18 plăci; la 100 % vezi 16 × 12 piese și trebuie să te deplasezi pe hartă. Utilizați rotița mouse-ului, un gest cu două degete sau tastele `+` și `−` pentru a mări și micșora harta (până la 300 %). Trageți harta cu butonul din stânga, dreapta sau din mijloc al mouse-ului (sau cu un deget) pentru a muta vizualizarea, tot la 100 %. Butoanele săgeți transparente din partea de sus, de jos, din stânga și din dreapta mută harta cu câte o placă fiecare. Butoanele din dreapta jos a hărții arată nivelul de zoom și îl resetați la 100 % cu un singur clic (tasta `0`).

## 5. Cum funcționează o rundă

O rundă rulează într-o ordine fixă ​​de îndată ce apăsați „Runda următoare” sau tastați `N`:

1. Clădirile produc și consumă materii prime, energie și apă.
2. Se consumă alimente și oxigen; lipsuri de satisfacție și sănătate mai scăzute. Medicamentul se consumă numai în timpul infecțiilor.
3. Se pot întâmpla evenimente (atacuri de animale, infecții, explozii, incidente și pandemii).
4. Vârsta și nașterile: adulții îmbătrânesc și mor de bătrânețe; copiii devin adulți după 3 runde și apoi își întemeiază familii. Nașterile continuă chiar și cu locuințe pline.
5. Întreținere: fiecare clădire plătește 1 metal la fiecare două runde, eșalonat: jumătate dintre clădiri plătesc această rundă, cealaltă jumătate în runda următoare. Fără metal, clădirea se uzează și devine ruină la 0 %.
6. Runda crește cu unu.

**Prognoza** și **balanța** din dreapta arată ce se va întâmpla înainte de rundă. Linia indicii de sub hartă explică erorile și consecințele.

## 6. Materii prime și indicatori

**Moduri de joc (joc gratuit și multiplayer):** modul scalează resursele de pornire și consumul per persoană. Numărul de runde se aplică numai în multiplayer; jocul liber nu are limită de rundă. Campania folosește valori fixe.

| Modul | Runde (multiplayer) | Resurse de pornire | Consumul de persoana |
| --- | --- | --- | --- |
| Rapid | 8 | ×1,5 (270 O₂, 390 alimente, 360 apă, 120 energie, 90 metal, 12 semiconductori) | ×1,0 |
| Standard | 16 | ×1,0 (180 O₂, 260 alimente, 240 apă, 80 energie, 60 metal, 8 semiconductori) | ×0,6 |
| Greu | 24 | ×0,8 (144 O₂, 208 alimente, 192 apă, 64 energie, 48 metal, 6 semiconductori) | ×0,6 |

Factorul de resurse de pornire se aplică și medicamentelor, minereului, siliciului și gheții (Standard: 4 / 2 / 2 / 2). Consumul pe persoană se aplică alimentelor, apei și oxigenului și este rotunjit; întreținerea clădirilor și consumul de habitate rămân neschimbate. Campania folosește ×1.0.

- **O₂ (oxigen):** fiecare locuitor respiră 1 O₂ pe rundă (de ori factorul de mod), iar fiecare habitat are nevoie de un plus de 1 O₂. Dacă stocul scade la 0, un locuitor moare.
- **Mâncare:** adulții mănâncă 2, copiii 1 mâncare pe rundă (de ori factorul de mod). Lipsa scade satisfacția și sănătatea.
- **Apă:** adulții au nevoie de 2, copii 1 apă pe rundă (oricat factorul de mod). Apa ajunge doar la locuitorii din bază și în habitatele conectate. Fiecare habitat are nevoie de 1 apă, iar serele și clinicile consumă și ele apă. Dacă apa nu este suficientă, oamenii sunt aprovizionați mai întâi, apoi casele, apoi sere și clinici.
- **Energie:** baza furnizează 20 de energie pe rundă. În timpul unui deficit de energie, instalațiile funcționează la jumătate de putere. După un impact cu o cometă, praful întunecă cerul timp de 3 runde: rețelele solare nu produc energie și numai turbinele eoliene și habitatele alimentează colonia (pe planetele fără atmosferă doar baza și habitatele o fac).
- **Medicina si sanatate:** clinica produce medicamente si creste sanatatea. Medicamentul protejează împotriva infecțiilor.
- **Minereu, siliciu, gheață:** extras în mine și în extractorul de gheață și prelucrat în topitoria, instalația de semiconductori și instalația de apă.
- **Metal și semiconductori:** material de construcție pentru aproape toate clădirile și pentru reparații.
- **Ape uzate și deșeuri:** apele uzate provin de la oameni și locuințe, deșeuri de la oameni și de la instalațiile de funcționare. Prea multă apă uzată crește riscul de infecție, prea multă deșeuri scade igiena.

## 7. Clădiri

Clădirile sunt deblocate prin joc: la început, numai Habitatul oxigenului este liber (plus plăci de conexiune). Prima construcție deblochează următoarele clădiri; ruinele rămân neblocate. Habitat de oxigen → Habitat, Sere, Gard de siguranță, Panouri solare, Stație de tratare a apei, Extractor de gheață/Pompă de puț adânc/Pompă de apă pentru iaz; Panouri solare → Turbină eoliană; Habitat → Mine de minereu; Mine de minereu → Cariera de siliciu, Uzina de topire; Cariera de siliciu + Uzina de topire → Fabrică de semiconductori; Habitat + Sere → Clinică și laborator; Stație de tratare a apei + Habitat → Stație de tratare a apelor uzate; Sere + Stație de tratare a apei → Stație de reciclare; Fabrică de semiconductori + Clinică și laborator → Laborator de cercetare.

Toate clădirile au nevoie de o conexiune la bază, cu excepția bazei în sine. Clădirile chiar lângă bază sau lângă o clădire conectată sunt conectate automat. Pentru goluri așezați **plăci de legătură** (2 metalice). O placă de conectare transportă calea, cablul de alimentare și conducta de apă împreună. Clădirile trec legătura mai departe. Clădirile nu sunt niciodată demolate; la starea 0% sunt ruine si pot fi reparate.

Valorile se aplică pe rundă. „Lipsa” înseamnă deficit de energie (jumătate de putere).

| Clădire | Cost | Muncitori | Efect | Consum | Teren |
| --- | --- | --- | --- | --- | --- |
| Habitat | 6 metal, 1 semiconductor | 0 | +15 energie, +10 locuințe, +2 satisfacție | 1 O₂, 1 apă | rocă, regolit |
| Habitatul oxigenului | 6 metal, 2 semiconductori | 2 | +40 O₂ (lips: +20) | 6 energie | stâncă |
| Sere | 5 metal, 1 semiconductor | 2 | +40 alimente, +3 O₂ (lips: +20, +0) | 10 apă, 6 energie | regolit, nisip |
| Clinică și laborator | 8 metal, 2 semiconductori | 2 | +2 medicamente, +3 sănătate (lips: +0) | 4 apă, 4 energie | rocă, regolit |
| Panouri solare | 4 metal, 2 semiconductori | 1 | +25 de energie | – | nisip, regolit |
| Turbină eoliană | 5 metal, 1 semiconductor | 1 | +20 energie (doar cu atmosferă) | – | rocă, regolit |
| Mine de minereu | 6 metal | 2 | +8 minereu (lips: +4) | 6 energie | rocă, regolit cu minereu |
| Cariera de siliciu | 6 metal | 2 | +3 siliciu (lips: +2) | 6 energie | nisip, regolit cu siliciu |
| Extractor de gheață | 5 metal | 2 | +4 gheață (lips: +2) | 6 energie | stâncă, regolit cu gheață |
| Uzina de topire | 6 metal | 2 | până la 5 tiraje: 4 minereu → 6 metal (lips: 2 minereu → 3 metal) | 6 energie | rocă, regolit |
| Fabrică de semiconductori | 8 metal | 2 | până la 5 trepte: 4 siliciu → 1 semiconductor | 6 energie | rocă, regolit |
| Stație de tratare a apei | 6 metal, 1 semiconductor | 2 | până la 5 curse: +20 apă per cursă (lips: +10); gheață: 2 gheață per cursă; planete lichide: 1 alergare per pompă | 6 energie | rocă, regolit |
| Pompă de puț adânc | 5 metal | 2 | furnizează 1 ciclu de apă brută pentru o Uzină de Apă | 6 energie | stâncă, regolit, nisip (Erebus-9) |
| Pompă de apă pentru iaz | 5 metal | 2 | furnizează 1 ciclu de apă brută pentru o Uzină de Apă | 6 energie | numai țiglă de iaz (Gaia-7) |
| Stație de tratare a apelor uzate | 8 metal, 1 semiconductor | 2 | curăță 120 de apă uzată → 80 de apă (lips: 60 → 40) | 6 energie | stâncă |
| Stație de reciclare | 8 metal, 1 semiconductor | 2 | curăță 60 de deșeuri → 2 de metal (lips: 30 de deșeuri → 0 metal) | 6 energie | rocă, regolit |
| Conexiune | 2 metal | 0 | cale, cablu și țeavă pe o țiglă | – | nici crater, nici iaz |
| Gard de siguranță | 4 metal | 0 | închide colonia cu plăci de gard, clădiri și marginea câmpului | – | țiglă liberă (fără crater, fără iaz) sau clădire (de asemenea, pe un iaz) |

Întreținere: fiecare clădire operațională plătește 1 metal la fiecare două runde. Fără metal, uzura crește. Reparația costă 1 metal pe început 20% din starea lipsă, cel mult 5 metal.

### Reguli pentru gard

- Placile de gard se conectează la plăcile de gard învecinate și la clădiri.
- Un gard pe o clădire și o clădire pe o țiglă de gard sunt permise. Ambele contează ca un zid.
- Un gard care se termină la marginea câmpului este închis acolo.
- Colonia este în siguranță atunci când baza și toate clădirile se află într-o zonă închisă și mai există teren liber afară. Un singur gard la colț nu închide nimic.
- Pe planetele fără animale (Erebus-9, Nyx-4), nu este nevoie de gard.

## 8. Populația și muncitorii

- **Locuinta:** baza ofera 50 de locuri, fiecare habitat +10. Afișajul arată ocuparea și igiena. 80–100 % din capacitatea furnizată este considerată optimă și oferă satisfacție. Mai sus este supraaglomerarea și scade satisfacția, sănătatea și igiena.
- **Apă și locuințe:** un habitat neconectat nu este considerat furnizat. Necesarul de apă al locuitorilor depinde de oamenii aprovizionați.
- **Copii, vârstă și nașteri:** adulții îmbătrânesc cu 1 în fiecare rundă și mor de bătrânețe după 30 de runde (populația inițială este repartizată uniform pe această perioadă). Nașterile continuă întotdeauna – chiar și fără locuințe gratuite; locuințele nu le limitează. Înainte de fiecare rundă, prognoza arată la câte nașteri să ne așteptăm și câți adulți mor de bătrânețe. Copiii devin adulți după 3 runde. Nașterile fac pauză doar în timpul penuriei, cu satisfacție sub 50, sănătate sub 40 sau în timpul unei pandemii.
- **Supraaglomerare:** nașterile fără locuințe noi provoacă supraaglomerare. Costa satisfactie, sanatate si igiena; suprapopularea extremă duce la prăbușirea sănătății. Noile habitate sau o politică care reduce nașterile ajută.
- **Mortalitate echilibrată:** scopul este un echilibru între nașteri și decese la bătrânețe. Familia crește nașterile; Segregarea de gen și controlul nașterilor le scad.
- **Muncitori:** fiecare clădire are nevoie de muncitori (vezi tabel). Dacă adulții nu sunt suficienți pentru toate locurile de muncă, toate facilitățile funcționează proporțional mai slab (eficiență = adulți ÷ locuri de muncă). Politica de carantină reduce producția tuturor unităților la 45 %. Informațiile despre clădire arată randamentul real și procentul.
- **Deșeuri și igienă:** oamenii și instalațiile care rulează produc deșeuri. Stația de reciclare îl curăță. Peste 100 de deșeuri, igiena scade; cu foarte multă risipă cade și sănătatea.

## 9. Politică

Alegeți o singură politică în orice moment. Se aplică imediat pentru runda următoare.

| Politică | Efect |
| --- | --- |
| Echilibrat | Fără avantaje sau dezavantaje |
| Aprovizionare | +2 alimente, +2 apă, +1 O₂ pe rundă |
| Extindere | +25 % minereu, siliciu, gheață, metal și semiconductori (rotunjit în sus) |
| Siguranță | +2 sănătate, atacurile animalelor cu 2 niveluri mai slabe, infecțiile au nevoie de 1 medicament mai puțin (cel puțin 1) |
| Familie | +50 % progres la naștere, +1 satisfacție pe rundă |
| Segregarea de gen | −50 % progresul nașterii, −2 satisfacții pe rundă (omologul familiei) |
| Controlul nașterii | −75 % progresul nașterii, −3 satisfacții pe rundă (instrument politic împotriva suprapopulării) |
| Carantină | −55 % producție (toate facilitățile funcționează la 45 % producție), −4 satisfacții pe rundă; încetinește pandemiile și scurtează focarele |

## 10. Evenimente

Pe planetele cu animale, animalele pot ataca. Un gard închis îi ține afară. Infecțiile costă medicina și sănătatea; clinici și ajutor de igienă. Misiunile au evenimente fixe în anumite runde; prognoza arată ce amenință în runda curentă.

Poveștile mici pot lovi colonia în orice moment: un accident la locul de muncă, un joc periculos, un criminal, o clădire care explodează sau o scurgere de oxigen. Unii dintre ei ucid locuitori. Politica de siguranță reduce riscul de incidente, iar gardienii prind un criminal. O pandemie izbucnește fără vaccin și durează mai multe runde. Fără izolare, ucide rezidenți la fiecare rundă. Politica de carantină încetinește răspândirea, scurtează focarul și reduce numărul deceselor la o fracțiune – dar toate unitățile funcționează apoi la numai 45% producție (-55% productivitate) și satisfacția scade cu 4 pe rundă. Nașterile fac pauză în timpul unei pandemii.

Un impact cu o cometă întunecă cerul timp de 3 runde: rețelele solare nu produc energie și doar turbinele eoliene și habitatele mai furnizează energie (pe planetele fără atmosferă, doar baza și habitatele o produc). Un cutremur dăunează mai multor clădiri deodată; unele devin ruine și trebuie reparate. Politica de siguranță reduce riscul ambelor.

Evenimentele norocoase sunt contrapartida pozitivă a incidentelor. Există cel mult un noroc pe rundă și niciodată în aceeași rundă cu un incident, atac de animale, infecție sau pandemie. Un cargou de pe Pământ aduce mâncare, apă și dulciuri – satisfacția crește. O binecuvântare a recoltei aduce mai multă hrană. O ploaie de meteori produce metal și semiconductori. Un boom de nuntă crește satisfacția și progresul la naștere. Un festival spontan ridică satisfacții și costă ceva mâncare. O echipă medicală de pe Pământ aduce medicamente și îmbunătățește sănătatea. Panoul de amenințări arată șansa în propria sa intrare numită noroc; nu există noroc în tutorial.

## 11. Multiplayer

1. Deschideți site-ul web publicat <https://exo-manager.freebuff.site>. Serverul multiplayer este deja inclus acolo. Local, începeți-l cu `node server.js` și deschideți jocul prin adresa serverului (de exemplu, `http://localhost:3000`).
2. Pe ecranul de pornire, sub „Multiplayer”, introduceți numele dvs., alegeți planeta, numărul de jucători (2–4) și modul de joc și apăsați pe „Creează cameră”. Primești un cod de cameră de 5 caractere.
3. Ceilalți jucători se alătură cu codul camerei.
4. Gazda începe jocul.

Reguli în multiplayer:

- Toată lumea joacă pe aceeași planetă. Fiecare piesă și fiecare depozit pot fi folosite de un singur jucător. Depozitele au un stoc comun și sunt extrase de toți jucătorii împreună.
- Fiecare jucător are propria bază și stare de joc. Construiți în propria zonă; serverul verifică fiecare acțiune.
- **Comerț:** oferiți materii prime sau acceptați o ofertă. Sunt posibile până la 5 oferte deschise per jucător. Schimburile corecte dau +3 satisfacție ambelor părți; ofertele unilaterale costă expeditorul 5 satisfacție.
- **Runde:** când ați terminat, apăsați „Gata pentru runda următoare”. Runda începe imediat ce toată lumea este pregătită. Un jucător care nu trimite niciun semn de viață mai mult de 15 secunde (de exemplu, deoarece browserul este închis) se consideră gata și nu blochează runda. Dacă toți jucătorii sunt plecați, nicio rundă nu continuă.
- Numărul de runde provine din modul de joc: Fast 8, Standard 16, Hard 24. După ultima rundă coloniile sunt evaluate împreună; nu există un singur câștigător.
- Nu este nevoie de cont: multiplayer își amintește locul în browser. După o reîncărcare (F5) te întorci automat în aceeași cameră și în locul tău atâta timp cât jocul rulează.
- **Link de sesiune:** în hol și în timpul jocului, „Copiere linkul sesiune” copiază un link care conține codul camerei și accesul tău personal. Deschideți-l în același browser sau în alt browser (de exemplu, altă filă sau dispozitiv) pentru a continua ca același player. Accesul se află în fragmentul URL după `#` și nu este trimis la server ca parte a adresei; jocul îl trimite numai în antetul `Authorization` sau în corpul cererii. Nu partajați linkul cu alți jucători, altfel aceștia vă vor prelua locul.

## 12. Salvează jocuri și conturi

- Jocul se salvează automat în browser după fiecare acțiune.
- Cu „Salvare” vă creați și propria salvare (până la 10).
- Conturile sunt legate local de browser: nume de utilizator și cod de 8 caractere (format `XXXX-XXXX`). Codul este tratat ca o parolă și este afișat o singură dată.
- Camerele multiplayer și stările de joc sunt stocate pe server (local în folderul `data/`, pe site-ul din baza de date D1); browserul își amintește doar locul și sesiunea dvs.

## 13. Sfaturi pentru primii pași

1. Mai întâi construiește un habitat pentru mai multe locuințe și satisfacție.
2. Furnizați energie (rețea solară sau turbină eoliană) și o sursă de apă cu o centrală de apă.
3. Construiți o seră pentru hrană și un habitat pentru oxigen înainte ca stocurile să se epuizeze.
4. Conectați clădirile într-un lanț sau plasați-le direct una lângă alta.
5. Păstrați metalul pentru întreținere și reparații.
6. Pe planete cu animale, construiește un gard închis în jurul bazei și al tuturor clădirilor înainte de a veni primele atacuri de animale.
7. Verificați prognoza și linia de indicii înainte de fiecare rundă.
8. Păstrați rezervele pentru o pandemie: Carantina încetinește boala, dar costă mult producția. Politica de siguranță reduce riscul de incidente.
9. Pe planetele cu atmosferă, construiți turbine eoliene ca rezervă de putere: în timpul prafului de cometă, matricele solare sunt inactive timp de 3 runde. Păstrați metalul pentru reparații după un cutremur.

## 14. Structura tehnica (pentru dezvoltatori)

- `js/logic.js` conține reguli și calcule și rulează și în Node (pentru server și teste).
- `js/render.js` desenează harta. Animațiile lente rulează prin intermediul unui cronometru în loc de fiecare cadru.
- `js/main.js` conectează interfața, intrarea, starea jocului și multiplayer.
- `server.js` folosește numai nodul încorporat (`http`, `fs`, `path`, `crypto`, `zlib`) și oferă anteturi de securitate, inclusiv Politica de securitate a conținutului. Este destinat jocului și testelor locale.
- `worker.js` aduce același joc și același API multiplayer pe Freebuff Sites (Cloudflare Worker). Camerele sunt stocate acolo în baza de date D1 `DB`.
- Puncte finale multiplayer: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. Mesajele pentru actualizări live rulează prin intermediul Evenimentelor trimise de server (stream), jetonul merge în antetul `Authorization`.
- Locația de stocare a datelor locale multiplayer: `data/multiplayer.json` (modificabil prin `EXO_DATA_DIR`).
- `scripts/build.js` grupează scripturile de la `js/` în `js/app.bundle.js` fără dependențe și elimină comentariile, indentarea și liniile goale; șirurile de caractere, șirurile de șablon, expresiile regulate și întreruperile de rând rămân neschimbate. Pachetele de limbă din `js/lang/` nu sunt incluse; sunt încărcate pe rând la pornire și când limba se schimbă. Rulați `node scripts/build.js` după fiecare modificare a scripturilor sau a textelor.
- Ghidul din joc și butonul de pe ecranul de pornire „Citiți ghidul jocului” (între alegerea limbii și opțiunile de joc) încarcă fișierele Markdown de la `docs/` (pe site-ul web sub `/docs/`); un mic redator în `js/main.js` le transformă în HTML sigur.
- Versiune: `VERSION`, `CHANGELOG.md` și etichete Git `vMAJOR.MINOR.PATCH` (consultați README).

## 15. Licenţă

Exo-Manager – Copyright © 2026 Digiseb. Software gratuit sub licența publică generală GNU, versiunea 3 (`GPL-3.0-only`). Vezi [`LICENSE`](../LICENSE).
