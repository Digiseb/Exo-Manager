# Exo-Manager – Dux ludi et documentatio

[English](SPIELANLEITUNG.en.md) · [Deutsch](SPIELANLEITUNG.md) · [Français](SPIELANLEITUNG.fr.md) · [Español](SPIELANLEITUNG.es.md) · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · [Klingon](SPIELANLEITUNG.tlh.md) · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · **Latina** · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · [Suomi](SPIELANLEITUNG.fi.md) · [Polski](SPIELANLEITUNG.pl.md) · [Dansk](SPIELANLEITUNG.da.md) · [Nederlands](SPIELANLEITUNG.nl.md) · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · [Slovenščina](SPIELANLEITUNG.sl.md) · [Čeština](SPIELANLEITUNG.cs.md) · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · [Hrvatski](SPIELANLEITUNG.hr.md)

Hic dux describit quomodo Exo-Manager ludas, quae regulae valeant et quomodo interfacies disposita sit.

![Imago tituli: Colonia nocturna in Kepler-442 b](../images/titelbild.jpg)

## 1. Propositum ludi

Coloniam in planeta alieno ducis. Contra famem, aquae inopiam, oxygenii inopiam, energiae inopiam, morbos et animalia fera pugnans, sedes tua de orbe in orbem crescit.

- **Expeditio:** tres missiones, quae una post aliam aperiuntur.
  - **Descensus** (tirocinium): propositum 60 incolae, brevis introductio in terram, fodinas et conexiones.
  - **Eruptio:** propositum 75 incolae, initium cum aedificiis praeparatis et saepe.
  - **Constantia:** propositum 90 incolae, colonia magna sub condicionibus duris.
- **Ludus liber:** arca harenae sine proposito missionis. Ab 100 incolis propositum attactum habetur, sed aedificare pergere potes.
- **Ludus multorum:** 2–4 lusores in communi planeta. Numerus orbium ex modo ludi venit (Celer 8, Sollemnis 16, Difficilis 24) Deinde simul luditis, et unus victor non est.

Missio vincitur simulac populatio destinata attingitur. Amittitur cum nemo incola iam vivit.

## 2. Pagina initialis

Satus tegumentum cum parvo "Ave" aperit. Tum linguam tuam cum lingua globulis elige (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). Linguis Arabica et Hebraica interfacies a dextra ad sinistram currit. Si navigatrum non refert linguam sustentatam, Anglica defalta est.

Deinde unum ex tribus optionibus elige:

- **Novus ludus unius lusoris:** aperit praeparationem novae coloniae. Ibi nomen tuum et nomen coloniae ponis, planetam et modum ludi pro ludo libero eligis, et expeditionem aut ludum liberum incipis. Sine ratione, primum introitus aut creatio rationis apparet.
- **Ludum unius lusoris pergere:** aperit ludos servatos cum autoservatione et ad 10 locos proprios servatos per rationem. Ludus post paene quamque actionem sponte servatur. Cum "Servare" locum tuum proprium creas. Sine ratione, primum introitus apparet.
- **Modus ludi multorum:** aperit paginam ludi multorum. Ibi conclave creas aut cum codice conclavis adis. Hospes modum ludi creando conclave eligit. In pagina publica, ludus multorum sine servo proprio currit; localiter `node server.js` opus est.

Plura:

- **Rationes:** rationem crea aut intra cum nomine usoris et codice. Codex semel ostenditur et tamquam tessera valet. Eum diligenter serva. Rationes et ludi servati tantum in navigatro exsistunt (localStorage). Si data navigatri deleveris, perierunt. Ludus multorum ratione non eget.
- **Expeditio:** index missionum cum progressu. Missio tantum post victam priorem aperitur.
- **Modus ludi:** in ludo libero et ludo multorum Celerem, Sollemnem aut Difficilem eligis. Modus copias initiales et consumptum ponit, in ludo multorum etiam numerum orbium; expeditio valores fixos habet.
- **Dux in pagina initiali:** clavis "Ducem ludi legere" inter electionem linguae et tres optiones ludi ducem in lingua electa aperit, sine ludo incipiendo.
- **Dux in ludo:** clavis "Dux" summo in capite ducem ludi in lingua electa aperit, sine ludo relinquendo. Eum claude cum "Claudere", `Esc` aut tactu iuxta.
- **Lingua:** pagina initialis 44 claves linguarum ostendit; linguis Arabica et Hebraica interfacies a dextra ad sinistram currit. In ludo linguam summo dextro mutas. "Retro" te ex quolibet subfenestra ad paginam initialem reducit.

## 3. Planetae

Quisque planeta suam terram, suas fodinas et suum fontem aquae habet.

| Planeta | Atmosphaera | Aqua | Animalia | Lineamenta propria |
| --- | --- | --- | --- | --- |
| Kepler-442 b | tenuis, cum oxygenio | glacies | sunt | turbinae ventosae funguntur, saepe opus est, fodinae aequatae |
| Gaia-7 | spiritui idonea | paludes | sunt | antliae paludium in tesseris paludium, fodinae paulo uberes, pauciores crateres |
| Erebus-9 | densa, sine oxygenio | putei profundi | non sunt | antliae putei profundi, multi crateres, fodinae minerales uberes, saepe non opus est |
| Nyx-4 | nulla | glacies | non sunt | turbinae ventosae clausae, energia tantum ex basi et ordinibus solaribus venit, fodinae silicii uberes, saepe non opus est |

Genera terrae: **saxum**, **regolithum**, **harena**, **crater** et, in Gaia-7, **palus**. Crateres semper clausi sunt. Fodinae sunt **minera**, **silicium** et **glacies** (tantum in planetis glacialibus). In quamque fodinam semel tantum aedificari potest; numerus fodinarum in tabula finitus est.

## 4. Moderatores

- **Mus aut digitus:** in tabula aedificandi elige genus, deinde tange cardinem aedificii, deinde tange tesseram in tabula. Tactus aedificii exstantis informationem aedificii aperit.
- **Abrogare:** `Esc` aut alius tactus in eodem cardine aedificii.
- **Claves breves:** `1` ad `6` cardines aedificiorum generis aperti eligunt. `N` orbem proximum incipit.
- **Tabula per claviaturam:** preme `Tab` ut tabulam focuses, claves sagittarum cursorem movent, `Enter` aut `Space` in tessera aedificat aut eam eligit. Preme `M` aut utere clavi "Ad tabulam ire" ut undecumque ad tabulam redeas.
- **Lector scaenae et focus:** `Tab` ad omnes claves, campos et tabulam pervenit; primus focus est "Ad contentum praecipuum transire". Lineae focus visibiles locum praesentem ostendunt. Virgae progressus, nuntii status et campus sub cursuore tabulae lectori scaenae titulantur. Ubi tabula focusing accipit et in omni motu cursoris, tessera per nuntium separatum legitur. Planetae et genera aedificiorum clavis sagittarum mutari possunt.
- **Mobilis:** in scaenis angustis tabula aedificandi directe sub tabula iacet; ratio et columna lateralis infra sequuntur. Textus et claves maiores sunt ad meliorem legendi facilitatem et tactum regendum. In tirocinio (missione Descensus) adiutor tirocinii in scaenis angustis directe sub tabula, inter tabulam et tabulam aedificandi, stat; in scaenis magnis in columna laterali manet.
- Claves breves tantum in ludo currenti funguntur, neque dum in campo initus scribis.
- **Magnitudo et motus tabulae:** Tabula 22 × 18 tesseris constat; ad 100 % 16 × 12 tesseras vides et per tabulam ire debes. Rota muris, digitis duobus aut clavibus `+` et `−` tabulam in propius atque longius spectas (usque ad 300 %). Tabulam trahendo (sinistro, dextro, medio muris punctione aut uno digito) partem visam moves, etiam ad 100 %. Bullae perlucidae sagittarum supra, infra, a sinistra et a dextra margine tabulae tabulam uno tessera movent. Bullae in imo dextro angulo tabulae magnitudinem ostendunt et eam uno pulsu ad 100 % restituunt (clavis `0`).

## 5. Ordo orbis

Orbis ordine fixo currit simulac "Orbis proximus" premis aut `N` scribis:

1. Aedificia materias primas, energiam et aquam producunt et consumunt.
2. Cibus et oxygenium consumuntur; inopiae satisfactionem et valetudinem minuunt. Medicina tantum in infectionibus consumitur.
3. Eventus accidere possunt (impetus animalium, infectiones, lucra).
4. Partus et adultitas: liberi post 3 orbes adulti fiunt et deinde familias incipiunt.
5. Sustentatio: quodque aedificium singulis duobus orbibus 1 metallum solvit, alternis: dimidia pars aedificiorum hoc orbe solvit, altera pars proximo. Sine metallo aedificium ateritur et ad 0 % ruina fit.
6. Orbis uno augetur.

**Praedictio** et **ratio** a dextra ostendunt quid ante orbem futurum sit. Linea indicii sub tabula errores et consequentias explicat.

## 6. Materiae primae et ostensiones

**Modi ludi (ludus liber et ludus multorum):** modus copias initiales et consumptum per hominem scabit. Numerus orbium tantum in ludo multorum valet; ludus liber terminum orbium non habet. Expeditio valoribus fixis utitur.

| Modus | Orbes (ludus multorum) | Copiae initiales | Consumptus per hominem |
| --- | --- | --- | --- |
| Celer | 8 | ×1.5 (270 O₂, 390 cibus, 360 aqua, 120 energia, 90 metallum, 12 semiconductores) | ×1.0 |
| Sollemnis | 16 | ×1.0 (180 O₂, 260 cibus, 240 aqua, 80 energia, 60 metallum, 8 semiconductores) | ×0.6 |
| Difficilis | 24 | ×0.8 (144 O₂, 208 cibus, 192 aqua, 64 energia, 48 metallum, 6 semiconductores) | ×0.6 |

Factor copiarum initialium etiam ad medicinam, mineram, silicium et glaciem pertinet (Sollemnis: 4 / 2 / 2 / 2). Consumptus per hominem ad cibum, aquam et oxygenium pertinet et sursum rotundatur; sustentatio aedificiorum et consumptus habitationum immutati manent. Expeditio ×1.0 adhibet.

- **O₂ (oxygenium):** quisque incola 1 O₂ per orbem spirat (multiplicatum factore modi), et quaeque habitatio 1 O₂ extra eget. Si copia ad 0 cadit, incola moritur.
- **Cibus:** adulti 2, liberi 1 cibum per orbem edunt (multiplicatum factore modi). Inopia satisfactionem et valetudinem minuit.
- **Aqua:** adulti 2, liberi 1 aquam per orbem egent (multiplicatum factore modi). Aqua ad incolas tantum in basi et habitationibus conexis pervenit. Quaeque habitatio 1 aquam eget, et viridaria clinicaeque aquam quoque consumunt. Si aqua non sufficit, primum hominibus, deinde domibus, deinde viridariis clinicisque providetur.
- **Energia:** basis 20 energiam per orbem praebet. In inopia energiae officinae media vi funguntur.
- **Medicina et valetudo:** clinica medicinam producit et valetudinem auget. Medicina ab infectionibus protegit.
- **Minera, silicium, glacies:** in fodinis et in exhaustore glaciei extrahuntur et in ustrina, officina semiconductorum et officina aquae tractantur.
- **Metallum et semiconductores:** materia aedificandi paene omnibus aedificiis et refectionibus.
- **Aqua sordida et purgamenta:** aqua sordida a hominibus et domibus venit, purgamenta ab hominibus et officinis in opere. Nimis multa aqua sordida periculum infectionis auget, nimis multa purgamenta hygienam minuunt.

## 7. Aedificia

Aedificia ludendo aperiuntur: initio solum habitatio oxygenii praesto est (cum lateribus conexionis). Primum aedificium proxima aperit; ruina nihil reclaudit. Habitatio oxygenii → Habitatio, Viridarium, Saepes salutifera, Ordo solaris, Officina aquae, Exhaustor glaciei/Antlia putei profundi/Antlia paludis; Ordo solaris → Turbina ventosa; Habitatio → Fodina mineralis; Fodina mineralis → Lapicidina silicii, Ustrina; Lapicidina silicii + Ustrina → Officina semiconductorum; Habitatio + Viridarium → Clinica et Laboratorium; Officina aquae + Habitatio → Purificatorium aquae sordidae; Viridarium + Officina aquae → Statio rediviva; Officina semiconductorum + Clinica et Laboratorium → Research Lab.

Omnia aedificia conexione ad basim egent, praeter ipsam basim. Aedificia directe iuxta basim aut iuxta aedificium conexum sponte conectuntur. Ad intervalla explenda **tesseras conexionis** (2 metallum) ponis. Tessera conexionis viam, funem electricum et aquaeductum simul fert. Aedificia conexionem porro tradunt. Aedificia numquam demoliri possunt; ad 0 % condicionis ruinae sunt et refici possunt.

Valores per orbem valent. "Inopia" inopiam energiae significat (media vis).

| Aedificium | Sumptus | Operarii | Effectus | Consumptus | Terra |
| --- | --- | --- | --- | --- | --- |
| Habitatio | 6 metallum, 1 semiconductor | 0 | +15 energia, +10 domus, +2 satisfactio | 1 O₂, 1 aqua | saxum, regolithum |
| Habitatio oxygenii | 6 metallum, 2 semiconductores | 2 | +40 O₂ (inopia: +20) | 6 energia | saxum |
| Viridarium | 5 metallum, 1 semiconductor | 2 | +40 cibus, +3 O₂ (inopia: +20, +0) | 10 aqua, 6 energia | regolithum, harena |
| Clinica et Laboratorium | 8 metallum, 2 semiconductores | 2 | +2 medicina, +3 valetudo (inopia: +0) | 4 aqua, 4 energia | saxum, regolithum |
| Ordo solaris | 4 metallum, 2 semiconductores | 1 | +25 energia | – | harena, regolithum |
| Turbina ventosa | 5 metallum, 1 semiconductor | 1 | +20 energia (tantum cum atmosphaera) | – | saxum, regolithum |
| Fodina mineralis | 6 metallum | 2 | +8 minera (inopia: +4) | 6 energia | saxum, regolithum cum minera |
| Lapicidina silicii | 6 metallum | 2 | +3 silicium (inopia: +2) | 6 energia | harena, regolithum cum silicio |
| Exhaustor glaciei | 5 metallum | 2 | +4 glacies (inopia: +2) | 6 energia | saxum, regolithum cum glacie |
| Ustrina | 6 metallum | 2 | ad 5 vices: 4 minera → 6 metallum (inopia: 2 minera → 3 metallum) | 6 energia | saxum, regolithum |
| Officina semiconductorum | 8 metallum | 2 | ad 5 vices: 4 silicium → 1 semiconductor | 6 energia | saxum, regolithum |
| Officina aquae | 6 metallum, 1 semiconductor | 2 | ad 5 vices: +20 aqua per vicem (inopia: +10); glacies: 2 glacies per vicem; planetae liquidi: 1 vices per antliam | 6 energia | saxum, regolithum |
| Antlia putei profundi | 5 metallum | 2 | 1 vicem aquae crudae pro officina aquae praebet | 6 energia | saxum, regolithum, harena (Erebus-9) |
| Antlia paludis | 5 metallum | 2 | 1 vicem aquae crudae pro officina aquae praebet | 6 energia | tantum tessera paludis (Gaia-7) |
| Purificatorium aquae sordidae | 8 metallum, 1 semiconductor | 2 | purificat 120 aquae sordidae → 80 aqua (inopia: 60 → 40) | 6 energia | saxum |
| Statio rediviva | 8 metallum, 1 semiconductor | 2 | purificat 60 purgamentorum → 2 metallum (inopia: 30 purgamenta → 0 metallum) | 6 energia | saxum, regolithum |
| Conexio | 2 metallum | 0 | via, funis et aquaeductus in una tessera | – | non crater, non palus |
| Saepes salutifera | 4 metallum | 0 | coloniam claudit tesseris saepium, aedificiis et margine campi | – | tessera vacua (non crater, non palus) aut aedificium (etiam in palude) |

Sustentatio: quodque aedificium in opere singulis duobus orbibus 1 metallum solvit. Sine metallo attritio crescit. Refectio constat 1 metallum per quodque 20 % condicionis deficientis inceptum, ad summum 5 metallum.

### Regulae saepium

- Tesserae saepium cum tesseris saepium vicinis et cum aedificiis iunguntur.
- Saepes in aedificio et aedificium in tessera saepis licent. Ambo tamquam murus habentur.
- Saepes quae ad marginem campi desinit ibi clausa est.
- Colonia tuta est cum basis et omnia aedificia intra aream clausam iacent et extra terra libera adhuc est. Unica saepes in angulo nihil claudit.
- In planetis sine animalibus (Erebus-9, Nyx-4) saepe non opus est.

## 8. Populatio et operarii

- **Domus:** basis 50 loca praebet, quaeque habitatio +10. Ostensio occupationem et hygienam monstrat. 80–100 % capacitatis provisae optima habentur et satisfactionem dant. Supra ea confertio est et satisfactionem, valetudinem et hygienam minuit.
- **Aqua et domus:** habitatio non conexa provisa non habetur. Postulatio aquae incolarum ab hominibus provisis pendet.
- **Liberi, aetas et partus:** adulti singulis orbibus 1 anno senescunt et post 30 orbes senectute moriuntur (incolae primi aequaliter distributi sunt). Partus etiam sine domibus liberis pergunt et multitudinem nimiam efficiunt: ea satisfactionem, valetudinem et munditiam minuit. Politica ut natalium moderatio contra multitudinem nimiam adiuvat. Liberi post 3 orbes adulti fiunt.
- **Operarii:** quodque aedificium operariis eget (vide tabulam). Si adulti ad omnia munera non sufficiunt, omnes officinae pro portione debilius funguntur (efficientia = adulti ÷ munera). Informatio aedificii proventum actualem et centesimam ostendit.
- **Purgamenta et hygiena:** homines et officinae in opere purgamenta producunt. Statio rediviva ea purificat. Supra 100 purgamenta hygiena cadit; cum plurimis purgamentis valetudo quoque cadit.

## 9. Politica

Unam politicam quolibet tempore eligis. Statim in orbem proximum valet.

| Politica | Effectus |
| --- | --- |
| Aequata | Nulla commoda, nulla incommoda |
| Copia | +2 cibus, +2 aqua, +1 O₂ per orbem |
| Dilatatio | +25 % minera, silicium, glacies, metallum et semiconductores (sursum rotundata) |
| Salus | +2 valetudo, impetus animalium 2 gradibus debiliores, infectiones 1 medicina minus egent (saltem 1) |
| Familia | +50 % progressus partus, +1 satisfactio per orbem |
| Separatio sexuum | −50 % progressus partus, −2 satisfactio per orbem (respondens Familiae) |
| Natalium moderatio | −75 % partus · −3 satisfactio |
| Quarantena | −55 % effectus, −4 satisfactio; pandemias tardat et pestilentias breviat |

## 10. Eventus

In planetis cum animalibus, animalia oppugnare possunt. Saepes clausa ea arce. Infectiones medicinam et valetudinem constant; clinicae et hygiena iuvant. Missiones eventus fixos certis orbibus habent; praedictio ostendit quid in orbe praesenti minetur.

Fabulae parvae coloniam quolibet tempore ferire possunt: casus in opere, ludus periculosus, homicida, aedificium explodens aut lapsus oxygenii. Quaedam incolas necant. Politica Salus periculum casuum minuit et custodes homicidam capiunt. Pandemia sine vaccino oritur et plures orbes durat. Sine solitudine incolas singulis orbibus necat. Politica Quarantena propaginem tardat, pestilentiam breviat et mortes ad partem exiguam minuit – sed omnia aedificia tum tantum 45 % effectu laborant (−55 % productivitas) et satisfactio 4 per orbem decrescit. Durante pandemia partus cessant.

Ictus cometae caelum per 3 orbes obscurat: ordines solares nullam energiam praebent et solum turbinae ventosae et habitationes energiam adhuc suppeditant (in planetis sine atmosphaera solum basis et habitationes). Terrae motus multa aedificia simul laedit; aliqua ruinae fiunt et reficienda sunt. Politica Salus periculum utriusque minuit.

Fortunae eventus positivi sunt contra casus. Unam fortunam ad summum per orbem est, et numquam eodem orbe quo casus, oppugnatio animalium, infectio aut pandemia. Navis oneraria e Terra cibum, aquam et dulcia affert – satisfactio crescit. Benedictio messis plus cibi affert. Imber meteororum metallum et semiconductores praebet. Frequentia nuptiarum satisfactionem et progressum partus auget. Festum spontaneum satisfactionem auget et aliquid cibi consumit. Turma medica e Terra medicinam affert et valetudinem meliorem facit. Praedictio occasionem proprio loco ostendit; in disciplina nulla fortuna est.

## 11. Ludus multorum

1. Aperi paginam publicam <https://exo-manager.freebuff.site>. Servus ludi multorum ibi iam inclusus est. Localiter eum `node server.js` incipe et ludum per inscriptionem servi aperi (ex. gr. `http://localhost:3000`).
2. In pagina initiali sub "Ludus multorum" nomen tuum scribe, planetam, numerum lusorum (2–4) et modum ludi elige et preme "Conclave creare". Codicem conclavis 5 litterarum accipis.
3. Alii lusores codice conclavis adeunt.
4. Hospes ludum incipit.

Regulae in ludo multorum:

- Omnes in eodem planeta ludunt. Quaeque tessera et quaeque fodina ab uno lusore tantum adhiberi potest. Fodinae copiam communem habent et ab omnibus lusoribus simul effodiuntur.
- Quisque lusor suam basim et suum statum ludi habet. In area tua aedificas; servus quamque actionem inspicit.
- **Commercium:** copias offer aut oblationem accipe. Ad 5 oblationes apertas per lusorem possibiles sunt. Commercia aequa utrique parti +3 satisfactionem dant; oblationes iniquae 5 satisfactionem mittenti auferunt.
- **Orbes:** ubi finieris, preme "Paratus ad orbem proximum". Orbis incipit simulac omnes parati sunt. Lusor qui per plus quam 15 secundas nullum signum vitae mittit (ex. gr. quod navigatrum clausum est) paratus habetur et orbem non impedit. Si omnes lusores absunt, nullus orbis pergit.
- Numerus orbium ex modo ludi venit: Celer 8, Sollemnis 16, Difficilis 24. Post ultimum orbem coloniae simul aestimantur; unus victor non est.
- Ratione non opus est: ludus multorum sedem tuam in navigatro meminit. Post renovationem (F5) sponte ad idem conclave et sedem tuam redis, dum ludus currit.
- **Nexus sessionis:** in vestibulo et in ludo, "Nexum sessionis exscribere" nexum exscribit qui codicem conclavis et accessum tuum personalem continet. Eum in eodem aut alio navigatro aperi (ex. gr. alia tabella aut instrumento) ut ut idem lusor pergas. Accessus in fragmento URL post `#` sedet neque ad servum tamquam pars inscriptionis mittitur; ludus eum tantum in capite `Authorization` aut in corpore petitionis mittit. Nexum cum aliis lusoribus ne partitus sis, ne sedem tuam occupent.

## 12. Servare et rationes

- Ludus post quamque actionem sponte in navigatro servatur.
- Cum "Servare" etiam tuum ludum servatum creas (ad 10).
- Rationes localiter navigatro devinciuntur: nomen usoris et codex 8 characterum (forma `XXXX-XXXX`). Codex tamquam tessera tractatur et semel tantum ostenditur.
- Conclavia ludi multorum et status ludi in servo servantur (localiter in plica `data/`, in pagina publica in datorum basi D1); navigatrum tantum sedem et sessionem tuam meminit.

## 13. Consilia initii

1. Primum habitationem aedifica pro pluribus domibus et satisfactione.
2. Para energiam (ordinem solarem aut turbinam ventosam) et fontem aquae cum officina aquae.
3. Viridarium pro cibo et habitationem oxygenii aedifica antequam copiae deficiant.
4. Aedificia in catena conecte aut directe iuxta se pone.
5. Metallum pro sustentatione et refectionibus serva.
6. In planetis cum animalibus saepem clausam circa basim et omnia aedificia aedifica antequam primi impetus animalium veniant.
7. Praedictionem et lineam indicii ante quemque orbem vide.

## 14. Structura technica (pro auctoribus programmaturae)

- `js/logic.js` regulas et calculationes continet et in Node quoque currit (pro servo et probationibus).
- `js/render.js` tabulam pingit. Animationes lentae per temporis mensuram, non per quamque imaginem, currunt.
- `js/main.js` interfaciem, initum, statum ludi et ludum multorum conectit.
- `server.js` tantum elementis Node internis utitur (`http`, `fs`, `path`, `crypto`, `zlib`) et capita securitatis tradit, inter quae Content Security Policy. Ad ludum localem et probationes destinatur.
- `worker.js` eundem ludum et eandem API ludi multorum ad Freebuff Sites (Cloudflare Worker) affert. Conclavia ibi in datorum basi D1 `DB` servantur.
- Terminationes ludi multorum: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. Nuntii pro renovationibus vivis per Server-Sent Events (stream) currunt, tessera in capite `Authorization` it.
- Locus repositorii datorum ludi multorum localis: `data/multiplayer.json` (mutabilis per `EXO_DATA_DIR`).
- `scripts/build.js` scripta ex `js/` sine dependentiis in `js/app.bundle.js` colligit. Plicae linguarum in `js/lang/` non in fasciculum coniunguntur, sed initio et lingua mutata singulatim leguntur. Post quamque mutationem scriptorum vel textuum `node scripts/build.js` exsequere.
- Dux in ludo et bulla in pagina prima «Ducem ludi legere» (inter electionem linguae et optiones ludi) plicas Markdown ex `docs/` legunt (in pagina publica sub `/docs/`); parvum programmatum in `js/main.js` eas in HTML tutum vertit.
- Versiones: `VERSION`, `CHANGELOG.md` et signa Git `vMAJOR.MINOR.PATCH` (vide README).

## 15. Licentia

Exo-Manager – Copyright © 2026 Digiseb. Programmatura libera sub Licentia Publica Generali GNU, versione 3 (`GPL-3.0-only`). Vide [`LICENSE`](../LICENSE).
