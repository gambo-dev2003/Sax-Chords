# Tonica

**Accordi, cerchio delle tonalità, scale, trasporto, metronomo e accordatore per ogni strumento.** Interfaccia in italiano, inglese e spagnolo.

Scrivi gli accordi della partitura e Tonica ti mostra le note da suonare, già trasposte per il tuo strumento, con pentagramma, diteggiature e scale per improvvisare.

## Funzioni
- **Accordi**: trasposizione automatica (Do, Mib, Sib, Fa), pentagramma con la chiave giusta e controllo dell'estensione dello strumento, 2–9 scale per ogni accordo.
- **Spartito**: da quattro battute in su, tutto il brano già trasposto su un foglio, quattro battute per riga (otto sugli schermi grandi), con sezioni, ritornelli e `%`; la battuta che suona si illumina, un tocco apre l'accordo e, mentre suona, riparte da lì.
- **Leggio**: lo spartito a tutto schermo, con i caratteri più grandi possibili perché il brano stia tutto nella pagina; un tocco su una battuta suona da quel punto e lo schermo resta acceso.
- **Cerchio delle tonalità**: un disco in ottone ed ebano con il centro di madreperla, in 3D. Si gira con un dito, si tocca una tonalità o si usano le frecce della tastiera; la finestra d'ottone mostra i gradi (I, IV, V, ii, iii, vi). Accanto: armatura sul pentagramma, relativa, i sette accordi e la scala, già scritti per lo strumento. Riconosce la tonalità del brano aperto e, mentre suona, accende i suoi accordi sul disco. «Aggiungi al brano» scrive la cadenza ii–V–I, «Esercizio nelle 12 tonalità» prepara il giro completo.
- **Diagrammi**: tastiera per il piano; per chitarra e basso tre diteggiature suonabili in posizioni diverse più tutte le note sul manico; prima posizione per gli archi.
- **Scrittura da partitura**: `|` stanghetta, `/` tieni l'accordo, `%` ripeti, `N.C.` pausa, `|: … :|` ritornello e `x3` per il numero di ripetizioni, `[Strofa]` per dare un nome a una sezione. Esempio: `[A] |: Dm7 / G7 / | Cmaj7 :| x2 [Coda] N.C. | %`.
- **Trasporta di mezzo tono**: menu ⋯ → Trasporta −½ / +½ riscrive tutta la partitura un semitono sotto o sopra, con le alterazioni abituali (Re♭, Mi♭, Fa♯, La♭, Si♭; Do♯m, Sol♯m).
- **Ripeti una parte**: menu ⋯ → Ripeti una parte, poi tocca nel lettore il primo e l'ultimo accordo (o il nome di una sezione): suona solo quelle battute, in loop, per esercitarsi.
- **Stampa o PDF**: menu ⋯ → Stampa o salva in PDF; in cima la partitura già trasposta per il tuo strumento, poi le schede degli accordi, in nero su bianco.
- **Riproduzione**: gli accordi si legano tra loro come sotto le dita (le note comuni restano ferme, le altre vanno alla più vicina); ogni strumento con il suo timbro (sax, chitarra e basso pizzicati, archi, ottoni, flauto, clarinetto, pianoforte), oppure sempre pianoforte dalle impostazioni; riverbero, a tempo, con o senza click; schermo sempre acceso mentre suona.
- **Accordatore**: dal microfono (10 letture al secondo), mostra la nota già scritta per il tuo strumento (con le alterazioni abituali: Fa♯, Do♯, Si♭, Mi♭, La♭ sugli strumenti traspositori), i centesimi di scarto e la frequenza; La di riferimento regolabile (415–466 Hz) e nota di riferimento da ascoltare a scelta (Sol per i sax, La per gli altri strumenti, modificabile).
- **Brani**: salvati sul dispositivo, condivisibili con un link, esportabili e importabili come file (backup, scalette comprese); «Annulla» dopo un'eliminazione.
- **Scalette**: «+ Scaletta» crea una lista di brani nell'ordine in cui li suoni; con una scaletta aperta, «Salva brano» lo aggiunge in fondo e «+ Aggiungi brano» ci mette un brano già salvato. La × toglie il brano dalla scaletta senza cancellarlo.
- **Tonalità**: tonalità e armatura per il tuo strumento e accordi della tonalità; «Trovala dai miei accordi» la ricava dal brano.
- **Scale**: 31 scale su qualsiasi tonica.
- **Metronomo**: un metronomo a piramide in 3D, con il quadrante smaltato e l'asta che batte insieme al suono: si sposta il peso per cambiare il tempo, si tocca per avviarlo e fermarlo. Tutti i tempi (anche dispari e composti) e accenti personalizzati, suddivisioni, tre suoni, volume, lampeggio dello schermo, tap tempo.
- **Aspetto**: l'interno di una custodia per strumenti. Il fondo è velluto (bordeaux, blu, verde o nero, da Impostazioni → Velluto) mosso piano sotto una lampada; le schede sono piastre laccate con filetto d'ottone, d'avorio nel tema chiaro. Ogni materiale ha sempre lo stesso significato: avorio ed ebano per i tasti, madreperla per ciò che si preme, ottone per ciò che suona o è scelto, carta per la musica scritta. Titoli e accordi in Besley, lo spartito scritto a mano, diesis e bemolli come nella musica stampata. Un'apertura animata alla prima visita della sessione (mai con il movimento ridotto o gli effetti leggeri).
- **Comodità**: barra spaziatrice per avviare e fermare, tema automatico/chiaro/scuro, effetti grafici ridotti automaticamente sui telefoni meno potenti (disco e metronomo restano in 3D finché il telefono li regge, altrimenti si disegnano in piano).
- **Strumenti**: sax contralto, baritono, tenore e soprano, pianoforte, chitarra, basso, violino, viola, violoncello, flauto, clarinetto, tromba, corno, trombone.
- **Lingue**: italiano, inglese e spagnolo, scelti in automatico dalla lingua del dispositivo o in Impostazioni → Lingua. Nomi delle note Do Re Mi o C D E a scelta (in spagnolo si parte da Do Re Mi). La tonalità si può scrivere anche in spagnolo («Fa mayor», «Sol menor»).
- **Privacy e sicurezza**: nessun dato raccolto, nessun servizio esterno; i caratteri sono inclusi. La pagina dichiara una Content-Security-Policy che consente solo i file dell'app (nessuno script inline). Vedi `privacy.html` (in italiano, inglese e spagnolo).

## Pubblicare l'app
**Netlify Drop (gratis, il codice resta privato):** trascina la cartella su https://app.netlify.com/drop e ottieni un indirizzo `https://….netlify.app`.

**GitHub Pages:** richiede un repository pubblico (o GitHub Pro). Settings → Pages → scegli il branch e `(root)` → Save.

Poi apri l'indirizzo con Chrome su Android → menu ⋮ → **Installa app**: Tonica si apre a schermo intero e funziona offline.

## Vendere sul Play Store
1. Pubblica l'app su un indirizzo `https://` (vedi sopra).
2. Su [PWABuilder](https://www.pwabuilder.com) inserisci l'indirizzo e scarica il pacchetto Android. PWABuilder genera anche il file `assetlinks.json`: va messo in `.well-known/assetlinks.json` sul sito, altrimenti l'app mostra la barra dell'indirizzo.
3. In Google Play Console crea l'app come **a pagamento** e carica il pacchetto.
4. Per la scheda dello store usa i file in `store/`, in italiano (`-it`), inglese (`-en`) e spagnolo (`-es`): `play-icon-512.png` (icona), `grafica-it.jpg` (grafica in evidenza, 1024×500), `telefono-it-*.jpg` (8 schermate, 1080×1920) e `tablet-it-*.jpg` (4 schermate, 1920×1200). Come informativa sulla privacy indica l'indirizzo di `privacy.html`.

Il codice di una web app è sempre leggibile da chi la apre nel browser: la protezione vera è vendere il pacchetto sul Play Store e non pubblicizzare l'indirizzo web.

## Sviluppo
| File | A cosa serve |
|---|---|
| `index.html` | Struttura della pagina |
| `styles.css` | Aspetto (colori chiari e scuri come variabili, compatibili con browser non recenti) |
| `boot.js` | Le poche righe che partono prima di disegnare la pagina (tema, velluto, animazione d'apertura) |
| `app.js` | Logica: accordi, trasposizione, diteggiature, spartito, cerchio delle tonalità, audio, metronomo, brani e scalette, stampa, traduzioni |
| `scene3d.js` | Il disco e il metronomo in 3D: forme, materiali, luci e ombre in WebGL 2, scritti per l'app e senza librerie |
| `sw.js` | Funzionamento offline e aggiornamenti |
| `manifest.webmanifest` | Nome, icone, scorciatoie e screenshot per l'installazione |
| `privacy.html` | Informativa sulla privacy (italiano, inglese e spagnolo) |
| `fonts/` | Caratteri Besley (titoli, accordi), Libre Franklin (testi), Tonica Hand da MuseJazz (spartito), Tonica Accidentals da Bravura (♯ ♭ ♮) e Noto Music; tutti con licenza SIL OFL, `fonts/OFL.txt` |
| `store/` | Icona, grafica e schermate per il Play Store |
| `tools/` | `single-file.js` riunisce l'app in un solo file, `screenshots.js` rifà le immagini di `store/` |
| `tests/run.js` | Test automatici |

**Test:** `npm install`, `npx playwright install chromium`, poi `npm test` (solo una parte: `npm test -- 'Circle|Print'`). Controlla trasposizione, accordi, sintassi della partitura e sezioni, tonalità, diteggiature, riproduzione e parti in loop, spartito e leggio, cerchio delle tonalità e metronomo (in 3D e in piano), brani e scalette, stampa, accordatore, Content-Security-Policy, traduzioni e funzionamento offline. Gli agganci per i test (`window.__tonica`) esistono solo quando la pagina è guidata da un browser di test.

**Immagini dello store:** `npm run screenshots` rifà dall'app vera le 39 immagini in `store/` (per ogni lingua 8 schermate da telefono, 4 da tablet e la grafica in evidenza).

**Un file solo:** `npm run single` crea `Tonica.html`, l'app intera in un file che si apre anche dal gestore dei file del telefono (senza installazione, uso offline e microfono, che richiedono un indirizzo `https://`).

**Traduzioni:** il testo italiano è la chiave; i dizionari `EN` e `ES` in `app.js` hanno le stesse voci. Un testo nuovo va aggiunto a entrambi: `npm test` controlla che non manchi nulla.

**Nuova versione:** aggiorna `APP_VERSION` in `app.js`, `VERSION` in `sw.js` e `version` in `package.json`; chi ha l'app installata vede «Nuova versione disponibile · Aggiorna».
