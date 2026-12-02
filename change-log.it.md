# Changelog

[Português](change-log.md) | [English](change-log.en.md) | [Español](change-log.es.md) | [Deutsch](change-log.de.md) | [Français](change-log.fr.md) | [Italiano](change-log.it.md) | [العربية](change-log.ar.md)

---

## [1.102.0] - 2026-12-02

### Aggiunto

- **Stato nell'elenco:** in Eventi, lo stato di una gara si cambia direttamente nell'elenco, senza aprire il modulo.

### Modificato

- **Infortunio o malattia:** il motivo Infortunio, per una gara senza risultato, ora include anche la malattia.

---

## [1.101.0] - 2026-11-29

### Aggiunto

- **Previsioni meteo:** nelle due settimane prima di una gara con luogo, la pagina dell'evento mostra il tempo previsto per il giorno: cielo, temperatura, pioggia e vento. Per un parkrun, alle 9:00.
- **Condizioni in gara:** la pagina di una gara già corsa, con luogo, mostra il tempo di quel giorno: cielo, temperatura, pioggia, vento e punto di rugiada. Con il file di attività, nelle ore della gara e nel punto di partenza. Anche per le gare passate. Per un parkrun senza file, alle 9:00.
- **Temperatura nell'analisi:** in Stagione per stagione, quanto sopra o sotto la tua forma del momento hai corso a ogni temperatura, a fasce di 5 °C, con il gelo a parte.

### Modificato

- **Stagionalità:** ogni mese mostra quanto sopra o sotto la tua forma del momento hai corso, non l'indice medio. Un anno buono non fa più sembrare migliori i mesi in cui è caduto.

---

## [1.100.0] - 2026-11-26

### Modificato

- **Desideri già in calendario:** quelli già in programma o corsi passano in un elenco a parte, attenuato, con la data o l'anno. In alto resta solo ciò che manca.

### Corretto

- **Una gara, un'identità:** collegare un evento o un desiderio al catalogo non crea più una seconda copia della stessa gara. Un'àncora segnata sull'evento ora compare anche sul desiderio.

---

## [1.99.0] - 2026-11-20

### Aggiunto

- **Risultati da Berlin-Timing:** le gare cronometrate da Berlin-Timing ora si possono importare. Basta il link alla pagina della gara: la data dell'evento sceglie l'edizione. Triathlon, staffette e classifiche a squadre restano esclusi.

---

## [1.98.1] - 2026-11-20

### Corretto

- **Freccia dell'elenco «Precedenti»:** non è più attaccata al bordo arrotondato del pulsante.

---

## [1.98.0] - 2026-11-18

### Aggiunto

- **Italiano:** l'app è ora disponibile in italiano, e-mail e promemoria compresi. Sceglilo nelle Impostazioni.

---

## [1.97.0] - 2026-11-18

### Aggiunto

- **Àncore nell'elenco degli eventi:** le gare àncora hanno un ⚓ dopo il nome.

### Modificato

- **Un filtro dell'anno più corto:** Eventi, Obiettivi e Analisi mostrano la stagione in corso, quelle future e la più recente già passata. Le stagioni più vecchie passano in un elenco «Precedenti».

---

## [1.96.1] - 2026-11-18

### Corretto

- **Link ai risultati Pacer e STGK:** un evento con uno di questi link ora si salva, invece di dare errore.

---

## [1.96.0] - 2026-11-16

### Modificato

- **Un «Questo percorso» più chiaro:** i passi hanno /km, così non si scambiano più per tempi. Prima di una gara, le edizioni passate mostrano anche il tempo che hai fatto e il tempo obiettivo dice da quale passo deriva. Ogni data apre quell'edizione.

---

## [1.95.1] - 2026-11-15

### Corretto

- **Eliminare un account in Admin:** quando i file dell'account non si possono eliminare, l'avviso dice che potrebbero essere rimasti, invece di contarli come eliminati.

---

## [1.95.0] - 2026-11-15

### Aggiunto

- **Ultimo accesso:** la tabella degli account in Admin mostra quanto tempo fa ogni account ha usato l'app, con data e ora al passaggio del mouse.

---

## [1.94.0] - 2026-11-15

### Corretto

- **Desideri:** segnare una gara del catalogo con il cuore, o riportare un evento nella lista dei desideri, dava sempre errore. Ora funziona di nuovo, e così anche salvare la nota di un desiderio.
- **Risultati Davengo:** il link dell'edizione basta per trovare il tuo risultato, qualunque distanza tu abbia corso. Funziona anche un link a un'altra distanza della stessa edizione.

---

## [1.93.0] - 2026-11-15

### Aggiunto

- **Gare sul grafico del peso:** ogni gara completata nel periodo registrato compare come una linea verde, con il nome al tocco.

### Corretto

- **Azioni delle righe sul telefono:** negli elenchi di eventi e di pianificazione, le azioni stanno dietro un solo pulsante (⋯) che le apre con i loro nomi. La gara torna a stare nella riga.
- **Pagine più larghe dello schermo:** eventi, pianificazione e privacy non scorrono più di lato sul telefono. Il piè di pagina ha dei margini.

---

## [1.92.0] - 2026-11-04

### Corretto

- **File GPX di Garmin:** ora la frequenza cardiaca viene letta, nel riepilogo e per ogni chilometro.

---

## [1.91.0] - 2026-10-30

### Corretto

- **Promemoria e cambio dell'ora:** arrivano il giorno giusto e all'ora giusta, anche se l'ora cambia prima della gara.

---

## [1.90.0] - 2026-10-19

### Aggiunto

- **Note nel registro del peso:** segna un giorno con una nota breve (inizio degli allenamenti, pausa, dieta), con o senza peso. Compare come una bandierina sul grafico.

---

## [1.89.0] - 2026-10-12

### Aggiunto

- **Sito della gara:** un link negli elenchi di eventi e desideri e nella pagina dell'evento. Per i parkrun, apre la pagina dell'evento.

### Modificato

- **Elenchi più compatti:** negli eventi, nella pianificazione e nella scoperta, luogo e passo stanno sotto nome e tempo, e le azioni restano sempre visibili.

### Corretto

- **URL del catalogo:** l'area di amministrazione aggiunge `https://` quando manca e rifiuta gli indirizzi non validi.
- **I parkrun vicino a te:** misurati dal tuo parkrun abituale, o dal raggio impostato nella ricerca.

---

## [1.88.0] - 2026-10-12

### Modificato

- **La stessa navigazione in ogni sezione:** le schede di Admin ora usano lo stesso controllo di Impostazioni e delle viste. I filtri restano pillole separate, così cambiare vista si distingue ancora dal filtrare l'elenco. Ogni sezione ha un titolo fisso e una riga che dice a cosa serve.
- **Vedere i dati condivisi con te:** scegli la persona una volta sola, nel menu dell'account (le tue iniziali, alla fine dell'intestazione), e la scelta vale per Eventi, Analisi, Obiettivi e Pianificazione. Una striscia sotto il menu dice di chi sono i dati e ti riporta ai tuoi. Nel frattempo il menu mostra solo le sezioni che quella persona condivide, e aprire qualsiasi altra pagina ti riporta ai tuoi dati. Anche «Esci» si è spostato in quel menu, e la scheda Account non c'è più in Impostazioni.

---

## [1.87.0] - 2026-10-06

### Aggiunto

- **Risultati da Pacer:** la Mezza maratona di Cardiff è passata a questa piattaforma e si può di nuovo importare. La posizione segue il tempo su cui la gara stila la classifica, lordo o netto.
- **File FIT:** ora i file delle attività si possono caricare in FIT, il formato in cui registrano gli orologi. Conserva altitudine, frequenza cardiaca e distanza, che le esportazioni GPX e TCX a volte perdono.

### Corretto

- **Niente più salita inventata nelle gare piatte:** l'altitudine che oscilla da un secondo all'altro, come quella del GPS, si sommava in centinaia di metri mai corsi. Il profilo del percorso compare ancora, ora senza totale, e la nota accanto spiega perché.

---

## [1.86.0] - 2026-10-01

### Corretto

- **I parkrun non chiedono più sorteggio e scadenze:** la pagina dell'evento proponeva di annotare il sorteggio, le date di iscrizione e la quota, che un parkrun non ha, e quel modulo non si apre più per loro.

---

## [1.85.0] - 2026-09-27

### Aggiunto

- **Registro del peso:** un nuovo strumento per registrare il tuo peso ogni giorno, con un grafico nel tempo e la variazione degli ultimi 7 e 30 giorni. L'elenco delle registrazioni resta chiuso sotto. Conserva solo il peso e il giorno, non viene mai condiviso, fa parte del backup e viene eliminato con l'account.

---

## [1.84.0] - 2026-09-27

### Aggiunto

- **Strumenti:** una nuova voce di menu per piccoli aiuti nella preparazione di una stagione, indipendenti dal resto dell'app.
- **Calcolatore del passo:** inserisci due valori tra distanza, tempo e passo e calcola il terzo, con scorciatoie per le distanze scelte nelle impostazioni, e distanze e passi in km o in miglia.

---

## [1.83.0] - 2026-09-27

### Modificato

- **Un menu compatto sugli schermi piccoli:** su un telefono la navigazione sta su una riga, con la sezione corrente e un pulsante che apre le altre, invece di occupare tre righe sopra ogni pagina.

---

## [1.82.0] - 2026-09-25

### Modificato

- **Pianificazione, al posto della Lista dei desideri:** una stagione è il cammino verso ogni gara àncora, con le gare che la preparano su una riga, il tempo tra l'una e l'altra, e lo spazio tra due gare che apre il catalogo già impostato su quelle date.
- **Segnare e programmare senza moduli:** un cuore nel catalogo segna una gara come desiderio, e il pulsante del calendario la mette nella stagione alla data che il catalogo pubblica.
- **Un desiderio è un segnalibro:** non ha più un nome, un luogo o una distanza propri, che sono quelli della gara, e conserva solo la tua nota.
- **Il sorteggio e le scadenze stanno sulla gara:** non più tra i piedi di tutti, ma nelle gare àncora dove ci si contende l'iscrizione.
- **La mappa dei desideri legge il luogo della gara:** una gara segnata nel catalogo ora conserva le coordinate che il catalogo pubblica, e la mappa mostra ciò che sa la gara invece di ciò che il desiderio aveva copiato.
- **L'app impara dove si trovano le gare del catalogo:** ogni notte ne localizza fino a trecento, a partire dalla località e dal paese che le fonti pubblicano. Due terzi del catalogo non avevano coordinate, e senza di esse una gara manca dalla mappa e dalle ricerche per raggio.
- **I desideri sono in ordine di svolgimento:** ognuno indica la data della prossima edizione, appena l'organizzatore la pubblica e la raccolta la porta, oppure il mese in cui la gara di solito si svolge finché non c'è, e l'elenco segue quest'ordine invece di quello alfabetico.
- **Un'iscrizione può esistere prima del calendario:** un sorteggio a cui partecipi con un anno di anticipo, o una gara saltata che ritenterai la stagione successiva, compare nella pianificazione di quella stagione e si apre per le sue scadenze, senza una data fissata.
- **Le azioni di riga hanno lo stesso aspetto ovunque:** il catalogo e l'elenco dei parkrun smettono di mescolare link, emoji e pulsanti colorati, e usano le icone con etichetta che Eventi usa da sempre. Il pannello di condivisione è passato nei desideri, che sono ciò che viene condiviso.

---

## [1.81.0] - 2026-09-18

### Aggiunto

- **Chiedimelo più tardi:** nell'elenco delle gare in attesa di una nuova stagione, quelle spuntate si possono rimandare di una settimana, un mese o tre mesi, così raggiungi quelle che non hai ancora letto senza sfogliare dieci pagine.
- **Il totale è il totale:** il numero sopra quell'elenco ora indica le gare davvero in attesa, contate sul server, invece di crescere a ogni «Mostra altro».

---

## [1.80.0] - 2026-09-18

### Corretto

- **Annullare una pulizia di gare ritirate funziona di nuovo:** il motivo veniva scritto come null invece di essere eliminato, e le regole rifiutavano l'intera scrittura.

---

## [1.79.0] - 2026-09-18

### Corretto

- **I parkrun escono dal calendario delle gare annuali:** i calendari tedeschi elencavano i luoghi come eventi con data e iscrizione, accanto allo stesso luogo nel catalogo parkrun dell'app. Le gare annuali chiamate «park run», come la Brescia Park Run, restano.

---

## [1.78.0] - 2026-09-18

### Corretto

- **La raccolta giornaliera ha il tempo di finire:** il suo ultimo passaggio, l'elenco dei possibili duplicati, rischiava di restare a metà ogni volta che la fonte del giorno era grande.

---

## [1.77.0] - 2026-09-18

### Corretto

- **«Mostra altro» ora sa quando ha finito:** nell'elenco delle gare confermate senza un'edizione futura, il pulsante ripeteva all'infinito l'ultima pagina e il conteggio in alto cresceva con essa. Inoltre non salta più le gare che condividono una data.

---

## [1.76.0] - 2026-09-18

### Modificato

- **Anche per le gare trovate su kilometerliebe.de:** il loro link diventa il sito dell'organizzatore, come già succedeva sulle altre due piattaforme. 267 gare, risolte nel giro di qualche notte.

---

## [1.75.0] - 2026-09-18

### Modificato

- **L'elenco dei duplicati dice perché lo chiede:** quando le due gare rimandano alla stessa pagina dell'organizzatore, l'elenco la mostra sotto la coppia.

---

## [1.74.0] - 2026-09-18

### Aggiunto

- **Gare ripetute con lo stesso sito:** l'elenco dei possibili duplicati ora abbina due gare che rimandano alla stessa pagina dell'organizzatore, anche quando ogni calendario le ha messe sotto una località diversa.

---

## [1.73.0] - 2026-09-18

### Aggiunto

- **Il sito dell'organizzatore anche sulle gare nuove:** ogni notte l'app legge fino a cento pagine di calendario e sostituisce il link della piattaforma con il sito della gara.

---

## [1.72.0] - 2026-09-18

### Corretto

- **Quello che si decide nel catalogo sopravvive alla raccolta:** il sito dell'organizzatore, il motivo per cui una gara è stata tolta e «questa è una gara di corsa» venivano cancellati dalla raccolta della notte successiva.

---

## [1.71.0] - 2026-09-18

### Modificato

- **Il link di una gara ora è il sito dell'organizzatore:** finora era la pagina del calendario in cui la gara era stata trovata, e serviva un secondo clic per arrivare a quello vero. La pagina di provenienza resta salvata a parte.

---

## [1.70.0] - 2026-09-17

### Aggiunto

- **Di' «sono gare di corsa» e non vederle più:** nell'elenco di ciò che sembra un altro sport, quelle che sono davvero gare di corsa vengono segnate come tali e ne escono. Con la possibilità di annullare, nel caso il sì sia stato troppo frettoloso.

---

## [1.69.0] - 2026-09-17

### Aggiunto

- **Risultati STGK:** le gare cronometrate da STGK, nel nord della Germania, ora importano il tuo risultato in automatico. Incolla il link dei risultati dell'evento e l'app trova la classifica giusta tra le varie distanze del giorno.

---

## [1.68.0] - 2026-09-17

### Aggiunto

- **Elenca ciò che non sembra una gara di corsa:** nell'area di amministrazione, un pulsante trova per nome triathlon, camminate e simili, per decidere in un colpo solo. Una gara con una camminata a fianco resta fuori dall'elenco, perché è una gara di corsa.

---

## [1.67.0] - 2026-09-17

### Aggiunto

- **Togli più gare dal catalogo in una volta:** scegli le righe, dai un solo motivo, ed escono tutte. Con un pulsante per annullare l'intera pulizia, nel caso si sia andati troppo in là.

---

## [1.66.0] - 2026-09-17

### Corretto

- **Togliere una gara dal catalogo chiede solo il motivo:** niente distanze, niente fonte, e nessun bisogno di dichiarare che qualcuno l'ha verificata prima. Un triathlon letto come gara non ha una distanza che valga la pena inventare.

---

## [1.65.0] - 2026-09-17

### Aggiunto

- **Importa un risultato parkrun dalla pagina stampata:** parkrun non consente ricerche automatiche, ma ti lascia stampare i risultati in PDF. Apri quel file nell'editor del risultato e l'app ne ricava il tuo tempo, la tua posizione e il numero di partecipanti. Vengono lette entrambe le versioni della pagina, compatta e dettagliata. Il file viene letto sul tuo dispositivo e non viene mai inviato da nessuna parte.

### Corretto

- **Un nome abbreviato non corrisponde più alla persona sbagliata:** quando qualcuno nasconde il cognome, i risultati mostrano qualcosa come «Jonas S». L'app trattava quell'iniziale come un pezzo di testo isolato, che corrispondeva a quasi qualunque nome. Ora deve essere l'inizio di un nome.

---

## [1.64.0] - 2026-09-17

### Aggiunto

- **Importa il tuo risultato dal PDF ufficiale:** dove il cronometrista pubblica la classifica ma blocca la ricerca, come fa MaxFunSports, scarica il PDF e aprilo nell'editor del risultato. L'app ti trova nella tabella e compila tempo e posizione. Il file viene letto sul tuo dispositivo e non viene mai inviato da nessuna parte.

---

## [1.63.0] - 2026-09-17

### Corretto

- **Correggere un risultato a mano non è più nascosto:** il pulsante per cercare di nuovo copriva la matita di modifica. Ora stanno uno accanto all'altro.
- **Registrare un risultato non porta più nel vuoto:** la scorciatoia del cronometro portava a una pagina che non esiste più, e una gara già corsa offriva il modulo solo dopo essere stata segnata come completata.

### Modificato

- **La ricerca automatica su MaxFunSports è disattivata:** il sito blocca ogni lettura automatica. Il tempo si registra a mano.

---

## [1.62.0] - 2026-09-14

### Aggiunto

- **Il calendario di una seconda società di cronometraggio:** la scoperta ora può leggere 32 gare in Renania, ognuna con il link al sito della gara, e tutte rimandano già a una piattaforma di risultati che l'app importa. Resta disattivato finché non lo attivi.

---

## [1.61.0] - 2026-09-14

### Modificato

- **Segnare un'iscrizione come fatta ora chiede quanto è costata:** solo quando il catalogo non ha la quota, e senza mai bloccare. Nessun calendario pubblica le quote, quindi chi ha pagato è l'unica fonte. La valuta ora è un elenco, così un prezzo non va perso per tre lettere.

---

## [1.60.0] - 2026-09-14

### Corretto

- **La posizione ufficiale non viene più ricalcolata:** quando un evento RaceResult chiamava la colonna della posizione assoluta `GesPl.p`, l'importazione non la riconosceva e rifaceva la classifica ordinando i tempi. Il numero risultava vicino ma sbagliato, senza nulla che lo tradisse.
- **Una pagina che incorpora soltanto RaceResult ora viene riconosciuta:** l'indirizzo che un podista copia non ha alcun frammento, e l'importazione lo rifiutava. Ora la pagina viene letta e l'evento si ricava dal contenuto incorporato.

---

## [1.59.0] - 2026-09-14

### Aggiunto

- **Una gara ora celebra ciò che ha cambiato:** salvare un risultato apre un pannello con i coriandoli per un nuovo record personale, un obiettivo annuale completato, un obiettivo di prestazione raggiunto, un esordio su una distanza, un record sul percorso e i numeri tondi, invece del semplice avviso di risultato salvato. Ciò che la gara ha segnato resta per sempre sulla sua pagina, anche dopo essere stato superato, e chi preferisce meno movimento non riceve coriandoli.

### Modificato

- **Il record personale si ricava dal tempo, non dal passo arrotondato:** due gare che mostravano entrambe 5:20 potevano distare tre secondi, e lo spareggio era diverso tra Home, analisi e obiettivi. Ora tutte e tre seguono la stessa regola.

---

## [1.58.0] - 2026-09-13

### Corretto

- **Una posizione ora dice su quale totale è stata ottenuta:** su RaceResult, un evento che pubblica una lista per categoria indicava come totale i partecipanti della categoria, e lasciava vuota la posizione assoluta. Su mika:timing, gli eventi con classifiche separate per uomini e donne non indicavano alcun totale. Ora posizione e totale vengono sempre dalla stessa lista.

---

## [1.57.0] - 2026-09-13

### Corretto

- **Un link ai risultati imperfetto non blocca più l'importazione:** incollare la pagina del tuo risultato su RaceResult (`/details1?pid=…`) ora funziona come incollare la classifica. Su mika:timing, gli eventi che pubblicano la ricerca senza tempo e senza link non restano più esclusi: la gara si trova con il selettore delle gare e il tempo viene dalla pagina del podista.

---

## [1.56.0] - 2026-09-13

### Modificato

- **Il nome di una gara non ripete più la località:** «Paarlauf im Rahmen des Sportabzeichentages - Frankfurt (Oder)» mostra solo il nome, con la località accanto come sempre. Solo quando la località è l'intera parte finale del nome e ciò che resta identifica ancora la gara.
- **Un parkrun non propone più di essere collegato al catalogo:** i parkrun non stanno lì, le loro date vengono dall'evento parkrun stesso. Una gara chiamata semplicemente «parkrun», non collegata a nessuno, riceve ancora la proposta.

---

## [1.55.0] - 2026-09-13

### Modificato

- **I nomi delle gare non riportano più l'edizione:** «33. Graz Marathon» diventa «Graz Marathon», perché la gara è la stessa e il numero cambia ogni anno. Un numero che fa parte del nome («10 Marathon in 10 Tagen») resta.

---

## [1.54.0] - 2026-09-13

### Corretto

- **Una gara creata nell'area di amministrazione ora si trova:** veniva salvata senza le parole che la ricerca usa, quindi non compariva da nessuna parte e l'id che occupava bloccava chiunque provasse a crearla di nuovo. L'errore «id già in uso» ora rimanda alla gara che lo occupa.

---

## [1.53.0] - 2026-09-11

### Aggiunto

- **Indica perché una gara esce dal catalogo:** è finita, non è una gara di corsa (triathlon, camminata, bici), o non è affatto una gara. Il motivo lo sceglie sempre una persona, e ciò che non è una gara non viene più riscritto a ogni raccolta.

---

## [1.52.0] - 2026-09-11

### Corretto

- **Unire due gare funziona di nuovo:** quando a entrambe mancava un campo (il link di iscrizione, per esempio), l'unione falliva con «impossibile salvare» e lasciava le due gare com'erano.

---

## [1.51.0] - 2026-09-11

### Modificato

- **Le gare ritirate appaiono discrete come quelle unite:** nell'area di amministrazione, tutto ciò che il catalogo non mostra a un podista appare più discreto di ciò che mostra.

---

## [1.50.0] - 2026-09-11

### Modificato

- **Le gare unite si distinguono a colpo d'occhio:** nell'area di amministrazione, una gara che rimanda a un'altra ha nome e sfondo più discreti, così non si confonde con quella che il catalogo mostra.
- **La valuta di una quota si sceglie da un elenco:** con il codice e il nome nella tua lingua, invece di tre lettere scritte a mano, e una quota senza valuta non si può più salvare.
- **Il fuso orario non viene più chiesto:** deriva dal paese della gara, e si sceglie solo quando il paese ne ha davvero più di uno, tra i soli fusi di quel paese. Prima era un campo ripetuto in ogni edizione.
- **Le date nell'area di amministrazione usano il calendario dell'app:** scritte come le scrive la tua lingua (11/09/2026) anziché come il sistema operativo del browser, e una scadenza ora è una data più un'ora facoltativa, nell'orario della gara.
- **La pagina ufficiale si apre dall'elenco:** ogni gara nell'area di amministrazione ora ha un 🔗 alla sua fonte, così la stagione successiva si controlla senza aprire il modulo.

---

## [1.49.0] - 2026-09-11

### Corretto

- **Unire due gare ora conserva ciò che sapevano entrambe:** la gara che resta prende dall'altra edizioni, date, quote, link ai risultati, sito ufficiale e distanze. Prima si limitava a rimandare all'altra, e le informazioni sparivano dalla vista.

---

## [1.48.0] - 2026-09-10

### Aggiunto

- **Unisci a mano due gare del catalogo:** nell'area di amministrazione, scegli quella ripetuta, cerca quella che resta e uniscile. Prima solo la coda dei duplicati poteva unire le gare, e certi nomi nessuna regola riesce a confrontarli.
- **Trova una gara il cui nome è quasi tutto numeri:** scrivere «S25» o «S 25» ora trova la gara, che prima compariva solo cercando «Berlin», tra centinaia.

---

## [1.47.0] - 2026-09-10

### Corretto

- **Una data malformata non svuota più la pagina:** una gara del catalogo con una data impossibile faceva crollare l'intera pagina dell'evento. Ora mostra un trattino, e il modulo di amministrazione usa un selettore di data che non accetta date non valide.
- **Rispondere «gare diverse» toglie la coppia dall'elenco:** la risposta veniva salvata ma la coppia restava nel pannello fino al giorno dopo, come se il pulsante non facesse nulla.

---

## [1.46.0] - 2026-09-10

### Corretto

- **Gare diverse non vengono più unite perché cadono lo stesso giorno:** condividere giorno, città e distanza con una gara già verificata non la rendeva la stessa gara, eppure veniva trattata come una copia. Ora solo i nomi uniscono due voci, e una gara in una località vicina (per esempio «Rüdersdorf bei Berlin») non conta più come se fosse nella grande città.

---

## [1.45.0] - 2026-09-10

### Corretto

- **Proporre una gara ti collega a essa:** la gara che proponi ora resta collegata al tuo evento, con il giorno e la pagina dei risultati che avevi già. Prima la voce veniva creata e tu ne restavi fuori.
- **Meno gare ripetute:** la stessa gara salvata due volte per anni diversi ora viene riconosciuta, e proporre una gara che il catalogo ha già sotto un altro anno ti collega a quella invece di crearne una seconda. La località di una proposta ora si ricava dalla fine del luogo (la città), non dall'inizio (il parco).

---

## [1.44.0] - 2026-09-10

### Aggiunto

- **Collegare una gara al catalogo riporta ciò che hai già corso:** le edizioni che hai corso con un risultato verificato ora arrivano al catalogo, non solo quelle ancora da disputare.
- **I risultati di ogni edizione nel catalogo:** importando un risultato verificato, la pagina dei risultati di quell'anno finisce nel catalogo, senza nulla che ti identifichi (una ricerca per il tuo nome, o la tua riga della tabella, resta fuori).
- **I risultati che qualcun altro ha già trovato:** su un evento senza link ai risultati, il catalogo propone la pagina di quell'anno, e per usarla serve un tuo clic.

### Modificato

- **Il fuso orario si sceglie da un elenco:** per regione, con l'ora attuale di ciascuna, invece di scrivere il nome IANA.

### Corretto

- **Dopo aver detto qual è la gara, il riquadro sparisce:** prima continuava a chiedere la stessa cosa finché non ricaricavi la pagina.

---

## [1.43.0] - 2026-09-10

### Aggiunto

- **Ricerca per nome più precisa:** usa tutte le parole che scrivi e mette prima le gare che corrispondono meglio, non quelle più imminenti.
- **Proporre una gara dice cosa succede dopo:** il messaggio chiarisce che non serve fare altro, e chi gestisce il catalogo ora vede le proposte in attesa.
- **Un pannello del catalogo più veloce:** mostra le gare su cui c'è da lavorare, cinquanta alla volta, invece di scaricarle tutte e cinquemila.
- **Il paese si sceglie da un elenco:** con i nomi nella tua lingua, invece del codice di due lettere.

---

## [1.42.0] - 2026-09-09

### Aggiunto

- **Cerca una gara per nome:** la ricerca ora copre tutto il catalogo, non solo le gare già presenti nella pagina.
- **Di' qual è la gara:** collega la gara del tuo evento al catalogo condiviso, e date e quota della prossima edizione arrivano già compilate.
- **Proponi una gara che manca:** se la gara che hai corso non è nel catalogo, puoi proporla dalla pagina dell'evento.

---

## [1.41.0] - 2026-09-09

### Aggiunto

- **Duplicati nel catalogo:** ogni gara nella coda di revisione ora ha un link alla sua fonte, così si può capire quale delle due è quale sulle pagine d'origine.
- **La tua iscrizione arriva già compilata:** pianificando una gara che il catalogo conosce, date, scadenze e quota sono già nel modulo, con la fonte bene in vista. Finché qualcuno non ha verificato la voce restano un suggerimento, e la data non conta come confermata.
- **Il tuo risultato ufficiale migliora il catalogo:** importando un risultato verificato dici al catalogo in che giorno si è corsa la gara. Un anno che non aveva entra subito; correggere una data che aveva già richiede che due podisti siano d'accordo. Viaggia solo il giorno, mai chi l'ha inviato, e continua a non far scattare promemoria.
- **Quanto è costata, per chi verrà dopo:** segnare un'iscrizione come completata mette nel catalogo la quota che hai pagato. Nessuno dei calendari che leggiamo pubblica le quote, quindi questo dato esiste solo perché lo dicono i podisti. Cambiare una quota che il catalogo ha già richiede che due podisti siano d'accordo.

---

## [1.40.0] - 2026-09-09

### Aggiunto

- **Gare vicino a te:** la ricerca di gare ora ha un raggio, da 10 a 250 km, misurato dalla tua posizione o da una località che scrivi.
- **Gare elencate due volte:** quando due righe della ricerca sono la stessa gara scritta in due modi, puoi segnalarcelo con un tocco.

### Modificato

- **Ricerca per distanza:** le gare il cui calendario indica la distanza solo in una descrizione ora rientrano nel filtro.

### Corretto

- **La stessa gara elencata due volte:** molte meno ripetizioni nell'elenco, quando le fonti scrivono la località, la data o la lingua in modo diverso.

---

## [1.39.0] - 2026-09-04

### Modificato

- **Trova gare:** la pagina ora chiede un filtro prima di mostrare un elenco, aggiunge la ricerca per paese e porta i risultati una pagina alla volta invece di scaricare tutto il catalogo nel browser.

---

## [1.38.0] - 2026-09-04

### Corretto

- **Gare doppie nel catalogo:** la stessa gara non entra più due volte quando due fonti la chiamano in modo leggermente diverso, quando una delle due non pubblica la distanza, o quando il nome della località si sposta all'interno del nome.

---

## [1.37.0] - 2026-09-04

### Aggiunto

- **Gare in 60 paesi:** la scoperta di gare ora può leggere un calendario mondiale di 2280 gare, perlopiù da 5 km e 10 km, e calendari di mezze maratone di 17 paesi. Restano disattivati finché non li attivi.

---

## [1.36.0] - 2026-09-04

### Corretto

- **Aggiornamenti del catalogo:** una fonte letta solo in parte (una porzione alla volta, o interrotta dal sito) non viene più scambiata per guasta, cosa che ne bloccava l'aggiornamento.

---

## [1.35.0] - 2026-09-03

### Aggiunto

- **Più gare brevi:** la scoperta di gare ora può leggere due calendari tedeschi pieni di 5 km, 10 km e mezze maratone. Restano disattivati finché non li attivi.

### Modificato

- **Il catalogo si aggiorna una fonte alla volta:** il catalogo viene aggiornato ogni giorno, una fonte alla volta, e una fonte fuori servizio non blocca più le altre.

### Corretto

- **Self-hosting:** il deploy delle funzioni falliva dopo l'ultimo aggiornamento delle dipendenze.

---

## [1.34.0] - 2026-09-03

### Aggiunto

- **Due nuove fonti per la scoperta di gare:** maratone in 55 paesi e gare tedesche con la quota d'iscrizione. Restano disattivate finché non le attivi.

---

## [1.33.0] - 2026-09-03

### Aggiunto

- **La strada della stagione:** la sezione principale mostra la tua ultima gara, la prossima e la gara obiettivo, ognuna con il suo conto alla rovescia.

### Modificato

- **Pianificare è spostare:** programmare una gara dalla lista dei desideri la mette nel calendario e la toglie dalla lista.
- **Avvisi della stagione:** restano sulla pagina della gara e non spariscono più quando la programmi.

### Corretto

- **Distanze con decimali:** ora si può salvare 42,195 km.
- **Gare doppie nel catalogo:** la stessa gara non compare più due volte con nomi diversi.

---

## [1.32.0] - 2026-09-02

### Aggiunto

- **Pianificazione delle iscrizioni:** la lista dei desideri ora è raggruppata in base a ciò che resta da fare, e ogni gara può avere la sua iscrizione: quando si apre, quando si chiude, il sorteggio e la scadenza per confermare un posto già vinto. Con un promemoria prima di ogni scadenza.
- **Una stagione attorno alle gare àncora:** segna le gare che fissano il tuo anno e l'app suggerisce dove inserire una gara test, avvisa quando qualcosa cade nello scarico e mostra il tempo previsto per l'àncora.
- **Quando va male:** una gara che passa senza risultato chiede cosa è successo invece di dire che l'hai saltata, un DNF conta come gara iniziata, e un pulsante crea il tentativo della prossima stagione.
- **Trova gare:** una nuova pagina cerca nel catalogo per mese, distanza e luogo, e aggiunge una gara alla tua lista con un clic. Include i parkrun vicino a te.
- **Primi passi:** la Home di un nuovo account si apre con quattro passi, ognuno dei quali spiega cosa ci fa l'app. Scompare quando sono completati.

### Modificato

- **Account in attesa di approvazione:** l'accesso ora viene rifiutato indicando il motivo, invece di far entrare l'account in un'app dove non si poteva scrivere nulla.
- **Self-hosting:** due nuove fonti per il catalogo, disattivate finché non le attivi. Vedi [`docs/discovery-sources.md`](docs/discovery-sources.md).

---

## [1.31.0] - 2026-09-01

### Aggiunto

- **Più distanze:** 1500 m, 3000 m, 15 km, 10 miglia, 30 km, 50 km, 50 miglia, 100 km e 100 miglia si aggiungono alle quattro originali. Le nuove arrivano disattivate: attiva quelle che corri in Impostazioni, Discipline.
- **Catalogo delle gare:** l'istanza ora conosce le gare per nome, con il modo di iscriversi e le scadenze e il sorteggio di ogni edizione. È ciò che ti avviserà prima che chiudano le iscrizioni.
- **Area di amministrazione:** approvare, bloccare ed eliminare account e gestire il catalogo, dentro l'app invece che nella console.

### Modificato

- **Scegliere le discipline è più compatto:** le 13 distanze ora sono pillole raggruppate in pista, strada e ultra.
- **Self-hosting:** l'admin ora è un utente contrassegnato come tale, invece di una variabile d'ambiente. Vedi [`docs/self-hosting.md`](docs/self-hosting.md).

---

## [1.30.0] - 2026-09-01

### Rimosso

- **Importazione ed esportazione Excel eliminate:** il backup completo in `.zip` copre lo stesso terreno con più precisione, foto, video, file di attività e obiettivi compresi, e ripristina tutto con gli stessi identificativi. Un foglio di calcolo non è più una via d'ingresso.

---

## [1.29.1] - 2026-08-31

### Modificato

- **Un grafico della distribuzione dello sforzo più leggibile:** perdere fino a 10 s/km nella seconda metà ora conta come passo mantenuto, e il rosso è riservato ai cali oltre i 25 s/km. Il grafico compare già con una sola gara invece di richiederne cinque.
- **Conteggi corretti al singolare:** «1 volta qui» invece di «1 volte qui», ovunque si mostri quante volte hai corso un percorso.

---

## [1.29.0] - 2026-08-31

### Aggiunto

- **Un tempo da battere nelle gare in arrivo:** apri una gara futura su un percorso che hai già corso e vedi il tuo miglior passo lì, e il tempo che ne risulta su questa distanza.
- **Il tempo da battere anche nella Home:** la scheda della prossima gara mostra il tempo e il passo da battere quando hai già corso quel percorso.

### Modificato

- **Caricamento solo dopo la gara:** il caricamento di GPX e TCX non compare più sulle gare future, così un allenamento sul percorso non finisce archiviato come la gara.

---

## [1.28.0] - 2026-08-30

### Aggiunto

- **Distribuzione dello sforzo:** la pagina di analisi mostra, gara per gara, quanto hai rallentato nella seconda metà e quanto spesso succede.
- **Confronto sullo stesso percorso:** apri una gara che hai già corso e vedi dove si colloca tra tutte le volte che l'hai corsa, con la migliore e la precedente.

---

## [1.27.0] - 2026-08-30

### Aggiunto

- **File di attività sugli eventi:** carica il GPX o il TCX dal tuo orologio e la gara si arricchisce di parziali per chilometro, percorso sulla mappa, passo, altimetria e frequenza cardiaca. Il tempo misurato viene proposto per compilare il risultato, mai imposto: conta il cronometraggio ufficiale.

---

## [1.26.1] - 2026-08-30

### Modificato

- **I documenti seguono la lingua dell'app:** note di versione, avviso sui risultati e informativa sulla privacy non hanno più un proprio selettore della lingua, e l'arabo ora si legge da destra a sinistra.

---

## [1.26.0] - 2026-08-30

### Aggiunto

- **Scegli le discipline che vuoi vedere:** in Impostazioni > App puoi disattivare le distanze che non corri. Non compaiono più nei filtri e nei selettori. Non perdi nulla di ciò che hai già.

---

## [1.25.0] - 2026-08-30

### Modificato

- **La pagina Risultati ora è la pagina Analisi:** risponde a tre domande, con un selettore in alto: come sta andando questa stagione, come si confronta con quelle precedenti e cosa è cambiato in tutti questi anni. I vecchi link funzionano ancora.
- **Curva di forma:** ogni gara viene convertita nel suo equivalente sulla distanza che corri di più, così una 5 km e una maratona si confrontano su una sola linea. Con i tempi previsti per le altre distanze.
- **Nuove letture:** la posizione in classifica nel tempo, come è caduto ogni record, i km cumulati rispetto alle stagioni precedenti, i mesi forti e deboli dell'anno e una griglia di costanza per gare o per chilometri.
- **Passo medio dell'anno corretto:** ora è ponderato per distanza. Prima una 5 km contava quanto una maratona.

---

## [1.24.0] - 2026-08-29

### Modificato

- **Il risultato di una gara si modifica nella pagina dell'evento:** la pagina separata non c'è più. Tempo, posizione e link ai risultati ufficiali ora stanno insieme, accanto ai numeri.

---

## [1.23.0] - 2026-08-29

### Modificato

- **Il catalogo parkrun ora si aggiorna da solo:** i nuovi eventi parkrun compaiono pochi giorni dopo l'apertura, senza aspettare un aggiornamento dell'app.

---

## [1.22.0] - 2026-08-28

### Modificato

- **Il resto dell'app si allinea alla Home:** gli obiettivi sono raggruppati per stato, i filtri hanno lo stesso aspetto in ogni pagina e la pagina di un evento ora ha come titolo il nome della gara.

---

## [1.21.0] - 2026-08-28

### Modificato

- **Home ridisegnata:** il prossimo evento in primo piano con il suo conto alla rovescia, i numeri dell'anno in un'unica fascia, ora con i chilometri percorsi, e uno spazio dedicato a conquiste, obiettivi ancora aperti e record personali.

---

## [1.20.0] - 2026-08-25

### Aggiunto

- **Nuova lingua, arabo (prima versione):** l'app ora è disponibile in arabo, con un layout da destra a sinistra. Sceglila in Impostazioni → Lingua.

---

## [1.19.0] - 2026-08-25

### Aggiunto

- **Nuova lingua, francese:** l'app, le note di versione, l'avviso sui risultati ufficiali, l'informativa sulla privacy, le email dell'account e i promemoria push ora sono disponibili in francese. Sceglila in Impostazioni → Lingua.

---

## [1.18.0] - 2026-08-17

### Modificato

- **Risultati ufficiali:** ricerca automatica dei risultati parkrun temporaneamente disattivata: parkrun blocca le richieste automatiche provenienti da infrastrutture cloud note. I risultati si possono ancora registrare a mano.

---

## [1.17.0] - 2026-08-13

### Aggiunto

- **Nuovo selettore di emoji:** cerca e usa tutte le emoji Unicode, al posto della precedente lista selezionata.

---

## [1.16.1] - 2026-08-13

### Aggiunto

- **Più emoji:** aggiunte oltre 50 nuove opzioni al selettore di emoji di eventi e obiettivi: animali, fiori, cibo, scelte a tema Halloween e bandiere di Asia, Sud America e Nord Africa.

### Corretto

- **Stato degli eventi:** un evento con un risultato ufficiale non può più finire segnato come «Saltato». Il passaggio automatico a «Saltato» e il salvataggio del risultato potevano entrare in conflitto.

---

## [1.16.0] - 2026-08-03

### Aggiunto

- **Backup con foto e video:** il `.zip` di backup ora include i file di foto e video, non solo i loro metadati. Puoi disattivare l'opzione prima di esportare; oltre i 300 MB il backup contiene solo i dati.
- **Ripristino di foto e video:** con i file nel `.zip`, foto e video tornano anche in modalità «sostituisci tutto» e quando ripristini in un altro account. Prima si salvavano solo se erano ancora nell'account.

---

## [1.15.1] - 2026-08-03

### Corretto

- **Sicurezza:** un account in attesa o rifiutato non può più darsi accesso completo.
- **Impostazioni:** sulle istanze con l'approvazione degli account attiva, salvare lingua, preferenze di notifica e profilo risultati funziona di nuovo. Ogni scrittura veniva rifiutata una volta approvato l'account.

---

## [1.15.0] - 2026-08-03

### Aggiunto

- **Backup completo:** esporta tutti i tuoi dati in JSON dentro un file `.zip` (eventi, obiettivi, obiettivi di prestazione, lista dei desideri, metadati di foto e video, preferenze e condivisioni).
- **Ripristina backup:** carica un `.zip` di backup per recuperare i tuoi dati, mantenendo gli ID originali dei documenti. Puoi unirli ai dati attuali o sostituire tutto.

---

## [1.14.2] - 2026-08-02

### Corretto

- **Risultati ufficiali:** MikaTiming sceglie la colonna corretta della classifica generale (il layout varia da evento a evento).
- **Risultati ufficiali:** numero di arrivati MikaTiming senza filtro per sesso (intestazione dell'elenco).

---

## [1.14.1] - 2026-08-01

### Corretto

- **Risultati ufficiali:** connettore MikaTiming (ricerca su più eventi e tempi Netto); più memoria per la callable di ricerca.

---

## [1.14.0] - 2026-07-30

### Aggiunto

- **Self-hosting:** puoi richiedere che i nuovi account vengano approvati a mano: un'email all'admin per approvare o rifiutare e un avviso all'utente. Facoltativo. Vedi [`docs/self-hosting.md`](docs/self-hosting.md).

---

## [1.13.0] - 2026-07-23

### Aggiunto

- **Ricordi:** lightbox per vedere foto e video a schermo intero, con navigazione tramite frecce, tastiera e swipe su mobile.

---

## [1.12.1] - 2026-07-23

### Modificato

- Vari aggiornamenti di prestazioni e sicurezza.

---

## [1.12.0] - 2026-07-23

### Aggiunto

- **Lingue:** supporto per spagnolo (es-ES) e tedesco: interfaccia, etichette delle emoji, promemoria push, note di versione, informativa sulla privacy e avviso sui risultati ufficiali.
- **Impostazioni:** selettore della lingua con Português, English, Español e Deutsch.

### Modificato

- Le chiavi di traduzione mancanti ripiegano sull'inglese; rilevamento della lingua del browser per `pt`, `en`, `es` e `de`.

---

## [1.11.0] - 2026-07-20

### Aggiunto

- **Privacy:** link all'informativa sulla privacy nel piè di pagina dell'app.

### Corretto

- **Privacy:** la pagina usa lo stesso layout, tema e navigazione del resto dell'app.

### Modificato

- Intervallo minimo tra le ricerche dei risultati ufficiali aumentato a **10 secondi**, con conto alla rovescia sul pulsante.

---

## [1.10.0] - 2026-07-19

### Aggiunto

- **parkrun:** creazione dedicata degli eventi con ricerca nel catalogo globale, preferiti e paese nel completamento automatico.
- **parkrun:** preferiti nel profilo risultati; gli eventi scelti vengono aggiunti automaticamente ai preferiti.

### Corretto

- **parkrun:** cambiare la scelta nel completamento automatico aggiorna di nuovo luogo e mappa.

### Modificato

- **parkrun:** importazione dei risultati più affidabile, con l'evento corretto salvato nel record.

---

## [1.9.2] - 2026-07-19

### Aggiunto

- **Google Analytics** integrato nell'app.

### Corretto

- **parkrun:** l'importazione dei risultati ufficiali falliva in alcuni ambienti.

### Modificato

- Intervallo minimo tra le ricerche dei risultati ufficiali ridotto a **5 secondi**, con conto alla rovescia sul pulsante.

---

## [1.9.1] - 2026-07-19

### Corretto

- **MyRaceResult:** ricerca negli eventi con più categorie (ad es. Mittsommerlauf).

### Modificato

- **MyRaceResult:** supporto per i risultati incorporati nelle pagine degli eventi e classifica generale per tempo.

---

## [1.9.0] - 2026-07-09

### Aggiunto

- **mika:timing**, nuovo connettore (Chicago Marathon, London Marathon, ecc.).

### Modificato

- Elenco delle piattaforme supportate nelle Impostazioni in ordine alfabetico.

---

## [1.8.0] - 2026-07-09

### Aggiunto

- Connettore **Tímataka** (timataka.net / timataka.is).

---

## [1.7.0] - 2026-07-09

### Aggiunto

- **Notifiche push** con promemoria anche quando l'app è chiusa.

### Modificato

- Impostazioni delle notifiche aggiornate; lingua dell'app usata nei messaggi remoti.

---

## [1.6.0] - 2026-07-08

### Aggiunto

- Connettore **Wiclax** (classifiche in diretta).

---

## [1.5.1] - 2026-07-08

### Aggiunto

- Pagina **Novità** (`/novidades`) con la cronologia delle versioni; link dalla versione nel piè di pagina.
- Crediti **Seven Panda Labs** nel piè di pagina.

---

## [1.5.0] - 2026-07-08

### Aggiunto

- Connettore **VCRunning** (Valencia Ciudad del Running).
- Changelog per versione in portoghese e inglese.

---

## [1.4.0] - 2026-07-08

### Aggiunto

- Miglioramenti della UX per gli eventi **parkrun**: impostazione dell'ID parkrunner e modulo semplificato.

---

## [1.3.2] - 2026-07-07

### Aggiunto

- Più messaggi di caricamento con il tono di voce del marchio.

---

## [1.3.1] - 2026-07-07

### Aggiunto

- Tono di voce del marchio negli stati vuoti, nei caricamenti e nei messaggi di conferma.
- Documentazione del tono di voce in [docs/voice.md](docs/voice.md).

### Corretto

- Spareggio dei record personali per tempo quando passo e distanza coincidono.

---

## [1.3.0] - 2026-07-06

### Modificato

- Impostazioni riorganizzate; le condivisioni passano nelle Impostazioni.

---

## [1.2.0] - 2026-07-06

### Aggiunto

- Risultati condivisi nella pagina Risultati, con una scheda per amico.

### Corretto

- Date nei dati condivisi ricevuti dagli amici.

---

## [1.1.0] - 2026-07-06

### Aggiunto

- Viste condivise nelle sezioni Eventi e Obiettivi.

---

## [1.0.2] - 2026-07-06

### Corretto

- Email del proprietario visibile negli inviti di condivisione ricevuti.

---

## [1.0.1] - 2026-07-06

### Aggiunto

- Modifica dei permessi di condivisione e avviso degli inviti in attesa.

---

## [1.0.0] - 2026-07-06

Traguardo: condivisione dei dati tra amici.

### Aggiunto

- Condivisione di eventi, obiettivi e risultati con inviti via email.
- Permessi configurabili per area (eventi, obiettivi, risultati, obiettivi di prestazione).

---

## [0.22.0] - 2026-07-06

### Aggiunto

- Basi per la condivisione con gli amici.

---

## [0.21.0] - 2026-07-06

### Aggiunto

- Modalità scura che segue l'impostazione di sistema.

---

## [0.20.0] - 2026-07-05

### Aggiunto

- Connettore **Ultimate Sport Service**.

---

## [0.19.1] - 2026-07-05

### Corretto

- **RunCzech:** tempo netto invece del tempo lordo.

---

## [0.19.0] - 2026-07-05

### Aggiunto

- Connettore **RunCzech**.

---

## [0.18.1] - 2026-07-05

### Corretto

- **NSF Berlin:** tabelle con colonne variabili.

---

## [0.18.0] - 2026-07-05

### Aggiunto

- Connettore **NSF Berlin**.

---

## [0.17.2] - 2026-07-05

### Corretto

- **ZielZeit:** tempo netto invece del tempo lordo.

---

## [0.17.1] - 2026-07-05

### Corretto

- **EQ Timing:** posizione assoluta in base agli arrivati di ogni tappa.

---

## [0.17.0] - 2026-07-05

### Aggiunto

- Connettore **EQ Timing**.

---

## [0.16.0] - 2026-07-05

### Aggiunto

- Connettore **ZielZeit**.

---

## [0.15.0] - 2026-07-05

### Aggiunto

- Connettore **Strassenlauf.org**.

---

## [0.14.1] - 2026-07-05

### Corretto

- **MyRacePartner:** ricerca più affidabile.

---

## [0.14.0] - 2026-07-05

### Aggiunto

- Connettore **MyRacePartner**.

---

## [0.13.1] - 2026-07-05

### Corretto

- **MaxFunSports:** numero di arrivati negli URL incorporati.

---

## [0.13.0] - 2026-07-05

### Aggiunto

- Connettore **MaxFunSports**.

---

## [0.12.2] - 2026-07-05

### Corretto

- **SCC Events:** competizione SCC Läufer inclusa nella ricerca.

---

## [0.12.1] - 2026-07-05

### Corretto

- **SCC Events:** riconoscimento degli URL ampliato.

---

## [0.12.0] - 2026-07-05

### Aggiunto

- Connettore **SCC Events**.

---

## [0.11.1] - 2026-07-05

### Corretto

- **MyRaceResult:** ricerca nelle categorie escluse dall'elenco principale.

---

## [0.11.0] - 2026-07-05

### Aggiunto

- Connettore **MyRaceResult**.

### Corretto

- **parkrun**, **Davengo** e **Sporthive:** vari miglioramenti nell'importazione dei risultati.

---

## [0.9.0] - 2026-07-04

Traguardo: risultati ufficiali automatici.

### Aggiunto

- Importazione dei risultati ufficiali per **Sporthive**, **Davengo** e **parkrun**.
- Icona dei risultati verificati negli elenchi.
- Numero di arrivati per parkrun e Davengo.

### Corretto

- Lettura delle tabelle dei risultati di parkrun.

---

## [0.8.0] - 2026-07-04

### Corretto

- La mappa non copre più le finestre di dialogo.

### Modificato

- Ordine delle voci nella navigazione principale.

---

## [0.7.0] - 2026-07-04

### Aggiunto

- Mappa nella lista dei desideri e nella pagina Risultati.
- Più emoji disponibili.

---

## [0.6.2] - 2026-07-02

### Aggiunto

- Legenda degli stati nella vista mappa.

---

## [0.6.1] - 2026-07-02

### Corretto

- Avvisi di sicurezza delle dipendenze.

---

## [0.6.0] - 2026-06-30

### Aggiunto

- Completamento automatico della località e mappa nella lista dei desideri.

---

## [0.5.4] - 2026-06-30

### Aggiunto

- Anteprima della mappa nel modulo dell'evento.

---

## [0.5.3] - 2026-06-30

### Corretto

- Raggruppamento dei marcatori sulla mappa.

---

## [0.5.2] - 2026-06-30

### Corretto

- Ricerca della località superflua dopo la scelta di un suggerimento.

---

## [0.5.1] - 2026-06-30

### Aggiunto

- Completamento automatico e geocodifica delle località.
- Mappa nel dettaglio dell'evento.

---

## [0.5.0] - 2026-06-29

Traguardo: modalità mappa.

### Aggiunto

- Coordinate negli eventi e vista **Elenco | Mappa** nella pagina Eventi.
- Pannello per gli eventi senza località impostata.

---

## [0.4.3] - 2026-06-29

### Corretto

- Foto e video degli eventi in produzione.

---

## [0.4.2] - 2026-06-29

### Corretto

- Permessi di accesso a foto e video.

---

## [0.4.1] - 2026-06-29

### Corretto

- Caricamento dei ricordi (foto/video).

---

## [0.4.0] - 2026-06-29

Traguardo: foto e video degli eventi.

### Aggiunto

- Caricamento di foto e video nel dettaglio dell'evento (fino a 10 file; video max 2 min).
- Galleria dei ricordi per ogni evento.

### Corretto

- La galleria si aggiorna subito dopo il caricamento.

---

## [0.2.0] - 2026-06-28

Traguardo: internazionalizzazione.

### Aggiunto

- Supporto **pt-PT** e **en-GB**.
- Più discipline per ogni voce della lista dei desideri.
- Vista di dettaglio dell'evento e recupero nella lista dei desideri.
- Stati Fallito, Superato e Distrutto per gli obiettivi di prestazione.
- Giorni mancanti al prossimo evento nella Home.
- Versione dell'app nel piè di pagina.

### Modificato

- Stato «Programmato» rinominato in «Pianificato».
- Il pulsante Esci passa nelle Impostazioni.

### Corretto

- Contrasto e filtri di stato; legenda e tabella in Risultati.
- Isolamento dei dati per utente.

---

## [0.1.0] - 2026-06-26

Traguardo: **MVP**, sostituzione del foglio Excel con una PWA.

### Aggiunto

- App web con accesso Google, dati nel cloud e modalità offline.
- Gestione di eventi, risultati e obiettivi annuali; Home con grafici.
- Importazione ed esportazione Excel.
- **Lista dei desideri**, calendario, obiettivi di prestazione e notifiche locali.
- Impostazioni, record personali e installazione come PWA.

### Corretto

- Accesso e sincronizzazione offline su più schede.
