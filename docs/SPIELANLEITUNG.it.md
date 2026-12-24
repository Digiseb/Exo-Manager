# Exo-Manager – Guida del gioco e documentazione

[English](SPIELANLEITUNG.en.md) · [Deutsch](SPIELANLEITUNG.md) · [Français](SPIELANLEITUNG.fr.md) · [Español](SPIELANLEITUNG.es.md) · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · [Klingon](SPIELANLEITUNG.tlh.md) · **Italiano** · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · [Suomi](SPIELANLEITUNG.fi.md) · [Polski](SPIELANLEITUNG.pl.md) · [Dansk](SPIELANLEITUNG.da.md) · [Nederlands](SPIELANLEITUNG.nl.md) · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · [Slovenščina](SPIELANLEITUNG.sl.md) · [Čeština](SPIELANLEITUNG.cs.md) · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · [Hrvatski](SPIELANLEITUNG.hr.md)

Questa guida descrive come si gioca a Exo-Manager, quali regole valgono e come è organizzata l'interfaccia.

![Immagine di copertina: una colonia notturna su Kepler-442 b](../images/titelbild.jpg)

## 1. Scopo del gioco

Guidi una colonia su un pianeta alieno. Lottando contro fame, carenza d'acqua, carenza di ossigeno, carenza di energia, malattie e animali selvatici, il tuo insediamento cresce di turno in turno.

- **Campagna:** tre missioni che si sbloccano una dopo l'altra.
  - **Atterraggio** (tutorial): obiettivo 60 abitanti, una breve introduzione a terreno, giacimenti e collegamenti.
  - **Ripartenza:** obiettivo 75 abitanti, si parte con edifici già pronti e una recinzione.
  - **Tenacia:** obiettivo 90 abitanti, una colonia grande in condizioni difficili.
- **Gioco libero:** sandbox senza obiettivo di missione. Da 100 abitanti l'obiettivo conta come raggiunto, ma puoi continuare a costruire.
- **Multigiocatore:** 2–4 giocatori su un pianeta condiviso. Il numero di turni dipende dalla modalità di gioco (Veloce 8, Standard 16, Difficile 24) Poi giocate insieme e non c'è un solo vincitore.

Una missione è vinta appena si raggiunge la popolazione obiettivo. È persa quando non è più vivo nessun abitante.

## 2. Pagina iniziale

La schermata iniziale si apre con un piccolo "Benvenuto". Quindi scegli la tua lingua con i pulsanti della lingua (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). Con l'arabo e l'ebraico l'interfaccia va da destra a sinistra. Se il browser non segnala alcuna lingua supportata, per impostazione predefinita è selezionato l'inglese.

Poi scegli una delle tre opzioni:

- **Nuovo giocatore singolo:** apre la configurazione di una nuova colonia. Lì imposti il tuo nome e il nome della colonia, scegli un pianeta e una modalità di gioco per il gioco libero e avvii la campagna o il gioco libero. Senza account compare prima l'accesso o la creazione dell'account.
- **Continua giocatore singolo:** apre le partite salvate con il salvataggio automatico e fino a 10 spazi di salvataggio propri per account. Dopo quasi ogni azione il gioco salva automaticamente. Con "Salva" crei uno spazio tuo. Senza account compare prima l'accesso.
- **Modalità multigiocatore:** apre la pagina multigiocatore. Lì crei una stanza o entri con un codice stanza. L'host sceglie la modalità di gioco quando crea la stanza. Sul sito pubblicato il multigiocatore funziona senza server proprio; in locale serve `node server.js`.

Altre informazioni:

- **Account:** crea un account oppure accedi con nome utente e codice. Il codice viene mostrato una sola volta e vale come password. Conservalo con cura. Account e salvataggi esistono solo nel browser (localStorage). Se cancelli i dati del browser, spariscono. Il multigiocatore non richiede un account.
- **Campagna:** elenco delle missioni con i progressi. Una missione si sblocca solo dopo aver vinto la precedente.
- **Modalità di gioco:** nel gioco libero e nel multigiocatore scegli Veloce, Standard o Difficile. La modalità stabilisce risorse iniziali e consumi e, nel multigiocatore, anche il numero di turni; la campagna ha valori fissi.
- **Guida sulla pagina iniziale:** il pulsante "Leggi la guida del gioco" tra la scelta della lingua e le tre opzioni di gioco apre la guida nella lingua scelta senza avviare una partita.
- **Guida nel gioco:** il pulsante "Guida" in alto nell'intestazione apre la guida del gioco nella lingua scelta senza uscire dalla partita. Si chiude con "Chiudi", `Esc` o un clic accanto.
- **Lingua:** la pagina iniziale mostra 44 pulsanti di lingua; con l'arabo e l'ebraico l'interfaccia va da destra a sinistra. Nel gioco cambi lingua in alto a destra. "Indietro" ritorna da qualsiasi sottofinestra alla schermata iniziale.

## 3. I pianeti

Ogni pianeta ha un proprio terreno, propri giacimenti e una propria fonte d'acqua.

| Pianeta | Atmosfera | Acqua | Animali | Particolarità |
| --- | --- | --- | --- | --- |
| Kepler-442 b | sottile, con ossigeno | ghiaccio | sì | funzionano le turbine eoliche, serve la recinzione, giacimenti equilibrati |
| Gaia-7 | respirabile | stagni | sì | pompe per stagno sulle caselle di stagno, giacimenti un po' più ricchi, meno crateri |
| Erebus-9 | densa, senza ossigeno | pozzi profondi | no | pompe per pozzo profondo, molti crateri, ricchi giacimenti di minerale, nessuna recinzione necessaria |
| Nyx-4 | nessuna | ghiaccio | no | turbine eoliche bloccate, l'energia viene solo dalla base e dai pannelli solari, ricchi giacimenti di silicio, nessuna recinzione necessaria |

Tipi di terreno: **roccia**, **regolite**, **sabbia**, **cratere** e, su Gaia-7, **stagno**. I crateri sono sempre bloccati. I giacimenti sono **minerale**, **silicio** e **ghiaccio** (solo sui pianeti di ghiaccio). Su ogni giacimento si può costruire una sola volta; il numero di giacimenti sulla mappa è limitato.

## 4. Controlli

- **Mouse o dito:** nella barra di costruzione scegli una categoria, poi clicca una scheda edificio, poi clicca una casella sulla mappa. Un clic su un edificio esistente apre le informazioni dell'edificio.
- **Annulla:** `Esc` oppure un altro clic sulla stessa scheda edificio.
- **Tasti rapidi:** da `1` a `6` selezionano le schede edificio della categoria aperta. `N` avvia il turno successivo.
- **Mappa da tastiera:** premi `Tab` per portare il focus sulla mappa, usa i tasti freccia per muovere il cursore e `Invio` o `Spazio` per costruire sulla casella o selezionarla. Premi `M` o usa il pulsante "Vai alla mappa" per tornare alla mappa da qualsiasi punto.
- **Lettore di schermo e focus:** `Tab` raggiunge tutti i pulsanti, i campi e la mappa; il primo focus è "Vai al contenuto principale". Contorni di focus visibili mostrano la posizione attuale. Barre di avanzamento, messaggi di stato e la casella sotto il cursore della mappa sono etichettati per i lettori di schermo. Quando la mappa riceve il focus e a ogni spostamento del cursore, la casella viene letta tramite un annuncio separato. Pianeti e categorie di edifici si cambiano con i tasti freccia.
- **Mobile:** sugli schermi stretti la barra di costruzione sta direttamente sotto la mappa; bilancio e barra laterale seguono sotto. Testi e pulsanti sono più grandi per una migliore leggibilità e per il controllo tattile. Nel tutorial (missione Atterraggio), l'assistente del tutorial si trova sugli schermi stretti direttamente sotto la mappa, tra la mappa e la barra di costruzione; sugli schermi grandi resta nella barra laterale.
- I tasti rapidi funzionano solo durante una partita in corso e non mentre si digita in un campo di testo.
- **Zoom e spostamento della mappa:** La mappa è di 22 × 18 caselle; al 100 % vedi 16 × 12 caselle e devi spostarti sulla mappa. Con la rotellina del mouse, un gesto con due dita o i tasti `+` e `−` ingrandisci e riduci la mappa (fino al 300 %). Trascina la mappa con il pulsante sinistro, destro o centrale del mouse (o con un dito) per spostare la visuale, anche al 100 %. I pulsanti con le frecce trasparenti in alto, in basso, a sinistra e a destra sul bordo della mappa spostano la mappa di una casella ciascuno. I pulsanti in basso a destra sulla mappa mostrano lo zoom e lo riportano a 100 % con un clic (tasto `0`).

## 5. Svolgimento di un turno

Un turno segue un ordine fisso appena premi "Turno successivo" o digiti `N`:

1. Gli edifici producono e consumano materie prime, energia e acqua.
2. Si consumano cibo e ossigeno; le carenze abbassano soddisfazione e salute. La medicina si consuma solo durante le infezioni.
3. Possono verificarsi eventi (attacchi di animali, infezioni, colpi di fortuna).
4. Nascite e passaggio all'età adulta: i bambini diventano adulti dopo 3 turni e poi formano famiglie.
5. Manutenzione: ogni edificio paga 1 metallo ogni due turni, a scaglioni: metà degli edifici paga questo turno, l'altra metà il successivo. Senza metallo l'edificio si usura e allo 0 % diventa una rovina.
6. Il turno aumenta di uno.

La **previsione** e il **bilancio** a destra mostrano cosa succederà prima del turno. La riga dei suggerimenti sotto la mappa spiega errori e conseguenze.

## 6. Materie prime e indicatori

**Modalità di gioco (gioco libero e multigiocatore):** la modalità scala le risorse iniziali e il consumo per persona. Il numero di turni vale solo nel multigiocatore; il gioco libero non ha limite di turni. La campagna usa valori fissi.

| Modalità | Turni (multigiocatore) | Risorse iniziali | Consumo per persona |
| --- | --- | --- | --- |
| Veloce | 8 | ×1,5 (270 O₂, 390 cibo, 360 acqua, 120 energia, 90 metallo, 12 semiconduttori) | ×1,0 |
| Standard | 16 | ×1,0 (180 O₂, 260 cibo, 240 acqua, 80 energia, 60 metallo, 8 semiconduttori) | ×0,6 |
| Difficile | 24 | ×0,8 (144 O₂, 208 cibo, 192 acqua, 64 energia, 48 metallo, 6 semiconduttori) | ×0,6 |

Il fattore delle risorse iniziali vale anche per medicina, minerale, silicio e ghiaccio (Standard: 4 / 2 / 2 / 2). Il consumo per persona vale per cibo, acqua e ossigeno e viene arrotondato per eccesso; la manutenzione degli edifici e il consumo degli habitat restano invariati. La campagna usa ×1,0.

- **O₂ (ossigeno):** ogni abitante respira 1 O₂ per turno (moltiplicato per il fattore della modalità) e ogni habitat ha bisogno di 1 O₂ in più. Se le scorte scendono a 0, un abitante muore.
- **Cibo:** gli adulti mangiano 2, i bambini 1 cibo per turno (moltiplicato per il fattore della modalità). Una carenza abbassa soddisfazione e salute.
- **Acqua:** gli adulti hanno bisogno di 2, i bambini di 1 acqua per turno (moltiplicato per il fattore della modalità). L'acqua arriva solo agli abitanti nella base e negli habitat collegati. Ogni habitat ha bisogno di 1 acqua e anche serre e cliniche consumano acqua. Se l'acqua non basta, si riforniscono prima le persone, poi le abitazioni, poi serre e cliniche.
- **Energia:** la base fornisce 20 energia per turno. Durante una carenza di energia gli impianti funzionano a metà potenza.
- **Medicina e salute:** la clinica produce medicina e aumenta la salute. La medicina protegge dalle infezioni.
- **Minerale, silicio, ghiaccio:** estratti nelle miniere e nell'estrattore di ghiaccio e lavorati nella fonderia, nella fabbrica di semiconduttori e nell'impianto idrico.
- **Metallo e semiconduttori:** materiale da costruzione per quasi tutti gli edifici e per le riparazioni.
- **Acque reflue e rifiuti:** le acque reflue vengono dalle persone e dalle abitazioni, i rifiuti dalle persone e dagli impianti in funzione. Troppe acque reflue aumentano il rischio d'infezione, troppi rifiuti abbassano l'igiene.

## 7. Edifici

Gli edifici si sbloccano giocando: all'inizio è disponibile solo l'habitat per l'ossigeno (più le caselle di collegamento). La prima costruzione sblocca gli edifici successivi; una rovina non blocca nulla. Habitat per ossigeno → Habitat, Serra, Recinzione di sicurezza, Pannello solare, Impianto idrico, Estrattore di ghiaccio/Pompa per pozzo profondo/Pompa per stagno; Pannello solare → Turbina eolica; Habitat → Miniera di minerale; Miniera di minerale → Cava di silicio, Fonderia; Cava di silicio + Fonderia → Fabbrica di semiconduttori; Habitat + Serra → Clinica e laboratorio; Impianto idrico + Habitat → Impianto acque reflue; Serra + Impianto idrico → Stazione di riciclaggio; Fabbrica di semiconduttori + Clinica e laboratorio → Laboratorio di ricerca.

Tutti gli edifici hanno bisogno di un collegamento alla base, tranne la base stessa. Gli edifici direttamente accanto alla base o accanto a un edificio collegato sono collegati automaticamente. Per gli spazi vuoti posi **caselle di collegamento** (2 metallo). Una casella di collegamento trasporta insieme strada, cavo elettrico e tubazione idrica. Gli edifici trasmettono il collegamento. Gli edifici non vengono mai demoliti; allo 0 % di condizione sono rovine e si possono riparare.

I valori valgono per turno. "Carenza" significa carenza di energia (metà potenza).

| Edificio | Costo | Lavoratori | Effetto | Consumo | Terreno |
| --- | --- | --- | --- | --- | --- |
| Habitat | 6 metallo, 1 semiconduttore | 0 | +15 energia, +10 abitazioni, +2 soddisfazione | 1 O₂, 1 acqua | roccia, regolite |
| Habitat per ossigeno | 6 metallo, 2 semiconduttori | 2 | +40 O₂ (carenza: +20) | 6 energia | roccia |
| Serra | 5 metallo, 1 semiconduttore | 2 | +40 cibo, +3 O₂ (carenza: +20, +0) | 10 acqua, 6 energia | regolite, sabbia |
| Clinica e laboratorio | 8 metallo, 2 semiconduttori | 2 | +2 medicina, +3 salute (carenza: +0) | 4 acqua, 4 energia | roccia, regolite |
| Pannello solare | 4 metallo, 2 semiconduttori | 1 | +25 energia | – | sabbia, regolite |
| Turbina eolica | 5 metallo, 1 semiconduttore | 1 | +20 energia (solo con atmosfera) | – | roccia, regolite |
| Miniera di minerale | 6 metallo | 2 | +8 minerale (carenza: +4) | 6 energia | roccia, regolite con minerale |
| Cava di silicio | 6 metallo | 2 | +3 silicio (carenza: +2) | 6 energia | sabbia, regolite con silicio |
| Estrattore di ghiaccio | 5 metallo | 2 | +4 ghiaccio (carenza: +2) | 6 energia | roccia, regolite con ghiaccio |
| Fonderia | 6 metallo | 2 | fino a 5 cicli: 4 minerale → 6 metallo (carenza: 2 minerale → 3 metallo) | 6 energia | roccia, regolite |
| Fabbrica di semiconduttori | 8 metallo | 2 | fino a 5 cicli: 4 silicio → 1 semiconduttore | 6 energia | roccia, regolite |
| Impianto idrico | 6 metallo, 1 semiconduttore | 2 | fino a 5 cicli: +20 acqua per ciclo (carenza: +10); ghiaccio: 2 ghiaccio per ciclo; pianeti con acqua liquida: 1 ciclo per pompa | 6 energia | roccia, regolite |
| Pompa per pozzo profondo | 5 metallo | 2 | fornisce 1 ciclo di acqua grezza per un impianto idrico | 6 energia | roccia, regolite, sabbia (Erebus-9) |
| Pompa per stagno | 5 metallo | 2 | fornisce 1 ciclo di acqua grezza per un impianto idrico | 6 energia | solo casella di stagno (Gaia-7) |
| Impianto acque reflue | 8 metallo, 1 semiconduttore | 2 | depura 120 acque reflue → 80 acqua (carenza: 60 → 40) | 6 energia | roccia |
| Stazione di riciclaggio | 8 metallo, 1 semiconduttore | 2 | depura 60 rifiuti → 2 metallo (carenza: 30 rifiuti → 0 metallo) | 6 energia | roccia, regolite |
| Collegamento | 2 metallo | 0 | strada, cavo e tubazione su una casella | – | niente cratere, niente stagno |
| Recinzione di sicurezza | 4 metallo | 0 | chiude la colonia con caselle di recinzione, edifici e bordo del campo | – | casella libera (niente cratere, niente stagno) o edificio (anche su uno stagno) |

Manutenzione: ogni edificio operativo paga 1 metallo ogni due turni. Senza metallo l'usura aumenta. La riparazione costa 1 metallo per ogni 20 % di condizione mancante iniziato, al massimo 5 metallo.

### Regole della recinzione

- Le caselle di recinzione si collegano alle caselle di recinzione vicine e agli edifici.
- Una recinzione su un edificio e un edificio su una casella di recinzione sono ammessi. Entrambi contano come muro.
- Una recinzione che termina sul bordo del campo è chiusa lì.
- La colonia è al sicuro quando la base e tutti gli edifici si trovano dentro un'area chiusa e fuori resta terreno libero. Una singola recinzione su un angolo non chiude nulla.
- Sui pianeti senza animali (Erebus-9, Nyx-4) non serve alcuna recinzione.

## 8. Popolazione e lavoratori

- **Abitazioni:** la base offre 50 posti, ogni habitat +10. L'indicatore mostra occupazione e igiene. L'80–100 % della capacità rifornita è considerato ottimale e dà soddisfazione. Oltre si ha sovraffollamento, che abbassa soddisfazione, salute e igiene.
- **Acqua e abitazioni:** un habitat non collegato non conta come rifornito. Il fabbisogno d'acqua degli abitanti dipende dalle persone rifornite.
- **Bambini, età e nascite:** gli adulti invecchiano di 1 per turno e muoiono di vecchiaia dopo 30 turni (la popolazione iniziale è distribuita in modo uniforme). Le nascite continuano anche senza alloggio libero e causano sovraffollamento: costa soddisfazione, salute e igiene. Una politica come il Controllo delle nascite aiuta contro la sovrappopolazione. I bambini diventano adulti dopo 3 turni.
- **Lavoratori:** ogni edificio ha bisogno di lavoratori (vedi tabella). Se gli adulti non bastano per tutti i lavori, tutti gli impianti funzionano proporzionalmente più deboli (efficienza = adulti ÷ posti di lavoro). Le informazioni dell'edificio mostrano la resa effettiva e la percentuale.
- **Rifiuti e igiene:** persone e impianti in funzione producono rifiuti. La stazione di riciclaggio li depura. Oltre 100 rifiuti l'igiene cala; con moltissimi rifiuti cala anche la salute.

## 9. Politiche

Scegli una politica in qualsiasi momento. Vale subito dal turno successivo.

| Politica | Effetto |
| --- | --- |
| Equilibrata | Nessun vantaggio o svantaggio |
| Forniture | +2 cibo, +2 acqua, +1 O₂ per turno |
| Espansione | +25 % minerale, silicio, ghiaccio, metallo e semiconduttori (arrotondato per eccesso) |
| Sicurezza | +2 salute, attacchi degli animali più deboli di 2 livelli, le infezioni richiedono 1 medicina in meno (almeno 1) |
| Famiglia | +50 % progresso nascite, +1 soddisfazione per turno |
| Separazione tra i sessi | −50 % progresso nascite, −2 soddisfazione per turno (contrario di Famiglia) |
| Controllo delle nascite | −75 % nascite · −3 soddisfazione |
| Quarantena | −55 % di produzione, −4 soddisfazione; rallenta le pandemie e accorcia le epidemie |

## 10. Eventi

Sui pianeti con animali, gli animali possono attaccare. Una recinzione chiusa li tiene fuori. Le infezioni costano medicina e salute; cliniche e igiene aiutano. Le missioni hanno eventi fissi in determinati turni; la previsione mostra cosa minaccia nel turno attuale.

Piccole storie possono colpire la colonia in qualsiasi momento: un infortunio sul lavoro, un gioco pericoloso, un assassino, un edificio che esplode o una perdita di ossigeno. Alcune uccidono abitanti. La politica Sicurezza riduce il rischio di incidenti e le guardie catturano un assassino. Una pandemia scoppia senza vaccino e dura diversi turni. Senza isolamento uccide abitanti ogni turno. La politica Quarantena rallenta la diffusione, accorcia l'epidemia e riduce i morti a una frazione – ma tutti gli impianti funzionano allora solo al 45 % della produzione (−55 % di produttività) e la soddisfazione scende di 4 per turno. Durante una pandemia le nascite sono sospese.

Un impatto di cometa oscura il cielo per 3 turni: i pannelli solari non producono energia e solo le turbine eoliche e gli habitat riforniscono ancora la colonia (sui pianeti senza atmosfera solo la base e gli habitat). Un terremoto danneggia molti edifici in una volta; alcuni diventano rovine e vanno riparati. La politica Sicurezza riduce il rischio di entrambi.

I colpi di fortuna sono eventi positivi, il contrario degli incidenti. C'è al massimo un colpo di fortuna per turno, e mai nello stesso turno di un incidente, un attacco di animali, un'infezione o una pandemia. Una nave cargo dalla Terra porta cibo, acqua e dolci – la soddisfazione sale. Una benedizione del raccolto porta più cibo. Una pioggia di meteore fornisce metallo e semiconduttori. Un boom di matrimoni fa salire la soddisfazione e il progresso delle nascite. Un festival spontaneo fa salire la soddisfazione e costa un po' di cibo. Una squadra medica dalla Terra porta medicine e migliora la salute. Il pannello delle minacce mostra la probabilità in una voce dedicata; nel tutorial non ci sono colpi di fortuna.

## 11. Multigiocatore

1. Apri il sito pubblicato <https://exo-manager.freebuff.site>. Lì il server multigiocatore è già incluso. In locale avvialo con `node server.js` e apri il gioco tramite l'indirizzo del server (es. `http://localhost:3000`).
2. Sulla pagina iniziale, sotto "Multigiocatore", inserisci il tuo nome, scegli pianeta, numero di giocatori (2–4) e modalità di gioco e premi "Crea stanza". Ricevi un codice stanza di 5 caratteri.
3. Gli altri giocatori entrano con il codice stanza.
4. L'host avvia la partita.

Regole nel multigiocatore:

- Tutti giocano sullo stesso pianeta. Ogni casella e ogni giacimento possono essere usati da un solo giocatore. I giacimenti hanno scorte condivise e vengono estratti da tutti i giocatori insieme.
- Ogni giocatore ha una propria base e un proprio stato di gioco. Costruisci nella tua zona; il server controlla ogni azione.
- **Commercio:** offri materie prime o accetta un'offerta. Sono possibili fino a 5 offerte aperte per giocatore. Gli scambi equi danno +3 soddisfazione a entrambe le parti; le offerte unilaterali costano 5 soddisfazione a chi le propone.
- **Turni:** quando hai finito, premi "Pronto per il turno successivo". Il turno parte appena tutti sono pronti. Un giocatore che non dà segno di vita per più di 15 secondi (es. perché il browser è chiuso) conta come pronto e non blocca il turno. Se tutti i giocatori sono assenti, nessun turno prosegue.
- Il numero di turni dipende dalla modalità di gioco: Veloce 8, Standard 16, Difficile 24. Dopo l'ultimo turno le colonie vengono valutate insieme; non c'è un solo vincitore.
- Non serve un account: il multigiocatore ricorda il tuo posto nel browser. Dopo un ricaricamento (F5) torni automaticamente nella stessa stanza e nel tuo posto finché la partita è in corso.
- **Link della sessione:** nella sala d'attesa e durante la partita, "Copia link della sessione" copia un link che contiene il codice stanza e il tuo accesso personale. Aprilo nello stesso browser o in un altro (es. un'altra scheda o un altro dispositivo) per continuare come lo stesso giocatore. L'accesso si trova nel frammento dell'URL dopo `#` e non viene inviato al server come parte dell'indirizzo; il gioco lo invia solo nell'intestazione `Authorization` o nel corpo della richiesta. Non condividere il link con altri giocatori, altrimenti prenderanno il tuo posto.

## 12. Salvataggio e account

- Il gioco salva automaticamente nel browser dopo ogni azione.
- Con "Salva" crei anche un tuo salvataggio (fino a 10).
- Gli account sono legati localmente al browser: nome utente e codice di 8 caratteri (formato `XXXX-XXXX`). Il codice vale come password e viene mostrato una sola volta.
- Le stanze e gli stati di gioco del multigiocatore sono salvati sul server (in locale nella cartella `data/`, sul sito nel database D1); il browser ricorda solo il tuo posto e la sessione.

## 13. Consigli per l'inizio

1. Per prima cosa costruisci un habitat per avere più abitazioni e soddisfazione.
2. Fornisci energia (pannello solare o turbina eolica) e una fonte d'acqua con un impianto idrico.
3. Costruisci una serra per il cibo e un habitat per ossigeno prima che le scorte si esauriscano.
4. Collega gli edifici a catena o mettili direttamente uno accanto all'altro.
5. Tieni da parte metallo per manutenzione e riparazioni.
6. Sui pianeti con animali costruisci una recinzione chiusa attorno alla base e a tutti gli edifici prima dei primi attacchi.
7. Controlla la previsione e la riga dei suggerimenti prima di ogni turno.

## 14. Struttura tecnica (per sviluppatori)

- `js/logic.js` contiene regole e calcoli e funziona anche in Node (per server e test).
- `js/render.js` disegna la mappa. Le animazioni lente usano un timer invece di ogni fotogramma.
- `js/main.js` collega interfaccia, input, stato di gioco e multigiocatore.
- `server.js` usa solo moduli interni di Node (`http`, `fs`, `path`, `crypto`, `zlib`) e invia intestazioni di sicurezza tra cui la Content Security Policy. È pensato per il gioco locale e i test.
- `worker.js` porta lo stesso gioco e la stessa API multigiocatore su Freebuff Sites (Cloudflare Worker). Le stanze sono salvate lì nel database D1 `DB`.
- Endpoint multigiocatore: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. I messaggi per gli aggiornamenti in tempo reale passano via Server-Sent Events (stream), il token va nell'intestazione `Authorization`.
- Posizione dei dati multigiocatore locali: `data/multiplayer.json` (modificabile con `EXO_DATA_DIR`).
- `scripts/build.js` raggruppa gli script da `js/` in `js/app.bundle.js` senza dipendenze. I pacchetti di lingua in `js/lang/` non vengono inclusi nel bundle, ma vengono caricati uno alla volta all'avvio e al cambio di lingua. Dopo ogni modifica a script o testi eseguire `node scripts/build.js`.
- La guida nel gioco e il pulsante "Leggi la guida del gioco" sulla pagina iniziale (tra la scelta della lingua e le tre opzioni di gioco) caricano i file Markdown da `docs/` (sul sito sotto `/docs/`); un piccolo renderer in `js/main.js` li trasforma in HTML sicuro.
- Versioning: `VERSION`, `CHANGELOG.md` e tag Git `vMAJOR.MINOR.PATCH` (vedi README).

## 15. Licenza

Exo-Manager – Copyright © 2026 Digiseb. Software libero sotto la GNU General Public License, versione 3 (`GPL-3.0-only`). Vedi [`LICENSE`](../LICENSE).
