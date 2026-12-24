# Exo-Manager – Ludgvidilo kaj dokumentaro

[English](SPIELANLEITUNG.en.md) · [Deutsch](SPIELANLEITUNG.md) · [Français](SPIELANLEITUNG.fr.md) · [Español](SPIELANLEITUNG.es.md) · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · **Esperanto** · [Klingon](SPIELANLEITUNG.tlh.md) · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · [Suomi](SPIELANLEITUNG.fi.md) · [Polski](SPIELANLEITUNG.pl.md) · [Dansk](SPIELANLEITUNG.da.md) · [Nederlands](SPIELANLEITUNG.nl.md) · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · [Slovenščina](SPIELANLEITUNG.sl.md) · [Čeština](SPIELANLEITUNG.cs.md) · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · [Hrvatski](SPIELANLEITUNG.hr.md)

Ĉi tiu gvidilo priskribas, kiel ludi Exo-Manager, kiuj reguloj validas kaj kiel la interfaco estas organizita.

![Ĉefbildo: Nokta kolonio sur Kepler-442 b](../images/titelbild.jpg)

## 1. Celo de la ludo

Vi gvidas kolonion sur fremda planedo. Batalante kontraŭ malsato, manko de akvo, manko de oksigeno, manko de energio, malsanoj kaj sovaĝaj bestoj, via setlejo kreskas de rondo al rondo.

- **Kampanjo:** tri misioj, kiuj malŝlosiĝas unu post alia.
  - **Surteriĝo** (tutorialo): celo 60 loĝantoj, mallonga enkonduko al tereno, trovejoj kaj konektoj.
  - **Eksalto:** celo 75 loĝantoj, starto kun pretaj konstruaĵoj kaj barilo.
  - **Eltenemo:** celo 90 loĝantoj, granda kolonio sub malfacilaj kondiĉoj.
- **Libera ludo:** sabloludejo sen misia celo. De 100 loĝantoj la celo validas kiel atingita, sed vi povas daŭre konstrui.
- **Plurludado:** 2–4 ludantoj sur komuna planedo. La nombro de rondoj venas el la ludreĝimo (Rapida 8, Norma 16, Malfacila 24) Poste vi ludas kune, kaj ne estas unu sola venkinto.

Misio estas venkita tuj kiam la cela loĝantaro estas atingita. Ĝi estas perdita kiam neniu loĝanto plu vivas.

## 2. Startpaĝo

La komenca ekrano malfermiĝas kun malgranda "Bonvenon". Poste elektu vian lingvon per la lingvaj butonoj (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). Kun la araba kaj la hebrea la interfaco kuras de dekstre al maldekstre. Se la retumilo raportas neniun subtenatan lingvon, la angla estas elektita defaŭlte.

Poste elektu unu el tri ebloj:

- **Nova unu-ludanta ludo:** malfermas la agordon por nova kolonio. Tie vi starigas vian nomon kaj la kolonian nomon, elektas planedon kaj ludreĝimon por libera ludo, kaj komencas la kampanjon aŭ liberan ludon. Sen konto unue aperas ensaluto aŭ konto-kreado.
- **Daŭrigi unu-ludantan ludon:** malfermas viajn konservitajn ludojn kun aŭtomata konservado kaj ĝis 10 propraj konservaj lokoj por konto. La ludo aŭtomate konserviĝas post preskaŭ ĉiu ago. Per "Konservi" vi kreas propran lokon. Sen konto unue aperas ensaluto.
- **Plurluda reĝimo:** malfermas la plurludan paĝon. Tie vi kreas ĉambron aŭ aliĝas per ĉambra kodo. La gastiganto elektas la ludreĝimon kiam li kreas la ĉambron. Sur la publikigita retejo plurludado funkcias sen propra servilo; loke vi bezonas `node server.js`.

Pliaj informoj:

- **Kontoj:** kreu konton aŭ ensalutu per uzantnomo kaj kodo. La kodo montriĝas unufoje kaj funkcias kiel pasvorto. Konservu ĝin sekure. Kontoj kaj konservaĵoj ekzistas nur en la retumilo (localStorage). Se vi forigas la retumilajn datumojn, ili malaperas. Plurludado ne bezonas konton.
- **Kampanjo:** listo de misioj kun progreso. Misio malŝlosiĝas nur post kiam la antaŭa estas venkita.
- **Ludreĝimo:** en libera ludo kaj plurludado vi elektas Rapidan, Norman aŭ Malfacilan. La reĝimo difinas komencajn resursojn kaj konsumon, kaj en plurludado ankaŭ la nombron de rondoj; la kampanjo havas fiksajn valorojn.
- **Gvidilo sur la startpaĝo:** la butono "Legi la ludgvidilon" inter la lingvoelekto kaj la tri ludebloj malfermas la gvidilon en la elektita lingvo sen komenci ludon.
- **Gvidilo en la ludo:** la butono "Gvidilo" supre en la kapo malfermas la ludgvidilon en la elektita lingvo sen forlasi la ludon. Fermu ĝin per "Fermi", `Esc` aŭ alklako apude.
- **Lingvo:** la startpaĝo montras 44 lingvajn butonojn; kun la araba kaj la hebrea la interfaco kuras de dekstre al maldekstre. En la ludo vi ŝanĝas la lingvon supre dekstre. "Reen" revenigas vin de ĉiu subfenestro al la startpaĝo.

## 3. La planedoj

Ĉiu planedo havas sian propran terenon, siajn proprajn trovejojn kaj sian propran akvofonton.

| Planedo | Atmosfero | Akvo | Bestoj | Specialaĵoj |
| --- | --- | --- | --- | --- |
| Kepler-442 b | maldensa, kun oksigeno | glacio | jes | ventoturbinoj funkcias, barilo necesas, ekvilibraj trovejoj |
| Gaia-7 | spirebla | lagetoj | jes | lagetaj pumpiloj sur lagetaj kaheloj, iomete pli riĉaj trovejoj, malpli da krateroj |
| Erebus-9 | densa, sen oksigeno | profundaj putoj | ne | profundaj putaj pumpiloj, multaj krateroj, riĉaj ercaj trovejoj, barilo ne necesas |
| Nyx-4 | neniu | glacio | ne | ventoturbinoj ŝlositaj, energio venas nur el la bazo kaj sunpanelaroj, riĉaj siliciejoj, barilo ne necesas |

Terspecoj: **roko**, **regolito**, **sablo**, **kratero** kaj, sur Gaia-7, **lageto**. Krateroj ĉiam estas ŝlositaj. Trovejoj estas **erco**, **silicio** kaj **glacio** (nur sur glaciaj planedoj). Sur ĉiu trovejo eblas konstrui nur unufoje; la nombro de trovejoj sur la mapo estas limigita.

## 4. Stiriloj

- **Muso aŭ fingro:** en la konstrua breto elektu kategorion, poste alklaku konstruan karton, poste alklaku kahelon sur la mapo. Alklako de ekzistanta konstruaĵo malfermas la konstruaĵan informon.
- **Nuligi:** `Esc` aŭ alia alklako sur la sama konstrua karto.
- **Fulmoklavoj:** `1` ĝis `6` elektas la konstruajn kartojn de la malfermita kategorio. `N` komencas la sekvan rondon.
- **Mapo per klavaro:** premu `Tab` por fokusi la mapon, uzu la sago-klavojn por movi la kursoron, kaj `Enter` aŭ `Space` por konstrui sur aŭ elekti la kahelon. Premu `M` aŭ uzu la butonon "Iri al mapo" por salti reen al la mapo de ie ajn.
- **Ekranlegilo kaj fokuso:** `Tab` atingas ĉiujn butonojn, kampojn kaj la mapon; la unua fokuso estas "Salti al ĉefa enhavo". Videblaj fokusaj konturoj montras la nunan pozicion. Progresstangoj, statusmesaĝoj kaj la kampo sub la mapa kursoro estas etikeditaj por ekranlegiloj. Kiam la mapo ricevas fokuson kaj ĉe ĉiu kursora movo, la kahelo estas legata per aparta anonco. Planedo kaj konstruaĵaj kategorioj povas esti ŝanĝitaj per la sago-klavoj.
- **Poŝtelefono:** sur mallarĝaj ekranoj la konstrua breto sidas rekte sub la mapo; bilanco kaj flankbreto sekvas sube. Teksto kaj butonoj estas pli grandaj por pli bona legebleco kaj tuŝregado. En la tutorialo (misio Surteriĝo) la tutoriala asistanto staras sur mallarĝaj ekranoj rekte sub la mapo, inter la mapo kaj la konstrua breto; sur grandaj ekranoj ĝi restas en la flankbreto.
- Fulmoklavoj funkcias nur dum funkcianta ludo kaj ne dum vi tajpas en eniga kampo.
- **Zomo kaj movado de la mapo:** La mapo estas 22 × 18 kaheloj; je 100 % vi vidas 16 × 12 kahelojn kaj devas moviĝi tra la mapo. Per la musrado, dufingra gesto aŭ la klavoj `+` kaj `−` vi zomas la mapon enen kaj elen (ĝis 300 %). Tenante la maldekstran, dekstran aŭ mezan musbutonon (aŭ unu fingron), vi movas la vidon, ankaŭ je 100 %. La travideblaj sagobutonoj supre, sube, maldekstre kaj dekstre ĉe la rando de la mapo movas la mapon je po unu kahelo. La butonoj malsupre dekstre sur la mapo montras la zomon kaj restarigas ĝin al 100 % per unu alklako (klavo `0`).

## 5. Sinsekvo de rondo

Rondo okazas en fiksa ordo tuj kiam vi premas "Sekva rondo" aŭ tajpas `N`:

1. Konstruaĵoj produktas kaj konsumas krudmaterialojn, energion kaj akvon.
2. Manĝaĵo kaj oksigeno estas konsumitaj; mankoj malaltigas kontenton kaj sanon. Medikamento estas konsumata nur dum infektoj.
3. Eventoj povas okazi (bestaj atakoj, infektoj, bonŝancoj).
4. Naskitoj kaj plenkreskiĝo: infanoj fariĝas plenkreskuloj post 3 rondoj kaj tiam fondas familiojn.
5. Bontenado: ĉiu konstruaĵo pagas 1 metalon ĉiujn du rondojn, alterne: duono de la konstruaĵoj pagas ĉi tiun rondon, la alia duono la sekvan. Sen metalo la konstruaĵo eluziĝas kaj fariĝas ruino je 0 %.
6. La rondo pliiĝas je unu.

La **prognozo** kaj la **bilanco** dekstre montras, kio okazos antaŭ la rondo. La konsila linio sub la mapo klarigas erarojn kaj sekvojn.

## 6. Krudmaterialoj kaj montriloj

**Ludreĝimoj (libera ludo kaj plurludado):** la reĝimo skalas la komencajn resursojn kaj la konsumon por persono. La nombro de rondoj validas nur en plurludado; libera ludo havas neniun rondolimon. La kampanjo uzas fiksajn valorojn.

| Reĝimo | Rondoj (plurludado) | Komencaj resursoj | Konsumo por persono |
| --- | --- | --- | --- |
| Rapida | 8 | ×1.5 (270 O₂, 390 manĝaĵo, 360 akvo, 120 energio, 90 metalo, 12 duonkonduktaĵoj) | ×1.0 |
| Norma | 16 | ×1.0 (180 O₂, 260 manĝaĵo, 240 akvo, 80 energio, 60 metalo, 8 duonkonduktaĵoj) | ×0.6 |
| Malfacila | 24 | ×0.8 (144 O₂, 208 manĝaĵo, 192 akvo, 64 energio, 48 metalo, 6 duonkonduktaĵoj) | ×0.6 |

La komenca resursa faktoro ankaŭ validas por medikamento, erco, silicio kaj glacio (Norma: 4 / 2 / 2 / 2). Konsumo por persono validas por manĝaĵo, akvo kaj oksigeno kaj estas rondigita supren; funkciigaj kostoj de konstruaĵoj kaj la konsumo de loĝejoj restas nerŝanĝitaj. La kampanjo uzas ×1.0.

- **O₂ (oksigeno):** ĉiu loĝanto spiras 1 O₂ por rondo (oble la reĝima faktoro), kaj ĉiu loĝejo bezonas plian 1 O₂. Se la stoko falas al 0, loĝanto mortas.
- **Manĝaĵo:** plenkreskuloj manĝas 2, infanoj 1 manĝaĵon por rondo (oble la reĝima faktoro). Manko malaltigas kontenton kaj sanon.
- **Akvo:** plenkreskuloj bezonas 2, infanoj 1 akvon por rondo (oble la reĝima faktoro). Akvo atingas nur loĝantojn en la bazo kaj en konektitaj loĝejoj. Ĉiu loĝejo bezonas 1 akvon, kaj forcejoj kaj klinikoj ankaŭ konsumas akvon. Se akvo ne sufiĉas, homoj estas provizitaj unue, poste hejmoj, poste forcejoj kaj klinikoj.
- **Energio:** la bazo provizas 20 energion por rondo. Dum manko de energio instalaĵoj funkcias duonpotence.
- **Medikamento kaj sano:** la kliniko produktas medikamenton kaj plialtigas sanon. Medikamento protektas kontraŭ infektoj.
- **Erco, silicio, glacio:** elterigitaj en minejoj kaj en la glacia eltirilo kaj prilaboritaj en la fandejo, duonkonduktaĵa fabriko kaj akvopurigejo.
- **Metalo kaj duonkonduktaĵoj:** konstrumaterialo por preskaŭ ĉiuj konstruaĵoj kaj por riparoj.
- **Malpura akvo kaj rubo:** malpura akvo venas de homoj kaj hejmoj, rubo de homoj kaj funkciantaj instalaĵoj. Tro multe da malpura akvo plialtigas la infekton, tro multe da rubo malaltigas higienon.

## 7. Konstruaĵoj

Konstruaĵoj malŝlosiĝas per ludo: komence nur la oksigena loĝejo disponeblas (kun konektaj kaheloj). La unua konstruo malŝlosas la sekvajn konstruaĵojn; ruino ne resŝlosas ilin. Oksigena loĝejo → Loĝejo, Forcejo, Sekuriga barilo, Sunpanelaro, Akvopurigejo, Glacia eltirilo/Profunda puta pumpilo/Lageta pumpilo; Sunpanelaro → Ventoturbino; Loĝejo → Ercminejo; Ercminejo → Silicia ŝtonminejo, Fandejo; Silicia ŝtonminejo + Fandejo → Duonkonduktaĵa fabriko; Loĝejo + Forcejo → Kliniko kaj laboratorio; Akvopurigejo + Loĝejo → Malpurakva purigejo; Forcejo + Akvopurigejo → Reciklada stacio; Duonkonduktaĵa fabriko + Kliniko kaj laboratorio → Research Lab.

Ĉiuj konstruaĵoj bezonas konekton al la bazo, krom la bazo mem. Konstruaĵoj rekte apud la bazo aŭ apud konektita konstruaĵo konektiĝas aŭtomate. Por malplenoj vi metas **konektajn kahelojn** (2 metalo). Konekta kahelo portas vojon, elektran kablon kaj akvotubon kune. Konstruaĵoj transdonas la konekton. Konstruaĵoj neniam estas malkonstruitaj; je 0 % da stato ili estas ruinoj kaj povas esti riparitaj.

Valoroj validas por rondo. "Manko" signifas mankon de energio (duona potenco).

| Konstruaĵo | Kosto | Laboristoj | Efiko | Konsumo | Tereno |
| --- | --- | --- | --- | --- | --- |
| Loĝejo | 6 metalo, 1 duonkonduktaĵo | 0 | +15 energio, +10 loĝado, +2 kontento | 1 O₂, 1 akvo | roko, regolito |
| Oksigena loĝejo | 6 metalo, 2 duonkonduktaĵoj | 2 | +40 O₂ (manko: +20) | 6 energio | roko |
| Forcejo | 5 metalo, 1 duonkonduktaĵo | 2 | +40 manĝaĵo, +3 O₂ (manko: +20, +0) | 10 akvo, 6 energio | regolito, sablo |
| Kliniko kaj laboratorio | 8 metalo, 2 duonkonduktaĵoj | 2 | +2 medikamento, +3 sano (manko: +0) | 4 akvo, 4 energio | roko, regolito |
| Sunpanelaro | 4 metalo, 2 duonkonduktaĵoj | 1 | +25 energio | – | sablo, regolito |
| Ventoturbino | 5 metalo, 1 duonkonduktaĵo | 1 | +20 energio (nur kun atmosfero) | – | roko, regolito |
| Ercminejo | 6 metalo | 2 | +8 erco (manko: +4) | 6 energio | roko, regolito kun erco |
| Silicia ŝtonminejo | 6 metalo | 2 | +3 silicio (manko: +2) | 6 energio | sablo, regolito kun silicio |
| Glacia eltirilo | 5 metalo | 2 | +4 glacio (manko: +2) | 6 energio | roko, regolito kun glacio |
| Fandejo | 6 metalo | 2 | ĝis 5 funkciigoj: 4 erco → 6 metalo (manko: 2 erco → 3 metalo) | 6 energio | roko, regolito |
| Duonkonduktaĵa fabriko | 8 metalo | 2 | ĝis 5 funkciigoj: 4 silicio → 1 duonkonduktaĵo | 6 energio | roko, regolito |
| Akvopurigejo | 6 metalo, 1 duonkonduktaĵo | 2 | ĝis 5 funkciigoj: +20 akvo por funkciigo (manko: +10); glacio: 2 glacio por funkciigo; likvaj planedoj: 1 funkciigo por pumpilo | 6 energio | roko, regolito |
| Profunda puta pumpilo | 5 metalo | 2 | provizas 1 funkciigon da kruda akvo por akvopurigejo | 6 energio | roko, regolito, sablo (Erebus-9) |
| Lageta pumpilo | 5 metalo | 2 | provizas 1 funkciigon da kruda akvo por akvopurigejo | 6 energio | nur lageta kahelo (Gaia-7) |
| Malpurakva purigejo | 8 metalo, 1 duonkonduktaĵo | 2 | purigas 120 malpuran akvon → 80 akvon (manko: 60 → 40) | 6 energio | roko |
| Reciklada stacio | 8 metalo, 1 duonkonduktaĵo | 2 | purigas 60 rubon → 2 metalon (manko: 30 rubo → 0 metalo) | 6 energio | roko, regolito |
| Konekto | 2 metalo | 0 | vojo, kablo kaj tubo sur unu kahelo | – | ne kratero, ne lageto |
| Sekuriga barilo | 4 metalo | 0 | fermas la kolonion per barilaj kaheloj, konstruaĵoj kaj kamporando | – | libera kahelo (ne kratero, ne lageto) aŭ konstruaĵo (ankaŭ sur lageto) |

Bontenado: ĉiu funkcianta konstruaĵo pagas 1 metalon ĉiujn du rondojn. Sen metalo eluziĝo pliiĝas. Riparo kostas 1 metalon por komencita 20 % de mankanta stato, maksimume 5 metalojn.

### Barilaj reguloj

- Barilaj kaheloj konektiĝas al najbaraj barilaj kaheloj kaj al konstruaĵoj.
- Barilo sur konstruaĵo kaj konstruaĵo sur barila kahelo estas permesitaj. Ambaŭ validas kiel muro.
- Barilo, kiu finiĝas ĉe la kamporando, estas fermita tie.
- La kolonio estas sekura kiam la bazo kaj ĉiuj konstruaĵoj kuŝas ene de fermita areo kaj ekstere ankoraŭ estas libera tero. Unuopa barilo sur angulo fermas nenion.
- Sur planedoj sen bestoj (Erebus-9, Nyx-4) barilo ne necesas.

## 8. Loĝantaro kaj laboristoj

- **Loĝado:** la bazo ofertas 50 lokojn, ĉiu loĝejo +10. La montrilo montras okupitecon kaj higienon. 80–100 % de la provizita kapacito validas kiel optimumaj kaj donas kontenton. Super tio estas troloĝado kaj malaltigas kontenton, sanon kaj higienon.
- **Akvo kaj loĝado:** nekonektita loĝejo ne validas kiel provizita. La akvopostulo de la loĝantoj dependas de la provizitaj homoj.
- **Infanoj, aĝo kaj naskitoj:** plenkreskuloj maljuniĝas je 1 por rondo kaj mortas pro maljuneco post 30 rondoj (la komenca loĝantaro estas egale distribuita). Naskitoj daŭras eĉ sen libera loĝejo kaj kaŭzas troloĝatecon: tio kostas kontenton, sanon kaj higienon. Politiko kiel naskokontrolo helpas kontraŭ troloĝateco. Infanoj fariĝas plenkreskuloj post 3 rondoj.
- **Laboristoj:** ĉiu konstruaĵo bezonas laboristojn (vidu tabelon). Se la plenkreskuloj ne sufiĉas por ĉiuj laborpostenoj, ĉiuj instalaĵoj funkcias proporcie pli malforte (efikeco = plenkreskuloj ÷ laborpostenoj). La konstruaĵa informo montras la realan rendimenton kaj la procentaĵon.
- **Rubo kaj higieno:** homoj kaj funkciantaj instalaĵoj produktas rubon. La reciklada stacio purigas ĝin. Super 100 ruboj higieno falas; kun tre multe da rubo ankaŭ sano falas.

## 9. Politiko

Vi elektas unu politikon en ajna momento. Ĝi validas tuj por la sekva rondo.

| Politiko | Efiko |
| --- | --- |
| Ekvilibra | Neniuj avantaĝoj aŭ malavantaĝoj |
| Provizo | +2 manĝaĵo, +2 akvo, +1 O₂ por rondo |
| Etendiĝo | +25 % erco, silicio, glacio, metalo kaj duonkonduktaĵoj (rondigite supren) |
| Sekureco | +2 sano, bestaj atakoj 2 nivelojn pli malfortaj, infektoj bezonas 1 medikamenton malpli (almenaŭ 1) |
| Familio | +50 % naskoprogresso, +1 kontento por rondo |
| Seksa apartigo | −50 % naskoprogresso, −2 kontento por rondo (kontraŭparto al Familio) |
| Naskokontrolo | −75 % naskitoj · −3 kontento |
| Kvaranteno | −55 % produkto, −4 kontento; malrapidigas pandemiojn kaj mallongigas erupojn |

## 10. Eventoj

Sur planedoj kun bestoj, bestoj povas ataki. Fermita barilo tenas ilin ekstere. Infektoj kostas medikamenton kaj sanon; klinikoj kaj higieno helpas. La misioj havas fiksajn eventojn en certaj rondoj; la prognozo montras, kio minacas en la nuna rondo.

Malgrandaj rakontoj povas trafi la kolonion iam ajn: laborakcidento, danĝera ludo, murdisto, eksplodanta konstruaĵo aŭ oksigena liko. Iuj el ili mortigas loĝantojn. La politiko Sekureco malaltigas la riskon de incidentoj, kaj la gardistoj kaptas murdiston. Pandemio erupcias sen vakcino kaj daŭras plurajn raŭndojn. Sen izolado ĝi mortigas loĝantojn ĉiun raŭndon. La politiko Kvaranteno malrapidigas la disvastiĝon, mallongigas la erupon kaj reduktas la mortojn al frakcio – sed ĉiuj instalaĵoj tiam laboras nur je 45 % produkto (−55 % produktiveco) kaj la kontento malaltiĝas je 4 por raŭndo. Dum pandemio naskoj paŭzas.

Kometa alfrapiĝo malheligas la ĉielon dum 3 rondoj: sunpanelaroj produktas nenian energion kaj nur ventoturbinoj kaj loĝejoj ankoraŭ provizas energion (sur planedoj sen atmosfero nur la bazo kaj loĝejoj). Tertremo difektas multajn konstruaĵojn samtempe; iuj iĝas ruinoj kaj devas esti riparitaj. La politiko Sekureco malaltigas la riskon de ambaŭ.

Bonŝancoj estas pozitivaj eventoj kiel kontraŭaĵo al la incidentoj. Estas maksimume unu bonŝanco por raŭndo, kaj neniam en la sama raŭndo kiel incidento, bestatako, infekto aŭ pandemio. Varŝipo de la Tero alportas manĝaĵon, akvon kaj dolĉaĵojn – la kontento altiĝas. Rikolta beno alportas pli da manĝaĵo. Meteorfluo donas metalon kaj duonkonduktaĵojn. Geedziĝa ondo altigas la kontenton kaj la naskoprogresson. Spontanea festo altigas la kontenton kaj kostas iom da manĝaĵo. Saniga teamo de la Tero alportas medikamenton kaj plibonigas la sanon. La prognozo montras la ŝancon en propra ero; en la tutorialo ne estas bonŝancoj.

## 11. Plurludado

1. Malfermu la publikigitan retejon <https://exo-manager.freebuff.site>. La plurluda servilo jam estas inkluzivita tie. Loke startu ĝin per `node server.js` kaj malfermu la ludon per la servila adreso (ekz. `http://localhost:3000`).
2. Sur la startpaĝo sub "Plurludado", enigu vian nomon, elektu planedon, nombron de ludantoj (2–4) kaj ludreĝimon kaj premu "Krei ĉambron". Vi ricevos 5-signan ĉambran kodon.
3. La aliaj ludantoj aliĝas per la ĉambra kodo.
4. La gastiganto komencas la ludon.

Reguloj en plurludado:

- Ĉiuj ludas sur la sama planedo. Ĉiu kahelo kaj ĉiu trovejo povas esti uzata nur de unu ludanto. Trovejoj havas komunan stokon kaj estas minataj de ĉiuj ludantoj kune.
- Ĉiu ludanto havas sian propran bazon kaj ludstaton. Vi konstruas en via propra areo; la servilo kontrolas ĉiun agon.
- **Komerco:** ofertu krudmaterialojn aŭ akceptu oferton. Ĝis 5 malfermitaj ofertoj por ludanto eblas. Justaj interŝanĝoj donas +3 kontenton al ambaŭ flankoj; unuflankaj proponoj kostas 5 kontenton al la sendinto.
- **Rondoj:** kiam vi finis, premu "Preta por la sekva rondo". La rondo komenciĝas tuj kiam ĉiuj estas pretaj. Ludanto, kiu ne sendas vivsignon dum pli ol 15 sekundoj (ekz. ĉar la retumilo estas fermita), validas kiel preta kaj ne blokas la rondon. Se ĉiuj ludantoj forestas, neniu rondo daŭras.
- La nombro de rondoj venas el la ludreĝimo: Rapida 8, Norma 16, Malfacila 24. Post la lasta raŭndo la kolonioj estas taksataj kune; ne estas unu sola venkinto.
- Konto ne necesas: plurludado memoras vian sidlokon en la retumilo. Post reŝargo (F5) vi aŭtomate revenas al la sama ĉambro kaj via sidloko dum la ludo funkcias.
- **Seancligilo:** en la antaŭĉambro kaj dum la ludo, "Kopii seancligilon" kopias ligilon, kiu enhavas la ĉambran kodon kaj vian personan aliron. Malfermu ĝin en la sama aŭ alia retumilo (ekz. alia langeto aŭ aparato) por daŭrigi kiel la sama ludanto. La aliro sidas en la URL-fragmento post la `#` kaj ne estas sendata al la servilo kiel parto de la adreso; la ludo sendas ĝin nur en la `Authorization`-kapo aŭ petkorpo. Ne kunhavigu la ligilon kun aliaj ludantoj, aŭ ili transprenos vian sidlokon.

## 12. Konservado kaj kontoj

- La ludo aŭtomate konserviĝas en la retumilo post ĉiu ago.
- Per "Konservi" vi ankaŭ kreas vian propran konservaĵon (ĝis 10).
- Kontoj estas loke ligitaj al la retumilo: uzantnomo kaj 8-signa kodo (formato `XXXX-XXXX`). La kodo estas traktata kiel pasvorto kaj montriĝas nur unufoje.
- Plurludaj ĉambroj kaj ludstatoj estas konservataj sur la servilo (loke en la dosierujo `data/`, sur la retejo en la D1-datumbazo); la retumilo memoras nur vian sidlokon kaj seanson.

## 13. Konsiloj por la komenco

1. Unue konstruu loĝejon por pli da loĝado kaj kontento.
2. Provizu energion (sunpanelaro aŭ ventoturbino) kaj akvofonton kun akvopurigejo.
3. Konstruu forcejon por manĝaĵo kaj oksigenan loĝejon antaŭ ol la stokoj elĉerpiĝas.
4. Konektu konstruaĵojn en ĉeno aŭ metu ilin rekte unu apud la alia.
5. Tenu metalon por bontenado kaj riparoj.
6. Sur planedoj kun bestoj, konstruu fermitan barilon ĉirkaŭ la bazo kaj ĉiuj konstruaĵoj antaŭ ol la unuaj bestaj atakoj venas.
7. Kontrolu la prognozon kaj la konsilan linion antaŭ ĉiu rondo.

## 14. Teknika strukturo (por programistoj)

- `js/logic.js` enhavas regulojn kaj kalkulojn kaj ankaŭ funkcias en Node (por servilo kaj testoj).
- `js/render.js` desegnas la mapon. Malrapidaj animacioj funkcias per tempigilo anstataŭ ĉiu kadro.
- `js/main.js` ligas interfacon, enigon, ludstaton kaj plurludadon.
- `server.js` uzas nur Node-enkonstruaĵojn (`http`, `fs`, `path`, `crypto`, `zlib`) kaj liveras sekurecajn kapojn inkluzive de Content Security Policy. Ĝi estas destinita por loka ludo kaj testoj.
- `worker.js` alportas la saman ludon kaj la saman plurludan API al Freebuff Sites (Cloudflare Worker). Ĉambroj estas konservataj tie en la D1-datumbazo `DB`.
- Plurludaj finpunktoj: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. Mesaĝoj por vivaj ĝisdatigoj funkcias per Server-Sent Events (fluo), la ĵetono iras en la `Authorization`-kapo.
- Konservoloko de lokaj plurludaj datumoj: `data/multiplayer.json` (ŝanĝebla per `EXO_DATA_DIR`).
- `scripts/build.js` kunigas la skriptojn el `js/` sen dependaĵoj en `js/app.bundle.js`. La lingvopakaĵoj en `js/lang/` ne estas kunigitaj, sed ŝargiĝas unuope ĉe lanĉo kaj ĉe lingva ŝanĝo. Post ĉiu ŝanĝo al skriptoj aŭ tekstoj rulu `node scripts/build.js`.
- La enluda gvidilo kaj la butono "Legi la ludgvidilon" sur la startpaĝo (inter la lingvoelekto kaj la ludebloj) ŝargas la Markdown-dosierojn el `docs/` (sur la retejo sub `/docs/`); malgranda desegnilo en `js/main.js` transformas ilin en sekuran HTML.
- Versiado: `VERSION`, `CHANGELOG.md` kaj Git-etikedoj `vMAJOR.MINOR.PATCH` (vidu README).

## 15. Permesilo

Exo-Manager – Copyright © 2026 Digiseb. Libera programaro sub la GNU Ĝenerala Publika Permesilo, versio 3 (`GPL-3.0-only`). Vidu [`LICENSE`](../LICENSE).
