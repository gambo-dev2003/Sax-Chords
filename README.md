# Tonica

**Accordi, scale, tonalità, trasporto, metronomo e accordatore per ogni strumento.** Interfaccia in italiano, inglese e spagnolo.

Scrivi gli accordi della partitura e Tonica ti mostra le note da suonare, già trasposte per il tuo strumento, con pentagramma, diteggiature e scale per improvvisare.

## Funzioni
- **Accordi**: trasposizione automatica (Do, Mib, Sib, Fa), pentagramma con la chiave giusta e controllo dell'estensione dello strumento, 2–9 scale per ogni accordo.
- **Diagrammi**: tastiera per il piano; per chitarra e basso tre diteggiature suonabili in posizioni diverse più tutte le note sul manico; prima posizione per gli archi.
- **Scrittura da partitura**: `|` stanghetta, `/` tieni l'accordo, `%` ripeti, `N.C.` pausa, `|: … :|` ritornello e `x3` per il numero di ripetizioni, `[Strofa]` per dare un nome a una sezione. Esempio: `[A] |: Dm7 / G7 / | Cmaj7 :| x2 [Coda] N.C. | %`.
- **Trasporta di mezzo tono**: menu ⋯ → Trasporta −½ / +½ riscrive tutta la partitura un semitono sotto o sopra, con le alterazioni abituali (Re♭, Mi♭, Fa♯, La♭, Si♭; Do♯m, Sol♯m).
- **Ripeti una parte**: menu ⋯ → Ripeti una parte, poi tocca nel lettore il primo e l'ultimo accordo (o il nome di una sezione): suona solo quelle battute, in loop, per esercitarsi.
- **Stampa o PDF**: menu ⋯ → Stampa o salva in PDF; in cima la partitura già trasposta per il tuo strumento, poi le schede degli accordi, in nero su bianco.
- **Riproduzione**: ogni strumento con il suo timbro (sax, chitarra e basso pizzicati, archi, ottoni, flauto, clarinetto, pianoforte), oppure sempre pianoforte dalle impostazioni; riverbero, a tempo, con o senza click; schermo sempre acceso mentre suona.
- **Accordatore**: dal microfono (10 letture al secondo), mostra la nota già scritta per il tuo strumento (con le alterazioni abituali: Fa♯, Do♯, Si♭, Mi♭, La♭ sugli strumenti traspositori), i centesimi di scarto e la frequenza; La di riferimento regolabile (415–466 Hz) e nota di riferimento da ascoltare a scelta (Sol per i sax, La per gli altri strumenti, modificabile).
- **Brani**: salvati sul dispositivo, condivisibili con un link, esportabili e importabili come file (backup, scalette comprese); «Annulla» dopo un'eliminazione.
- **Scalette**: «+ Scaletta» crea una lista di brani nell'ordine in cui li suoni; con una scaletta aperta, «Salva brano» lo aggiunge in fondo e «+ Aggiungi brano» ci mette un brano già salvato. La × toglie il brano dalla scaletta senza cancellarlo.
- **Tonalità**: tonalità e armatura per il tuo strumento e accordi della tonalità.
- **Scale**: 31 scale su qualsiasi tonica.
- **Metronomo**: tutti i tempi (anche dispari e composti) e accenti personalizzati, suddivisioni, tre suoni, volume, lampeggio dello schermo, tap tempo.
- **Aspetto**: un palco di notte con la luce dall'alto e i bordi in ottone; accordi, tempo, accordatore e tonalità su display ambra; il pentagramma su carta da musica; un'apertura animata alla prima visita della sessione (mai con il movimento ridotto o gli effetti leggeri).
- **Comodità**: barra spaziatrice per avviare e fermare, tema automatico/chiaro/scuro, effetti grafici ridotti automaticamente sui telefoni meno potenti.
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
4. Per la scheda dello store usa i file in `store/`: `play-icon-512.png`, `feature-graphic.png` (1024×500) e gli screenshot (1080×1920, in italiano, inglese e spagnolo). Come informativa sulla privacy indica l'indirizzo di `privacy.html`.

Il codice di una web app è sempre leggibile da chi la apre nel browser: la protezione vera è vendere il pacchetto sul Play Store e non pubblicizzare l'indirizzo web.

## Sviluppo
| File | A cosa serve |
|---|---|
| `index.html` | Struttura della pagina |
| `styles.css` | Aspetto (colori chiari e scuri come variabili, compatibili con browser non recenti) |
| `boot.js` | Le poche righe che partono prima di disegnare la pagina (animazione d'apertura) |
| `app.js` | Logica: accordi, trasposizione, diteggiature, audio, metronomo, brani e scalette, stampa, traduzioni |
| `sw.js` | Funzionamento offline e aggiornamenti |
| `manifest.webmanifest` | Nome, icone, scorciatoie e screenshot per l'installazione |
| `privacy.html` | Informativa sulla privacy (italiano, inglese e spagnolo) |
| `fonts/` | Caratteri Plus Jakarta Sans e Noto Music (licenza SIL OFL, `fonts/OFL.txt`) e i segni ♯ ♭ da DejaVu Sans (`fonts/DejaVu-LICENSE.txt`) |
| `store/` | Icona, grafica e screenshot per il Play Store |
| `tests/run.js` | Test automatici |

**Test:** `npm install`, `npx playwright install chromium`, poi `npm test`. Controlla trasposizione, accordi, sintassi della partitura e sezioni, tonalità, diteggiature, riproduzione e parti in loop, brani e scalette, stampa, accordatore, Content-Security-Policy, traduzioni e funzionamento offline. Gli agganci per i test (`window.__tonica`) esistono solo quando la pagina è guidata da un browser di test.

**Screenshot dello store:** `npm run screenshots` rigenera i 21 screenshot in `store/` (7 in italiano, 7 in inglese e 7 in spagnolo) dall'app vera.

**Traduzioni:** il testo italiano è la chiave; i dizionari `EN` e `ES` in `app.js` hanno le stesse voci. Un testo nuovo va aggiunto a entrambi: `npm test` controlla che non manchi nulla.

**Nuova versione:** aggiorna `APP_VERSION` in `app.js` e `VERSION` in `sw.js`; chi ha l'app installata vede «Nuova versione disponibile · Aggiorna».
