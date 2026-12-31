{
  const APP_VERSION = '2.1.0';
  const LET = 'CDEFGAB',
    IT = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'],
    PC = [0, 2, 4, 5, 7, 9, 11];
  const IV = {
    1: [0, 0],
    b2: [1, 1],
    2: [1, 2],
    '#2': [1, 3],
    b3: [2, 3],
    3: [2, 4],
    4: [3, 5],
    '#4': [3, 6],
    b5: [4, 6],
    5: [4, 7],
    '#5': [4, 8],
    b6: [5, 8],
    6: [5, 9],
    bb7: [6, 9],
    b7: [6, 10],
    7: [6, 11],
    b9: [8, 13],
    9: [8, 14],
    '#9': [8, 15],
    11: [10, 17],
    '#11': [10, 18],
    b13: [12, 20],
    13: [12, 21],
  };
  const SC = {
    ion: ['ionica (maggiore)', '1 2 3 4 5 6 7', 'Modi della scala maggiore'],
    dor: ['dorica', '1 2 b3 4 5 6 b7', 'Modi della scala maggiore'],
    phr: ['frigia', '1 b2 b3 4 5 b6 b7', 'Modi della scala maggiore'],
    lyd: ['lidia', '1 2 3 #4 5 6 7', 'Modi della scala maggiore'],
    mix: ['misolidia', '1 2 3 4 5 6 b7', 'Modi della scala maggiore'],
    eol: ['eolia (minore naturale)', '1 2 b3 4 5 b6 b7', 'Modi della scala maggiore'],
    loc: ['locria', '1 b2 b3 4 b5 b6 b7', 'Modi della scala maggiore'],
    mel: ['minore melodica', '1 2 b3 4 5 6 7', 'Modi della minore melodica'],
    dorb2: ['dorica ♭2', '1 b2 b3 4 5 6 b7', 'Modi della minore melodica'],
    lydaug: ['lidia aumentata', '1 2 3 #4 #5 6 7', 'Modi della minore melodica'],
    lyb7: ['lidia ♭7 (lidia dominante)', '1 2 3 #4 5 6 b7', 'Modi della minore melodica'],
    mixb6: ['misolidia ♭6', '1 2 3 4 5 b6 b7', 'Modi della minore melodica'],
    loc2: ['locria ♮2', '1 2 b3 4 b5 b6 b7', 'Modi della minore melodica'],
    alt: ['alterata (superlocria)', '1 b2 #2 3 #4 #5 b7', 'Modi della minore melodica'],
    harmm: ['minore armonica', '1 2 b3 4 5 b6 7', 'Minore armonica e altre'],
    harm: ['frigia dominante', '1 b2 3 4 5 b6 b7', 'Minore armonica e altre'],
    harmM: ['maggiore armonica', '1 2 3 4 5 b6 7', 'Minore armonica e altre'],
    hungm: ['minore ungherese', '1 2 b3 #4 5 b6 7', 'Minore armonica e altre'],
    pentM: ['pentatonica maggiore', '1 2 3 5 6', 'Pentatoniche e blues'],
    pentm: ['pentatonica minore', '1 b3 4 5 b7', 'Pentatoniche e blues'],
    pentDom: ['pentatonica dominante', '1 2 3 5 b7', 'Pentatoniche e blues'],
    pentm6: ['pentatonica minore 6', '1 b3 4 5 6', 'Pentatoniche e blues'],
    insen: ['pentatonica giapponese (in-sen)', '1 b2 4 5 b7', 'Pentatoniche e blues'],
    blues: ['blues (minore)', '1 b3 4 b5 5 b7', 'Pentatoniche e blues'],
    bluesM: ['blues maggiore', '1 2 b3 3 5 6', 'Pentatoniche e blues'],
    bebop: ['bebop di dominante', '1 2 3 4 5 6 b7 7', 'Bebop'],
    bebopM: ['bebop maggiore', '1 2 3 4 5 #5 6 7', 'Bebop'],
    bebopm: ['bebop dorica', '1 2 b3 3 4 5 6 b7', 'Bebop'],
    hw: ['diminuita semitono-tono', '1 b2 #2 3 #4 5 6 b7', 'Simmetriche'],
    wh: ['diminuita tono-semitono', '1 2 b3 4 b5 #5 6 7', 'Simmetriche'],
    whole: ['esatonale (toni interi)', '1 2 3 #4 #5 b7', 'Simmetriche'],
  };
  const Q = {
    '': ['1 3 5', 'maggiore', 'ion pentM lyd bluesM bebopM harmM pentM@5'],
    5: ['1 5', 'bicordo (power chord)', 'pentm blues pentM mix dor'],
    m: ['1 b3 5', 'minore', 'dor pentm eol blues phr mel harmm bebopm pentm6'],
    6: ['1 3 5 6', 'maggiore con sesta', 'ion pentM bebopM bluesM lyd'],
    m6: ['1 b3 5 6', 'minore con sesta', 'mel dor pentm6 pentm bebopm'],
    69: ['1 3 5 6 9', '6/9', 'pentM ion lyd bebopM'],
    7: ['1 3 5 b7', 'settima di dominante', 'mix pentM pentDom blues bebop lyb7 hw'],
    maj7: ['1 3 5 7', 'settima maggiore', 'ion lyd pentM pentM@5 bebopM harmM'],
    m7: ['1 b3 5 b7', 'minore settima', 'dor pentm blues eol bebopm phr pentm6'],
    mmaj7: ['1 b3 5 7', 'minore con 7ª maggiore', 'mel harmm hungm'],
    m7b5: ['1 b3 b5 b7', 'semidiminuito', 'loc loc2 pentm@b3'],
    dim: ['1 b3 b5', 'diminuito', 'wh harmm@b2'],
    dim7: ['1 b3 b5 bb7', 'settima diminuita', 'wh harmm@b2'],
    aug: ['1 3 #5', 'aumentato', 'whole lydaug'],
    '7#5': ['1 3 #5 b7', '7 con quinta aumentata', 'whole alt mixb6'],
    'maj7#5': ['1 3 #5 7', 'maj7 con quinta aumentata', 'lydaug whole'],
    sus4: ['1 4 5', 'sospeso 4', 'mix pentm@5 pentM@b7 dor'],
    sus2: ['1 2 5', 'sospeso 2', 'ion pentM mix'],
    '7sus4': ['1 4 5 b7', '7 sospeso', 'mix pentm@5 pentM@b7 dorb2'],
    add9: ['1 3 5 9', 'maggiore add9', 'ion pentM lyd'],
    madd9: ['1 b3 5 9', 'minore add9', 'dor pentm eol'],
    9: ['1 3 5 b7 9', 'nona di dominante', 'mix pentM pentDom blues bebop lyb7'],
    maj9: ['1 3 5 7 9', 'maj9', 'ion lyd pentM pentM@5'],
    m9: ['1 b3 5 b7 9', 'minore nona', 'dor pentm blues bebopm eol'],
    '7b9': ['1 3 5 b7 b9', '7 con nona bemolle', 'hw harm alt'],
    '7#9': ['1 3 5 b7 #9', '7 con nona diesis', 'alt blues hw pentm'],
    '7#11': ['1 3 5 b7 #11', '7 con #11', 'lyb7 whole pentM@2'],
    '7b5': ['1 3 b5 b7', '7 con quinta bemolle', 'whole lyb7 alt'],
    '7alt': ['1 3 #5 b7 b9 #9', 'dominante alterato', 'alt pentm@b3 whole hw'],
    11: ['1 5 b7 9 11', 'undicesima', 'mix pentm@5 pentM@b7'],
    m11: ['1 b3 5 b7 9 11', 'minore undicesima', 'dor pentm blues eol'],
    13: ['1 3 5 b7 9 13', 'tredicesima', 'mix pentM pentDom blues bebop hw'],
    m13: ['1 b3 5 b7 9 13', 'minore tredicesima', 'dor pentm bebopm'],
    maj13: ['1 3 5 7 9 13', 'maj13', 'ion lyd pentM bebopM'],
    '7b13': ['1 3 5 b7 b13', '7 con tredicesima bemolle', 'mixb6 harm alt whole'],
    '9#11': ['1 3 5 b7 9 #11', '9 con #11', 'lyb7 pentM@2 whole'],
    '13#11': ['1 3 b7 9 #11 13', '13 con #11', 'lyb7 pentM@2 whole'],
    '7b9b13': ['1 3 b7 b9 b13', '7 ♭9 ♭13', 'harm alt'],
    'maj7#11': ['1 3 5 7 #11', 'maj7 con #11', 'lyd pentM@2 pentM@5'],
    '7b9#5': ['1 3 #5 b7 b9', '7 ♭9 #5', 'alt harm'],
    '7#9#5': ['1 3 #5 b7 #9', '7 #9 #5', 'alt pentm@b3'],
    'm7#5': ['1 b3 #5 b7', 'minore 7 con #5', 'eol phr pentm'],
    mmaj9: ['1 b3 5 7 9', 'minore maj9', 'mel harmm'],
    m69: ['1 b3 5 6 9', 'minore 6/9', 'dor mel pentm6'],
    m7b9: ['1 b3 5 b7 b9', 'minore 7 ♭9', 'phr dorb2'],
    '9sus4': ['1 4 5 b7 9', '9 sospeso', 'mix pentm@5 pentM@b7 dor'],
    '13sus4': ['1 4 5 b7 9 13', '13 sospeso', 'mix pentM@b7 dor'],
    '13b9': ['1 3 b7 b9 13', '13 con nona bemolle', 'hw harm'],
    '7#9b13': ['1 3 b7 #9 b13', '7 ♯9 ♭13', 'alt pentm@b3'],
    add11: ['1 3 5 11', 'maggiore add11', 'ion mix pentM'],
  };
  const ALIAS = {
    maj: '',
    '6/9': '69',
    dim7: 'dim7',
    '7dim': 'dim7',
    dim: 'dim',
    aug: 'aug',
    '7aug': '7#5',
    aug7: '7#5',
    '7+': '7#5',
    '7+5': '7#5',
    sus: 'sus4',
    '7sus': '7sus4',
    'm7-5': 'm7b5',
    '7-9': '7b9',
    '7+9': '7#9',
    '7-5': '7b5',
    'maj7+5': 'maj7#5',
    'm(maj7)': 'mmaj7',
    add2: 'add9',
    alt: '7alt',
    min: 'm',
    'm6/9': 'm69',
    '9sus': '9sus4',
    '13sus': '13sus4',
    '7sus9': '9sus4',
  };
  const INS = { C: { L: 0, S: 0 }, Eb: { L: 5, S: 9 }, Bb: { L: 1, S: 2 }, F: { L: 4, S: 7 } };
  const SAX = {
    alto: { k: 'Eb', snd: -9, n: 'sax contralto', s: 'Sax contralto' },
    bari: { k: 'Eb', snd: -21, n: 'sax baritono', s: 'Sax baritono' },
    tenor: { k: 'Bb', snd: -14, n: 'sax tenore', s: 'Sax tenore' },
    sop: { k: 'Bb', snd: -2, n: 'sax soprano', s: 'Sax soprano' },
    piano: { k: 'C', snd: 0, n: 'pianoforte', s: 'Pianoforte', dia: 'piano' },
    guitar: {
      k: 'C',
      snd: -12,
      n: 'chitarra',
      s: 'Chitarra',
      clef: 'G8',
      dia: 'fret',
      tun: [40, 45, 50, 55, 59, 64],
      fr: 12,
    },
    bass: {
      k: 'C',
      snd: -12,
      n: 'basso elettrico',
      s: 'Basso',
      clef: 'F',
      dia: 'fret',
      tun: [28, 33, 38, 43],
      fr: 12,
    },
    violin: {
      k: 'C',
      snd: 0,
      n: 'violino',
      s: 'Violino',
      dia: 'fret',
      tun: [55, 62, 69, 76],
      fr: 7,
      nofret: 1,
    },
    viola: {
      k: 'C',
      snd: 0,
      n: 'viola',
      s: 'Viola',
      clef: 'C',
      dia: 'fret',
      tun: [48, 55, 62, 69],
      fr: 7,
      nofret: 1,
    },
    cello: {
      k: 'C',
      snd: 0,
      n: 'violoncello',
      s: 'Violoncello',
      clef: 'F',
      dia: 'fret',
      tun: [36, 43, 50, 57],
      fr: 7,
      nofret: 1,
    },
    flute: { k: 'C', snd: 0, n: 'flauto', s: 'Flauto' },
    clar: { k: 'Bb', snd: -2, n: 'clarinetto in Sib', s: 'Clarinetto' },
    tpt: { k: 'Bb', snd: -2, n: 'tromba in Sib', s: 'Tromba' },
    horn: { k: 'F', snd: -7, n: 'corno in Fa', s: 'Corno' },
    tbn: { k: 'C', snd: 0, n: 'trombone', s: 'Trombone', clef: 'F' },
  };
  const PRE = [
    ['ii–V–I in Do', 'Dm7 G7 Cmaj7'],
    ['ii–V–I in Sib', 'Cm7 F7 Bbmaj7'],
    ['Blues in Fa', 'F7 Bb7 F7 Cm7 F7 Bb7 Bdim7 F7 Am7 D7 Gm7 C7'],
    ['Minore', 'Am7b5 D7b9 Gm6'],
    ['In italiano', 'Lam7 Re7 Solmaj7 Mi7'],
  ];
  /* the browser bar takes the colour of the lining at the top of the page: by day, and in the dark */
  const BAR = {
    red: ['#7c2839', '#4d1623'],
    blue: ['#28487b', '#182d51'],
    green: ['#245a46', '#16392c'],
    black: ['#4d443f', '#2c2724'],
  };
  const st = {
    from: 'C',
    sax: 'alto',
    names: 'it',
    theme: 'auto',
    velvet: 'red',
    q: 'Cm7 F7 Bbmaj7',
    key: 'Sib',
    lib: '0,0',
    bpm: 100,
    sn: 4,
    sd: 4,
    sg: '',
    dur: '1',
    loop: true,
    click: true,
    grp: 'all',
    sub: 1,
    tone: 'inst',
    ref: 440,
    refn: {},
    flash: false,
    vol: 0.8,
    snd: 'wood',
    fx: 'auto',
    lang: '',
    set: '',
    /* circle of keys: [place, minor] as the score writes it (null: never opened yet), and whether touching a
       key plays it */
    cir: null,
    csnd: true,
  };
  try {
    Object.assign(st, JSON.parse(localStorage.getItem('saxst') || '{}'));
  } catch (e) {}
  if (!/^\d,-?\d$/.test(st.lib)) st.lib = '0,0';
  if (!SAX[st.sax]) st.sax = 'alto';
  if (![1, 2, 3, 4].includes(st.sub)) st.sub = 1;
  if (!['wood', 'click', 'beep'].includes(st.snd)) st.snd = 'wood';
  if (!['inst', 'piano'].includes(st.tone)) st.tone = 'inst';
  st.ref = Math.round(Number(st.ref));
  if (!(st.ref >= 415 && st.ref <= 466)) st.ref = 440;
  if (!st.refn || typeof st.refn !== 'object' || Array.isArray(st.refn)) st.refn = {};
  st.vol = Math.min(1, Math.max(0, Number(st.vol)));
  if (isNaN(st.vol)) st.vol = 0.8;
  if (!['auto', 'full', 'lite'].includes(st.fx)) st.fx = 'auto';
  if (!BAR[st.velvet]) st.velvet = 'red';
  if (!INS[st.from]) st.from = 'C';
  if (typeof st.set !== 'string') st.set = '';
  st.cir =
    Array.isArray(st.cir) && st.cir[0] >= 0 && st.cir[0] < 12 ? [Math.floor(st.cir[0]), st.cir[1] ? 1 : 0] : null;
  if (st.beats) {
    st.sn = st.beats;
    st.sd = st.beats == 6 ? 8 : 4;
    delete st.beats;
  }
  const save = () => {
    try {
      localStorage.setItem('saxst', JSON.stringify(st));
    } catch (e) {}
  };
  const $ = (id) => document.getElementById(id);
  let T = (s) => s;
  /* ---------- English interface: Italian text → English ---------- */
  const EN = {
    'Accordi, scale e trasporto per ogni strumento': 'Chords, scales and transposition for every instrument',
    'Impostazioni strumento': 'Instrument settings',
    Sezioni: 'Sections',
    Accordi: 'Chords',
    Tonalità: 'Keys',
    Scale: 'Scales',
    Metronomo: 'Metronome',
    Accordatore: 'Tuner',
    "Suona una nota lunga: la vedi già com'è scritta per il tuo strumento.":
      'Play a long note: you see it already as written for your instrument.',
    "Avvia l'accordatore": 'Start the tuner',
    "Ferma l'accordatore": 'Stop the tuner',
    'La di riferimento': 'Reference A',
    'La più basso': 'Lower A',
    'La più alto': 'Higher A',
    'Suona la nota di riferimento': 'Play the reference note',
    'Nota di riferimento': 'Reference note',
    'scritta per il tuo strumento': 'as written for your instrument',
    "Il microfono serve solo mentre l'accordatore è acceso: il suono viene analizzato sul dispositivo e non viene registrato né inviato.":
      'The microphone is used only while the tuner is on: the sound is analysed on the device and is never recorded or sent.',
    'Suona una nota': 'Play a note',
    'Ti sto ascoltando…': 'Listening…',
    "Avvia l'accordatore e suona una nota lunga.": 'Start the tuner and play a long note.',
    intonato: 'in tune',
    crescente: 'sharp',
    calante: 'flat',
    suona: 'sounds',
    "L'accordatore ha bisogno del microfono, che il browser concede solo alle pagine sicure: apri Tonica dal suo indirizzo https o installata.":
      'The tuner needs the microphone, which browsers only allow on secure pages: open Tonica from its https address or installed.',
    'Permesso negato: consenti il microfono nelle impostazioni del sito, poi riprova.':
      'Permission denied: allow the microphone in the site settings, then try again.',
    'Nessun microfono trovato.': 'No microphone found.',
    'Partitura in': 'Score in',
    'Scrivi gli accordi…': 'Type the chords…',
    'Cancella tutto': 'Clear all',
    Bemolle: 'Flat',
    Diesis: 'Sharp',
    'Barra di battuta': 'Bar line',
    spazio: 'space',
    'Cancella ultimo carattere': 'Delete last character',
    Esempi: 'Examples',
    'I miei brani': 'My songs',
    Spartito: 'Lead sheet',
    Leggio: 'Music stand',
    'Leggio: lo spartito a tutto schermo': 'Music stand: the lead sheet in full screen',
    'Chiudi il leggio': 'Close the music stand',
    '· salvati su questo dispositivo': '· saved on this device',
    'Salva brano': 'Save song',
    'Copia trasposti': 'Copy transposed',
    Condividi: 'Share',
    'Esporta brani': 'Export songs',
    'Importa brani': 'Import songs',
    'Altre azioni': 'More actions',
    'Nome del brano': 'Song name',
    Salva: 'Save',
    'Suona la progressione': 'Play the progression',
    'Più lento': 'Slower',
    'Più veloce': 'Faster',
    Ripeti: 'Repeat',
    'Che tonalità è per me?': 'What key is it for me?',
    "Scrivi la tonalità del brano com'è scritta in partitura: ottieni tonalità, armatura e accordi per il tuo strumento.":
      'Type the key as written in the score: get the key, key signature and chords for your instrument.',
    'Sib, Fa maggiore, Sol minore, Ebm': 'Bb, F major, G minor, Ebm',
    'Strumenti in Mib (sax contralto e baritono): 6ª maggiore sopra il suono reale. In Sib (sax tenore e soprano, clarinetto, tromba): 2ª maggiore sopra. In Fa (corno): 5ª giusta sopra. In Do (piano, chitarra, archi, flauto, trombone): nessun trasporto.':
      'E♭ instruments (alto and baritone sax): a major 6th above concert pitch. B♭ (tenor and soprano sax, clarinet, trumpet): a major 2nd above. F (horn): a perfect 5th above. C (piano, guitar, strings, flute, trombone): no transposition.',
    'Tutte le scale': 'All scales',
    'Scegli la tonica: le note sono già quelle da leggere sul tuo strumento. In evidenza la triade.':
      'Choose the root: the notes are already the ones to read on your instrument. The triad is highlighted.',
    'Lo stesso tempo è usato per suonare le progressioni.': 'The same tempo is used to play progressions.',
    'Battiti al minuto': 'Beats per minute',
    'Avvia metronomo': 'Start metronome',
    'Ferma metronomo': 'Stop metronome',
    Ferma: 'Stop',
    Andamento: 'Tempo marking',
    'Tempo (metrica)': 'Time signature',
    'Tempo personalizzato': 'Custom time signature',
    'battiti / unità · accenti': 'beats / unit · accents',
    'Battiti per battuta': 'Beats per bar',
    'Unità di tempo': 'Beat unit',
    'es. 2+2+3': 'e.g. 2+2+3',
    'Raggruppamento degli accenti': 'Accent grouping',
    Suddivisione: 'Subdivision',
    Nessuna: 'None',
    Ottavi: 'Eighths',
    Terzine: 'Triplets',
    Sedicesimi: 'Sixteenths',
    Suono: 'Sound',
    Legno: 'Wood',
    'Lampeggio dello schermo a ogni battito': 'Flash the screen on every beat',
    'Lampeggio dello schermo': 'Screen flash',
    'Battute per accordo': 'Bars per chord',
    'se non usi le stanghette |': "when you don't use bar lines |",
    Impostazioni: 'Settings',
    Chiudi: 'Close',
    'La partitura è scritta in': 'The score is written in',
    Do: 'C',
    Mib: 'E♭',
    Sib: 'B♭',
    Fa: 'F',
    'Il mio strumento': 'My instrument',
    'Suono degli accordi': 'Chord sound',
    Sassofoni: 'Saxophones',
    'Sax contralto (Mib)': 'Alto sax (E♭)',
    'Sax baritono (Mib)': 'Baritone sax (E♭)',
    'Sax tenore (Sib)': 'Tenor sax (B♭)',
    'Sax soprano (Sib)': 'Soprano sax (B♭)',
    'Tastiere e corde': 'Keyboards and strings',
    'Pianoforte (Do)': 'Piano (C)',
    "Chitarra (Do, suona un'8ª sotto)": 'Guitar (C, sounds an octave lower)',
    'Basso elettrico (Do, chiave di Fa)': 'Electric bass (C, bass clef)',
    'Violino (Do)': 'Violin (C)',
    'Viola (Do, chiave di contralto)': 'Viola (C, alto clef)',
    'Violoncello (Do, chiave di Fa)': 'Cello (C, bass clef)',
    'Altri fiati': 'Other winds',
    'Flauto (Do)': 'Flute (C)',
    'Clarinetto (Sib)': 'Clarinet (B♭)',
    'Tromba (Sib)': 'Trumpet (B♭)',
    'Corno (Fa)': 'French horn (F)',
    'Trombone (Do, chiave di Fa)': 'Trombone (C, bass clef)',
    'Nomi delle note': 'Note names',
    Aspetto: 'Appearance',
    Automatico: 'Automatic',
    Chiaro: 'Light',
    Scuro: 'Dark',
    Velluto: 'Velvet',
    Bordeaux: 'Burgundy',
    Blu: 'Blue',
    Verde: 'Green',
    Nero: 'Black',
    'Effetti grafici': 'Visual effects',
    Automatici: 'Automatic',
    Completi: 'Full',
    Leggeri: 'Reduced',
    'Installa Tonica': 'Install Tonica',
    'Aggiungila alla schermata Home: si apre a schermo intero e funziona anche senza internet.':
      'Add it to your Home screen: it opens full screen and works without internet too.',
    Installa: 'Install',
    'Click del metronomo mentre suona la progressione': 'Metronome click while the progression plays',
    'Click del metronomo': 'Metronome click',
    Lingua: 'Language',
    'In Safari tocca Condividi → Aggiungi alla schermata Home: si apre a schermo intero e funziona offline.':
      'In Safari tap Share → Add to Home Screen: it opens full screen and works offline.',
    'In Chrome apri il menu ⋮ → Installa app (o Aggiungi a schermata Home): si apre a schermo intero e funziona offline.':
      'In Chrome open the ⋮ menu → Install app (or Add to Home screen): it opens full screen and works offline.',
    'Un tocco e la trovi tra le tue app, a schermo intero e anche offline.':
      "One tap and it's with your apps, full screen and offline too.",
    'Tonica installata': 'Tonica installed',
    /* chords view */
    'Nessun accordo da suonare': 'No chords to play',
    'Accordo non riconosciuto. Esempi validi: Cm7, F7, Bbmaj7, Sol-7, Re7♭9.':
      'Chord not recognised. Valid examples: Cm7, F7, Bbmaj7, G-7, D7♭9.',
    'in partitura': 'in the score',
    basso: 'bass',
    Ascolta: 'Play',
    'fondam.': 'root',
    'Scale per improvvisare': 'Scales to improvise',
    "<i>note</i> dell'accordo": 'chord <i>notes</i>',
    Altre: 'Other',
    scale: 'scales',
    ' di ': ' on ',
    'Nessun accordo': 'No chords',
    'Scrivi gli accordi qui sopra o usa la tastiera: le note compaiono qui, già per il tuo strumento.':
      'Type the chords above or use the keyboard: the notes appear here, already for your instrument.',
    '/ basso': '/ bass',
    '/ tieni': '/ hold',
    'Note sul pentagramma': 'Notes on the staff',
    "In grigio le note fuori dall'estensione del tuo strumento: suonale all'ottava.":
      "Notes in grey are outside your instrument's range: play them an octave away.",
    'Accordo sulla tastiera': 'Chord on the keyboard',
    fondamentale: 'root',
    "Note dell'accordo sul manico": 'Chord tones on the neck',
    'Prima posizione: semitoni dalla corda vuota': 'First position: semitones from the open string',
    "Tutte le note dell'accordo, tasti 0–12": 'All chord tones, frets 0–12',
    Diteggiatura: 'Fingering',
    'posizione aperta': 'open position',
    tasto: 'fret',
    'Diteggiature suonabili': 'Playable shapes',
    'Arpeggio in una posizione': 'Arpeggio in one position',
    'corda muta': 'muted string',
    'Tutte le note sul manico': 'All notes on the neck',
    /* songs */
    eliminato: 'deleted',
    Annulla: 'Undo',
    caricato: 'loaded',
    aggiornato: 'updated',
    salvato: 'saved',
    'Scrivi prima qualche accordo': 'Type some chords first',
    Brano: 'Song',
    'Memoria piena: esporta i brani per non perderli': "Storage is full: export your songs so you don't lose them",
    'Link copiato: chi lo apre vede questi accordi': 'Link copied: whoever opens it sees these chords',
    'Link del brano': 'Song link',
    'Nessun brano da esportare': 'No songs to export',
    'File dei brani scaricato': 'Songs file downloaded',
    'brani importati': 'songs imported',
    'brano importato': 'song imported',
    'File non valido: scegli un file esportato da Tonica': 'Invalid file: choose a file exported from Tonica',
    'Niente da copiare': 'Nothing to copy',
    'Copiato:': 'Copied:',
    'Copia non disponibile qui': "Copying isn't available here",
    'Accordi aperti dal link': 'Chords opened from the link',
    'Nessun brano salvato': 'No saved songs',
    Elimina: 'Delete',
    'Brano eliminato': 'Song deleted',
    'Accordi cancellati': 'Chords cleared',
    'ii–V–I in Do': 'ii–V–I in C',
    'ii–V–I in Sib': 'ii–V–I in B♭',
    'Blues in Fa': 'Blues in F',
    Minore: 'Minor',
    'In italiano': 'Italian names',
    /* keys */
    'nessuna alterazione': 'no sharps or flats',
    'Scrivi una tonalità.': 'Type a key.',
    'Non capisco': "I don't understand",
    'Prova «Sib», «Fa maggiore», «Sol minore», «Ebm» o «C major».':
      'Try “Bb”, “F major”, “G minor”, “Ebm” or “Sol minore”.',
    maggiore: 'major',
    minore: 'minor',
    'Partitura già per il tuo strumento': 'The score is already for your instrument',
    'Brano in': 'Song in',
    per: 'for',
    Armatura: 'Key signature',
    'Accordi della tonalità': 'Chords in the key',
    Scala: 'Scale',
    'Tocca un accordo per aggiungerlo alla progressione': 'Tap a chord to add it to the progression',
    "sotto, com'è scritto in partitura": 'below, as written in the score',
    Aggiunto: 'Added',
    /* scales */
    Tutte: 'All',
    'Modi della scala maggiore': 'Major scale modes',
    'Modi della minore melodica': 'Melodic minor modes',
    'Minore armonica e altre': 'Harmonic minor and more',
    'Pentatoniche e blues': 'Pentatonics and blues',
    Simmetriche: 'Symmetric',
    consigliata: 'suggested',
    'ionica (maggiore)': 'Ionian (major)',
    dorica: 'Dorian',
    frigia: 'Phrygian',
    lidia: 'Lydian',
    misolidia: 'Mixolydian',
    'eolia (minore naturale)': 'Aeolian (natural minor)',
    locria: 'Locrian',
    'minore melodica': 'melodic minor',
    'dorica ♭2': 'Dorian ♭2',
    'lidia aumentata': 'Lydian augmented',
    'lidia ♭7 (lidia dominante)': 'Lydian ♭7 (Lydian dominant)',
    'misolidia ♭6': 'Mixolydian ♭6',
    'locria ♮2': 'Locrian ♮2',
    'alterata (superlocria)': 'altered (super Locrian)',
    'minore armonica': 'harmonic minor',
    'frigia dominante': 'Phrygian dominant',
    'maggiore armonica': 'harmonic major',
    'minore ungherese': 'Hungarian minor',
    'pentatonica maggiore': 'major pentatonic',
    'pentatonica minore': 'minor pentatonic',
    'pentatonica dominante': 'dominant pentatonic',
    'pentatonica minore 6': 'minor 6 pentatonic',
    'pentatonica giapponese (in-sen)': 'Japanese pentatonic (in-sen)',
    'blues (minore)': 'blues (minor)',
    'blues maggiore': 'major blues',
    'bebop di dominante': 'dominant bebop',
    'bebop maggiore': 'major bebop',
    'bebop dorica': 'Dorian bebop',
    'diminuita semitono-tono': 'diminished half-whole',
    'diminuita tono-semitono': 'diminished whole-half',
    'esatonale (toni interi)': 'whole tone',
    /* chord qualities */
    'bicordo (power chord)': 'power chord',
    'maggiore con sesta': 'major sixth',
    'minore con sesta': 'minor sixth',
    'settima di dominante': 'dominant seventh',
    'settima maggiore': 'major seventh',
    'minore settima': 'minor seventh',
    'minore con 7ª maggiore': 'minor-major seventh',
    semidiminuito: 'half-diminished',
    diminuito: 'diminished',
    'settima diminuita': 'diminished seventh',
    aumentato: 'augmented',
    '7 con quinta aumentata': '7 with sharp fifth',
    'maj7 con quinta aumentata': 'maj7 with sharp fifth',
    'sospeso 4': 'suspended fourth',
    'sospeso 2': 'suspended second',
    '7 sospeso': '7 suspended',
    'maggiore add9': 'major add9',
    'minore add9': 'minor add9',
    'nona di dominante': 'dominant ninth',
    'minore nona': 'minor ninth',
    '7 con nona bemolle': '7 flat nine',
    '7 con nona diesis': '7 sharp nine',
    '7 con #11': '7 sharp eleven',
    '7 con quinta bemolle': '7 flat five',
    'dominante alterato': 'altered dominant',
    undicesima: 'eleventh',
    'minore undicesima': 'minor eleventh',
    tredicesima: 'thirteenth',
    'minore tredicesima': 'minor thirteenth',
    '7 con tredicesima bemolle': '7 flat thirteen',
    '9 con #11': '9 sharp eleven',
    '13 con #11': '13 sharp eleven',
    'maj7 con #11': 'maj7 sharp eleven',
    'minore 7 con #5': 'minor 7 sharp five',
    'minore maj9': 'minor-major ninth',
    'minore 6/9': 'minor 6/9',
    'minore 7 ♭9': 'minor 7 flat nine',
    '9 sospeso': '9 suspended',
    '13 sospeso': '13 suspended',
    '13 con nona bemolle': '13 flat nine',
    'maggiore add11': 'major add11',
    /* instruments */
    'Sax contralto': 'Alto sax',
    'Sax baritono': 'Baritone sax',
    'Sax tenore': 'Tenor sax',
    'Sax soprano': 'Soprano sax',
    Pianoforte: 'Piano',
    Chitarra: 'Guitar',
    Basso: 'Bass',
    Violino: 'Violin',
    Violoncello: 'Cello',
    Flauto: 'Flute',
    Clarinetto: 'Clarinet',
    Tromba: 'Trumpet',
    Corno: 'Horn',
    'sax contralto': 'alto sax',
    'sax baritono': 'baritone sax',
    'sax tenore': 'tenor sax',
    'sax soprano': 'soprano sax',
    pianoforte: 'piano',
    chitarra: 'guitar',
    'basso elettrico': 'electric bass',
    violino: 'violin',
    violoncello: 'cello',
    flauto: 'flute',
    'clarinetto in Sib': 'B♭ clarinet',
    'tromba in Sib': 'B♭ trumpet',
    'corno in Fa': 'horn in F',
    /* metronome */
    'Gli accenti devono sommare': 'The accents must add up to',
    'gli accenti cadono su': 'accents fall on',
    'il primo battito': 'the first beat',
    'pers.': 'cust.',
    'es.': 'e.g.',
    'Nuova versione disponibile': 'New version available',
    Aggiorna: 'Update',
    Versione: 'Version',
    Privacy: 'Privacy',
    /* 1.9: transpose, practise a part, print, set lists */
    Trasporta: 'Transpose',
    'Abbassa di mezzo tono': 'Down a semitone',
    'Alza di mezzo tono': 'Up a semitone',
    'Alzato di mezzo tono': 'Moved up a semitone',
    'Abbassato di mezzo tono': 'Moved down a semitone',
    'Ripeti una parte': 'Loop a part',
    'Suona tutto il brano': 'Play the whole song',
    Parte: 'Part',
    "Ora tocca l'ultimo accordo, o premi play": 'Now tap the last chord, or press play',
    "Tocca nel lettore il primo e l'ultimo accordo da ripetere, o una sezione":
      'In the player, tap the first and the last chord to loop, or a section',
    'Stampa o salva in PDF': 'Print or save as PDF',
    'partitura in': 'score in',
    Tutti: 'All',
    Scaletta: 'Set list',
    'Nome della scaletta': 'Set list name',
    Crea: 'Create',
    'Elimina la scaletta': 'Delete the set list',
    'Togli dalla scaletta': 'Remove from the set list',
    'Scaletta vuota': 'Empty set list',
    'Aggiungi un brano alla scaletta': 'Add a song to the set list',
    'Aggiungi brano': 'Add song',
    eliminata: 'deleted',
    'creata: aggiungi i brani': 'created: now add the songs',
    'aggiunto alla scaletta': 'added to the set list',
    'tolto dalla scaletta': 'removed from the set list',
    /* circle of keys */
    Cerchio: 'Circle',
    'Sposta il peso per cambiare il tempo; un tocco avvia e ferma il metronomo.':
      'Move the weight to change the tempo; a tap starts and stops the metronome.',
    'Cerchio delle tonalità': 'Circle of fifths',
    "Gira il disco o tocca una tonalità: nella finestra d'ottone vedi i suoi accordi, già scritti per il tuo strumento.":
      'Turn the disc or tap a key: the brass window shows its chords, already written for your instrument.',
    Maggiore: 'Major',
    'Suona la tonalità che tocchi': 'Play the key you tap',
    'Esercizio nelle 12 tonalità': 'Practise in all 12 keys',
    'Trovala dai miei accordi': 'Find it from my chords',
    'Vedi sul cerchio': 'See it on the circle',
    'Relativa maggiore': 'Relative major',
    'Relativa minore': 'Relative minor',
    'Aggiungi al brano': 'Add to the song:',
    'Il tuo brano': 'Your song',
    'Scrivi gli accordi di un brano nella sezione Accordi: qui vedrai la sua tonalità e come si muove sul cerchio.':
      'Write the chords of a song in the Chords section: here you will see its key and how it moves around the circle.',
    'Sembra in': 'It seems to be in',
    'Tutti gli accordi sono di questa tonalità.': 'All its chords belong to this key.',
    'accordi su': 'of its',
    'sono di questa tonalità.': 'chords belong to this key.',
    'Ascoltalo sul cerchio': 'Hear it on the circle',
    'Porta qui il disco': 'Turn the disc there',
    'Aggiunto al brano': 'Added to the song',
    'Esercizio pronto: ii–V–I in tutte le tonalità': 'Exercise ready: ii–V–I in every key',
  };
  /* ---------- Spanish interface: same keys as EN, plus the few words English shares with Italian ---------- */
  const ES = {
    'Accordi, scale e trasporto per ogni strumento': 'Acordes, escalas y transporte para cada instrumento',
    'Impostazioni strumento': 'Ajustes del instrumento',
    Sezioni: 'Secciones',
    Accordi: 'Acordes',
    Tonalità: 'Tonalidad',
    Scale: 'Escalas',
    Metronomo: 'Metrónomo',
    Accordatore: 'Afinador',
    "Suona una nota lunga: la vedi già com'è scritta per il tuo strumento.":
      'Toca una nota larga: la ves ya escrita para tu instrumento.',
    "Avvia l'accordatore": 'Iniciar el afinador',
    "Ferma l'accordatore": 'Detener el afinador',
    'La di riferimento': 'La de referencia',
    'La più basso': 'La más grave',
    'La più alto': 'La más agudo',
    'Suona la nota di riferimento': 'Tocar la nota de referencia',
    'Nota di riferimento': 'Nota de referencia',
    'scritta per il tuo strumento': 'escrita para tu instrumento',
    "Il microfono serve solo mentre l'accordatore è acceso: il suono viene analizzato sul dispositivo e non viene registrato né inviato.":
      'El micrófono solo se usa mientras el afinador está encendido: el sonido se analiza en el dispositivo y nunca se graba ni se envía.',
    'Suona una nota': 'Toca una nota',
    'Ti sto ascoltando…': 'Escuchando…',
    "Avvia l'accordatore e suona una nota lunga.": 'Inicia el afinador y toca una nota larga.',
    intonato: 'afinado',
    crescente: 'alto',
    calante: 'bajo',
    suona: 'suena',
    "L'accordatore ha bisogno del microfono, che il browser concede solo alle pagine sicure: apri Tonica dal suo indirizzo https o installata.":
      'El afinador necesita el micrófono, y el navegador solo lo permite en páginas seguras: abre Tonica desde su dirección https o instalada.',
    'Permesso negato: consenti il microfono nelle impostazioni del sito, poi riprova.':
      'Permiso denegado: permite el micrófono en los ajustes del sitio y vuelve a intentarlo.',
    'Nessun microfono trovato.': 'No se encontró ningún micrófono.',
    'Partitura in': 'Partitura en',
    'Scrivi gli accordi…': 'Escribe los acordes…',
    'Cancella tutto': 'Borrar todo',
    Bemolle: 'Bemol',
    Diesis: 'Sostenido',
    'Barra di battuta': 'Barra de compás',
    spazio: 'espacio',
    'Cancella ultimo carattere': 'Borrar el último carácter',
    Esempi: 'Ejemplos',
    'I miei brani': 'Mis canciones',
    Spartito: 'Partitura',
    Leggio: 'Atril',
    'Leggio: lo spartito a tutto schermo': 'Atril: la partitura a pantalla completa',
    'Chiudi il leggio': 'Cerrar el atril',
    '· salvati su questo dispositivo': '· guardadas en este dispositivo',
    'Salva brano': 'Guardar canción',
    'Copia trasposti': 'Copiar transportados',
    Condividi: 'Compartir',
    'Esporta brani': 'Exportar canciones',
    'Importa brani': 'Importar canciones',
    'Altre azioni': 'Más acciones',
    'Nome del brano': 'Nombre de la canción',
    Salva: 'Guardar',
    'Suona la progressione': 'Tocar la progresión',
    'Più lento': 'Más lento',
    'Più veloce': 'Más rápido',
    Ripeti: 'Repetir',
    'Che tonalità è per me?': '¿Qué tonalidad me toca?',
    "Scrivi la tonalità del brano com'è scritta in partitura: ottieni tonalità, armatura e accordi per il tuo strumento.":
      'Escribe la tonalidad de la canción tal como está en la partitura: obtienes la tonalidad, la armadura y los acordes para tu instrumento.',
    'Sib, Fa maggiore, Sol minore, Ebm': 'Si♭, Fa mayor, Sol menor, Ebm',
    'Strumenti in Mib (sax contralto e baritono): 6ª maggiore sopra il suono reale. In Sib (sax tenore e soprano, clarinetto, tromba): 2ª maggiore sopra. In Fa (corno): 5ª giusta sopra. In Do (piano, chitarra, archi, flauto, trombone): nessun trasporto.':
      'Instrumentos en Mi♭ (saxo alto y barítono): 6.ª mayor por encima del sonido real. En Si♭ (saxo tenor y soprano, clarinete, trompeta): 2.ª mayor por encima. En Fa (trompa): 5.ª justa por encima. En Do (piano, guitarra, cuerdas, flauta, trombón): sin transporte.',
    'Tutte le scale': 'Todas las escalas',
    'Scegli la tonica: le note sono già quelle da leggere sul tuo strumento. In evidenza la triade.':
      'Elige la tónica: las notas ya son las que lees en tu instrumento. La tríada aparece resaltada.',
    'Lo stesso tempo è usato per suonare le progressioni.': 'El mismo tempo se usa para tocar las progresiones.',
    'Battiti al minuto': 'Pulsos por minuto',
    'Avvia metronomo': 'Iniciar metrónomo',
    'Ferma metronomo': 'Detener metrónomo',
    Ferma: 'Detener',
    Andamento: 'Tempo',
    'Tempo (metrica)': 'Compás',
    'Tempo personalizzato': 'Compás personalizado',
    'battiti / unità · accenti': 'pulsos / figura · acentos',
    'Battiti per battuta': 'Pulsos por compás',
    'Unità di tempo': 'Figura del pulso',
    'es. 2+2+3': 'p. ej. 2+2+3',
    'Raggruppamento degli accenti': 'Agrupación de acentos',
    Suddivisione: 'Subdivisión',
    Nessuna: 'Ninguna',
    Ottavi: 'Corcheas',
    Terzine: 'Tresillos',
    Sedicesimi: 'Semicorcheas',
    Suono: 'Sonido',
    Legno: 'Madera',
    'Lampeggio dello schermo a ogni battito': 'Destello de pantalla en cada pulso',
    'Lampeggio dello schermo': 'Destello de pantalla',
    'Battute per accordo': 'Compases por acorde',
    'se non usi le stanghette |': 'si no usas barras de compás |',
    Impostazioni: 'Ajustes',
    Chiudi: 'Cerrar',
    'La partitura è scritta in': 'La partitura está escrita en',
    Do: 'Do',
    Mib: 'Mi♭',
    Sib: 'Si♭',
    Fa: 'Fa',
    'Il mio strumento': 'Mi instrumento',
    'Suono degli accordi': 'Sonido de los acordes',
    Sassofoni: 'Saxofones',
    'Sax contralto (Mib)': 'Saxo alto (Mi♭)',
    'Sax baritono (Mib)': 'Saxo barítono (Mi♭)',
    'Sax tenore (Sib)': 'Saxo tenor (Si♭)',
    'Sax soprano (Sib)': 'Saxo soprano (Si♭)',
    'Tastiere e corde': 'Teclados y cuerdas',
    'Pianoforte (Do)': 'Piano (Do)',
    "Chitarra (Do, suona un'8ª sotto)": 'Guitarra (Do, suena una 8.ª más grave)',
    'Basso elettrico (Do, chiave di Fa)': 'Bajo eléctrico (Do, clave de Fa)',
    'Violino (Do)': 'Violín (Do)',
    'Viola (Do, chiave di contralto)': 'Viola (Do, clave de Do)',
    'Violoncello (Do, chiave di Fa)': 'Violonchelo (Do, clave de Fa)',
    'Altri fiati': 'Otros vientos',
    'Flauto (Do)': 'Flauta (Do)',
    'Clarinetto (Sib)': 'Clarinete (Si♭)',
    'Tromba (Sib)': 'Trompeta (Si♭)',
    'Corno (Fa)': 'Trompa (Fa)',
    'Trombone (Do, chiave di Fa)': 'Trombón (Do, clave de Fa)',
    'Nomi delle note': 'Nombres de las notas',
    Aspetto: 'Apariencia',
    Automatico: 'Automático',
    Chiaro: 'Claro',
    Scuro: 'Oscuro',
    Velluto: 'Terciopelo',
    Bordeaux: 'Burdeos',
    Blu: 'Azul',
    Verde: 'Verde',
    Nero: 'Negro',
    'Effetti grafici': 'Efectos visuales',
    Automatici: 'Automáticos',
    Completi: 'Completos',
    Leggeri: 'Reducidos',
    'Installa Tonica': 'Instalar Tonica',
    'Aggiungila alla schermata Home: si apre a schermo intero e funziona anche senza internet.':
      'Añádela a la pantalla de inicio: se abre a pantalla completa y funciona también sin internet.',
    Installa: 'Instalar',
    'Click del metronomo mentre suona la progressione': 'Clic del metrónomo mientras suena la progresión',
    'Click del metronomo': 'Clic del metrónomo',
    Lingua: 'Idioma',
    'In Safari tocca Condividi → Aggiungi alla schermata Home: si apre a schermo intero e funziona offline.':
      'En Safari toca Compartir → Añadir a pantalla de inicio: se abre a pantalla completa y funciona sin conexión.',
    'In Chrome apri il menu ⋮ → Installa app (o Aggiungi a schermata Home): si apre a schermo intero e funziona offline.':
      'En Chrome abre el menú ⋮ → Instalar aplicación (o Añadir a pantalla de inicio): se abre a pantalla completa y funciona sin conexión.',
    'Un tocco e la trovi tra le tue app, a schermo intero e anche offline.':
      'Un toque y la tienes entre tus aplicaciones, a pantalla completa y también sin conexión.',
    'Tonica installata': 'Tonica instalada',
    /* chords view */
    'Nessun accordo da suonare': 'No hay acordes para tocar',
    'Accordo non riconosciuto. Esempi validi: Cm7, F7, Bbmaj7, Sol-7, Re7♭9.':
      'Acorde no reconocido. Ejemplos válidos: Cm7, F7, Bbmaj7, Sol-7, Re7♭9.',
    'in partitura': 'en la partitura',
    basso: 'bajo',
    Ascolta: 'Escuchar',
    'fondam.': 'fund.',
    'Scale per improvvisare': 'Escalas para improvisar',
    "<i>note</i> dell'accordo": '<i>notas</i> del acorde',
    Altre: 'Otras',
    scale: 'escalas',
    ' di ': ' de ',
    'Nessun accordo': 'Ningún acorde',
    'Scrivi gli accordi qui sopra o usa la tastiera: le note compaiono qui, già per il tuo strumento.':
      'Escribe los acordes arriba o usa el teclado: las notas aparecen aquí, ya para tu instrumento.',
    '/ basso': '/ bajo',
    '/ tieni': '/ mantener',
    'Note sul pentagramma': 'Notas en el pentagrama',
    "In grigio le note fuori dall'estensione del tuo strumento: suonale all'ottava.":
      'En gris, las notas fuera del registro de tu instrumento: tócalas una octava más arriba o más abajo.',
    'Accordo sulla tastiera': 'Acorde en el teclado',
    fondamentale: 'fundamental',
    "Note dell'accordo sul manico": 'Notas del acorde en el mástil',
    'Prima posizione: semitoni dalla corda vuota': 'Primera posición: semitonos desde la cuerda al aire',
    "Tutte le note dell'accordo, tasti 0–12": 'Todas las notas del acorde, trastes 0–12',
    Diteggiatura: 'Digitación',
    'posizione aperta': 'posición abierta',
    tasto: 'traste',
    'Diteggiature suonabili': 'Digitaciones para tocar',
    'Arpeggio in una posizione': 'Arpegio en una posición',
    'corda muta': 'cuerda apagada',
    'Tutte le note sul manico': 'Todas las notas en el mástil',
    /* songs */
    eliminato: 'eliminada',
    Annulla: 'Deshacer',
    caricato: 'cargada',
    aggiornato: 'actualizada',
    salvato: 'guardada',
    'Scrivi prima qualche accordo': 'Escribe primero algún acorde',
    Brano: 'Canción',
    'Memoria piena: esporta i brani per non perderli': 'Memoria llena: exporta tus canciones para no perderlas',
    'Link copiato: chi lo apre vede questi accordi': 'Enlace copiado: quien lo abra verá estos acordes',
    'Link del brano': 'Enlace de la canción',
    'Nessun brano da esportare': 'No hay canciones para exportar',
    'File dei brani scaricato': 'Archivo de canciones descargado',
    'brani importati': 'canciones importadas',
    'brano importato': 'canción importada',
    'File non valido: scegli un file esportato da Tonica': 'Archivo no válido: elige un archivo exportado desde Tonica',
    'Niente da copiare': 'Nada que copiar',
    'Copiato:': 'Copiado:',
    'Copia non disponibile qui': 'Aquí no se puede copiar',
    'Accordi aperti dal link': 'Acordes abiertos desde el enlace',
    'Nessun brano salvato': 'Ninguna canción guardada',
    Elimina: 'Eliminar',
    'Brano eliminato': 'Canción eliminada',
    'Accordi cancellati': 'Acordes borrados',
    'ii–V–I in Do': 'ii–V–I en Do',
    'ii–V–I in Sib': 'ii–V–I en Si♭',
    'Blues in Fa': 'Blues en Fa',
    Minore: 'Menor',
    'In italiano': 'Con Do Re Mi',
    /* keys */
    'nessuna alterazione': 'sin alteraciones',
    'Scrivi una tonalità.': 'Escribe una tonalidad.',
    'Non capisco': 'No entiendo',
    'Prova «Sib», «Fa maggiore», «Sol minore», «Ebm» o «C major».':
      'Prueba «Si♭», «Fa mayor», «Sol menor», «Ebm» o «C major».',
    maggiore: 'mayor',
    minore: 'menor',
    'Partitura già per il tuo strumento': 'La partitura ya está escrita para tu instrumento',
    'Brano in': 'Canción en',
    per: 'para',
    Armatura: 'Armadura',
    'Accordi della tonalità': 'Acordes de la tonalidad',
    Scala: 'Escala',
    'Tocca un accordo per aggiungerlo alla progressione': 'Toca un acorde para añadirlo a la progresión',
    "sotto, com'è scritto in partitura": 'debajo, como está escrito en la partitura',
    Aggiunto: 'Añadido',
    /* scales */
    Tutte: 'Todas',
    'Modi della scala maggiore': 'Modos de la escala mayor',
    'Modi della minore melodica': 'Modos de la menor melódica',
    'Minore armonica e altre': 'Menor armónica y otras',
    'Pentatoniche e blues': 'Pentatónicas y blues',
    Simmetriche: 'Simétricas',
    consigliata: 'recomendada',
    'ionica (maggiore)': 'jónica (mayor)',
    dorica: 'dórica',
    frigia: 'frigia',
    lidia: 'lidia',
    misolidia: 'mixolidia',
    'eolia (minore naturale)': 'eólica (menor natural)',
    locria: 'locria',
    'minore melodica': 'menor melódica',
    'dorica ♭2': 'dórica ♭2',
    'lidia aumentata': 'lidia aumentada',
    'lidia ♭7 (lidia dominante)': 'lidia ♭7 (lidia dominante)',
    'misolidia ♭6': 'mixolidia ♭6',
    'locria ♮2': 'locria ♮2',
    'alterata (superlocria)': 'alterada (superlocria)',
    'minore armonica': 'menor armónica',
    'frigia dominante': 'frigia dominante',
    'maggiore armonica': 'mayor armónica',
    'minore ungherese': 'menor húngara',
    'pentatonica maggiore': 'pentatónica mayor',
    'pentatonica minore': 'pentatónica menor',
    'pentatonica dominante': 'pentatónica dominante',
    'pentatonica minore 6': 'pentatónica menor 6',
    'pentatonica giapponese (in-sen)': 'pentatónica japonesa (in-sen)',
    'blues (minore)': 'blues (menor)',
    'blues maggiore': 'blues mayor',
    'bebop di dominante': 'bebop de dominante',
    'bebop maggiore': 'bebop mayor',
    'bebop dorica': 'bebop dórico',
    'diminuita semitono-tono': 'disminuida semitono-tono',
    'diminuita tono-semitono': 'disminuida tono-semitono',
    'esatonale (toni interi)': 'hexátona (tonos enteros)',
    /* chord qualities */
    'bicordo (power chord)': 'quinta (power chord)',
    'maggiore con sesta': 'mayor con sexta',
    'minore con sesta': 'menor con sexta',
    'settima di dominante': 'séptima de dominante',
    'settima maggiore': 'séptima mayor',
    'minore settima': 'menor séptima',
    'minore con 7ª maggiore': 'menor con 7.ª mayor',
    semidiminuito: 'semidisminuido',
    diminuito: 'disminuido',
    'settima diminuita': 'séptima disminuida',
    aumentato: 'aumentado',
    '7 con quinta aumentata': '7 con quinta aumentada',
    'maj7 con quinta aumentata': 'maj7 con quinta aumentada',
    'sospeso 4': 'suspendido de cuarta',
    'sospeso 2': 'suspendido de segunda',
    '7 sospeso': '7 suspendido',
    'maggiore add9': 'mayor add9',
    'minore add9': 'menor add9',
    'nona di dominante': 'novena de dominante',
    'minore nona': 'menor novena',
    '7 con nona bemolle': '7 con novena bemol',
    '7 con nona diesis': '7 con novena sostenida',
    '7 con #11': '7 con undécima aumentada',
    '7 con quinta bemolle': '7 con quinta bemol',
    'dominante alterato': 'dominante alterado',
    undicesima: 'undécima',
    'minore undicesima': 'menor undécima',
    tredicesima: 'decimotercera',
    'minore tredicesima': 'menor decimotercera',
    '7 con tredicesima bemolle': '7 con decimotercera bemol',
    '9 con #11': '9 con undécima aumentada',
    '13 con #11': '13 con undécima aumentada',
    'maj7 con #11': 'maj7 con undécima aumentada',
    'minore 7 con #5': 'menor 7 con quinta aumentada',
    'minore maj9': 'menor con novena mayor',
    'minore 6/9': 'menor 6/9',
    'minore 7 ♭9': 'menor 7 ♭9',
    '9 sospeso': '9 suspendido',
    '13 sospeso': '13 suspendido',
    '13 con nona bemolle': '13 con novena bemol',
    'maggiore add11': 'mayor add11',
    /* instruments */
    'Sax contralto': 'Saxo alto',
    'Sax baritono': 'Saxo barítono',
    'Sax tenore': 'Saxo tenor',
    'Sax soprano': 'Saxo soprano',
    Pianoforte: 'Piano',
    Chitarra: 'Guitarra',
    Basso: 'Bajo',
    Violino: 'Violín',
    Violoncello: 'Violonchelo',
    Flauto: 'Flauta',
    Clarinetto: 'Clarinete',
    Tromba: 'Trompeta',
    Corno: 'Trompa',
    Trombone: 'Trombón',
    'sax contralto': 'saxo alto',
    'sax baritono': 'saxo barítono',
    'sax tenore': 'saxo tenor',
    'sax soprano': 'saxo soprano',
    pianoforte: 'piano',
    chitarra: 'guitarra',
    'basso elettrico': 'bajo eléctrico',
    violino: 'violín',
    violoncello: 'violonchelo',
    flauto: 'flauta',
    'clarinetto in Sib': 'clarinete en Si♭',
    'tromba in Sib': 'trompeta en Si♭',
    'corno in Fa': 'trompa en Fa',
    trombone: 'trombón',
    /* metronome */
    'Gli accenti devono sommare': 'Los acentos deben sumar',
    'gli accenti cadono su': 'los acentos caen en',
    'il primo battito': 'el primer pulso',
    'pers.': 'pers.',
    'es.': 'p. ej.',
    Volume: 'Volumen',
    'Tap tempo': 'Marcar el tempo',
    Click: 'Clic',
    Beep: 'Bip',
    'Nuova versione disponibile': 'Nueva versión disponible',
    Aggiorna: 'Actualizar',
    Versione: 'Versión',
    Privacy: 'Privacidad',
    /* 1.9: transpose, practise a part, print, set lists */
    Trasporta: 'Transportar',
    'Abbassa di mezzo tono': 'Bajar un semitono',
    'Alza di mezzo tono': 'Subir un semitono',
    'Alzato di mezzo tono': 'Subido un semitono',
    'Abbassato di mezzo tono': 'Bajado un semitono',
    'Ripeti una parte': 'Repetir una parte',
    'Suona tutto il brano': 'Tocar toda la canción',
    Parte: 'Parte',
    "Ora tocca l'ultimo accordo, o premi play": 'Ahora toca el último acorde, o pulsa play',
    "Tocca nel lettore il primo e l'ultimo accordo da ripetere, o una sezione":
      'En el reproductor, toca el primer y el último acorde que quieres repetir, o una sección',
    'Stampa o salva in PDF': 'Imprimir o guardar en PDF',
    'partitura in': 'partitura en',
    Tutti: 'Todas',
    Scaletta: 'Repertorio',
    'Nome della scaletta': 'Nombre del repertorio',
    Crea: 'Crear',
    'Elimina la scaletta': 'Eliminar el repertorio',
    'Togli dalla scaletta': 'Quitar del repertorio',
    'Scaletta vuota': 'Repertorio vacío',
    'Aggiungi un brano alla scaletta': 'Añadir una canción al repertorio',
    'Aggiungi brano': 'Añadir canción',
    eliminata: 'eliminado',
    'creata: aggiungi i brani': 'creado: ahora añade las canciones',
    'aggiunto alla scaletta': 'añadida al repertorio',
    'tolto dalla scaletta': 'quitada del repertorio',
    /* circle of keys */
    Cerchio: 'Círculo',
    'Sposta il peso per cambiare il tempo; un tocco avvia e ferma il metronomo.':
      'Mueve la pesa para cambiar el tempo; un toque inicia y detiene el metrónomo.',
    'Cerchio delle tonalità': 'Círculo de quintas',
    "Gira il disco o tocca una tonalità: nella finestra d'ottone vedi i suoi accordi, già scritti per il tuo strumento.":
      'Gira el disco o toca una tonalidad: en la ventana de latón ves sus acordes, ya escritos para tu instrumento.',
    Maggiore: 'Mayor',
    'Suona la tonalità che tocchi': 'Tocar la tonalidad que pulsas',
    'Esercizio nelle 12 tonalità': 'Ejercicio en las 12 tonalidades',
    'Trovala dai miei accordi': 'Encuéntrala con mis acordes',
    'Vedi sul cerchio': 'Ver en el círculo',
    'Relativa maggiore': 'Relativa mayor',
    'Relativa minore': 'Relativa menor',
    'Aggiungi al brano': 'Añadir a la canción:',
    'Il tuo brano': 'Tu canción',
    'Scrivi gli accordi di un brano nella sezione Accordi: qui vedrai la sua tonalità e come si muove sul cerchio.':
      'Escribe los acordes de una canción en la sección Acordes: aquí verás su tonalidad y cómo se mueve por el círculo.',
    'Sembra in': 'Parece estar en',
    'Tutti gli accordi sono di questa tonalità.': 'Todos los acordes son de esta tonalidad.',
    'accordi su': 'de sus',
    'sono di questa tonalità.': 'acordes son de esta tonalidad.',
    'Ascoltalo sul cerchio': 'Escúchala en el círculo',
    'Porta qui il disco': 'Lleva el disco allí',
    'Aggiunto al brano': 'Añadido a la canción',
    'Esercizio pronto: ii–V–I in tutte le tonalità': 'Ejercicio listo: ii–V–I en todas las tonalidades',
  };
  /* Italian is the source language; English and Spanish are dictionaries keyed by the Italian text */
  const DICTS = { en: EN, es: ES };
  const LANG = (() => {
    if (st.lang === 'it' || st.lang === 'en' || st.lang === 'es') return st.lang;
    const nav = navigator.language || 'it';
    return /^it\b/i.test(nav) ? 'it' : /^es\b/i.test(nav) ? 'es' : 'en';
  })();
  const DICT = DICTS[LANG];
  if (DICT) T = (s) => DICT[s] ?? s;
  document.documentElement.lang = LANG;
  /* translate the static page once (labels, placeholders, aria-labels) */
  function translatePage(root) {
    if (!DICT) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) {
      const t = n.nodeValue.trim().replace(/\s+/g, ' ');
      if (t && DICT[t] !== undefined && n.parentElement.tagName !== 'SCRIPT')
        n.nodeValue = n.nodeValue.replace(/\S[\s\S]*\S|\S/, DICT[t]);
    }
    root.querySelectorAll('[aria-label],[placeholder],optgroup[label],[title]').forEach((el) => {
      for (const a of ['aria-label', 'placeholder', 'label', 'title']) {
        const v = el.getAttribute(a);
        if (v && DICT[v] !== undefined) el.setAttribute(a, DICT[v]);
      }
    });
  }
  try {
    if (!localStorage.getItem('saxst') && LANG === 'en') st.names = 'en';
  } catch (e) {}
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const nrm = (d) => (((d % 12) + 18) % 12) - 6;
  const acc = (a) => (a > 0 ? '♯'.repeat(a) : '♭'.repeat(-a));
  const nm = (n) => (st.names === 'it' ? IT : LET)[n.L] + acc(n.A);
  const odd = (n) =>
    Math.abs(n.A) > 1 || (n.A === 1 && (n.L === 2 || n.L === 6)) || (n.A === -1 && (n.L === 0 || n.L === 3));
  function simple(pc, pref) {
    let best = null;
    for (let L = 0; L < 7; L++) {
      const A = nrm(pc - PC[L]);
      if (Math.abs(A) > 1) continue;
      const sc = A === 0 ? 0 : (Math.sign(A) === pref ? 1 : 2) + (odd({ L, A }) ? 3 : 0);
      if (!best || sc < best.s) best = { L, A, s: sc };
    }
    return { L: best.L, A: best.A };
  }
  function addIv(n, iv) {
    const L = n.L + iv[0],
      o = n.o + Math.floor(L / 7),
      l = L % 7;
    return { L: l, o, A: n.o * 12 + PC[n.L] + n.A + iv[1] - (o * 12 + PC[l]) };
  }
  function trans(n, dl, ds) {
    const L = (n.L + dl) % 7,
      pc = (PC[n.L] + n.A + ds + 120) % 12;
    let r = { L, A: nrm(pc - PC[L]) };
    if (odd(r)) r = simple(pc, Math.sign(r.A) || (n.A < 0 ? -1 : 1));
    return r;
  }
  function shift() {
    const a = INS[st.from],
      b = INS[SAX[st.sax].k];
    return [(b.L - a.L + 7) % 7, (b.S - a.S + 12) % 12];
  }
  function root(s, it) {
    let m = it ? s.match(/^(do|re|mi|fa|sol|la|si)/i) : s.match(/^[a-g]/i);
    if (!m) return null;
    const L = it
      ? ['do', 're', 'mi', 'fa', 'sol', 'la', 'si'].indexOf(m[0].toLowerCase())
      : LET.indexOf(m[0].toUpperCase());
    let i = m[0].length,
      A = 0;
    for (let k = 0; k < 2 && i < s.length; k++) {
      const c = s[i];
      if (c === '#' || c === '♯') A++;
      else if (c === 'b' || c === '♭') {
        if (k === 1 && /\d/.test(s[i + 1] || '')) break;
        A--;
      } else break;
      i++;
    }
    return { L, A, rest: s.slice(i) };
  }
  function qual(s) {
    s = s
      .replace(/[()\s,]/g, '')
      .replace(/[Δ∆]/g, 'maj')
      .replace(/ø7?/g, 'm7b5')
      .replace(/[°º]/g, 'dim')
      .replace(/♯/g, '#')
      .replace(/♭/g, 'b');
    s = s
      .replace(/^(m|min|mi|-)(maj|Maj|MAJ|ma|M)/, 'mmaj')
      .replace(/^(maj|Maj|MAJ|ma|M)(?![a-z])/, 'maj')
      .replace(/^(min|mi|-)/, 'm')
      .replace(/^o/, 'dim')
      .replace(/^\+/, 'aug');
    s = s.toLowerCase().replace(/^maj(?=\d)/, 'maj');
    if (s === 'maj') s = '';
    if (s === 'mmaj') s = 'mmaj7';
    if (ALIAS[s] !== undefined) s = ALIAS[s];
    return Q[s] ? s : null;
  }
  function chord(tok) {
    let bass = null,
      body = tok;
    const sl = tok.lastIndexOf('/');
    if (sl > 0) {
      for (const it of [true, false]) {
        const b = root(tok.slice(sl + 1), it);
        if (b && b.rest === '') {
          bass = { ...b, it };
          body = tok.slice(0, sl);
          break;
        }
      }
    }
    for (const it of [true, false]) {
      const r = root(body, it);
      if (!r) continue;
      const q = qual(r.rest);
      if (q !== null) return { r: { ...r, it }, q, bass };
    }
    return null;
  }
  function spell(n, list) {
    return list.split(' ').map((k) => {
      const t = addIv({ ...n, o: 4 }, IV[k]);
      return { t, k };
    });
  }

  const PLAY =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z"/></svg>';
  const STOP =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2.5"/></svg>';
  const ARR =
    '<svg class="ar" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg>';
  const pcOf = (n) => (PC[n.L] + n.A + 120) % 12;
  const ACCG = (a) => (a > 0 ? '♯'.repeat(a) : '♭'.repeat(-a));
  let songs = [];
  try {
    songs = JSON.parse(localStorage.getItem('saxsongs') || '[]');
  } catch (e) {}
  if (!Array.isArray(songs)) songs = [];
  /* set lists: a name and the song names in playing order */
  const cleanSets = (a) =>
    (Array.isArray(a) ? a : [])
      .filter((x) => x && typeof x.n === 'string' && x.n.trim() && Array.isArray(x.s))
      .map((x) => ({ n: x.n.trim().slice(0, 60), s: [...new Set(x.s.filter((y) => typeof y === 'string'))] }));
  let sets = [];
  try {
    sets = cleanSets(JSON.parse(localStorage.getItem('saxsets') || '[]'));
  } catch (e) {}
  /* the song on screen, for the print title and the highlighted chip */
  let curSong = null;
  /* true when the songs are really on the device; when storage is full they stay in the list,
     so they can still be exported, and the warning is the last word */
  const saveSongs = () => {
    let ok = true;
    try {
      localStorage.setItem('saxsongs', JSON.stringify(songs));
      localStorage.setItem('saxsets', JSON.stringify(sets));
    } catch (e) {
      ok = false;
      toast(T('Memoria piena: esporta i brani per non perderli'));
    }
    /* ask the browser not to evict saved songs when space runs low */
    try {
      navigator.storage && navigator.storage.persist && navigator.storage.persist();
    } catch (e) {}
    return ok;
  };
  let toastT;
  function toast(m, act) {
    const t = $('toast');
    t.textContent = m;
    if (act) {
      const b = document.createElement('button');
      b.className = 'tact';
      b.textContent = act.l;
      b.onclick = () => {
        act.f();
        t.classList.remove('show');
      };
      t.append(b);
    }
    t.classList.toggle('act', !!act);
    t.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('show'), act ? 6000 : 1800);
  }
  const csym = (r, q, b) =>
    `<span class="cs">${esc(r)}${q ? `<sup>${esc(qsym(q))}</sup>` : ''}${b ? '/' + esc(b) : ''}</span>`;
  function qsym(q) {
    return { '': '', m7b5: 'm7♭5', 69: '6/9', m69: 'm6/9' }[q] ?? q.replace(/b(\d)/g, '♭$1').replace(/#(\d)/g, '♯$1');
  }

  /* ---------- staff with treble clef ---------- */
  const CLEF = { G: { b: 30, g: '𝄞' }, G8: { b: 30, g: '𝄞', oct: 1 }, F: { b: 18, g: '𝄢' }, C: { b: 24, g: '𝄡' } };
  function wnote(x, y, f) {
    const a = 3.6,
      b = 2.2,
      t = (-55 * Math.PI) / 180,
      dx = (a * Math.cos(t)).toFixed(2),
      dy = (a * Math.sin(t)).toFixed(2);
    return `<path fill-rule="evenodd" fill="${f}" d="M${x - 7.4} ${y}a7.4 5 0 1 0 14.8 0a7.4 5 0 1 0 -14.8 0ZM${x - dx} ${y - dy}a${a} ${b} -55 1 0 ${2 * dx} ${2 * dy}a${a} ${b} -55 1 0 ${-2 * dx} ${-2 * dy}Z"/>`;
  }
  /* written range of each instrument (MIDI of the written note) */
  const RNG = {
    alto: [58, 90],
    bari: [58, 90],
    tenor: [58, 90],
    sop: [58, 90],
    flute: [60, 96],
    clar: [52, 91],
    tpt: [54, 82],
    horn: [54, 79],
    tbn: [40, 72],
    violin: [55, 96],
    viola: [48, 84],
    cello: [36, 76],
    guitar: [52, 88],
    bass: [40, 67],
  };
  function staff(notes, ri) {
    const cl = CLEF[SAX[st.sax].clef || 'G'],
      r = notes[ri],
      rg = RNG[st.sax],
      wm = (n, d) => (n.o + d + 1) * 12 + PC[n.L] + n.A;
    let dd = Math.ceil((cl.b - 2 - r.L) / 7) - r.o;
    if (rg) {
      const bad = (d) => notes.filter((n) => wm(n, d) < rg[0] || wm(n, d) > rg[1]).length;
      let b0 = dd;
      for (const d of [dd + 1, dd - 1]) if (bad(d) < bad(b0)) b0 = d;
      dd = b0;
    }
    const outR = (n) => !!rg && (wm(n, dd) < rg[0] || wm(n, dd) > rg[1]),
      anyOut = notes.some(outR);
    const sts = notes.map((n) => (n.o + dd) * 7 + n.L),
      top = cl.b + 8,
      hi = Math.max(top + 2, ...sts),
      lo = Math.min(cl.b - 2, ...sts),
      H = (hi - lo) * 5 + 36,
      W = 78 + notes.length * 40,
      y = (v) => 15 + (hi - v) * 5;
    let g = '';
    for (let v = cl.b; v <= top; v += 2)
      g += `<line x1="4" x2="${W - 4}" y1="${y(v)}" y2="${y(v)}" stroke="var(--staff)" stroke-width=".9"/>`;
    g += `<line x1="${W - 4.5}" x2="${W - 4.5}" y1="${y(top)}" y2="${y(cl.b)}" stroke="var(--staff)" stroke-width="1.1"/>`;
    g += `<text x="7" y="${y(cl.b)}" font-family="'Noto Music'" font-size="52" fill="var(--staff)">${cl.g}</text>`;
    if (cl.oct)
      g += `<text x="19" y="${y(cl.b) + 24}" text-anchor="middle" font-size="11" font-weight="800" fill="var(--staff)">8</text>`;
    notes.forEach((n, i) => {
      const x = 64 + i * 40,
        v = sts[i];
      for (let l = cl.b - 2; l >= v; l -= 2)
        g += `<line x1="${x - 12}" x2="${x + 12}" y1="${y(l)}" y2="${y(l)}" stroke="var(--staff)" stroke-width=".9"/>`;
      for (let l = top + 2; l <= v; l += 2)
        g += `<line x1="${x - 12}" x2="${x + 12}" y1="${y(l)}" y2="${y(l)}" stroke="var(--staff)" stroke-width=".9"/>`;
      g += outR(n)
        ? `<g opacity=".32">${wnote(x, y(v), 'var(--staff)')}</g>`
        : wnote(x, y(v), i === ri ? 'var(--hi)' : 'var(--staff)');
      if (n.A)
        g += `<text x="${x - 10}" y="${y(v) + 4}" text-anchor="end" font-family="'Noto Music'" font-size="15" fill="var(--staff)">${Math.abs(n.A) > 1 ? (n.A > 0 ? '𝄪' : '𝄫') : n.A > 0 ? '♯' : '♭'}</text>`;
    });
    return (
      `<svg class="staff" viewBox="0 0 ${W} ${H}" role="img" aria-label="${T('Note sul pentagramma')}: ${esc(notes.map(nm).join(', '))}">${g}</svg>` +
      (anyOut
        ? `<p class="rng">${T("In grigio le note fuori dall'estensione del tuo strumento: suonale all'ottava.")}</p>`
        : '')
    );
  }
  /* chord diagrams: piano keyboard, fretboard / fingerboard */
  const kLab = (k) => (k === '1' ? 'R' : k === 'B' ? 'B' : k.replace('bb', '𝄫').replace('b', '♭').replace('#', '♯'));
  function pianoD(ns, B) {
    const ms = ns.map((x) => (x.t.o + 1) * 12 + PC[x.t.L] + x.t.A);
    const rm = ms[0];
    if (B) {
      let bm = 4 * 12 + PC[B.L] + B.A;
      while (bm >= rm) bm -= 12;
      ms.unshift(bm);
    }
    const lab = new Map();
    ns.forEach((x, i) => lab.set(ms[B ? i + 1 : i], kLab(x.k)));
    if (B) lab.set(ms[0], 'B');
    const st0 = Math.floor(Math.min(...ms) / 12) * 12,
      en = Math.max(st0 + 23, Math.ceil((Math.max(...ms) + 1) / 12) * 12 - 1),
      blk = [1, 3, 6, 8, 10],
      WK = 22,
      HK = 92;
    let wx = 0,
      wh = '',
      bl = '',
      pos = {};
    for (let m = st0; m <= en; m++) {
      if (!blk.includes(m % 12)) {
        pos[m] = wx * WK + WK / 2;
        wh += `<rect x="${wx * WK + 0.5}" y=".5" width="${WK - 1}" height="${HK}" rx="3" class="wk${lab.has(m) ? ' on' : ''}"/>`;
        wx++;
      } else pos[m] = wx * WK;
    }
    for (let m = st0; m <= en; m++)
      if (blk.includes(m % 12))
        bl += `<rect x="${pos[m] - 7}" y=".5" width="14" height="57" rx="2" class="bk${lab.has(m) ? ' on' : ''}"/>`;
    let dots = '';
    lab.forEach((k, m) => {
      const isB = blk.includes(m % 12),
        cx = pos[m],
        cy = isB ? 42 : HK - 15,
        root = m === rm;
      /* labels at 12 units: about 11 px on a phone, never below 10 */
      dots += `<circle cx="${cx}" cy="${cy}" r="10" class="${root ? 'rt' : 'dt'}"/><text x="${cx}" y="${cy + 4.2}" text-anchor="middle" class="${root ? 'rk' : 'k'}">${esc(k)}</text>`;
    });
    return `<figure class="cd"><svg class="kbd" viewBox="-1 -1 ${wx * WK + 2} ${HK + 3}" role="img" aria-label="${T('Accordo sulla tastiera')}">${wh}${bl}${dots}</svg><figcaption>${T('Accordo sulla tastiera')} · R = ${T('fondamentale')}</figcaption></figure>`;
  }
  function fretD(ns, B, I) {
    const pcs = new Map();
    ns.forEach((x) => {
      const p = pcOf(x.t);
      if (!pcs.has(p)) pcs.set(p, kLab(x.k));
    });
    if (B && !pcs.has(pcOf(B))) pcs.set(pcOf(B), 'B');
    const rp = pcOf(ns[0].t);
    const tun = [...I.tun].reverse(),
      n = I.fr,
      cw = I.nofret ? 34 : 22,
      x0 = 46,
      sp = 17,
      top = 12,
      W = x0 + n * cw + 8,
      H = top + (tun.length - 1) * sp + 26,
      yS = (i) => top + i * sp;
    let g = `<rect x="${x0}" y="${top - 6}" width="${n * cw}" height="${(tun.length - 1) * sp + 12}" rx="4" class="board"/>`;
    if (!I.nofret) {
      [3, 5, 7, 9].forEach(
        (f) =>
          (g += `<circle cx="${x0 + (f - 0.5) * cw}" cy="${top + ((tun.length - 1) * sp) / 2}" r="3.5" class="inl"/>`),
      );
      g += `<circle cx="${x0 + 11.5 * cw}" cy="${yS(1) + sp / 2}" r="3.5" class="inl"/><circle cx="${x0 + 11.5 * cw}" cy="${yS(tun.length - 2) - sp / 2}" r="3.5" class="inl"/>`;
    }
    for (let f = 1; f <= n; f++)
      g += `<line x1="${x0 + f * cw}" x2="${x0 + f * cw}" y1="${top - 6}" y2="${yS(tun.length - 1) + 6}" class="${I.nofret ? 'pos' : 'fret'}"/>`;
    g += `<line x1="${x0}" x2="${x0}" y1="${top - 6}" y2="${yS(tun.length - 1) + 6}" class="nut"/>`;
    tun.forEach((t, i) => {
      g += `<line x1="${x0 - 20}" x2="${W - 6}" y1="${yS(i)}" y2="${yS(i)}" class="str" stroke-width="${(0.7 + i * (I.tun.length > 4 ? 0.28 : 0.45)).toFixed(2)}"/><text x="2" y="${yS(i) + 3.5}" class="sn">${esc(nm(simple(t % 12, 1)))}</text>`;
      for (let f = 0; f <= n; f++) {
        const p = (t + f) % 12;
        if (!pcs.has(p)) continue;
        const cx = f ? x0 + (f - 0.5) * cw : x0 - 11,
          root = p === rp;
        g += `<circle cx="${cx}" cy="${yS(i)}" r="8.3" class="${root ? 'rt' : 'dt'}${f ? '' : ' open'}"/><text x="${cx}" y="${yS(i) + 3.6}" text-anchor="middle" class="${root ? 'rk' : 'k'}">${esc(pcs.get(p))}</text>`;
      }
    });
    const nums = I.nofret ? [1, 2, 3, 4, 5, 6, 7] : [3, 5, 7, 9, 12];
    nums.forEach(
      (f) => (g += `<text x="${x0 + (f - 0.5) * cw}" y="${H - 3}" text-anchor="middle" class="fn">${f}</text>`),
    );
    /* never drawn below 95% of its size, so the labels stay above 10 px; a narrow card scrolls it sideways */
    return `<figure class="cd scroll"><svg class="neckd" style="min-width:${Math.round(W * 0.95)}px" viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("Note dell'accordo sul manico")}">${g}</svg><figcaption>${T(I.nofret ? 'Prima posizione: semitoni dalla corda vuota' : "Tutte le note dell'accordo, tasti 0–12")} · R = ${T('fondamentale')}</figcaption></figure>`;
  }
  /* playable shapes for fretted instruments: one note per string, inside a 4-fret window, at most 4 fingers (a barre counts as one) */
  function voicings(ns, B, I) {
    const tun = I.tun,
      S = tun.length,
      guitar = S >= 6,
      lab = new Map();
    ns.forEach((x) => {
      const p = pcOf(x.t);
      if (!lab.has(p)) lab.set(p, x.k);
    });
    const bassPc = B ? pcOf(B) : pcOf(ns[0].t);
    if (B && !lab.has(bassPc)) lab.set(bassPc, 'B');
    const ks = ns.map((x) => x.k),
      opt = new Set(['5']);
    if (ks.length >= 5) opt.add('9');
    if (ks.includes('13')) opt.add('11');
    if (B) opt.add('1');
    const req = ns.filter((x) => !opt.has(x.k)).map((x) => pcOf(x.t));
    const minS = guitar ? 4 : 3,
      all = [],
      seen = new Set();
    for (let p = 0; p <= I.fr - 3; p++) {
      const lo = Math.max(1, p),
        hi = p + 3,
        opts = tun.map((t) => {
          const o = [-1];
          if (p <= 2 && lab.has(t % 12)) o.push(0);
          for (let f = lo; f <= hi; f++) if (lab.has((t + f) % 12)) o.push(f);
          return o;
        });
      const cur = Array(S);
      (function dfs(i) {
        if (i === S) {
          leaf();
          return;
        }
        for (const f of opts[i]) {
          cur[i] = f;
          dfs(i + 1);
        }
      })(0);
      function leaf() {
        const snd = [];
        cur.forEach((f, i) => {
          if (f >= 0) snd.push(i);
        });
        if (snd.length < minS) return;
        const first = snd[0],
          last = snd[snd.length - 1];
        if ((tun[first] + cur[first]) % 12 !== bassPc) return;
        const have = new Set(snd.map((i) => (tun[i] + cur[i]) % 12));
        if (!req.every((r) => have.has(r))) return;
        let gaps = 0;
        for (let i = first; i <= last; i++) if (cur[i] < 0) gaps++;
        if (gaps > (guitar ? 1 : 0)) return;
        const fr = snd.map((i) => cur[i]).filter((f) => f > 0),
          mn = fr.length ? Math.min(...fr) : 0,
          mx = fr.length ? Math.max(...fr) : 0,
          atMin = fr.filter((f) => f === mn).length;
        const fingers = atMin >= 2 ? 1 + fr.filter((f) => f > mn).length : fr.length;
        if (fingers > 4) return;
        const key = cur.join();
        if (seen.has(key)) return;
        seen.add(key);
        let rev = 0;
        for (let i = 0; i < S; i++)
          for (let j = i + 1; j < S; j++) if (cur[i] > 0 && cur[j] > 0 && cur[i] - cur[j] >= 3) rev++;
        const openStretch = snd.some((i) => cur[i] === 0) && mx >= 5;
        /* fewer strings but a natural hand shape beats a full but awkward grip */
        const score =
          snd.length * 6 +
          (have.has(pcOf(ns[0].t)) ? 0 : -6) +
          (have.size >= Math.min(lab.size, snd.length) ? 3 : 0) -
          (mx - mn) * 3 -
          mn * 0.35 -
          gaps * 7 -
          rev * 3 -
          (openStretch ? 8 : 0) -
          (fingers >= 4 ? 3 : 0) -
          (last < S - 1 && guitar ? 2 : 0);
        all.push({ f: [...cur], mn, score });
      }
    }
    all.sort((a, b) => b.score - a.score);
    const pick = [];
    for (const v of all) {
      if (pick.every((q) => Math.abs(q.mn - v.mn) >= 3)) pick.push(v);
      if (pick.length === 3) break;
    }
    return { list: pick.sort((a, b) => a.mn - b.mn), lab, root: pcOf(ns[0].t) };
  }
  function box(v, I, lab, root) {
    const tun = I.tun,
      S = tun.length,
      sp = S >= 6 ? 15 : 18,
      x0 = 20,
      y0 = 26,
      fh = 17,
      N = 5,
      W = x0 * 2 + sp * (S - 1),
      fr = v.f.filter((f) => f > 0),
      mx = fr.length ? Math.max(...fr) : 0,
      base = mx <= 5 ? 1 : Math.min(...fr),
      X = (i) => x0 + i * sp,
      Y = (f) => y0 + (f - base + 0.5) * fh;
    let g = `<rect x="${x0}" y="${y0}" width="${sp * (S - 1)}" height="${N * fh}" class="board"/>`;
    for (let k = 0; k <= N; k++)
      g += `<line x1="${x0}" x2="${x0 + sp * (S - 1)}" y1="${y0 + k * fh}" y2="${y0 + k * fh}" class="${k === 0 && base === 1 ? 'nut' : 'fret'}"/>`;
    for (let i = 0; i < S; i++)
      g += `<line x1="${X(i)}" x2="${X(i)}" y1="${y0}" y2="${y0 + N * fh}" class="str" stroke-width="${(0.6 + (S - 1 - i) * 0.22).toFixed(2)}"/>`;
    /* the number of the fret, clear of a dot on the lowest string */
    if (base > 1) g += `<text x="${x0 - 9.5}" y="${Y(base) + 3.3}" text-anchor="end" class="fn">${base}</text>`;
    const mn = fr.length ? Math.min(...fr) : 0,
      bar = v.f.map((f, i) => (f === mn ? i : -1)).filter((i) => i >= 0);
    if (mn > 0 && bar.length >= 2) {
      const a = bar[0],
        b = bar[bar.length - 1];
      if (v.f.slice(a, b + 1).every((f) => f >= mn))
        g += `<rect x="${X(a) - 7.2}" y="${Y(mn) - 7.2}" width="${X(b) - X(a) + 14.4}" height="14.4" rx="7.2" class="dt" opacity=".35"/>`;
    }
    v.f.forEach((f, i) => {
      const p = f >= 0 ? (tun[i] + f) % 12 : null,
        rt = p === root,
        t = f >= 0 ? kLab(lab.get(p)) : '';
      if (f < 0) g += `<text x="${X(i)}" y="${y0 - 8}" text-anchor="middle" class="sn">×</text>`;
      else if (f === 0)
        g += `<circle cx="${X(i)}" cy="${y0 - 11}" r="5.5" class="${rt ? 'rt' : 'open'}" fill="none" stroke="var(--staff)" stroke-width="1.2"/>${rt ? `<text x="${X(i)}" y="${y0 - 8.6}" text-anchor="middle" class="rk">R</text>` : ''}`;
      else
        g += `<circle cx="${X(i)}" cy="${Y(f)}" r="7.2" class="${rt ? 'rt' : 'dt'}"/><text x="${X(i)}" y="${Y(f) + 3.3}" text-anchor="middle" class="${rt ? 'rk' : 'k'}">${esc(t)}</text>`;
    });
    return `<svg class="shape" viewBox="-2 0 ${W} ${y0 + N * fh + 6}" role="img" aria-label="${T('Diteggiatura')}: ${v.f.map((f) => (f < 0 ? 'x' : f)).join(' ')}">${g}</svg>`;
  }
  function shapesD(ns, B, I, V) {
    const guitar = I.tun.length >= 6;
    const full = fretD(ns, B, I);
    if (!V.list.length) return full;
    return `<figure class="cd shapes"><div class="boxes">${V.list.map((v) => `<div>${box(v, I, V.lab, V.root)}<small>${v.mn <= 1 ? T('posizione aperta') : T('tasto') + ' ' + v.mn}</small></div>`).join('')}</div>
 <figcaption>${guitar ? T('Diteggiature suonabili') : T('Arpeggio in una posizione')} · R = ${T('fondamentale')} · × = ${T('corda muta')}</figcaption></figure>
 <details class="neck"><summary>${T('Tutte le note sul manico')} ${ARR}</summary>${full}</details>`;
  }
  function dia(ns, B, V) {
    const I = SAX[st.sax];
    return I.dia === 'piano'
      ? pianoD(ns, B)
      : I.dia === 'fret'
        ? I.nofret
          ? fretD(ns, B, I)
          : shapesD(ns, B, I, V)
        : '';
  }
  function scaleRow(base, id, label, hi, first) {
    const ns = spell(base, SC[id][1]);
    return `<div class="sc"><b>${esc(label)}</b>${first ? `<span class="tag">${T('consigliata')}</span>` : ''}<div>${ns
      .map((y) => {
        const n = esc(nm(y.t));
        return hi.has(pcOf(y.t)) ? `<i>${n}</i>` : n;
      })
      .join(' · ')}</div></div>`;
  }

  /* ---------- audio: FM electric piano + soft bass through a small room reverb; clicks stay dry ---------- */
  let ctx, master, out, noise;
  /* iOS: 'playback' plays even with the silent switch on, but it gives no microphone:
     while the tuner listens the session must be 'play-and-record' */
  let session = 'playback';
  function setSession(type) {
    session = type;
    try {
      if (navigator.audioSession) navigator.audioSession.type = type;
    } catch (e) {}
  }
  function ac() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      setSession(session);
      out = ctx.createGain();
      out.gain.value = st.vol;
      const comp = ctx.createDynamicsCompressor();
      out.connect(comp).connect(ctx.destination);
      master = ctx.createGain();
      master.connect(out);
      const rev = ctx.createConvolver(),
        rg = ctx.createGain();
      rev.buffer = room(1.6);
      rg.gain.value = 0.2;
      master.connect(rev).connect(rg).connect(out);
      /* long enough that the looped breath of sax and flute never sounds like a repeating buzz */
      noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const nd = noise.getChannelData(0);
      for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function room(sec) {
    const r = ctx.sampleRate,
      n = Math.floor(r * sec),
      b = ctx.createBuffer(2, n, r);
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 4);
    }
    return b;
  }
  /* what is playing goes through a bus of its own: starting something else, or pressing stop, fades out
     what is still ringing instead of leaving a long chord hanging */
  let bus = null;
  const dest = () => bus || master;
  function cutBus() {
    if (!bus) return;
    const b = bus;
    bus = null;
    b.gain.setTargetAtTime(0, ctx.currentTime, 0.035);
    setTimeout(() => b.disconnect(), 400);
  }
  function newBus() {
    ac();
    cutBus();
    bus = ctx.createGain();
    bus.connect(master);
  }
  const setVol = (v) => {
    st.vol = v;
    if (out) out.gain.setTargetAtTime(v, ctx.currentTime, 0.02);
  };
  /* ---------- instrument timbres, all synthesised (works offline, no samples) ---------- */
  const mtof = (m) => 440 * 2 ** ((m - 69) / 12);
  const TIMBRE = {
    alto: 'sax',
    bari: 'sax',
    tenor: 'sax',
    sop: 'sax',
    piano: 'piano',
    guitar: 'guitar',
    bass: 'bass',
    violin: 'bow',
    viola: 'bow',
    cello: 'bow',
    flute: 'flute',
    clar: 'clar',
    tpt: 'brass',
    horn: 'horn',
    tbn: 'brass',
  };
  /* sounding range each family is heard in (MIDI) */
  const RANGE = { bass: [28, 60], cello: [36, 72], guitar: [40, 79], bari: [36, 72], tbn: [40, 72], horn: [41, 77] };
  const timbre = () => (st.tone === 'piano' ? 'piano' : TIMBRE[st.sax] || 'piano');
  function env(g, t, a, v, d, rel) {
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(v, t + a);
    g.gain.setTargetAtTime(0, t + Math.max(d, a), rel);
  }
  function vibrato(o, t, rate, cents, delay) {
    const l = ctx.createOscillator(),
      lg = ctx.createGain();
    l.frequency.value = rate * (0.97 + Math.random() * 0.06);
    lg.gain.setValueAtTime(0, t);
    lg.gain.linearRampToValueAtTime(cents, t + delay + 0.3);
    l.connect(lg).connect(o.detune);
    return l;
  }
  function breath(t, d, f, q, v, to) {
    const n = ctx.createBufferSource(),
      bp = ctx.createBiquadFilter(),
      g = ctx.createGain();
    n.buffer = noise;
    n.loop = true;
    bp.type = 'bandpass';
    bp.frequency.value = f;
    bp.Q.value = q;
    env(g, t, 0.03, v, d, 0.06);
    n.connect(bp).connect(g).connect(to);
    n.start(t, Math.random() * noise.duration);
    n.stop(t + d + 0.5);
  }
  /* reeds, brass, flute and bowed strings: an oscillator shaped by filters and an envelope */
  const WIND = {
    sax: {
      w: 'sawtooth',
      lp: [2, 7, 4.5],
      q: 1.5,
      a: 0.045,
      vib: [5.2, 14, 0.22],
      br: [2400, 1.2, 0.05],
      fm: [
        [650, 1.3, 6],
        [1700, 1.8, 5],
      ],
      v: 0.55,
      rel: 0.09,
    },
    clar: {
      w: 'square',
      lp: [2.5, 5, 3.5],
      q: 0.8,
      a: 0.05,
      vib: [0, 0, 0],
      br: [3000, 1, 0.02],
      fm: [[1500, 1.5, 3]],
      v: 0.42,
      rel: 0.08,
    },
    flute: {
      w: 'triangle',
      lp: [3, 4, 3],
      q: 0.5,
      a: 0.07,
      vib: [5, 12, 0.18],
      br: [0, 2.5, 0.16],
      fm: [],
      v: 0.9,
      rel: 0.1,
    },
    brass: {
      w: 'sawtooth',
      lp: [1, 10, 6],
      q: 2,
      a: 0.03,
      vib: [5.5, 5, 0.3],
      br: [1800, 1, 0.02],
      fm: [[1200, 1.2, 4]],
      v: 0.5,
      rel: 0.07,
      scoop: 40,
    },
    horn: {
      w: 'sawtooth',
      lp: [1.2, 4, 3],
      q: 0.9,
      a: 0.08,
      vib: [0, 0, 0],
      br: [900, 1, 0.015],
      fm: [[450, 1, 5]],
      v: 0.6,
      rel: 0.14,
    },
    bow: {
      w: 'sawtooth',
      lp: [3, 7, 6],
      q: 0.7,
      a: 0.16,
      vib: [5.6, 18, 0.28],
      br: [3500, 0.8, 0.02],
      fm: [
        [300, 1.2, 5],
        [2500, 1.4, 4],
      ],
      v: 0.45,
      rel: 0.22,
      chorus: 7,
    },
  };
  function wind(P, m, t, d, v) {
    const f = mtof(m),
      lp = ctx.createBiquadFilter(),
      g = ctx.createGain(),
      oscs = [],
      cap = (x) => Math.min(x * f, 15000);
    lp.type = 'lowpass';
    lp.Q.value = P.q;
    lp.frequency.setValueAtTime(cap(P.lp[0]), t);
    lp.frequency.exponentialRampToValueAtTime(cap(P.lp[1]), t + P.a * 1.6);
    lp.frequency.setTargetAtTime(cap(P.lp[2]), t + P.a * 1.6, 0.25);
    let node = lp;
    for (const [ff, qq, gg] of P.fm) {
      const pk = ctx.createBiquadFilter();
      pk.type = 'peaking';
      pk.frequency.value = ff;
      pk.Q.value = qq;
      pk.gain.value = gg;
      node.connect(pk);
      node = pk;
    }
    node.connect(g).connect(dest());
    for (const det of P.chorus ? [-P.chorus, P.chorus] : [0]) {
      const o = ctx.createOscillator();
      o.type = P.w;
      o.frequency.value = f;
      o.detune.value = det + (Math.random() - 0.5) * 4;
      if (P.scoop) {
        o.detune.setValueAtTime(det - P.scoop, t);
        o.detune.linearRampToValueAtTime(det, t + 0.06);
      }
      o.connect(lp);
      oscs.push(o);
      if (P.vib[0]) oscs.push(vibrato(o, t, P.vib[0], P.vib[1], P.vib[2]));
    }
    if (P.w === 'triangle') {
      const o2 = ctx.createOscillator(),
        g2 = ctx.createGain();
      o2.frequency.value = f * 2;
      g2.gain.value = 0.18;
      o2.connect(g2).connect(lp);
      oscs.push(o2);
    }
    env(g, t, P.a, v * P.v * (P.chorus ? 0.7 : 1), d, P.rel);
    breath(t, d, P.br[0] || f * 2, P.br[1], v * P.br[2], dest());
    oscs.forEach((o) => {
      o.start(t);
      o.stop(t + d + P.rel * 6);
    });
  }
  /* plucked strings: Karplus-Strong, computed once per note and kept for the most recent notes only
     (each buffer is about half a megabyte: 24 of them cover a song's chords in ~12 MB) */
  const KS_MAX = 24;
  const ksCache = new Map();
  function ksBuf(m, bass) {
    const key = m + (bass ? 'b' : 'g');
    if (ksCache.has(key)) {
      const hit = ksCache.get(key);
      ksCache.delete(key);
      ksCache.set(key, hit);
      return hit;
    }
    const sr = ctx.sampleRate,
      N = Math.max(2, Math.round(sr / mtof(m))),
      len = Math.floor(sr * (bass ? 2.6 : 2.2)),
      b = ctx.createBuffer(1, len, sr),
      y = b.getChannelData(0),
      keep = 1 - (bass ? 0.0006 : 0.0011) * Math.max(1, (m - 40) / 12);
    let p = 0;
    for (let i = 0; i < N; i++) {
      p += (Math.random() * 2 - 1 - p) * (bass ? 0.35 : 0.7);
      y[i] = p;
    }
    y[N] = y[0];
    for (let i = N + 1; i < len; i++) y[i] = keep * 0.5 * (y[i - N] + y[i - N - 1]);
    let mx = 0;
    for (let i = 0; i < len; i++) mx = Math.max(mx, Math.abs(y[i]));
    for (let i = 0; i < len; i++) y[i] /= mx || 1;
    const r = { b, rate: ((N + 0.5) * mtof(m)) / sr };
    ksCache.set(key, r);
    while (ksCache.size > KS_MAX) ksCache.delete(ksCache.keys().next().value);
    return r;
  }
  function pluck(m, t, d, v, bass) {
    const { b, rate } = ksBuf(m, bass),
      s = ctx.createBufferSource(),
      body = ctx.createBiquadFilter(),
      lp = ctx.createBiquadFilter(),
      g = ctx.createGain();
    s.buffer = b;
    s.playbackRate.value = rate;
    body.type = 'peaking';
    body.frequency.value = bass ? 90 : 180;
    body.Q.value = 1;
    body.gain.value = 4;
    lp.type = 'lowpass';
    lp.frequency.value = bass ? 2200 : 5500;
    g.gain.setValueAtTime(v * (bass ? 1.6 : 1.4), t);
    g.gain.setTargetAtTime(0, t + Math.min(d + 0.4, 2), 0.15);
    s.connect(body).connect(lp).connect(g).connect(dest());
    s.start(t);
    s.stop(t + Math.min(d + 1.2, 2.6));
  }
  /* acoustic piano: slightly stretched partials, each fading at its own pace, two strings a little apart */
  function piano(m, t, d, v) {
    const f = mtof(m),
      g = ctx.createGain(),
      oscs = [],
      top = Math.max(3, Math.min(8, Math.floor(9000 / f)));
    for (let k = 1; k <= top; k++) {
      const fk = f * k * Math.sqrt(1 + 0.0004 * k * k);
      for (const det of k <= 2 ? [-1.5, 1.5] : [0]) {
        const o = ctx.createOscillator(),
          pg = ctx.createGain(),
          a = (0.6 / k ** 1.25) * (k <= 2 ? 0.6 : 1) * (1 + (m - 60) / 120);
        o.frequency.value = fk;
        o.detune.value = det;
        pg.gain.setValueAtTime(a, t);
        pg.gain.setTargetAtTime(a * 0.25, t + 0.01, 0.35 / k ** 0.7);
        pg.gain.setTargetAtTime(0, t + 0.6, 1.4 / k);
        o.connect(pg).connect(g);
        oscs.push(o);
      }
    }
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(v * 1.1, t + 0.004);
    g.gain.setTargetAtTime(0, t + d, 0.15);
    g.connect(dest());
    const n = ctx.createBufferSource(),
      hb = ctx.createBiquadFilter(),
      hg = ctx.createGain();
    n.buffer = noise;
    hb.type = 'bandpass';
    hb.frequency.value = Math.min(f * 6, 5000);
    hg.gain.setValueAtTime(v * 0.12, t);
    hg.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
    n.connect(hb).connect(hg).connect(dest());
    n.start(t);
    n.stop(t + 0.05);
    oscs.forEach((o) => {
      o.start(t);
      o.stop(t + d + 1);
    });
  }
  function voice(m, t, d, v) {
    const k = timbre();
    if (k === 'piano') piano(m, t, d, v);
    else if (k === 'guitar' || k === 'bass') pluck(m, t, d, v, k === 'bass');
    else wind(WIND[k], m, t, d, v);
  }
  function bassV(m, t, d, v) {
    const f = 440 * 2 ** ((m - 69) / 12),
      o = ctx.createOscillator(),
      o2 = ctx.createOscillator(),
      lp = ctx.createBiquadFilter(),
      g = ctx.createGain();
    o.type = 'sine';
    o2.type = 'triangle';
    o.frequency.value = f;
    o2.frequency.value = f;
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1400, t);
    lp.frequency.exponentialRampToValueAtTime(300, t + 0.4);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(v, t + 0.008);
    g.gain.exponentialRampToValueAtTime(v * 0.5, t + Math.min(0.6, d * 0.8));
    g.gain.setTargetAtTime(0, t + d, 0.08);
    const og = ctx.createGain();
    og.gain.value = 0.35;
    o.connect(lp);
    o2.connect(og).connect(lp);
    lp.connect(g).connect(dest());
    [o, o2].forEach((x) => {
      x.start(t);
      x.stop(t + d + 0.6);
    });
  }
  /* levels: -1 subdivision, 0 beat, 1 group accent, 2 downbeat */
  function click(t, lv) {
    const L = lv + 1,
      amp = [0.1, 0.28, 0.42, 0.58][L],
      fr = [1, 1, 1.22, 1.5][L];
    if (st.snd === 'wood') {
      const n = ctx.createBufferSource(),
        bp = ctx.createBiquadFilter(),
        g = ctx.createGain();
      n.buffer = noise;
      bp.type = 'bandpass';
      bp.frequency.value = 1700 * fr;
      bp.Q.value = 5;
      g.gain.setValueAtTime(amp * 2.4, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
      n.connect(bp).connect(g).connect(out);
      n.start(t);
      n.stop(t + 0.06);
      const o = ctx.createOscillator(),
        og = ctx.createGain();
      o.frequency.value = 820 * fr;
      og.gain.setValueAtTime(amp * 0.7, t);
      og.gain.exponentialRampToValueAtTime(0.001, t + 0.035);
      o.connect(og).connect(out);
      o.start(t);
      o.stop(t + 0.05);
    } else {
      const beep = st.snd === 'beep',
        o = ctx.createOscillator(),
        g = ctx.createGain();
      o.type = beep ? 'square' : 'sine';
      o.frequency.value = (beep ? 880 : 1100) * fr;
      g.gain.setValueAtTime(amp * (beep ? 0.45 : 1), t);
      g.gain.exponentialRampToValueAtTime(0.001, t + (beep ? 0.07 : 0.05));
      o.connect(g).connect(out);
      o.start(t);
      o.stop(t + 0.09);
    }
  }
  function flash(acc) {
    const f = $('flash');
    f.className = 'flash';
    void f.offsetWidth;
    f.className = 'flash go' + (acc ? ' acc' : '');
  }
  const soundRange = () => (st.tone === 'piano' ? [48, 84] : RANGE[st.sax] || [52, 86]);
  function sounding(notes) {
    const [lo, hi] = soundRange();
    let ms = notes.map((n) => (n.o + 1) * 12 + PC[n.L] + n.A + SAX[st.sax].snd);
    while (Math.min(...ms) < lo) ms = ms.map((m) => m + 12);
    while (Math.max(...ms) > hi && Math.min(...ms) - 12 >= lo) ms = ms.map((m) => m - 12);
    return ms;
  }
  /* the next chord in the position closest to the last one, as a pianist or a sax section moves: common notes
     stay, the others go to the nearest one. low: keep the lowest note at the bottom (a slash chord) */
  function lead(prev, ms, low) {
    if (!prev || !prev.length) return ms;
    const [lo, hi] = soundRange(),
      root = low ? ms.slice(0, 1) : [],
      up = (low ? ms.slice(1) : ms).slice().sort((a, b) => a - b),
      from = prev.slice().sort((a, b) => a - b),
      near = (x, list) => Math.min(...list.map((y) => Math.abs(x - y))),
      mean = (l) => l.reduce((s, m) => s + m, 0) / l.length,
      home = mean(up);
    let best = ms,
      cost = Infinity;
    for (let inv = 0; inv < up.length; inv++)
      for (let oct = -2; oct <= 2; oct++) {
        const c = up.map((m, i) => m + 12 * oct + (i < inv ? 12 : 0)).sort((a, b) => a - b);
        if (c[0] < lo || c[c.length - 1] > hi || (low && c[0] <= root[0])) continue;
        /* as many notes: how far each voice moves; otherwise how far each note is from the nearest one.
           And a light pull back to the middle, or a long tune would sink or climb to the end of the range */
        const d =
          (c.length === from.length
            ? c.reduce((s, m, i) => s + Math.abs(m - from[i]), 0)
            : (c.reduce((s, m) => s + near(m, from), 0) + from.reduce((s, m) => s + near(m, c), 0)) / 2) +
          0.35 * Math.abs(mean(c) - home);
        if (d < cost) {
          cost = d;
          best = root.concat(c);
        }
      }
    return best;
  }
  /* the electric bass never plays a close chord down low (it turns to mud): in the progression it plays the
     root (or the slash bass), on a card an arpeggio up from it, then the root again */
  function bassPlan(ms, arp) {
    let r = ms[0];
    while (r > 39) r -= 12;
    while (r < 28) r += 12;
    return arp
      ? ms
          .slice(0, 4)
          .map((m) => r + m - ms[0])
          .concat(r)
      : [r];
  }
  /* a card plays its notes one by one, then together; plucked strings strum, the piano adds a left-hand bass.
     o.arp: the notes first; o.shape: the guitar shape to strum (sounding notes); o.prev: the chord just heard, to
     move from it by the shortest way; o.low: the first note is a slash bass. Returns the notes it played */
  function playChord(notes, t, d, o = {}) {
    let ms = sounding(notes);
    const k = timbre(),
      v = 0.3 / Math.sqrt(ms.length),
      step = k === 'guitar' ? 0.022 : 0.01;
    if (k === 'bass') {
      const line = bassPlan(ms, o.arp);
      line.forEach((m, i) => voice(m, t + i * 0.22, i === line.length - 1 ? d : 0.42, 0.32));
      return line;
    }
    if (o.arp) {
      ms.forEach((m, i) => voice(m, t + i * 0.22, 0.42, v * 1.5));
      t += ms.length * 0.22 + 0.1;
    }
    const root = ms[0];
    if (k === 'guitar' && o.shape) ms = o.shape;
    else if (o.prev) ms = lead(o.prev, ms, o.low);
    ms.forEach((m, i) => voice(m, t + i * step, d, 0.3 / Math.sqrt(ms.length)));
    if (k === 'piano') {
      let b = root;
      while (b > 47) b -= 12;
      bassV(b, t, d * 0.9, 0.3);
    }
    return ms;
  }
  /* scheduler: one engine for progression and metronome */
  let eng = null,
    timer = null;
  /* the sound leaves the speaker a little after it is made (a lot, with Bluetooth): what the screen shows waits
     for it, so that light, rod and click fall together */
  const lag = () => Math.min(0.3, Math.max(0, ctx.outputLatency || 0));
  const heard = () => ctx.currentTime - lag();
  function uiAt(t, fn) {
    setTimeout(fn, Math.max(0, (t - heard()) * 1000));
  }
  let wl = null;
  async function wake(on) {
    try {
      if (on && !wl && 'wakeLock' in navigator && !document.hidden) {
        wl = await navigator.wakeLock.request('screen');
        wl.addEventListener('release', () => {
          wl = null;
        });
      } else if (!on && wl && $('stand').hidden) {
        const w = wl;
        wl = null;
        await w.release();
      }
    } catch (e) {}
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && (eng || !$('stand').hidden)) wake(true);
  });
  /* from: the token of the chart to start from */
  function start(mode, from) {
    ac();
    stop(true);
    let tl = null,
      range = null;
    if (mode === 'prog') {
      range = partRange(chart());
      tl = timeline(range);
      if (!tl.ev.some((e) => e.ci >= 0)) {
        toast(T('Nessun accordo da suonare'));
        return;
      }
    }
    newBus();
    const first = from >= 0 && tl && tl.ev.find((e) => e.t >= from);
    eng = {
      mode,
      tl,
      part: !!range,
      next: ctx.currentTime + 0.08,
      beat: first ? Math.floor(first.start) : 0,
      prev: null,
      la: 0.12,
      seen: 0,
    };
    timer = setInterval(() => tick(), 25);
    tick();
    ui();
    wake(true);
    N.n = -1;
    $('dial').classList.toggle('run', mode === 'metro');
  }
  function stop(quiet) {
    clearInterval(timer);
    timer = null;
    if (eng) cutBus();
    eng = null;
    clearNow();
    metroStop();
    $('mdots')
      .querySelectorAll('i')
      .forEach((i) => i.classList.remove('on'));
    if (!quiet) {
      ui();
      wake(false);
    }
  }
  function clearNow() {
    document.querySelectorAll('.card.now,#tchips .now,#lbars .now').forEach((e) => e.classList.remove('now'));
    W.lit = -1;
    wheelGo();
  }
  function tick(ahead = 0) {
    if (!eng) return;
    const spb = ((60 / st.bpm) * 4) / st.sd,
      now = performance.now();
    /* a busy phone calls late: from then on the clicks are prepared earlier, so none is ever late */
    if (eng.seen && now - eng.seen > 60 && !document.hidden)
      eng.la = Math.min(0.6, Math.max(eng.la, (now - eng.seen) / 400));
    eng.seen = now;
    const la = Math.max(ahead, document.hidden ? 1.2 : eng.la); /* timers are throttled in background tabs */
    while (eng && !eng.end && eng.next < ctx.currentTime + la) {
      sched(eng.beat, eng.next, spb);
      if (!eng || eng.end) break;
      eng.next += spb;
      eng.beat++;
    }
  }
  function sched(b, t, spb) {
    const pos = b % st.sn,
      e = eng,
      gs = gstarts();
    if (e.mode === 'prog') {
      const tl = e.tl;
      /* a part being practised always goes round again */
      if (tl.len && !st.loop && !e.part && b >= tl.len) {
        e.end = true;
        uiAt(t, () => {
          if (eng === e) stop();
        });
        return;
      }
    }
    if (e.mode === 'metro' || st.click) {
      click(t, pos === 0 ? 2 : gs.has(pos) ? 1 : 0);
      if (st.sub > 1) for (let k = 1; k < st.sub; k++) click(t + (k * spb) / st.sub, -1);
    }
    uiAt(t, () => {
      if (eng !== e) return;
      const dots = $('mdots').querySelectorAll('i');
      for (let i = 0; i < dots.length; i++) dots[i].classList.toggle('on', i === pos);
      metroBeat(pos, gs.has(pos), t, spb, e.mode === 'metro');
      /* the stage light breathes with the music: stronger on the downbeat */
      stageBeat(pos === 0 ? 1 : gs.has(pos) ? 0.7 : 0.45);
      if (st.flash && (e.mode === 'metro' || st.click)) flash(pos === 0);
    });
    if (e.mode !== 'prog') return;
    const tl = e.tl,
      bb = b % tl.len;
    for (const ev of tl.ev) {
      if (ev.start < bb || ev.start >= bb + 1) continue;
      const at = t + (ev.start - bb) * spb;
      if (ev.ci >= 0 && ev.attack) {
        const cd = cards[ev.ci];
        if (cd) e.prev = playChord(cd.notes, at, ev.len * spb * 0.95, { shape: cd.shape, low: cd.low, prev: e.prev });
      }
      uiAt(at, () => {
        if (eng !== e) return;
        clearNow();
        pageNow(ev.t);
        if (ev.ci < 0) return;
        const cd = cards[ev.ci];
        if (!cd) return;
        document.getElementById(cd.id)?.classList.add('now');
        wheelLit(cd.wid);
        W.beat = 1;
        const ch = $('tchips').querySelector(`[data-c="${cd.id}"]`);
        if (ch) {
          ch.classList.add('now');
          ch.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
        }
      });
    }
  }
  function ui() {
    const p = eng && eng.mode === 'prog',
      m = eng && eng.mode === 'metro';
    $('tplay').innerHTML = p ? STOP : PLAY;
    $('tplay').setAttribute('aria-label', T(p ? 'Ferma' : 'Suona la progressione'));
    $('mplay').innerHTML = m ? STOP : PLAY;
    $('mplay').setAttribute('aria-label', T(m ? 'Ferma metronomo' : 'Avvia metronomo'));
    if (curView() === 'cerchio' && st.cir) cirSong();
  }

  /* ---------- chart: chords, bars | , hold / , repeat % , N.C. , |: :| x3 ---------- */
  /* a section label is [Text]: it may hold spaces, and while it is being typed it has no ] yet */
  const LEX = /\[[^\]\n|]*\]?|\|:|:\||\|\]|\|\||\||[^\s|,:[]+/g;
  const lex = (q) => q.match(LEX) || [];
  const lblText = (tok) => tok.replace(/^\[|\]$/g, '').trim();
  function kindOf(tok) {
    if (tok[0] === '[') return 'lbl';
    if (/^(\|\|?|\|\])$/.test(tok)) return 'bar';
    if (tok === '|:') return 'rs';
    if (tok === ':|') return 're';
    if (/^x\d+$/i.test(tok)) return 'rx';
    if (tok === '/') return 'hold';
    if (tok === '%') return 'rep';
    if (/^n\.?c\.?$/i.test(tok)) return 'nc';
    return 'chord';
  }
  /* parsed chart: tokens with their kind, and the card index of each chord token */
  function chart() {
    const toks = lex(st.q);
    let ci = 0;
    return toks.map((tok) => {
      const k = kindOf(tok);
      return k === 'chord' ? { k, tok, ci: ci++ } : { k, tok };
    });
  }
  /* timeline in beats: events {ci (-1 = silence), start, len, attack} */
  function timeline(range) {
    let P = chart().map((x, t) => ({ ...x, t }));
    const barMode = P.some((x) => x.k === 'bar' || x.k === 'rs' || x.k === 're'),
      bpc = Math.max(1, Math.round(st.sn * Number(st.dur)));
    /* practising a part: only those tokens, still counted in bars like the whole chart */
    if (range) P = P.slice(range[0], range[1] + 1);
    const slot = (x) =>
      x.k === 'chord'
        ? cards[x.ci]
          ? { c: x.ci, t: x.t }
          : null
        : x.k === 'nc'
          ? { c: -1, t: x.t }
          : x.k === 'hold'
            ? { hold: 1, t: x.t }
            : x.k === 'rep'
              ? { rep: 1, t: x.t }
              : null;
    let bars = [];
    if (barMode) {
      let cur = [],
        rs = 0;
      const reps = [];
      const close = () => {
        if (cur.length) {
          if (cur.length === 1 && cur[0].rep && bars.length)
            bars.push(bars[bars.length - 1].map((s) => ({ ...s, t: cur[0].t })));
          else bars.push(cur);
        }
        cur = [];
      };
      for (const x of P) {
        if (x.k === 'bar') {
          close();
          continue;
        }
        if (x.k === 'rs') {
          close();
          rs = bars.length;
          continue;
        }
        if (x.k === 're') {
          close();
          reps.push({ from: rs, to: bars.length, n: 2 });
          rs = bars.length;
          continue;
        }
        if (x.k === 'rx') {
          const r = reps[reps.length - 1];
          if (r) r.n = Math.min(16, Math.max(1, parseInt(x.tok.slice(1), 10)));
          continue;
        }
        const s = slot(x);
        if (s) cur.push(s);
      }
      close();
      for (const r of reps.reverse()) {
        const sec = bars.slice(r.from, r.to),
          add = [];
        for (let i = 1; i < r.n; i++) add.push(...sec.map((b) => b.map((s) => ({ ...s }))));
        bars.splice(r.to, 0, ...add);
      }
    } else
      bars = P.map(slot)
        .filter(Boolean)
        .map((s) => [s]);
    const ev = [];
    let pos = 0;
    for (const bar of bars) {
      const L = barMode ? st.sn / bar.length : bpc;
      for (const s of bar) {
        const last = ev[ev.length - 1];
        if (s.hold) {
          if (last) last.len += L;
          else ev.push({ ci: -1, start: pos, len: L, attack: false, t: s.t });
        } else if (s.rep) {
          ev.push(
            last
              ? { ci: last.ci, start: pos, len: L, attack: last.ci >= 0, t: s.t }
              : { ci: -1, start: pos, len: L, attack: false, t: s.t },
          );
        } else ev.push({ ci: s.c, start: pos, len: L, attack: s.c >= 0, t: s.t });
        pos += L;
      }
    }
    return { ev, len: Math.round(pos * 1000) / 1000 };
  }

  /* ---------- chords view ---------- */
  let cards = [];
  const cardCache = new Map();
  /* replace only the children whose key changed: typing one chord does not rebuild the others */
  function patch(el, items) {
    const kids = [...el.children];
    items.forEach((it, i) => {
      const k = kids[i];
      if (k && k.dataset.key === it.key) return;
      const t = document.createElement('template');
      t.innerHTML = it.html.trim();
      const n = t.content.firstElementChild;
      n.dataset.key = it.key;
      n.classList.add('fresh');
      if (k) el.replaceChild(n, k);
      else el.append(n);
    });
    for (let i = items.length; i < kids.length; i++) kids[i].remove();
  }
  function cardHTML(tok, ci, id, dl, ds, same) {
    const c = chord(tok);
    if (!c)
      return {
        card: null,
        html: `<article class="card glass" id="${id}"><div class="to err">${esc(tok)}</div><p class="kind">${T('Accordo non riconosciuto. Esempi validi: Cm7, F7, Bbmaj7, Sol-7, Re7♭9.')}</p></article>`,
      };
    const R = trans(c.r, dl, ds),
      [ivs, label, sc] = Q[c.q],
      ns = spell(R, ivs),
      B = c.bass ? trans(c.bass, dl, ds) : null;
    const sym = nm(R) + qsym(c.q) + (B ? '/' + nm(B) : ''),
      symH = csym(nm(R), c.q, B && nm(B)),
      wide = (0.68 * (nm(R).length + (B ? nm(B).length + 0.6 : 0)) + 0.36 * qsym(c.q).length).toFixed(2);
    const I = SAX[st.sax],
      V = I.dia === 'fret' && !I.nofret ? voicings(ns, B, I) : null,
      first = V && V.list[0],
      notes = (B ? [{ ...B, o: 3 }] : []).concat(ns.map((x) => x.t)),
      card = {
        notes,
        id,
        sym,
        symH,
        low: !!B,
        /* its key on the circle */
        wid: wheelId(R, c.q),
        /* what the guitar strums is the first shape drawn on the card, string by string */
        shape:
          first && I.tun.length >= 6 ? first.f.map((f, i) => (f < 0 ? -1 : I.tun[i] + f)).filter((m) => m >= 0) : null,
      };
    const ct = new Set(ns.map((x) => pcOf(x.t)));
    const rows = sc.split(' ').map((x, j) => {
      const [sid, deg] = x.split('@'),
        base = deg ? addIv({ ...R, o: 4 }, IV[deg]) : R;
      return scaleRow(base, sid, T(SC[sid][0]) + (deg ? T(' di ') + nm(base) : ''), ct, !j);
    });
    return {
      card,
      html: `<article class="card glass" id="${id}"><i class="glare" aria-hidden="true"></i><div class="hd"><div>${same ? '' : `<span class="orig">${esc(tok)} ${T('in partitura')}</span>`}<div class="to" style="--l:${wide}" aria-label="${esc(sym)}">${symH}</div><div class="kind">${esc(T(label))}${B ? ' · ' + T('basso') + ' ' + esc(nm(B)) : ''}</div></div>
  <button class="ibtn" data-p="${ci}" aria-label="${T('Ascolta')} ${esc(sym)}">${PLAY}</button></div>${staff(notes, B ? 1 : 0)}${dia(ns, B, V)}
  <div class="tones">${ns.map((x) => `<div class="tone${x.k === '1' ? ' r' : ''}"><b>${esc(nm(x.t))}</b><span>${x.k === '1' ? T('fondam.') : esc(x.k.replace('bb', '𝄫').replace('b', '♭').replace('#', '♯'))}</span>${odd(x.t) ? `<span> = ${esc(nm(simple(pcOf(x.t), Math.sign(x.t.A))))}</span>` : ''}</div>`).join('')}</div>
  <div class="scales"><div class="sh">${T('Scale per improvvisare')} <span>${T("<i>note</i> dell'accordo")}</span></div>${rows.slice(0, 3).join('')}
  ${rows.length > 3 ? `<details><summary>${T('Altre')} ${rows.length - 3} ${T('scale')} ${ARR}</summary>${rows.slice(3).join('')}</details>` : ''}</div></article>`,
    };
  }
  /* ---------- the whole tune on one sheet of paper, already transposed: four bars a line ---------- */
  const SIMILE = `<svg viewBox="0 0 26 20" aria-hidden="true"><path d="M5 18.5 21 1.5" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="6.4" cy="5.4" r="2.3" fill="currentColor"/><circle cx="19.6" cy="14.6" r="2.3" fill="currentColor"/></svg>`;
  /* how many bars there are under each section mark, to know how many lines the sheet takes */
  let pageSecs = [];
  function pageRender(P) {
    const barred = P.some((x) => x.k === 'bar' || x.k === 'rs' || x.k === 're'),
      out = [];
    let cell = null,
      last = null,
      opens = '';
    const put = (h) => {
      if (!cell) {
        cell = last = { h: '', c: opens };
        opens = '';
        out.push(cell);
      }
      cell.h += h;
      if (!barred) cell = null;
    };
    pageSecs = [0];
    P.forEach((x, t) => {
      if (x.k === 'chord')
        put(
          cards[x.ci]
            ? `<button class="lc" data-t="${t}" aria-label="${esc(cards[x.ci].sym)}">${cards[x.ci].symH}</button>`
            : `<s class="lc">${esc(x.tok)}</s>`,
        );
      else if (x.k === 'nc') put(`<span class="lc nc" data-t="${t}">N.C.</span>`);
      else if (x.k === 'rep') put(`<span class="lc sim" data-t="${t}">${SIMILE}</span>`);
      else if (x.k === 'hold') put('<i class="lh">/</i>');
      else if (x.k === 'rx') {
        if (last) last.x = x.tok.slice(1);
      } else {
        cell = null;
        if (x.k === 'lbl') {
          if (lblText(x.tok)) out.push({ sec: lblText(x.tok), t });
        } else if (x.k === 'rs') opens = ' rs';
        else if (last && x.k === 're') last.c += ' re';
        else if (last && x.tok !== '|') last.c += ' dbl';
      }
    });
    for (const x of out)
      if (x.sec) pageSecs.push(0);
      else pageSecs[pageSecs.length - 1]++;
    if (last && !/ re/.test(last.c)) last.c = last.c.replace(' dbl', '') + ' end';
    const n = out.filter((x) => !x.sec).length;
    /* two or three chords are already whole in the player: no sheet for them */
    $('lead').hidden = n < 4 && $('stand').hidden;
    $('lbars').innerHTML = out
      .map((x) =>
        x.sec
          ? `<button class="lsec" data-t="${x.t}" data-sec="1">${esc(x.sec)}</button>`
          : `<div class="lb${x.c}"><div class="li">${x.h}</div>${x.x ? `<b class="lx">×${esc(x.x)}</b>` : ''}</div>`,
      )
      .join('');
    pageTitle();
    pageFit();
  }
  function pageTitle() {
    $('ltit').textContent = curSong || T('Spartito');
    $('lfor').textContent = T('per') + ' ' + T(SAX[st.sax].n);
  }
  /* the size of the writing: as large as the bars allow; in the music stand the whole tune fits the screen.
     A bar with many chords is written smaller, as by hand */
  function pageFit() {
    const g = $('lbars'),
      up = !$('stand').hidden,
      marks = pageSecs.length - 1;
    /* A, B, C stand in the margin, beside their line; longer names (Ritornello) take a line of their own */
    const side =
      marks > 0 &&
      $('lead').clientWidth > 600 &&
      [...g.querySelectorAll('.lsec')].every((e) => e.textContent.length < 3);
    g.classList.toggle('margin', side);
    const w = g.clientWidth - (side ? 44 : 0);
    if (g.clientWidth < 1 || !pageSecs.some((n) => n)) return;
    const lines = (c) => pageSecs.reduce((a, n) => a + Math.ceil(n / c), 0),
      /* what the names on their own line take away from the height */
      names = (f) => (side ? 0 : marks * 2.2 * Math.max(12, Math.min(26, f * 0.62)));
    let cols = w > 1020 && pageSecs.reduce((a, n) => a + n, 0) > 4 ? 8 : 4,
      f = Math.max(17, Math.min(29, w / cols / 5)),
      row = f * 2.05;
    if (up) {
      const h = $('lead').clientHeight - g.offsetTop - 12;
      f = 0;
      for (const c of [4, 8]) {
        let x = Math.min(76, (w / c) * 0.275);
        while (x > 15 && lines(c) * x * 1.45 + names(x) > h) x -= 0.5;
        if (x > f) [cols, f] = [c, x];
      }
      row = Math.max(f * 1.45, Math.min(f * 2.9, (h - names(f)) / lines(cols)));
    }
    g.style.setProperty('--n', cols);
    g.style.setProperty('--row', row + 'px');
    g.style.fontSize = f + 'px';
    const li = [...g.querySelectorAll('.li')],
      room = (e) => {
        const b = e.parentNode;
        return (b.clientWidth - parseFloat(getComputedStyle(b).paddingLeft)) / (e.offsetWidth + f * 0.2);
      };
    li.forEach((e) => {
      e.style.fontSize = '';
      e.classList.remove('two', 'duo');
    });
    let k = li.map(room);
    /* chords that would come out too small on one line take two: a pair as in a jazz grid, the first at the top
       left, the second at the bottom right */
    const least = up ? f * 0.56 : 11.5,
      two = li.map((e, i) => k[i] * f < least && e.children.length > 1);
    li.forEach((e, i) => two[i] && e.classList.add(e.children.length > 2 ? 'two' : 'duo'));
    k = k.map((x, i) => (two[i] ? Math.min(room(li[i]), row / (f * 2.8)) : x));
    li.forEach((e, i) => {
      if (k[i] < 1) e.style.fontSize = ([0.88, 0.78, 0.7, 0.62, 0.55, 0.48].find((x) => x <= k[i]) || 0.42) + 'em';
    });
  }
  /* the playhead: the chord that sounds, and its bar */
  function pageNow(t) {
    const x = $('lbars').querySelector(`[data-t="${t}"]:not([data-sec])`);
    if (!x) return;
    x.classList.add('now');
    x.closest('.lb').classList.add('now');
    if (!$('stand').hidden) x.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  /* the chord box grows with the chart; browsers without CSS field-sizing get it from here */
  const AUTOFIT = !(window.CSS && CSS.supports('field-sizing', 'content'));
  function fitQ() {
    const q = $('q');
    if (!AUTOFIT || !q.offsetParent) return;
    q.style.height = 'auto';
    q.style.height = q.scrollHeight + 2 + 'px';
  }
  function render() {
    fitQ();
    const [dl, ds] = shift(),
      same = st.from === SAX[st.sax].k,
      P = chart(),
      sig = [st.from, st.sax, st.names, st.lang].join();
    cards = [];
    const items = [];
    let li = 0;
    for (const x of P) {
      if (x.k === 'lbl') {
        const t = lblText(x.tok);
        if (t) items.push({ key: 'lbl|' + li++ + '|' + t, html: `<h3 class="sect">${esc(t)}</h3>` });
        continue;
      }
      if (x.k !== 'chord') continue;
      const id = 'c' + x.ci,
        key = sig + '|' + x.ci + '|' + x.tok;
      let r = cardCache.get(key);
      if (!r) {
        r = cardHTML(x.tok, x.ci, id, dl, ds, same);
        cardCache.set(key, r);
        if (cardCache.size > 400) cardCache.delete(cardCache.keys().next().value);
      }
      cards.push(r.card);
      items.push({ key, html: r.html });
    }
    if (!cards.length)
      items.push({
        key: 'empty|' + st.lang,
        html: `<div class="glass card empty">${note3d(96)}<div class="et">${T('Nessun accordo')}</div><p class="kind">${T('Scrivi gli accordi qui sopra o usa la tastiera: le note compaiono qui, già per il tuo strumento.')}</p></div>`,
      });
    patch($('out'), items);
    [...$('out').querySelectorAll('.card')].forEach((c, i) => c.classList.toggle('first', !i));
    pageRender(P);
    $('transport').style.display = P.length ? '' : 'none';
    $('tchips').innerHTML =
      PARTX +
      P.map((x, i) =>
        x.k === 'chord'
          ? cards[x.ci]
            ? `<button data-c="c${x.ci}" data-t="${i}" aria-label="${esc(cards[x.ci].sym)}">${cards[x.ci].symH}</button>`
            : ''
          : x.k === 'lbl'
            ? lblText(x.tok)
              ? `<button class="sect" data-t="${i}">${esc(lblText(x.tok))}</button>`
              : ''
            : x.k === 'bar' || x.k === 'rs' || x.k === 're'
              ? `<span class="bar${x.k === 'rs' ? ' rs' : x.k === 're' ? ' re' : ''}" aria-hidden="true"></span>`
              : x.k === 'nc'
                ? '<span class="mark">N.C.</span>'
                : x.k === 'rep'
                  ? '<span class="mark">%</span>'
                  : x.k === 'hold'
                    ? '<span class="mark">/</span>'
                    : x.k === 'rx'
                      ? `<span class="mark">${esc(x.tok)}</span>`
                      : '',
      ).join('');
    /* a chart with other tokens forgets the part being practised */
    if (part && part.n !== P.length) part = null;
    markPart();
    if (eng && eng.mode === 'prog') stop();
  }

  /* keyboard */
  const KQ = [
    '',
    'm',
    '7',
    'maj7',
    'm7',
    'm7b5',
    'dim7',
    '6',
    'm6',
    '9',
    'm9',
    '13',
    '7b9',
    '7#9',
    '7alt',
    'sus4',
    '7sus4',
    'aug',
    '69',
    'add9',
    '/',
    ' / ',
    ' % ',
    ' N.C. ',
    ' |: ',
    ' :| ',
  ];
  let kAcc = 0;
  function kbRender() {
    $('kbroots').innerHTML = [0, 1, 2, 3, 4, 5, 6]
      .map((L) => `<button data-r="${L}">${esc((st.names === 'it' ? IT : LET)[L])}</button>`)
      .join('');
    $('kbact')
      .querySelectorAll('.acc')
      .forEach((b) => b.setAttribute('aria-pressed', Number(b.dataset.acc) === kAcc));
    $('kbq').innerHTML = KQ.map(
      (q) =>
        `<button data-q="${esc(q)}"${q[0] === ' ' ? ' class="sym"' : ''}>${q === '' ? 'maj' : q === '/' ? T('/ basso') : q === ' / ' ? T('/ tieni') : q[0] === ' ' ? esc(q.trim()) : esc(qsym(q))}</button>`,
    ).join('');
  }
  function ins(txt) {
    const q = $('q');
    q.value += txt;
    st.q = q.value;
    render();
    save();
  }
  $('kb').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const v = $('q').value;
    if (b.dataset.acc) {
      const a = Number(b.dataset.acc);
      kAcc = kAcc === a ? 0 : a;
      kbRender();
      return;
    }
    if (b.dataset.r !== undefined) {
      const L = Number(b.dataset.r),
        nmR = (st.names === 'it' ? IT : LET)[L] + (kAcc < 0 ? 'b' : kAcc > 0 ? '#' : '');
      const needSp = v && !/[\s|/]$/.test(v);
      ins((needSp ? ' ' : '') + nmR);
      kAcc = 0;
      kbRender();
      return;
    }
    if (b.dataset.q !== undefined) {
      let x = b.dataset.q;
      if (x[0] === ' ') {
        x = (v && !/\s$/.test(v) ? ' ' : '') + x.trim() + ' ';
      }
      ins(x);
      return;
    }
    const a = b.dataset.a;
    if (a === 'sp') ins(' ');
    else if (a === 'bar') ins(v && !/\s$/.test(v) ? ' | ' : '| ');
    else if (a === 'del') {
      $('q').value = v.slice(0, -1);
      st.q = $('q').value;
      render();
      save();
    }
  };

  /* songs */
  const XSVG =
    '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  const curSet = () => sets.find((x) => x.n === st.set) || null;
  function songsRender() {
    pageTitle();
    $('pre').innerHTML = PRE.map((p, i) => `<button class="chip" data-i="${i}">${esc(T(p[0]))}</button>`).join('');
    const set = curSet();
    if (!set) st.set = '';
    /* the set lists: All, each list (the open one with its ×), and a new one */
    $('sets').innerHTML =
      (sets.length
        ? `<button class="chip" data-set="-1" aria-pressed="${!set}">${T('Tutti')}</button>` +
          sets
            .map((x, i) =>
              x === set
                ? `<span class="chip song on"><button class="sname" data-set="${i}" aria-pressed="true" title="${esc(x.n)}">${esc(x.n)}</button><button class="x" data-sdel="${i}" aria-label="${T('Elimina la scaletta')} ${esc(x.n)}">${XSVG}</button></span>`
                : `<button class="chip" data-set="${i}" aria-pressed="false">${esc(x.n)}</button>`,
            )
            .join('')
        : '') + `<button class="chip ghost" data-snew="1">+ ${T('Scaletta')}</button>`;
    /* the songs: all of them, or the open list in its order */
    const list = set
      ? set.s.map((n) => songs.findIndex((x) => x.n === n)).filter((i) => i >= 0)
      : songs.map((_, i) => i);
    const rest = set ? songs.filter((x) => !set.s.includes(x.n)) : [];
    $('songs').innerHTML =
      (list.length
        ? list
            .map((i) => {
              const s = songs[i],
                cur = s.n === curSong;
              return `<span class="chip song${cur ? ' cur' : ''}"><button class="sname" data-s="${i}" title="${esc(s.n)}"${cur ? ' aria-current="true"' : ''}>${esc(s.n)}</button>${
                set
                  ? `<button class="x" data-out="${i}" aria-label="${T('Togli dalla scaletta')} ${esc(s.n)}">${XSVG}</button>`
                  : `<button class="x" data-del="${i}" aria-label="${T('Elimina')} ${esc(s.n)}">${XSVG}</button>`
              }</span>`;
            })
            .join('')
        : `<span class="none">${T(set ? 'Scaletta vuota' : 'Nessun brano salvato')}</span>`) +
      (rest.length
        ? `<select class="chip addsel" id="setadd" aria-label="${T('Aggiungi un brano alla scaletta')}"><option value="">+ ${T('Aggiungi brano')}</option>${rest
            .map((x) => `<option value="${esc(x.n)}">${esc(x.n)}</option>`)
            .join('')}</select>`
        : '');
  }
  $('sets').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.snew) {
      const f = $('setform');
      f.hidden = !f.hidden;
      if (!f.hidden) $('setname').focus();
    } else if (b.dataset.sdel) {
      const i = Number(b.dataset.sdel),
        [x] = sets.splice(i, 1);
      st.set = '';
      save();
      songsRender();
      if (!saveSongs()) return;
      toast('«' + x.n + '» ' + T('eliminata'), {
        l: T('Annulla'),
        f: () => {
          if (sets.some((y) => y.n === x.n)) return;
          sets.splice(Math.min(i, sets.length), 0, x);
          st.set = x.n;
          save();
          songsRender();
          saveSongs();
        },
      });
    } else if ('set' in b.dataset) {
      const i = Number(b.dataset.set);
      st.set = i >= 0 && sets[i] ? sets[i].n : '';
      save();
      songsRender();
    }
  };
  $('setform').onsubmit = (e) => {
    e.preventDefault();
    const n = $('setname').value.trim().slice(0, 60) || T('Scaletta') + ' ' + (sets.length + 1);
    if (!sets.some((x) => x.n === n)) sets.push({ n, s: [] });
    st.set = n;
    save();
    $('setform').hidden = true;
    $('setname').value = '';
    songsRender();
    if (saveSongs()) toast('«' + n + '» ' + T('creata: aggiungi i brani'));
  };
  $('songs').onchange = (e) => {
    const set = curSet();
    if (e.target.id !== 'setadd' || !set || !e.target.value) return;
    const n = e.target.value;
    if (!set.s.includes(n)) set.s.push(n);
    songsRender();
    if (saveSongs()) toast('«' + n + '» ' + T('aggiunto alla scaletta'));
  };
  $('pre').onclick = (e) => {
    const b = e.target.closest('button');
    if (b) {
      st.q = PRE[b.dataset.i][1];
      curSong = T(PRE[b.dataset.i][0]);
      $('q').value = st.q;
      render();
      save();
      songsRender();
      toChart();
    }
  };
  /* on a phone the songs are below the chords: opening one leads back up to it */
  const toChart = () => {
    if (!wide.matches) $($('lead').hidden ? 'out' : 'lead').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  $('songs').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.out) {
      const set = curSet(),
        n = songs[Number(b.dataset.out)].n,
        j = set ? set.s.indexOf(n) : -1;
      if (j < 0) return;
      set.s.splice(j, 1);
      songsRender();
      if (!saveSongs()) return;
      toast('«' + n + '» ' + T('tolto dalla scaletta'), {
        l: T('Annulla'),
        f: () => {
          if (!sets.includes(set) || set.s.includes(n)) return;
          set.s.splice(Math.min(j, set.s.length), 0, n);
          songsRender();
          saveSongs();
        },
      });
    } else if (b.dataset.del) {
      const i = Number(b.dataset.del),
        [s] = songs.splice(i, 1),
        next = songs[i],
        /* it leaves its set lists too, and goes back into them with Undo */
        inSets = sets.map((x) => [x, x.s.indexOf(s.n)]).filter(([, j]) => j >= 0);
      inSets.forEach(([x, j]) => x.s.splice(j, 1));
      songsRender();
      if (!saveSongs()) return;
      toast('«' + s.n + '» ' + T('eliminato'), {
        l: T('Annulla'),
        /* back in front of the song that followed it, even if the list changed in the meantime;
           a song saved again under the same name in the meantime wins */
        f: () => {
          if (songs.some((x) => x.n === s.n)) return;
          const j = next ? songs.indexOf(next) : songs.length;
          songs.splice(j >= 0 ? j : Math.min(i, songs.length), 0, s);
          inSets.forEach(([x, k]) => {
            if (sets.includes(x) && !x.s.includes(s.n)) x.s.splice(Math.min(k, x.s.length), 0, s.n);
          });
          songsRender();
          saveSongs();
        },
      });
    } else if (b.dataset.s) {
      const s = songs[Number(b.dataset.s)];
      st.q = s.q;
      if (s.from) st.from = s.from;
      curSong = s.n;
      $('q').value = st.q;
      sync();
      songsRender();
      toChart();
      toast('«' + s.n + '» ' + T('caricato'));
    }
  };
  $('savebtn').onclick = () => {
    if (!st.q.trim()) {
      toast(T('Scrivi prima qualche accordo'));
      return;
    }
    const f = $('saveform');
    f.hidden = !f.hidden;
    if (!f.hidden) $('savename').focus();
  };
  $('saveform').onsubmit = (e) => {
    e.preventDefault();
    const n = $('savename').value.trim() || T('Brano') + ' ' + (songs.length + 1);
    const i = songs.findIndex((s) => s.n === n);
    const s = { n, q: st.q, from: st.from },
      set = curSet();
    if (i >= 0) songs[i] = s;
    else songs.unshift(s);
    /* saved while a set list is open: it goes to the end of that list */
    if (set && !set.s.includes(n)) set.s.push(n);
    curSong = n;
    songsRender();
    $('saveform').hidden = true;
    $('savename').value = '';
    if (saveSongs()) toast('«' + n + '» ' + T(i >= 0 ? 'aggiornato' : 'salvato'));
  };
  /* copy to the clipboard; older browsers and some WebViews only allow the old way, through a hidden field */
  async function copyText(txt) {
    try {
      await navigator.clipboard.writeText(txt);
      return true;
    } catch (e) {}
    const ta = document.createElement('textarea'),
      was = document.activeElement;
    ta.value = txt;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;opacity:0';
    document.body.append(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (_) {}
    ta.remove();
    if (was && was.focus) was.focus();
    return ok;
  }
  /* share one song as a link; export / import every song as a file */
  function songLink() {
    const u = new URL(location.href);
    u.hash = 'accordi';
    u.search = '';
    u.searchParams.set('q', st.q);
    u.searchParams.set('from', st.from);
    return u.href;
  }
  $('sharebtn').onclick = async () => {
    if (!st.q.trim()) {
      toast(T('Scrivi prima qualche accordo'));
      return;
    }
    const url = songLink();
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Tonica', text: st.q, url });
        return;
      }
    } catch (e) {
      if (e.name === 'AbortError') return;
    }
    if (await copyText(url)) toast(T('Link copiato: chi lo apre vede questi accordi'));
    else showLink(url);
  };
  /* where the browser lets nobody copy for us: the link in a field, already selected */
  function showLink(url) {
    const box = $('linkbox'),
      f = $('linkout');
    f.value = url;
    box.hidden = false;
    f.focus();
    f.select();
  }
  $('linkout').onfocus = (e) => e.target.select();
  $('linkok').onclick = () => {
    $('linkbox').hidden = true;
    $('sharebtn').focus();
  };
  $('expbtn').onclick = () => {
    if (!songs.length) {
      toast(T('Nessun brano da esportare'));
      return;
    }
    const blob = new Blob([JSON.stringify({ app: 'tonica', version: 2, songs, sets }, null, 1)], {
        type: 'application/json',
      }),
      a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'tonica-brani-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast(T('File dei brani scaricato'));
  };
  $('impbtn').onclick = () => $('impfile').click();
  /* the ⋯ menu closes after a choice, on a tap outside it and on Esc */
  const more = $('moremenu');
  more.addEventListener('click', (e) => {
    if (e.target.closest('.pop button:not(.keep)')) more.open = false;
  });
  document.addEventListener('click', (e) => {
    if (more.open && !more.contains(e.target)) more.open = false;
  });
  $('impfile').onchange = async (e) => {
    const f = e.target.files[0];
    e.target.value = '';
    if (!f) return;
    try {
      const d = JSON.parse(await f.text()),
        list = (Array.isArray(d) ? d : d.songs || [])
          .filter((x) => x && typeof x.n === 'string' && typeof x.q === 'string')
          .map((x) => ({ n: x.n.slice(0, 80), q: x.q.slice(0, 2000), from: INS[x.from] ? x.from : 'C' }));
      if (!list.length) throw 0;
      for (const x of list) {
        const i = songs.findIndex((s) => s.n === x.n);
        if (i >= 0) songs[i] = x;
        else songs.push(x);
      }
      /* set lists in the file replace the ones with the same name */
      for (const x of cleanSets(d.sets)) {
        const i = sets.findIndex((y) => y.n === x.n);
        if (i >= 0) sets[i] = x;
        else sets.push(x);
      }
      songsRender();
      if (saveSongs()) toast(list.length + ' ' + T(list.length === 1 ? 'brano importato' : 'brani importati'));
    } catch (err) {
      toast(T('File non valido: scegli un file esportato da Tonica'));
    }
  };
  $('copybtn').onclick = async () => {
    const txt = chart()
      .map((x) => (x.k === 'chord' ? (cards[x.ci] ? cards[x.ci].sym : x.tok) : x.tok))
      .join(' ')
      .replace(/\s+\|/g, ' |');
    if (!txt) {
      toast(T('Niente da copiare'));
      return;
    }
    toast((await copyText(txt)) ? T('Copiato:') + ' ' + txt : T('Copia non disponibile qui'));
  };

  /* ---------- transpose the whole chart by a semitone ---------- */
  /* black keys as lead sheets spell them: D♭ E♭ F♯ A♭ B♭; minor chords C♯m E♭m F♯m G♯m B♭m */
  const SPELL_MAJ = [0, -1, 0, -1, 0, 0, 1, 0, -1, 0, -1, 0],
    SPELL_MIN = [0, 1, 0, -1, 0, 0, 1, 0, 1, 0, -1, 0];
  const rootTxt = (n, it) => (it ? IT : LET)[n.L] + (n.A > 0 ? '#'.repeat(n.A) : 'b'.repeat(-n.A));
  function transposeTok(tok, d) {
    const c = chord(tok);
    if (!c) return tok;
    const pc = (PC[c.r.L] + c.r.A + d + 120) % 12,
      minor = Q[c.q][0].split(' ').includes('b3'),
      R = simple(pc, (minor ? SPELL_MIN : SPELL_MAJ)[pc] || 1);
    let out = rootTxt(R, c.r.it) + c.r.rest;
    /* the bass keeps its interval to the root, spelled from the new root's letter */
    if (c.bass) out += '/' + rootTxt(trans(c.bass, (R.L - c.r.L + 7) % 7, (d + 12) % 12), c.bass.it);
    return out;
  }
  function transposeChart(d) {
    if (!lex(st.q).some((t) => kindOf(t) === 'chord')) {
      toast(T('Scrivi prima qualche accordo'));
      return;
    }
    st.q = st.q.replace(LEX, (t) => (kindOf(t) === 'chord' ? transposeTok(t, d) : t));
    $('q').value = st.q;
    render();
    save();
    toast(T(d > 0 ? 'Alzato di mezzo tono' : 'Abbassato di mezzo tono'));
  }
  $('trup').onclick = () => transposeChart(1);
  $('trdown').onclick = () => transposeChart(-1);

  /* ---------- practise a part: tap the first and the last chord (or a section) in the player ---------- */
  let part = null,
    picking = false;
  const PARTX = `<button class="partx" data-x="1" aria-label="${esc(T('Suona tutto il brano'))}"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>${esc(T('Parte'))}</button>`;
  const BARK = new Set(['bar', 'rs', 're', 'lbl']);
  /* the chosen tokens, widened to whole bars (or to the chord and its / ) */
  function partRange(P) {
    if (!part || part.n !== P.length) return null;
    let a = part.a,
      b = part.b;
    if (P.some((x) => x.k === 'bar' || x.k === 'rs' || x.k === 're')) {
      while (a > 0 && !BARK.has(P[a - 1].k)) a--;
      while (b < P.length - 1 && !BARK.has(P[b + 1].k)) b++;
    } else while (b < P.length - 1 && P[b + 1].k === 'hold') b++;
    return [a, b];
  }
  function markPart() {
    const r = partRange(chart()),
      tr = $('transport');
    tr.classList.toggle('pick', picking);
    tr.classList.toggle('haspart', !!(r || picking));
    document.querySelectorAll('#tchips [data-t], #lbars [data-t]').forEach((b) => {
      const t = Number(b.dataset.t);
      b.classList.toggle('inpart', !!r && t >= r[0] && t <= r[1]);
    });
    $('partbtn').querySelector('span').textContent = T(part || picking ? 'Suona tutto il brano' : 'Ripeti una parte');
  }
  function restartIfPlaying() {
    if (eng && eng.mode === 'prog') start('prog');
  }
  function pickAt(t, isSection) {
    const P = chart();
    if (isSection) {
      /* a section: from its label to the next one */
      let b = t;
      while (b + 1 < P.length && P[b + 1].k !== 'lbl') b++;
      part = { a: t, b, n: P.length };
      picking = false;
    } else if (!part) {
      part = { a: t, b: t, n: P.length };
      toast(T("Ora tocca l'ultimo accordo, o premi play"));
    } else {
      part = { a: Math.min(part.a, t), b: Math.max(part.b, t), n: P.length };
      picking = false;
    }
    markPart();
    restartIfPlaying();
  }
  function clearPart() {
    const had = !!part;
    part = null;
    picking = false;
    markPart();
    if (had) restartIfPlaying();
  }
  $('partbtn').onclick = () => {
    if (part || picking) {
      clearPart();
      return;
    }
    if (!chart().some((x) => x.k === 'chord')) {
      toast(T('Scrivi prima qualche accordo'));
      return;
    }
    picking = true;
    markPart();
    toast(T("Tocca nel lettore il primo e l'ultimo accordo da ripetere, o una sezione"));
  };

  /* ---------- print, or save as PDF: the chart already transposed, then the cards ---------- */
  let printTheme;
  function preparePrint() {
    printTheme = document.documentElement.dataset.theme;
    document.documentElement.dataset.theme = 'light';
    const P = chart(),
      s = SAX[st.sax];
    $('printhead').classList.toggle('hassheet', !$('lead').hidden);
    $('ptitle').textContent = curSong || 'Tonica';
    $('pmeta').textContent =
      T(s.s) +
      ' · ' +
      T('partitura in') +
      ' ' +
      (st.names === 'it' ? { C: 'Do', Eb: 'Mib', Bb: 'Sib', F: 'Fa' } : { C: 'C', Eb: 'E♭', Bb: 'B♭', F: 'F' })[
        st.from
      ];
    $('pchart').innerHTML = P.map((x) =>
      x.k === 'chord'
        ? cards[x.ci]
          ? `<b>${cards[x.ci].symH}</b>`
          : `<s>${esc(x.tok)}</s>`
        : x.k === 'lbl'
          ? `<em>${esc(lblText(x.tok))}</em>`
          : `<span>${esc(x.tok)}</span>`,
    ).join(' ');
  }
  function endPrint() {
    if (printTheme) document.documentElement.dataset.theme = printTheme;
    else delete document.documentElement.dataset.theme;
  }
  window.addEventListener('beforeprint', preparePrint);
  window.addEventListener('afterprint', endPrint);
  $('printbtn').onclick = () => {
    if (!chart().some((x) => x.k === 'chord')) {
      toast(T('Scrivi prima qualche accordo'));
      return;
    }
    window.print();
  };

  /* ---------- key view ---------- */
  const FIF = [0, 2, 4, -1, 1, 3, 5];
  function fifths(n, minor) {
    const M = minor ? addIv({ ...n, o: 4 }, IV.b3) : n;
    return FIF[M.L] + 7 * M.A;
  }
  function sig(f) {
    if (!f) return T('nessuna alterazione');
    const o = f > 0 ? [3, 0, 4, 1, 5, 2, 6] : [6, 2, 5, 1, 4, 0, 3];
    return `${Math.abs(f)} ${f > 0 ? '♯' : '♭'} (${o
      .slice(0, Math.abs(f))
      .map((L) => nm({ L, A: f > 0 ? 1 : -1 }))
      .join(', ')})`;
  }
  const DIA = {
    maj: [
      ['I', '1', 'maj7'],
      ['ii', '2', 'm7'],
      ['iii', '3', 'm7'],
      ['IV', '4', 'maj7'],
      ['V', '5', '7'],
      ['vi', '6', 'm7'],
      ['vii', '7', 'm7b5'],
    ],
    min: [
      ['i', '1', 'm7'],
      ['ii', '2', 'm7b5'],
      ['III', 'b3', 'maj7'],
      ['iv', '4', 'm7'],
      ['V', '5', '7'],
      ['VI', 'b6', 'maj7'],
      ['vii°', '7', 'dim7'],
    ],
  };
  function enSym(n, q) {
    return LET[n.L] + (n.A < 0 ? 'b'.repeat(-n.A) : '#'.repeat(n.A)) + q;
  }
  /* the key typed in the box: { r: its note, minor }, or null */
  function keyTyped() {
    for (const it of [true, false]) {
      const r = root(st.key.trim(), it);
      if (r && /^\s*(m|M|min|mi|minore|minor|menor|maggiore|magg|major|maj|mayor|may|-)?\.?\s*$/i.test(r.rest)) {
        const rest = r.rest.trim().replace(/\.$/, '');
        return { r, minor: rest !== 'M' && /^(m|min|mi|minore|minor|menor|-)$/i.test(rest) };
      }
    }
    return null;
  }
  function keyRender() {
    const s = st.key.trim(),
      el = $('keyout');
    $('diawrap').innerHTML = '';
    if (!s) {
      el.innerHTML = `<p class="kind">${T('Scrivi una tonalità.')}</p>`;
      return;
    }
    const typed = keyTyped();
    if (!typed) {
      el.innerHTML = `<p class="err">${T('Non capisco')} «${esc(s)}». ${T('Prova «Sib», «Fa maggiore», «Sol minore», «Ebm» o «C major».')}</p>`;
      return;
    }
    const { r, minor } = typed,
      [dl, ds] = shift();
    let K = trans(r, dl, ds),
      f = fifths({ ...K, o: 4 }, minor);
    if (Math.abs(f) > 6) {
      K = simple(pcOf(K), f > 0 ? -1 : 1);
      f = fifths({ ...K, o: 4 }, minor);
    }
    const mode = T(minor ? 'minore' : 'maggiore'),
      same = st.from === SAX[st.sax].k;
    el.innerHTML = `<p class="kfrom">${same ? T('Partitura già per il tuo strumento') : T('Brano in') + ' ' + esc(nm(r) + ' ' + mode) + ' · ' + esc(sig(fifths({ ...r, o: 4 }, minor)))}</p>
 <div class="big">${esc(nm(K) + ' ' + mode)}<br><small>${T('per')} ${esc(T(SAX[st.sax].n))}</small></div><p class="ksig">${T('Armatura')}: <b>${esc(sig(f))}</b></p>`;
    const sc = spell({ ...K, o: 4 }, minor ? SC.eol[1] : SC.ion[1])
      .map((x) => nm(x.t))
      .join(' · ');
    const D = DIA[minor ? 'min' : 'maj'];
    $('diawrap').innerHTML =
      `<h3 class="h3">${T('Accordi della tonalità')}</h3><p class="kscale">${T('Scala')}: <b>${esc(sc)}</b></p><p class="khint">${T('Tocca un accordo per aggiungerlo alla progressione')}${same ? '' : ' · ' + T("sotto, com'è scritto in partitura")}</p>
 <div class="dia">${D.map(([rn, deg, q]) => {
   const a = addIv({ ...K, o: 4 }, IV[deg]),
     o = addIv({ ...r, o: 4 }, IV[deg]);
   return `<button data-add="${esc(enSym(o, q))}"><em>${rn}</em><b>${csym(nm(a), q)}</b>${same ? '' : `<small>${esc(nm(o) + qsym(q))}</small>`}</button>`;
 }).join('')}</div>`;
  }
  $('diawrap').onclick = (e) => {
    const b = e.target.closest('[data-add]');
    if (!b) return;
    const v = st.q.trim();
    st.q = (v ? v + ' ' : '') + b.dataset.add;
    $('q').value = st.q;
    render();
    save();
    toast(T('Aggiunto') + ' ' + b.querySelector('b').textContent);
  };

  /* ---------- circle of keys: the music ---------- */
  /* a place on the circle counts the fifths from C, clockwise: 0 C, 1 G … 6 F♯, 7 D♭ … 11 F; each minor key sits
     under its relative major. st.cir holds the key as the score writes it, so changing instrument turns the disc
     to the new written key instead of changing the song */
  const wraps = (x, n) => ((x % n) + n) % n;
  /* the note f fifths above C, spelled: −1 F, 6 F♯, 9 D♯ */
  const nthFifth = (f) => ({ L: [0, 4, 1, 5, 2, 6, 3][wraps(f, 7)], A: Math.floor((f + 1) / 7) });
  /* sharps (+) or flats (−) in that place. At the bottom of the circle six sharps are also six flats: F♯ major,
     but E♭ minor, because D♯ minor would need double sharps */
  const signs = (p, minor) => (p < 6 || (p === 6 && !minor) ? p : p - 12);
  /* how many places the instrument's keys are ahead of the score's */
  const cirShift = () => wraps(shift()[1] * 7, 12);
  /* the same key in the score, spelled as the interval of transposition wants it (E♭ on the alto is G♭, not F♯) */
  function scoreSigns(f) {
    const d = cirShift(),
      w = f - (d > 6 ? d - 12 : d);
    return w < -6 ? w + 12 : w > 6 ? w - 12 : w;
  }
  function cirKey(place = wraps(st.cir[0] + cirShift(), 12), minor = !!st.cir[1]) {
    const f = signs(place, minor),
      wrote = scoreSigns(f);
    return {
      place,
      minor,
      f,
      tonic: nthFifth(minor ? f + 3 : f),
      score: nthFifth(minor ? wrote + 3 : wrote),
      scoreF: wrote,
    };
  }
  const modeName = (minor) => T(minor ? 'minore' : 'maggiore');
  /* which key of the wheel a chord belongs to: majors 0–11 on the outer ring, minors 12–23 on the inner one */
  function wheelId(n, q) {
    const minor = Q[q][0].split(' ').includes('b3'),
      pc = pcOf(n);
    return minor ? 12 + wraps((pc + 3) * 7, 12) : wraps(pc * 7, 12);
  }
  /* the seven chords of the key, written for the instrument (n) and as in the score (o) */
  function cirChords(K) {
    return DIA[K.minor ? 'min' : 'maj'].map(([rn, deg, q]) => {
      const n = addIv({ ...K.tonic, o: 4 }, IV[deg]),
        o = addIv({ ...K.score, o: 4 }, IV[deg]);
      return { rn, q, n, o, id: wheelId(n, q), notes: spell(n, Q[q][0]).map((x) => x.t) };
    });
  }

  /* ---------- the key of a progression ---------- */
  /* every chord votes for the keys it belongs to, by the job it would do there; resolutions (V → I) and the last
     chord count most. Weights by semitones from the tonic and kind of chord: M major, m minor, D dominant
     seventh, h half-diminished, o diminished */
  const VOTES = [
    {
      0: { M: 3, D: 1.2 },
      2: { m: 2, D: 0.7 },
      4: { m: 1.2, D: 0.4 },
      5: { M: 2, D: 1.2, m: 0.6 },
      7: { D: 3, M: 2 },
      9: { m: 1.8, D: 0.6 },
      11: { h: 1.6, o: 1 },
    },
    {
      0: { m: 3 },
      2: { h: 2.2 },
      3: { M: 1.6 },
      5: { m: 2, D: 0.5 },
      7: { D: 3, m: 1, M: 1.2 },
      8: { M: 1.6, D: 0.5 },
      10: { D: 1.2, M: 1.4 },
      11: { o: 1.4 },
    },
  ];
  function chordKind(q) {
    const d = Q[q][0].split(' ');
    if (d.includes('b3')) return d.includes('b5') ? (d.includes('bb7') ? 'o' : 'h') : 'm';
    return d.includes('b7') ? 'D' : 'M';
  }
  /* list: [{ pc, q }]; returns { pc, minor, inside } or null. inside: how many chords only use notes of the key */
  function findKey(list) {
    if (!list.length) return null;
    const C = list.map((c) => ({ pc: c.pc, k: chordKind(c.q), q: c.q }));
    let best = null;
    for (let minor = 0; minor < 2; minor++)
      for (let t = 0; t < 12; t++) {
        const home = minor ? 'm' : 'M',
          at = (c) => wraps(c.pc - t, 12);
        let s = 0;
        C.forEach((c, i) => {
          s += VOTES[minor][at(c)]?.[c.k] || 0;
          const nx = C[i + 1];
          if (nx && at(c) === 7 && c.k === 'D' && at(nx) === 0)
            s += nx.k === home ? 2.5 : nx.k === 'D' && !minor ? 1 : 0;
          if (nx && at(c) === 2 && at(nx) === 7 && nx.k === 'D') s += c.k === (minor ? 'h' : 'm') ? 1.5 : 0;
        });
        const last = C[C.length - 1];
        if (at(last) === 0) s += last.k === home ? 2.5 : last.k === 'D' && !minor ? 1.5 : 0;
        if (at(C[0]) === 0 && (C[0].k === home || (C[0].k === 'D' && !minor))) s += 1;
        /* a turnaround: the last chord leads back to the first */
        if (C.length > 2 && at(last) === 7 && last.k === 'D' && at(C[0]) === 0) s += 2;
        /* a blues: I7, IV7 and V7 are all dominant sevenths, and I7 is home */
        const doms = C.filter((c) => c.k === 'D').map(at);
        if (!minor && at(C[0]) === 0 && C[0].k === 'D' && doms.includes(5) && doms.includes(7))
          s += 2.2 * doms.filter((x) => x === 0).length;
        if (!best || s > best.s + 1e-6) best = { s, pc: t, minor: !!minor };
      }
    /* the notes of the key; a minor key also lends its raised seventh */
    const scale = new Set(
      (best.minor ? [0, 2, 3, 5, 7, 8, 10, 11] : [0, 2, 4, 5, 7, 9, 11]).map((x) => (x + best.pc) % 12),
    );
    best.inside = C.filter((c) => Q[c.q][0].split(' ').every((k) => scale.has((c.pc + IV[k][1]) % 12))).length;
    return best;
  }
  /* the chords of the chart, as the score writes them */
  const songChords = () =>
    chart()
      .filter((x) => x.k === 'chord')
      .map((x) => chord(x.tok))
      .filter(Boolean)
      .map((c) => ({ pc: pcOf(c.r), q: c.q, A: c.r.A }));
  /* the key of the chart: its place on the score's circle [place, minor], and its tonic. A song with six flats
     (or sharps) is named the way its chords are written */
  function songKey() {
    const list = songChords(),
      k = findKey(list);
    if (!k) return null;
    const m = k.minor ? 1 : 0,
      place = wraps((k.pc + m * 3) * 7, 12),
      lean = list.reduce((n, c) => n + c.A, 0),
      f = place === 6 && lean ? (lean < 0 ? -6 : 6) : signs(place, m);
    return { at: [place, m], inside: k.inside, tonic: nthFifth(f + m * 3) };
  }

  /* ---------- moving things: shared by the disc and the metronome ---------- */
  /* values sliding towards their targets (k: how fast); busy tells whether any of them is still on its way */
  function glide(dt) {
    const still = calm(),
      g = {
        busy: false,
        to(v, to, k) {
          if (still || Math.abs(to - v) < 0.004) return to;
          g.busy = true;
          return v + (to - v) * (1 - Math.exp(-k * dt));
        },
      };
    return g;
  }
  /* they are drawn only while something moves, so a modest phone gets them solid too, starting with fewer pixels;
     flat by choice, or where there is hardly any memory */
  const flatOnly = () => st.fx === 'lite' || (st.fx === 'auto' && FEEBLE);
  /* frames arriving late (under 37 a second): fewer pixels while it moves, all of them again when it stops. False when
     even so the phone cannot draw 20 of them a second: the flat drawing is better than a jerky one */
  function pace(o, gap, busy) {
    /* never so few that the lettering cannot be read */
    const least = Math.max(0.45, 0.75 / Math.min(2, window.devicePixelRatio || 1));
    o.fine ??= st.fx === 'auto' && LOWEND ? Math.max(least, 0.6) : 1;
    if (busy && gap > 5 && gap < 400) {
      o.slow = Math.max(0, o.slow + (gap > 27 ? 1 : -0.5));
      o.jerky = Math.max(0, o.jerky + (gap > 50 ? 1 : -0.5));
    }
    if (o.slow > 8 && o.fine > least) {
      o.fine = Math.max(least, o.fine - 0.2);
      o.slow = o.jerky = 0;
    } else if (o.jerky > 30 && o.fine <= least && st.fx === 'auto') return false;
    o.view.quality = busy ? o.fine : 1;
    return true;
  }
  /* what is painted on them needs its fonts first */
  const lettering = () =>
    document.fonts?.load &&
    Promise.race([
      Promise.all([
        document.fonts.load('700 40px Besley'),
        document.fonts.load('italic 500 40px Besley'),
        document.fonts.load("700 40px 'Tonica Accidentals'", '♯♭'),
      ]).catch(() => {}),
      new Promise((r) => setTimeout(r, 1500)),
    ]);
  /* a canvas for one of them: draw is the name of its function in scene3d.js. Null without WebGL 2 */
  function solid(host, draw, onlost) {
    if (!window.Tonica3D) return null;
    const cv = document.createElement('canvas');
    cv.setAttribute('aria-hidden', 'true');
    host.prepend(cv);
    let v = null;
    if (eng) tick(1); /* getting ready takes a moment: the music must not notice */
    try {
      v = window.Tonica3D[draw](cv);
    } catch (e) {}
    if (!v) {
      cv.remove();
      return null;
    }
    v.canvas = cv;
    v.onlost = onlost;
    return v;
  }
  const isDay = () => getComputedStyle(document.documentElement).colorScheme === 'light';

  /* ---------- circle of keys: the disc ---------- */
  const CSTEP = Math.PI / 6,
    WFONT = "Besley,'Tonica Accidentals','Noto Music',Georgia,serif",
    /* the degree of each key in the window: outer ring left, middle, right, then the inner ring; the last one
       is the major dominant of a minor key, four places clockwise */
    WNUM = ['IV', 'I', 'V', 'ii', 'vi', 'iii', 'VI', 'III', 'VII', 'iv', 'i', 'v', 'V'],
    turnOf = (a) => a - 2 * Math.PI * Math.round(a / (2 * Math.PI));
  /* everything the drawing needs to know: turn (phi, clockwise), speed, where it is going, what is lit */
  const W = {
    view: null,
    phi: 0,
    vel: 0,
    to: null,
    free: false,
    mode: 0,
    enter: 1,
    press: {},
    down: -1,
    now: {},
    lit: -1,
    leds: {},
    cued: new Set(),
    look: [0, 0],
    aim: [0, 0],
    beat: 0,
    day: false,
    pair: false,
    raf: 0,
    last: 0,
    drag: null,
    from: '',
    off: 0,
    /* quality while moving, frames that came late, and why the flat disc is in use */
    fine: null,
    slow: 0,
    jerky: 0,
    flat: false,
    no3d: false,
  };

  /* the flat disc, for light effects or when WebGL 2 is missing: same shapes, same calls as the 3D one */
  function flatWheel(host) {
    const at = (r, a) => `${(r * Math.sin(a)).toFixed(2)} ${(-r * Math.cos(a)).toFixed(2)}`,
      key = (r0, r1) => {
        const p = 1.9,
          h = CSTEP / 2,
          a1 = h - (p + 0.75) / r1,
          a0 = h - (p + 0.75) / r0;
        return `M${at(r1 - p, -a1)}A${r1 - p} ${r1 - p} 0 0 1 ${at(r1 - p, a1)}L${at(r0 + p, a0)}A${r0 + p} ${r0 + p} 0 0 0 ${at(r0 + p, -a0)}Z`;
      },
      RINGS = [
        [64.5, 98.8, 81.5],
        [40.2, 62.8, 51.5],
      ],
      num = (k, a, r) =>
        `<text class="wnum${k > 11 ? ' wdom' : ''}" data-m="${k < 6 ? 0 : 1}" x="${(r * Math.sin(a)).toFixed(1)}" y="${(-r * Math.cos(a)).toFixed(1)}">${WNUM[k]}</text>`;
    let g = '';
    for (let ring = 0; ring < 2; ring++)
      for (let k = 0; k < 12; k++) {
        const [r0, r1] = RINGS[ring];
        g += `<path class="wk" d="${key(r0, r1)}" transform="rotate(${k * 30})"/>`;
      }
    let nums = '';
    for (let m = 0; m < 2; m++)
      [-1, 0, 1].forEach((a, i) => {
        nums += num(m * 6 + i, a * CSTEP, 107.6) + num(m * 6 + 3 + i, a * CSTEP, 32.4);
      });
    nums += num(12, 4 * CSTEP, 107.6);
    host.innerHTML = `<svg class="wflat" viewBox="-122 -122 244 244" aria-hidden="true"><defs>
<linearGradient id="wfb" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#fbe9b8"/><stop offset=".5" stop-color="#cf9b48"/><stop offset="1" stop-color="#87591f"/></linearGradient>
<linearGradient id="wfk" gradientUnits="userSpaceOnUse" x1="0" y1="-99" x2="0" y2="-40"><stop offset="0" stop-color="#3b2c25"/><stop offset="1" stop-color="#1d1512"/></linearGradient>
<linearGradient id="wfl" gradientUnits="userSpaceOnUse" x1="0" y1="-99" x2="0" y2="-40"><stop offset="0" stop-color="#f5dc9f"/><stop offset="1" stop-color="#cf9a44"/></linearGradient>
<radialGradient id="wfh" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#f6ecdf"/><stop offset=".75" stop-color="#ecdfe3"/><stop offset="1" stop-color="#d8dfe2"/></radialGradient></defs>
<circle r="117.5" fill="url(#wfb)"/><circle r="113" class="wtk" pathLength="72"/><circle r="100.6" fill="#0c0706"/>
<g class="wring">${g}</g><g class="wlab">${Array.from({ length: 24 }, (_, i) => `<g class="wt${i > 11 ? ' in' : ''}"><text></text><text class="wo"></text><path class="wled" d="M0 0h.01"/></g>`).join('')}</g>
<path class="wbar" d="M${at(38, -1.5 * CSTEP)}L${at(100.6, -1.5 * CSTEP)}M${at(38, 1.5 * CSTEP)}L${at(100.6, 1.5 * CSTEP)}"/>
<circle r="38.6" fill="url(#wfb)"/><circle r="26.2" fill="url(#wfh)"/>${nums}
<g class="whub"><text class="hk" y="-10"></text><text class="hs" y="8"></text></g></svg>`;
    const svg = host.firstElementChild,
      ring = svg.querySelector('.wring'),
      keys = [...svg.querySelectorAll('.wk')],
      labs = [...svg.querySelectorAll('.wt')],
      numEls = [...svg.querySelectorAll('.wnum')];
    return {
      kind: 'flat',
      labels(list) {
        labs.forEach((el, i) => {
          el.children[0].textContent = list[i][0];
          el.children[1].textContent = list[i][1];
          el.classList.toggle('two', !!list[i][1]);
        });
      },
      hub(name, sign) {
        svg.querySelector('.hk').textContent = name;
        svg.querySelector('.hs').textContent = sign;
      },
      polar(x, y) {
        const b = svg.getBoundingClientRect(),
          dx = x - b.left - b.width / 2,
          dy = y - b.top - b.height / 2;
        return { r: (Math.hypot(dx, dy) / Math.min(b.width, b.height)) * 2.44, a: Math.atan2(dx, -dy) };
      },
      free() {},
      render(s) {
        ring.setAttribute('transform', `rotate(${((s.phi * 180) / Math.PI).toFixed(2)})`);
        const minor = s.mode > 0.5;
        labs.forEach((el, id) => {
          const inner = id > 11,
            a = turnOf((id % 12) * CSTEP + s.phi),
            r = RINGS[inner ? 1 : 0][2],
            on = Math.abs(a) < 0.79 || (minor && !inner && Math.abs(turnOf(a - 4 * CSTEP)) < 0.26);
          el.setAttribute('transform', `translate(${(r * Math.sin(a)).toFixed(2)} ${(-r * Math.cos(a)).toFixed(2)})`);
          el.classList.toggle('on', on);
          el.classList.toggle('led', s.leds[id] > 0.5);
          keys[id].classList.toggle('on', on);
          keys[id].classList.toggle('tonic', Math.abs(a) < 0.26 && inner === minor);
          keys[id].classList.toggle('now', s.now[id] > 0.35);
          keys[id].classList.toggle('dn', s.press[id] > 0.4);
        });
        numEls.forEach((n) => (n.style.opacity = (n.dataset.m === '1') === minor ? 1 : 0));
      },
    };
  }

  /* a round of mother-of-pearl: pale veins that turn around the centre, pink, green and blue */
  function nacre(c, s) {
    c.fillStyle = '#f4ece0';
    c.fillRect(0, 0, s, s);
    const TINT = ['#f6d9dc', '#dbe9f0', '#f8f0d4', '#d9eedf', '#efdaec', '#dfe8f6'];
    for (let i = 0; i < 46; i++) {
      const a = i * 2.4,
        r = s * (0.06 + 0.46 * ((i * 0.618) % 1)),
        x = s / 2 + Math.cos(a) * r * 0.8,
        y = s / 2 + Math.sin(a) * r * 0.8,
        w = s * (0.12 + 0.1 * ((i * 0.37) % 1)),
        g = c.createRadialGradient(0, 0, 0, 0, 0, w);
      g.addColorStop(0, TINT[i % 6]);
      g.addColorStop(1, 'rgba(244,236,224,0)');
      c.save();
      c.translate(x, y);
      c.rotate(a * 0.7 + 0.6);
      c.scale(1.7, 0.55);
      c.globalAlpha = 0.75;
      c.fillStyle = g;
      c.fillRect(-w, -w, 2 * w, 2 * w);
      c.restore();
    }
    c.globalAlpha = 1;
  }

  /* the real one: scene3d.js draws it, here is only what is printed on it */
  function solidWheel(host) {
    host.replaceChildren();
    const v = solid(host, 'wheel', () => {
      /* the graphics card took the picture away: it happens to phones, mostly in the background */
      W.view = null;
      if (curView() === 'cerchio' && !document.hidden) wheelOpen(true);
    });
    if (!v) return null;
    const paint = v.hub;
    v.hub = (name, sign) =>
      paint((c, s) => {
        nacre(c, s);
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        const text = (txt, y, px, style, col) => {
          c.font = `${style} ${px}px ${WFONT}`;
          const m = c.measureText(txt).width;
          if (m > s * 0.7) c.font = `${style} ${(px * s * 0.7) / m}px ${WFONT}`;
          /* cut into the shell: a light edge below each letter */
          c.fillStyle = 'rgba(255,255,255,.75)';
          c.fillText(txt, s / 2, y + s * 0.006);
          c.fillStyle = col;
          c.fillText(txt, s / 2, y);
        };
        text(sign, s * 0.57, s * 0.32, '700', '#1f130d');
        text(name, s * 0.29, s * 0.115, 'italic 500', '#3d2a1e');
      });
    return v;
  }

  /* what is printed on the keys: the instrument's key large, the score's key small when they differ */
  let wPrinted = '';
  function wheelPrint() {
    if (!W.view) return;
    const d = cirShift(),
      id = [W.view.kind, st.names, d].join();
    W.pair = d !== 0;
    if (id === wPrinted) return;
    wPrinted = id;
    const list = [];
    for (let m = 0; m < 2; m++)
      for (let k = 0; k < 12; k++) {
        const f = signs(k, m),
          name = (x) => nm(nthFifth(x + (m ? 3 : 0)));
        list.push(m ? [name(f) + 'm', ''] : [name(f), d ? name(scoreSigns(f)) : '']);
      }
    W.view.labels(list, WNUM, WFONT);
  }

  function wheelFrame(t) {
    W.raf = 0;
    if (!W.view || curView() !== 'cerchio' || document.hidden) return;
    const gap = t - W.last,
      dt = Math.min(0.12, Math.max(0.001, gap / 1000)),
      still = calm(),
      g = glide(dt),
      ease = g.to;
    W.last = t;
    g.busy = !!W.drag;
    if (!W.drag && W.to !== null) {
      if (still) {
        W.phi = W.to;
        W.vel = 0;
      } else {
        /* small steps, so the spring stays firm on a slow device too */
        const n = Math.ceil(dt / 0.008);
        for (let i = 0; i < n; i++) {
          W.vel += (((W.to - W.phi) * 170 - W.vel * 19) * dt) / n;
          W.phi += (W.vel * dt) / n;
        }
      }
      if (Math.abs(W.to - W.phi) < 0.0008 && Math.abs(W.vel) < 0.012) {
        W.phi = W.to;
        W.vel = 0;
        W.to = null;
        wheelRest();
      } else g.busy = true;
    }
    if (W.free) wheelTrack();
    W.mode = ease(W.mode, st.cir[1], 9);
    W.enter = ease(W.enter, 1, 3.4);
    W.beat = ease(W.beat, 0, 5);
    /* the disc leans with the pointer, and a little with its own spin */
    W.look[0] = ease(W.look[0], W.aim[0] + Math.max(-1, Math.min(1, W.vel * 0.1)), 6);
    W.look[1] = ease(W.look[1], W.aim[1], 6);
    for (let id = 0; id < 24; id++) {
      const go = (o, to, up, dn) => (o[id] = ease(o[id] || 0, to, to > (o[id] || 0) ? up : dn));
      go(W.press, id === W.down ? 1 : 0, 40, 14);
      go(W.now, id === W.lit ? 1 : 0, 34, 6);
      go(W.leds, W.cued.has(id) ? 1 : 0, 12, 12);
    }
    W.day = isDay();
    if (W.view.kind === '3d' && !pace(W, gap, g.busy)) {
      W.flat = true;
      wheelOpen(true);
      return;
    }
    W.view.render(W);
    if (g.busy) W.raf = requestAnimationFrame(wheelFrame);
  }
  function wheelGo() {
    if (W.raf || !W.view) return;
    W.last = performance.now();
    W.raf = requestAnimationFrame(wheelFrame);
  }
  /* the place now under the window */
  const wheelPlace = () => wraps(Math.round(-W.phi / CSTEP), 12);
  /* turning by hand: every key that comes under the window becomes the chosen one, with a small tap in the hand */
  function wheelTrack() {
    const p = wheelPlace();
    if (p === cirKey().place) return;
    if (W.drag) navigator.vibrate?.(8);
    cirPick(p, st.cir[1], { keep: true });
  }
  function wheelRest() {
    if (!W.free) return;
    wheelTrack();
    W.free = false;
    if (W.from !== st.cir.join()) cirTonic();
  }
  /* the shortest way to a place on the disc */
  function wheelTo(place) {
    W.free = false;
    W.to = W.phi + turnOf(-place * CSTEP - W.phi);
    wheelGo();
  }

  /* the drawing is made the first time the section opens, and again if the effects setting changes */
  async function wheelOpen(again) {
    const host = $('wheel').firstElementChild,
      want = flatOnly() || W.flat ? 'flat' : '3d';
    /* the first time, the disc starts from the key of the chart */
    if (!st.cir) st.cir = songKey()?.at || [0, 0];
    if (W.view && W.view.kind !== want && !(want === '3d' && W.no3d)) {
      W.view.free();
      W.view = null;
    }
    if (W.view && !again) {
      cirRender();
      wheelTo(cirKey().place);
      return;
    }
    if (W.view) W.view.free();
    W.view = want === '3d' && !W.no3d ? solidWheel(host) : null;
    if (!W.view) {
      W.no3d = want === '3d';
      W.view = flatWheel(host);
    }
    host.dataset.kind = W.view.kind;
    wPrinted = '';
    W.phi = -cirKey().place * CSTEP;
    W.to = null;
    W.vel = 0;
    /* it comes up from the table and turns into place */
    if (W.view.kind === '3d' && !calm() && !again) {
      W.enter = 0;
      W.phi += 2.4;
      W.to = W.phi - 2.4;
    } else W.enter = 1;
    await lettering();
    wPrinted = '';
    cirRender();
    wheelGo();
  }

  /* fingers and mouse: drag to turn, flick to spin, tap to choose; the middle plays the cadence */
  {
    const el = $('wheel').querySelector('.whit'),
      sticky = (raw) => raw - 0.045 * Math.sin(12 * raw);
    const keyAt = (p) => {
      if (p.r < 0.39) return -2;
      if (p.r > 1.0) return -1;
      return (p.r < 0.637 ? 12 : 0) + wraps(Math.round((p.a - W.phi) / CSTEP), 12);
    };
    el.addEventListener('pointerdown', (e) => {
      if (!W.view || (e.pointerType === 'mouse' && e.button)) return;
      const p = W.view.polar(e.clientX, e.clientY);
      if (p.r > 1.24) return;
      el.setPointerCapture(e.pointerId);
      W.from = st.cir.join();
      W.drag = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        a: p.a,
        raw: W.phi,
        t: e.timeStamp,
        key: keyAt(p),
        moved: false,
      };
      W.down = W.drag.key;
      W.to = null;
      W.vel = 0;
      wheelGo();
    });
    el.addEventListener('pointermove', (e) => {
      const d = W.drag;
      if (!d || e.pointerId !== d.id) return;
      if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 7) return;
      const p = W.view.polar(e.clientX, e.clientY);
      if (!d.moved) {
        d.moved = true;
        W.down = -1;
        W.free = true;
        el.classList.add('grab');
      }
      const da = turnOf(p.a - d.a),
        dt = Math.max(1, e.timeStamp - d.t) / 1000;
      /* near the middle a small movement would spin the disc wildly */
      d.raw += da * Math.min(1, p.r / 0.4);
      d.a = p.a;
      d.t = e.timeStamp;
      W.vel += (da / dt - W.vel) * 0.35;
      W.phi = sticky(d.raw);
      wheelGo();
    });
    const up = (e) => {
      const d = W.drag;
      if (!d || e.pointerId !== d.id) return;
      W.drag = null;
      W.down = -1;
      el.classList.remove('grab');
      if (d.moved) {
        if (e.timeStamp - d.t > 90 || e.type === 'pointercancel') W.vel = 0;
        W.vel = Math.max(-16, Math.min(16, W.vel));
        W.to = Math.round((W.phi + W.vel * 0.2) / CSTEP) * CSTEP;
      } else if (e.type === 'pointerup') {
        if (d.key === -2) cirCadence();
        else if (d.key >= 0) cirPick(d.key % 12, d.key > 11 ? 1 : 0, { play: true });
      }
      wheelGo();
    };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      $('wheel').addEventListener(
        'pointermove',
        (e) => {
          if (calm() || light()) return;
          const b = $('wheel').getBoundingClientRect();
          W.aim = [((e.clientX - b.left) / b.width) * 2 - 1, ((e.clientY - b.top) / b.height) * 2 - 1];
          wheelGo();
        },
        { passive: true },
      );
      $('wheel').addEventListener('pointerleave', () => {
        W.aim = [0, 0];
        wheelGo();
      });
    }
    $('wheel').addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
      if (step) cirPick(cirKey().place + step, st.cir[1], { play: true });
      else if (e.key === 'Home') cirPick(0, st.cir[1], { play: true });
      else if (e.key === 'Enter' || e.key === ' ') cirCadence();
      else return;
      e.preventDefault();
      e.stopPropagation();
    });
    window.addEventListener('resize', wheelGo);
    matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', wheelGo);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !W.view && curView() === 'cerchio') wheelOpen(true);
      else wheelGo();
    });
  }

  /* ---------- circle of keys: the panel ---------- */
  /* choose a key. keep: the disc is already there (it was turned by hand); play: let it be heard */
  function cirPick(place, minor, o = {}) {
    st.cir = [wraps(place - cirShift(), 12), minor ? 1 : 0];
    cirRender();
    if (!o.keep) wheelTo(wraps(place, 12));
    if (o.play) cirTonic();
    save();
  }
  /* the armature on a staff, in the clef of the instrument */
  function sigStaff(f) {
    const clef = SAX[st.sax].clef || 'G',
      cl = CLEF[clef],
      low = { F: 14, C: 7 }[clef] || 0,
      at = (f > 0 ? [38, 35, 39, 36, 33, 37, 34] : [34, 37, 33, 36, 32, 35, 31]).slice(0, Math.abs(f)),
      top = cl.b + 8,
      w = 142,
      y = (v) => 20 + (top - v) * 5;
    let g = '';
    for (let v = cl.b; v <= top; v += 2)
      g += `<line x1="4" x2="${w - 4}" y1="${y(v)}" y2="${y(v)}" stroke="var(--staff)" stroke-width=".9"/>`;
    g += `<text x="7" y="${y(cl.b)}" font-family="'Noto Music'" font-size="52" fill="var(--staff)">${cl.g}</text>`;
    if (cl.oct)
      g += `<text x="19" y="${y(cl.b) + 24}" text-anchor="middle" font-size="11" font-weight="800" fill="var(--staff)">8</text>`;
    at.forEach((v, i) => {
      g += `<text x="${50 + i * 14}" y="${y(v - low) + 5}" font-family="'Noto Music'" font-size="21" fill="var(--hi)">${f > 0 ? '♯' : '♭'}</text>`;
    });
    return `<svg class="staff sg" viewBox="0 0 ${w} 84" role="img" aria-label="${T('Armatura')}: ${esc(sig(f))}">${g}</svg>`;
  }
  let cirNow = [];
  const PLAYT = PLAY.replace(/width="\d+" height="\d+"/, 'width="13" height="13"');
  function cirRender() {
    const K = cirKey(),
      same = st.from === SAX[st.sax].k,
      mode = modeName(K.minor),
      name = nm(K.tonic) + ' ' + mode,
      rel = cirKey(K.place, !K.minor),
      /* six sharps are also six flats: the same key with another name */
      twin = Math.abs(K.f) === 6 ? nthFifth((K.f > 0 ? -6 : 6) + (K.minor ? 3 : 0)) : null;
    $('cmode')
      .querySelectorAll('button')
      .forEach((b) => b.setAttribute('aria-pressed', (b.dataset.v === '1') === K.minor));
    $('csnd').innerHTML = st.csnd
      ? '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4zM15.5 9a4 4 0 0 1 0 6M18.2 6.3a8 8 0 0 1 0 11.4"/></svg>'
      : '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4zM16 9.5l5 5M21 9.5l-5 5"/></svg>';
    $('csnd').setAttribute('aria-pressed', st.csnd);
    const wh = $('wheel');
    wh.setAttribute('aria-valuenow', K.place);
    wh.setAttribute('aria-valuetext', name + ', ' + sig(K.f));
    $('ckey').innerHTML =
      `<p class="kfrom">${same ? T('Partitura già per il tuo strumento') : T('Brano in') + ' ' + esc(nm(K.score) + ' ' + mode) + ' · ' + esc(sig(K.scoreF))}</p>
 <div class="big" style="--l:${(1.9 + 0.433 * name.length).toFixed(2)};--w:${(0.64 * mode.length).toFixed(2)}">${esc(name)}</div><p class="ksig">${T('Armatura')}: <b>${esc(sig(K.f))}</b></p><p class="ksig">${T(K.minor ? 'Relativa maggiore' : 'Relativa minore')}: <b>${esc(nm(rel.tonic) + ' ' + modeName(rel.minor))}</b>${twin ? ` · = <b>${esc(nm(twin) + ' ' + mode)}</b>` : ''}</p>${sigStaff(K.f)}`;
    cirNow = cirChords(K);
    $('cdia').innerHTML = cirNow
      .map(
        (c, i) =>
          `<button data-i="${i}" aria-label="${T('Ascolta')} ${esc(nm(c.n) + qsym(c.q))}"><em>${c.rn}</em><b>${csym(nm(c.n), c.q)}</b>${same ? '' : `<small>${esc(nm(c.o) + qsym(c.q))}</small>`}</button>`,
      )
      .join('');
    const two = K.minor ? 'ii – V – i' : 'ii – V – I';
    $('ccad').innerHTML = PLAYT + two;
    $('ccad').setAttribute('aria-label', T('Ascolta') + ' ' + two);
    $('cscl').innerHTML = PLAYT + T('Ascolta');
    $('cnotes').innerHTML = cirScale(K)
      .map(
        (x) =>
          `<div class="tone${x.k === '1' ? ' r' : ''}"><b>${esc(nm(x.t))}</b><span>${x.k.replace('b', '♭')}</span></div>`,
      )
      .join('');
    $('cadd').textContent = T('Aggiungi al brano') + ' ' + two;
    /* the chords of the chart light a lamp on their keys */
    const [dl, ds] = shift();
    W.cued = new Set(
      chart()
        .filter((x) => x.k === 'chord')
        .map((x) => chord(x.tok))
        .filter(Boolean)
        .map((c) => wheelId(trans(c.r, dl, ds), c.q)),
    );
    cirSong();
    if (W.view) {
      wheelPrint();
      W.view.hub(name, K.f ? Math.abs(K.f) + (K.f > 0 ? '♯' : '♭') : '0');
      wheelGo();
    }
  }
  /* the notes of the key; in minor, the natural scale */
  const cirScale = (K) => spell({ ...K.tonic, o: 4 }, K.minor ? SC.eol[1] : SC.ion[1]);

  /* the chart on the circle: which key it is in, and the player that lights its chords as they go by */
  function cirSong() {
    const n = songChords().length,
      k = n ? songKey() : null;
    if (!k) {
      $('csong').innerHTML =
        `<div class="lab">${T('Il tuo brano')}</div><p class="muted">${T('Scrivi gli accordi di un brano nella sezione Accordi: qui vedrai la sua tonalità e come si muove sul cerchio.')}</p>`;
      return;
    }
    const mine = cirKey(wraps(k.at[0] + cirShift(), 12), !!k.at[1]),
      here = k.at.join() === st.cir.join(),
      on = eng && eng.mode === 'prog';
    $('csong').innerHTML =
      `<div class="lab">${T('Il tuo brano')}</div><p class="csk">${T('Sembra in')} <b>${esc(nm(cirShift() ? mine.tonic : k.tonic) + ' ' + modeName(mine.minor))}</b>${cirShift() ? ` <span class="muted">(${T('in partitura')} ${esc(nm(k.tonic) + ' ' + modeName(mine.minor))})</span>` : ''}. ${k.inside === n ? T('Tutti gli accordi sono di questa tonalità.') : `${k.inside} ${T('accordi su')} ${n} ${T('sono di questa tonalità.')}`}</p>
 <div class="cacts"><button class="chip" data-a="play">${on ? STOP : PLAYT}${T(on ? 'Ferma' : 'Ascoltalo sul cerchio')}</button>${here ? '' : `<button class="chip" data-a="go">${T('Porta qui il disco')}</button>`}</div>`;
  }
  $('csong').onclick = (e) => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'go') {
      const k = songKey();
      if (k) cirPick(k.at[0] + cirShift(), k.at[1], { play: true });
    } else if (a === 'play') {
      if (eng && eng.mode === 'prog') stop();
      else start('prog');
    }
  };

  /* ---------- circle of keys: sounds ---------- */
  /* lights a key of the disc for a while: called when a chord sounds */
  function wheelLit(id, sec) {
    W.lit = id;
    clearTimeout(W.off);
    if (sec)
      W.off = setTimeout(() => {
        if (W.lit === id) W.lit = -1;
        wheelGo();
      }, sec * 1000);
    wheelGo();
  }
  /* chords one after the other: [{ notes, id, el }], each lasting `len` seconds */
  function cirPlay(list, len) {
    if (eng && eng.mode === 'prog') stop();
    newBus();
    const own = bus;
    let t = ctx.currentTime + 0.06,
      prev = null;
    list.forEach((c, i) => {
      const last = i === list.length - 1,
        d = last ? len * 1.7 : len;
      prev = playChord(c.notes, t, d * 0.96, { prev });
      uiAt(t, () => {
        if (bus !== own) return;
        wheelLit(c.id, d);
        $('cdia')
          .querySelectorAll('button')
          .forEach((b) => b.classList.toggle('now', Number(b.dataset.i) === c.i));
        W.beat = 1;
        stageBeat(0.8);
      });
      t += d;
    });
    uiAt(t, () => {
      if (bus === own) $('cdia').querySelector('.now')?.classList.remove('now');
    });
  }
  const cirChord = (i) => ({ ...cirNow[i], i });
  /* the key by itself: its first chord, as a plain triad */
  function cirTonic() {
    if (!st.csnd || (eng && eng.mode === 'prog')) return;
    const c = cirChord(0);
    cirPlay([{ ...c, notes: spell(c.n, Q[cirKey().minor ? 'm' : ''][0]).map((x) => x.t) }], 0.75);
  }
  const cirCadence = () => cirPlay([cirChord(1), cirChord(4), cirChord(0)], 0.85);
  function cirScalePlay() {
    if (eng && eng.mode === 'prog') stop();
    newBus();
    const own = bus,
      K = cirKey(),
      ns = cirScale(K).map((x) => x.t),
      up = ns.concat([{ ...ns[0], o: ns[0].o + 1 }]),
      ms = sounding(up),
      t0 = ctx.currentTime + 0.06;
    ms.forEach((m, i) => {
      const last = i === ms.length - 1;
      voice(m, t0 + i * 0.27, last ? 0.9 : 0.27, 0.34);
      uiAt(t0 + i * 0.27, () => {
        if (bus !== own) return;
        [...$('cnotes').children].forEach((x, k) => x.classList.toggle('now', k === i % ns.length));
      });
    });
    uiAt(t0 + ms.length * 0.27 + 0.6, () => {
      if (bus === own) $('cnotes').querySelector('.now')?.classList.remove('now');
    });
  }
  $('cdia').onclick = (e) => {
    const b = e.target.closest('[data-i]');
    if (b) cirPlay([cirChord(Number(b.dataset.i))], 0.95);
  };
  $('ccad').onclick = cirCadence;
  $('cscl').onclick = cirScalePlay;
  $('cmode').onclick = (e) => {
    const b = e.target.closest('button');
    if (b) cirPick(cirKey().place, Number(b.dataset.v), { play: true });
  };
  $('csnd').onclick = () => {
    st.csnd = !st.csnd;
    cirRender();
    save();
    cirTonic();
  };

  /* ---------- circle of keys: into the chart ---------- */
  /* ii | V | I | % in a key of the score, as chart text */
  function twoFiveOne(place, minor) {
    const tonic = { ...cirKey(wraps(place + cirShift(), 12), minor).score, o: 4 },
      D = DIA[minor ? 'min' : 'maj'];
    return [1, 4, 0].map((i) => enSym(addIv(tonic, IV[D[i][1]]), D[i][2])).join(' | ') + ' | % |';
  }
  /* writes the chart, with the old one a tap away */
  function putChart(q, msg) {
    const was = st.q,
      song = curSong;
    st.q = q;
    $('q').value = q;
    render();
    save();
    cirRender();
    toast(msg, {
      l: T('Annulla'),
      f: () => {
        st.q = was;
        curSong = song;
        $('q').value = was;
        render();
        save();
        songsRender();
        cirRender();
      },
    });
  }
  $('cadd').onclick = () => {
    const v = st.q.trim();
    putChart((v ? v + '\n' : '') + twoFiveOne(st.cir[0], !!st.cir[1]), T('Aggiunto al brano'));
  };
  /* every key once, going down a fifth each time: the order musicians practise in */
  $('cex').onclick = () => {
    const minor = !!st.cir[1];
    curSong = null;
    putChart(
      Array.from({ length: 12 }, (_, i) => `[${i + 1}] ${twoFiveOne(st.cir[0] - i, minor)}`).join('\n'),
      T('Esercizio pronto: ii–V–I in tutte le tonalità'),
    );
    songsRender();
    location.hash = 'accordi';
    window.scrollTo(0, 0);
  };
  /* from the Keys section: find the key of the chart, or see the key typed there on the disc */
  $('kfind').onclick = () => {
    const k = songKey();
    if (!k) {
      toast(T('Scrivi prima qualche accordo'));
      return;
    }
    st.key = rootTxt(k.tonic, st.names === 'it') + ' ' + modeName(k.at[1]);
    $('key').value = st.key;
    keyRender();
    save();
  };
  $('kwheel').onclick = () => {
    const k = keyTyped();
    if (k) st.cir = [wraps((pcOf(k.r) + (k.minor ? 3 : 0)) * 7, 12), k.minor ? 1 : 0];
    save();
    location.hash = 'cerchio';
    window.scrollTo(0, 0);
  };

  /* ---------- scale library ---------- */
  const ROOTS = [
    [0, 0],
    [1, -1],
    [1, 0],
    [2, -1],
    [2, 0],
    [3, 0],
    [3, 1],
    [4, 0],
    [5, -1],
    [5, 0],
    [6, -1],
    [6, 0],
  ];
  const GRPS = [...new Set(Object.values(SC).map((x) => x[2]))];
  function libRender() {
    const k = st.lib,
      [L, A] = k.split(',').map(Number),
      R = { L, A, o: 4 };
    $('roots').innerHTML = ROOTS.map(
      (r) => `<button data-r="${r.join()}" aria-pressed="${r.join() === k}">${esc(nm({ L: r[0], A: r[1] }))}</button>`,
    ).join('');
    $('grps').innerHTML = [['all', 'Tutte']]
      .concat(GRPS.map((g) => [g, g]))
      .map(([v, t]) => `<button class="chip${st.grp === v ? ' on' : ''}" data-g="${esc(v)}">${esc(T(t))}</button>`)
      .join('');
    const groups = {};
    for (const id in SC) (groups[SC[id][2]] = groups[SC[id][2]] || []).push(id);
    $('lib').innerHTML = Object.entries(groups)
      .filter(([g]) => st.grp === 'all' || st.grp === g)
      .map(
        ([g, ids]) =>
          `<div class="grp"><h3>${esc(T(g))}</h3>${ids
            .map((id) => {
              const ns = spell(R, SC[id][1]),
                has5 = ns.some((y) => y.k === '5'),
                hi = new Set(
                  ns
                    .filter((x) => ['1', '3', 'b3', '5'].includes(x.k) || (!has5 && ['b5', '#5'].includes(x.k)))
                    .map((x) => pcOf(x.t)),
                );
              return scaleRow(R, id, T(SC[id][0]), hi, false);
            })
            .join('')}</div>`,
      )
      .join('');
  }
  $('roots').onclick = (e) => {
    const b = e.target.closest('button');
    if (b) {
      st.lib = b.dataset.r;
      libRender();
      save();
    }
  };
  $('grps').onclick = (e) => {
    const b = e.target.closest('button');
    if (b) {
      st.grp = b.dataset.g;
      libRender();
      save();
    }
  };

  /* ---------- metronome ---------- */
  const MARKS = [
    ['Grave', 40],
    ['Largo', 50],
    ['Lento', 58],
    ['Adagio', 70],
    ['Andante', 92],
    ['Moderato', 114],
    ['Allegretto', 124],
    ['Allegro', 138],
    ['Vivace', 160],
    ['Presto', 184],
    ['Prestissimo', 208],
  ];
  const TN = (b) =>
    b < 45
      ? 'Grave'
      : b < 56
        ? 'Largo'
        : b < 66
          ? 'Lento'
          : b < 80
            ? 'Adagio'
            : b < 108
              ? 'Andante'
              : b < 120
                ? 'Moderato'
                : b < 130
                  ? 'Allegretto'
                  : b < 156
                    ? 'Allegro'
                    : b < 176
                      ? 'Vivace'
                      : b < 200
                        ? 'Presto'
                        : 'Prestissimo';
  const SIGS = [
    [2, 4],
    [3, 4],
    [4, 4],
    [5, 4],
    [6, 4],
    [7, 4],
    [2, 2],
    [3, 2],
    [3, 8],
    [5, 8],
    [6, 8],
    [7, 8],
    [9, 8],
    [12, 8],
  ];
  /* a time signature as it is printed: one figure over the other */
  const stacked = (n, d) => `<span class="ts" aria-hidden="true">${n}<br>${d}</span>`;
  function defG(n, d) {
    if (d >= 8 && n % 3 === 0 && n > 3) return Array(n / 3).fill(3);
    if (n === 5) return [3, 2];
    if (n === 7) return d >= 8 ? [2, 2, 3] : [4, 3];
    return [n];
  }
  function parseG() {
    const s = (st.sg || '').trim();
    if (!s) return null;
    if (!/^\d+(\s*\+\s*\d+)*$/.test(s)) return 'bad';
    const a = s.split('+').map(Number);
    return a.every((x) => x > 0) && a.reduce((x, y) => x + y, 0) === st.sn ? a : 'bad';
  }
  function exG(n) {
    if (n < 4) return n < 2 ? '1' : '1+' + (n - 1);
    const a = [];
    let r = n;
    while (r > 4) {
      a.push(3);
      r -= 3;
    }
    r === 4 ? a.push(2, 2) : a.push(r);
    return a.join('+');
  }
  function groupsNow() {
    const g = parseG();
    return Array.isArray(g) ? g : defG(st.sn, st.sd);
  }
  function gstarts() {
    const r = new Set();
    let c = 0;
    for (const x of groupsNow()) {
      r.add(c);
      c += x;
    }
    return r;
  }
  function tempoRender() {
    $('mbpm').textContent = st.bpm;
    const G = groupsNow();
    $('mname').textContent = TN(st.bpm) + ' · ' + st.sn + '/' + st.sd + (G.length > 1 ? ' (' + G.join('+') + ')' : '');
    $('mslider').value = st.bpm;
    $('tbpm').innerHTML = `${st.bpm}<small>BPM</small>`;
    $('mdots').innerHTML = G.map(
      (x, gi) =>
        (gi ? '<span class="gap"></span>' : '') +
        Array.from({ length: x }, (_, k) => `<i class="${k ? '' : 'gs'}${!gi && !k ? ' down' : ''}"></i>`).join(''),
    ).join('');
    const custom = !SIGS.some(([n, d]) => n === st.sn && d === st.sd);
    $('msig').innerHTML =
      SIGS.map(([n, d]) => {
        const dg = defG(n, d);
        return `<button data-v="${n}/${d}" aria-label="${n}/${d}${dg.length > 1 ? ', ' + dg.join('+') : ''}" aria-pressed="${n === st.sn && st.sd === d}">${stacked(n, d)}${dg.length > 1 ? `<small>${dg.join('+')}</small>` : ''}</button>`;
      }).join('') +
      (custom
        ? `<button aria-label="${st.sn}/${st.sd}, ${T('pers.')}" aria-pressed="true">${stacked(st.sn, st.sd)}<small>${T('pers.')}</small></button>`
        : '');
    $('mmark').innerHTML = MARKS.map(
      ([n, v]) =>
        `<button class="chip${TN(st.bpm) === n ? ' on' : ''}" data-m="${v}">${n} <span class="v">${v}</span></button>`,
    ).join('');
    if (document.activeElement !== $('sn')) $('sn').value = st.sn;
    $('sd').value = String(st.sd);
    if (document.activeElement !== $('sg')) $('sg').value = st.sg || '';
    const pg = parseG();
    $('sghint').className = 'hint' + (pg === 'bad' ? ' bad' : '');
    $('sghint').innerHTML =
      pg === 'bad'
        ? `${T('Gli accenti devono sommare')} ${st.sn} (${T('es.')} ${exG(st.sn)}).`
        : `<span style="font-family:'Noto Music';font-size:18px;line-height:0">♩</span> = ${st.bpm} · ${T('gli accenti cadono su')} ${G.length > 1 ? G.join(' + ') : T('il primo battito')}`;
    for (const [id, k] of [
      ['mdur', 'dur'],
      ['msub', 'sub'],
      ['msnd', 'snd'],
    ])
      $(id)
        .querySelectorAll('button')
        .forEach((b) => b.setAttribute('aria-pressed', b.dataset.v == String(st[k])));
    $('mvol').value = st.vol;
    fillRange($('mslider'));
    fillRange($('mvol'));
    $('flashsw').setAttribute('aria-checked', !!st.flash);
    metroPrint();
    metroGo();
  }
  /* sliders paint their brass fill up to the knob */
  function fillRange(el) {
    el.style.setProperty('--p', ((el.value - el.min) / (el.max - el.min)) * 100 + '%');
  }
  $('dial').insertAdjacentHTML(
    'afterbegin',
    `<svg class="bezel" viewBox="0 0 200 200" aria-hidden="true">${Array.from({ length: 60 }, (_, i) => {
      const a = (i * 6 * Math.PI) / 180,
        l = i % 5 ? 4 : 9,
        r = 95.5,
        c = Math.cos(a),
        s2 = Math.sin(a);
      return `<line x1="${(100 + r * s2).toFixed(2)}" y1="${(100 - r * c).toFixed(2)}" x2="${(100 + (r - l) * s2).toFixed(2)}" y2="${(100 - (r - l) * c).toFixed(2)}" stroke="currentColor" stroke-width="${i % 5 ? 0.6 : 1.3}" stroke-linecap="round"/>`;
    }).join('')}</svg>`,
  );
  /* the metronome you see: a pyramid whose weight sets the tempo (scene3d.js draws it) or, with light effects, a
     round dial. pos: where the weight is, from 0 at the bottom (260) to 1 at the top (30), evenly by ratio */
  const N = {
    view: null,
    raf: 0,
    last: 0,
    pos: 0,
    angle: 0,
    /* the swing: how wide now, and its phase in beats (whole numbers: upright, on the click) */
    amp: 0,
    ph: 0,
    n: -1,
    at: 0,
    spb: 0.5,
    dot: -1,
    wind: 0.5,
    hold: 0,
    look: [0, 0],
    aim: [0, 0],
    enter: 1,
    beat: 0,
    day: false,
    drag: null,
    moved: false,
    fine: null,
    slow: 0,
    jerky: 0,
    flat: false,
    no3d: false,
  };
  const LOW = Math.log(30),
    SPAN = Math.log(260) - LOW,
    posOf = (bpm) => 1 - (Math.log(bpm) - LOW) / SPAN,
    bpmAt = (pos) => Math.round(Math.exp(LOW + (1 - pos) * SPAN));
  /* the marks of a mechanical metronome, those with a number, and the names beside them */
  const TICKS = [
      30, 33, 36, 40, 42, 44, 46, 48, 50, 52, 54, 56, 58, 60, 63, 66, 69, 72, 76, 80, 84, 88, 92, 96, 100, 104, 108,
      112, 116, 120, 126, 132, 138, 144, 152, 160, 168, 176, 184, 192, 200, 208, 220, 240, 260,
    ],
    NUMBERED = [30, 40, 50, 60, 72, 88, 108, 132, 160, 200, 240],
    /* where each name begins, and which ones to print first when there is no room for all of them */
    EDGES = [30, 45, 56, 66, 80, 108, 120, 130, 156, 176, 200, 260],
    FIRST = [4, 7, 3, 1, 9, 5, 0, 10, 2, 8, 6];
  let nScale = '',
    nRead = '';
  function metroPrint() {
    if (!N.view) return;
    const name = TN(st.bpm),
      G = groupsNow(),
      read = [st.bpm, st.sn, st.sd, G, N.dot].join();
    /* one enamel plate, two pictures: the same shading runs across both. y0: where this one begins */
    const enamel = (c, w, h, y0) => {
      const g = c.createRadialGradient(w / 2, 420 - y0, 120, w / 2, 470 - y0, 760);
      g.addColorStop(0, '#fffaf0');
      g.addColorStop(0.55, '#f7edda');
      g.addColorStop(1, '#dcc9a5');
      c.globalAlpha = 1;
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      c.textBaseline = 'middle';
    };
    if (name !== nScale) {
      nScale = name;
      N.view.scale((c, w, h, at, pivot, wide) => {
        const x = w / 2;
        enamel(c, w, h, 0);
        c.strokeStyle = 'rgba(60,38,20,.35)';
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(x, at(1.03));
        c.lineTo(x, pivot);
        c.stroke();
        for (const b of TICKS) {
          const y = at(posOf(b)),
            big = NUMBERED.includes(b);
          c.strokeStyle = big ? '#2a1a10' : 'rgba(60,38,20,.6)';
          c.lineWidth = big ? 3 : 2;
          c.beginPath();
          c.moveTo(x - 18, y);
          c.lineTo(x - (big ? 44 : 32), y);
          c.moveTo(x + 18, y);
          c.lineTo(x + (big ? 44 : 32), y);
          c.stroke();
          if (!big) continue;
          c.textAlign = 'right';
          c.fillStyle = '#24160d';
          c.font = `700 29px ${WFONT}`;
          c.fillText(b, x - 53, y + 1);
        }
        c.textAlign = 'left';
        const used = [];
        for (const k of [EDGES.findIndex((b) => TN(b) === name), ...FIRST]) {
          const on = !used.length,
            y = at((posOf(EDGES[k]) + posOf(EDGES[k + 1])) / 2);
          if (used.some((u) => Math.abs(u - y) < 28)) continue;
          used.push(y);
          c.fillStyle = on ? '#8c1d2c' : '#5e4836';
          /* the current one is larger, as far as the plate allows */
          const size = on ? 32 : 27,
            room = wide(y - 10) - 54 - 12;
          c.font = `italic 500 ${size}px ${WFONT}`;
          c.font = `italic 500 ${Math.min(size, (size * room) / c.measureText(TN(EDGES[k])).width)}px ${WFONT}`;
          c.fillText(TN(EDGES[k]), x + 54, y + 1);
        }
      });
    }
    if (read !== nRead) {
      nRead = read;
      N.view.readout((c, w, h) => {
        enamel(c, w, h, 736);
        c.textAlign = 'center';
        c.fillStyle = '#1f130c';
        c.font = `700 138px ${WFONT}`;
        c.fillText(st.bpm, w / 2, 80);
        c.fillStyle = '#5e4836';
        c.font = `italic 500 35px ${WFONT}`;
        c.fillText(name + '  ' + st.sn + '/' + st.sd, w / 2, 165);
        /* the beats of the bar: a wider space before each group, the one playing in red */
        const room = Math.min(38, 470 / (st.sn + (G.length - 1) * 0.6)),
          r = Math.min(10, room * 0.27);
        let x = w / 2 - ((st.sn - 1 + (G.length - 1) * 0.6) * room) / 2,
          n = 0;
        G.forEach((len, gi) => {
          for (let k = 0; k < len; k++, n++, x += room) {
            const on = n === N.dot;
            c.fillStyle = on ? '#b3202f' : k ? 'rgba(60,38,20,.34)' : 'rgba(60,38,20,.72)';
            c.beginPath();
            c.arc(x, 209, on ? r * 1.35 : k ? r * 0.8 : r, 0, 7);
            c.fill();
          }
          if (gi < G.length - 1) x += room * 0.6;
        });
      });
    }
  }
  function metroFrame(t) {
    N.raf = 0;
    if (!N.view || curView() !== 'metronomo' || document.hidden) return;
    const gap = t - N.last,
      dt = Math.min(0.12, Math.max(0.001, gap / 1000)),
      g = glide(dt),
      held = !!N.drag?.moved,
      swings = !!eng && !calm();
    N.last = t;
    N.amp = g.to(N.amp, swings && !held ? 1 : 0, swings && !held ? 5 : held ? 12 : 2);
    /* with the clicks the phase comes from the sound itself, so it can never drift; stopped, it dies away */
    if (eng && N.n >= 0) N.ph = N.n + (heard() - N.at) / N.spb;
    else N.ph += dt / N.spb;
    N.angle = calm() ? 0 : (0.26 + 0.16 * N.pos) * N.amp * Math.sin(Math.PI * N.ph);
    if (swings) N.wind -= dt * 0.6;
    N.pos = held ? N.drag.pos : g.to(N.pos, posOf(st.bpm), 13);
    N.hold = g.to(N.hold, N.drag ? 1 : 0, 18);
    N.enter = g.to(N.enter, 1, 3.2);
    N.beat = g.to(N.beat, 0, 7);
    N.look[0] = g.to(N.look[0], N.aim[0], 6);
    N.look[1] = g.to(N.look[1], N.aim[1], 6);
    N.day = isDay();
    const busy = g.busy || swings || !!N.drag;
    if (!pace(N, gap, busy)) {
      N.flat = true;
      metroOpen();
      return;
    }
    N.view.render(N);
    /* the invisible handle that a finger can grab sits on the weight */
    const at = N.view.spot(N.pos);
    if (at) $('mgrab').style.transform = `translate(${at[0].toFixed(1)}px, ${at[1].toFixed(1)}px)`;
    if (busy) N.raf = requestAnimationFrame(metroFrame);
  }
  function metroGo() {
    if (N.raf || !N.view) return;
    N.last = performance.now();
    N.raf = requestAnimationFrame(metroFrame);
  }
  /* made the first time the section opens, and again if the effects setting changes */
  async function metroOpen(again) {
    const want = !flatOnly() && !N.flat && !N.no3d;
    if (N.view && (again || !want)) {
      N.view.free();
      N.view.canvas.remove();
      N.view = null;
    }
    if (want && !N.view) {
      N.view = solid($('mview'), 'metronome', () => {
        N.view.canvas.remove();
        N.view = null;
        if (curView() === 'metronomo' && !document.hidden) metroOpen(true);
      });
      N.no3d = !N.view;
      $('dial').classList.toggle('solid', !!N.view);
      if (!N.view) return;
      N.pos = posOf(st.bpm);
      N.enter = again || calm() ? 1 : 0;
      await lettering();
      nScale = nRead = '';
    }
    $('dial').classList.toggle('solid', !!N.view);
    metroPrint();
    metroGo();
  }
  /* one beat, at the moment it is heard */
  let side = 1;
  function metroBeat(pos, accent, t, spb, alone) {
    N.n++;
    N.at = t;
    N.spb = spb;
    N.dot = pos;
    N.beat = pos === 0 ? 1 : accent ? 0.7 : 0.4;
    if (N.view) {
      if (curView() !== 'metronomo') return;
      metroPrint();
      metroGo();
    } else if (alone) {
      const d = $('dial');
      d.classList.remove('pulse');
      void d.offsetWidth;
      d.classList.add('pulse');
      if (calm()) return;
      const to = `rotate(${24 * side}deg)`;
      side = -side;
      /* out and back, crossing the middle on the click like a real one */
      d.querySelector('.pend i').animate(
        [
          { transform: 'rotate(0deg)', easing: 'cubic-bezier(0.39, 0.575, 0.565, 1)' },
          { transform: to, easing: 'cubic-bezier(0.47, 0, 0.745, 0.715)' },
          { transform: 'rotate(0deg)' },
        ],
        { duration: spb * 1000, fill: 'forwards' },
      );
    }
  }
  function metroStop() {
    const d = $('dial');
    d.classList.remove('run');
    d.querySelector('.pend i')?.animate([{ transform: 'rotate(0deg)' }], {
      duration: 400,
      easing: 'ease-out',
      fill: 'forwards',
    });
    side = 1;
    N.dot = N.n = -1;
    metroPrint();
    metroGo();
  }
  {
    const grab = $('mgrab'),
      end = (e) => {
        const d = N.drag;
        if (!d || e.pointerId !== d.id) return;
        N.drag = null;
        N.moved = d.moved;
        grab.classList.remove('on');
        metroGo();
      };
    grab.addEventListener('pointerdown', (e) => {
      if (!N.view || (e.pointerType === 'mouse' && e.button)) return;
      grab.setPointerCapture(e.pointerId);
      N.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, off: 0, pos: N.pos, moved: false };
      N.moved = false;
      metroGo();
    });
    grab.addEventListener('pointermove', (e) => {
      const d = N.drag;
      if (!d || e.pointerId !== d.id || !N.view) return;
      const at = N.view.hit(e.clientX, e.clientY, 0).pos;
      if (!d.moved) {
        if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 5) return;
        d.moved = true;
        d.off = at - N.pos;
        grab.classList.add('on');
      }
      d.pos = Math.max(0, Math.min(1, at - d.off));
      const was = TN(st.bpm),
        b = bpmAt(d.pos);
      if (b !== st.bpm) setBpm(b);
      if (TN(b) !== was) navigator.vibrate?.(6);
      metroGo();
    });
    grab.addEventListener('pointerup', end);
    grab.addEventListener('pointercancel', end);
    /* a tap anywhere on it starts and stops it, like the button */
    $('dial').addEventListener('click', () => {
      if (!N.moved) $('mplay').click();
      N.moved = false;
    });
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const d = $('dial');
      d.addEventListener(
        'pointermove',
        (e) => {
          if (calm() || !N.view) return;
          const b = d.getBoundingClientRect();
          N.aim = [((e.clientX - b.left) / b.width) * 2 - 1, ((e.clientY - b.top) / b.height) * 2 - 1];
          metroGo();
        },
        { passive: true },
      );
      d.addEventListener('pointerleave', () => {
        N.aim = [0, 0];
        metroGo();
      });
    }
    window.addEventListener('resize', metroGo);
    matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', metroGo);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && curView() === 'metronomo') metroOpen();
    });
  }
  const setBpm = (v) => {
    st.bpm = Math.max(30, Math.min(260, Math.round(v)));
    tempoRender();
    save();
  };
  $('mslider').oninput = (e) => setBpm(e.target.value);
  document.querySelectorAll('[data-d]').forEach((b) => (b.onclick = () => setBpm(st.bpm + Number(b.dataset.d))));
  $('tminus').onclick = () => setBpm(st.bpm - 4);
  $('tplus').onclick = () => setBpm(st.bpm + 4);
  $('msig').onclick = (e) => {
    const b = e.target.closest('button[data-v]');
    if (b) {
      const [n, d] = b.dataset.v.split('/').map(Number);
      st.sn = n;
      st.sd = d;
      st.sg = '';
      tempoRender();
      save();
    }
  };
  $('mmark').onclick = (e) => {
    const b = e.target.closest('[data-m]');
    if (b) setBpm(Number(b.dataset.m));
  };
  $('sn').oninput = (e) => {
    const v = parseInt(e.target.value, 10);
    if (v >= 1 && v <= 32) {
      st.sn = v;
      if (parseG() === 'bad' && !/\+$/.test(st.sg)) st.sg = '';
      tempoRender();
      save();
    }
  };
  $('sn').onblur = () => {
    $('sn').value = st.sn;
  };
  $('sd').onchange = (e) => {
    st.sd = Number(e.target.value);
    tempoRender();
    save();
  };
  $('sg').oninput = (e) => {
    st.sg = e.target.value;
    tempoRender();
    save();
  };
  $('mdur').onclick = (e) => {
    const b = e.target.closest('button');
    if (b) {
      st.dur = b.dataset.v;
      tempoRender();
      save();
    }
  };
  $('msub').onclick = (e) => {
    const b = e.target.closest('button');
    if (b) {
      st.sub = Number(b.dataset.v);
      tempoRender();
      save();
    }
  };
  $('msnd').onclick = (e) => {
    const b = e.target.closest('button');
    if (b) {
      st.snd = b.dataset.v;
      tempoRender();
      save();
      ac();
      click(ctx.currentTime + 0.03, 2);
    }
  };
  $('mvol').oninput = (e) => {
    fillRange(e.target);
    setVol(Number(e.target.value));
    save();
  };
  $('flashsw').onclick = () => {
    st.flash = !st.flash;
    tempoRender();
    save();
  };
  let taps = [];
  $('mtap').onclick = () => {
    const t = performance.now();
    if (taps.length && t - taps[taps.length - 1] > 2000) taps = [];
    taps.push(t);
    taps = taps.slice(-5);
    if (taps.length > 1) {
      const d = (taps[taps.length - 1] - taps[0]) / (taps.length - 1);
      setBpm(60000 / d);
    }
  };
  $('mplay').onclick = () => {
    eng && eng.mode === 'metro' ? stop() : start('metro');
  };
  $('tplay').onclick = () => {
    eng && eng.mode === 'prog' ? stop() : start('prog');
  };
  $('tloop').onclick = () => {
    st.loop = !st.loop;
    $('tloop').setAttribute('aria-pressed', st.loop);
    save();
  };
  $('tchips').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.x) {
      clearPart();
      return;
    }
    if (picking && b.dataset.t) {
      pickAt(Number(b.dataset.t), b.classList.contains('sect'));
      return;
    }
    if (b.dataset.c) document.getElementById(b.dataset.c)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    else if (b.dataset.t) {
      /* a section label leads to the first card of its section */
      const P = chart(),
        x = P.slice(Number(b.dataset.t)).find((y) => y.k === 'chord');
      if (x) document.getElementById('c' + x.ci)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  /* on the sheet: while it plays, or on the music stand, a touch plays from there; otherwise it opens the chord */
  $('lead').onclick = (e) => {
    const b = e.target.closest('[data-t]');
    if (!b) return;
    const t = Number(b.dataset.t);
    if (picking) {
      pickAt(t, !!b.dataset.sec);
      return;
    }
    if (!$('stand').hidden || (eng && eng.mode === 'prog')) {
      start('prog', t);
      return;
    }
    const P = chart(),
      x = b.dataset.sec
        ? P.slice(t).find((y) => y.k === 'chord')
        : P.slice(0, t + 1)
            .reverse()
            .find((y) => y.k === 'chord');
    if (x) document.getElementById('c' + x.ci)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  /* the music stand: only the sheet, as large as it can be, and the player; the screen stays on */
  let standHome = [];
  function standOpen() {
    standHome = [$('transport'), $('lead')].map((e) => [e, e.parentNode, e.nextSibling]);
    $('stand').append($('lead'), $('transport'));
    $('stand').hidden = false;
    wrapEl.inert = true;
    document.body.classList.add('standing');
    pageFit();
    wake(true);
    $('lclose').focus();
    document.documentElement.requestFullscreen?.({ navigationUI: 'hide' })?.catch(() => {});
  }
  function standClose() {
    if ($('stand').hidden) return;
    $('stand').hidden = true;
    standHome.reverse().forEach(([e, p, next]) => p.insertBefore(e, next));
    wrapEl.inert = false;
    document.body.classList.remove('standing');
    pageFit();
    if (!eng) wake(false);
    $('lopen').focus();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  }
  $('lopen').onclick = standOpen;
  $('lclose').onclick = standClose;
  /* the system Back button leaves the full screen: the stand closes with it */
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement) standClose();
  });
  let pageW = 0;
  new ResizeObserver(([e]) => {
    if (Math.abs(e.contentRect.width - pageW) < 1) return;
    pageW = e.contentRect.width;
    requestAnimationFrame(pageFit);
  }).observe($('lbars'));
  window.addEventListener('resize', () => $('stand').hidden || pageFit());
  /* wide screen: the songs under the editor, in the side column. Phone: after the chords, one touch away */
  const wide = matchMedia('(min-width: 1000px)');
  const placeSongs = () =>
    document.querySelector(wide.matches ? '#v-accordi .side' : '#v-accordi .cols').append($('library'));
  wide.addEventListener?.('change', placeSongs);
  placeSongs();
  const toSongs = () => $('library').scrollIntoView({ behavior: 'smooth', block: 'start' });
  $('golib').onclick = toSongs;
  $('gosave').onclick = () => {
    if ($('saveform').hidden) $('savebtn').click();
    if (!$('saveform').hidden) toSongs();
  };
  $('out').onclick = (e) => {
    const b = e.target.closest('[data-p]');
    if (b) {
      const c = cards[Number(b.dataset.p)];
      if (!c) return;
      if (eng && eng.mode === 'prog') stop();
      newBus();
      playChord(c.notes, ctx.currentTime + 0.05, 1.6, { arp: true, shape: c.shape });
    }
  };

  /* ---------- settings, tabs ---------- */
  /* the pitch a score or an instrument is written in */
  const inKey = (k) =>
    (st.names === 'it' ? { C: 'Do', Eb: 'Mi♭', Bb: 'Si♭', F: 'Fa' } : { C: 'C', Eb: 'E♭', Bb: 'B♭', F: 'F' })[k];
  function sync() {
    for (const [id, k] of [
      ['from', 'from'],
      ['names', 'names'],
      ['theme', 'theme'],
      ['velvet', 'velvet'],
      ['fx', 'fx'],
      ['tone', 'tone'],
    ])
      $(id)
        .querySelectorAll('button')
        .forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === st[k]));
    $('sax').value = st.sax;
    $('clicksw').setAttribute('aria-checked', st.click);
    $('tloop').setAttribute('aria-pressed', st.loop);
    if (st.theme === 'light' || st.theme === 'dark') document.documentElement.dataset.theme = st.theme;
    else delete document.documentElement.dataset.theme;
    if (st.velvet === 'red') delete document.documentElement.dataset.velvet;
    else document.documentElement.dataset.velvet = st.velvet;
    /* the browser bar: two metas, one for each theme of the device; a forced theme overrides both */
    document.querySelectorAll('meta[name=theme-color]').forEach((m) => {
      const dark = st.theme === 'auto' ? m.media.includes('dark') : st.theme === 'dark';
      m.content = BAR[st.velvet][dark ? 1 : 0];
    });
    $('lang')
      .querySelectorAll('button')
      .forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === LANG));
    document.documentElement.classList.toggle('lite', st.fx === 'lite' || (st.fx === 'auto' && LOWEND));
    /* the arrow is drawn: the bundled font has no → and the system one looks out of place */
    $('instlab').innerHTML =
      esc(inKey(st.from)) +
      '<svg class="arr" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="→"><path d="M4 12h15M13 6l6 6-6 6"/></svg>' +
      esc(T(SAX[st.sax].s));
    $('qlab').textContent = T('Partitura in') + ' ' + inKey(st.from);
    tunerUi();
    kbRender();
    render();
    keyRender();
    if (curView() === 'cerchio') wheelOpen();
    if (curView() === 'metronomo') metroOpen();
    libRender();
    tempoRender();
    songsRender();
    save();
  }
  $('from').onclick = (e) => {
    const b = e.target.closest('button');
    if (b) {
      st.from = b.dataset.v;
      sync();
    }
  };
  $('names').onclick = (e) => {
    const b = e.target.closest('button');
    if (b) {
      st.names = b.dataset.v;
      sync();
    }
  };
  $('lang').onclick = (e) => {
    const b = e.target.closest('button');
    if (b && b.dataset.v !== LANG) {
      st.lang = b.dataset.v;
      save();
      location.reload();
    }
  };
  $('fx').onclick = (e) => {
    const b = e.target.closest('button');
    if (b) {
      st.fx = b.dataset.v;
      /* a new choice starts afresh: whoever asks for full effects gets the solid disc back */
      [W, N].forEach((o) => Object.assign(o, { fine: null, slow: 0, jerky: 0, flat: false }));
      sync();
    }
  };
  $('tone').onclick = (e) => {
    const b = e.target.closest('button');
    if (b) {
      st.tone = b.dataset.v;
      sync();
      preview();
    }
  };
  /* a short taste of the chosen sound: the first chord, or C major */
  function preview() {
    newBus();
    const n = cards[0]?.notes || [0, 2, 4].map((L) => ({ L, A: 0, o: 4 }));
    playChord(n, ctx.currentTime + 0.05, 1.2, { shape: cards[0]?.shape });
  }
  $('theme').onclick = (e) => {
    const b = e.target.closest('button');
    if (b) {
      st.theme = b.dataset.v;
      sync();
    }
  };
  $('velvet').onclick = (e) => {
    const b = e.target.closest('button');
    if (b) {
      st.velvet = b.dataset.v;
      sync();
    }
  };
  $('sax').onchange = (e) => {
    st.sax = e.target.value;
    sync();
    if (st.tone === 'inst') preview();
  };
  $('clicksw').onclick = () => {
    st.click = !st.click;
    sync();
  };
  const sheet = $('scrim'),
    wrapEl = document.querySelector('.wrap');
  function openSheet() {
    sheet.hidden = false;
    wrapEl.inert = true;
    $('close').focus();
  }
  function closeSheet() {
    if (sheet.hidden) return;
    sheet.hidden = true;
    wrapEl.inert = false;
    $('instbtn').focus();
  }
  $('instbtn').onclick = openSheet;
  $('close').onclick = closeSheet;
  sheet.onclick = (e) => {
    if (e.target === sheet) closeSheet();
  };
  /* a mouse wheel scrolls the sideways rows (chips, keypad, mini-player); at either end the page scrolls on */
  document.addEventListener(
    'wheel',
    (e) => {
      const r = e.target.closest('.hscroll, .cd.shapes .boxes');
      if (!r || e.ctrlKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY) || r.scrollWidth <= r.clientWidth + 1) return;
      const max = r.scrollWidth - r.clientWidth,
        d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      if ((d > 0 && r.scrollLeft >= max - 1) || (d < 0 && r.scrollLeft <= 0)) return;
      e.preventDefault();
      r.scrollLeft += d;
    },
    { passive: false },
  );
  /* Esc closes settings; Space plays/stops the progression or the metronome */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !sheet.hidden) {
      closeSheet();
      return;
    }
    if (e.key === 'Escape' && !$('stand').hidden) {
      standClose();
      return;
    }
    /* the settings sheet is modal: Tab and Shift+Tab cycle inside it */
    if (e.key === 'Tab' && !sheet.hidden) {
      const f = [...sheet.querySelectorAll('button, select, input, a[href], [tabindex]:not([tabindex="-1"])')].filter(
        (x) => !x.disabled && x.offsetParent,
      );
      if (!f.length) return;
      const first = f[0],
        last = f[f.length - 1],
        inside = sheet.contains(document.activeElement);
      if (e.shiftKey && (document.activeElement === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
      return;
    }
    if (e.key === 'Escape' && more.open) {
      more.open = false;
      more.querySelector('summary').focus();
      return;
    }
    if (
      e.code !== 'Space' ||
      e.repeat ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      !sheet.hidden ||
      e.target.closest('input,select,textarea,button,summary,a,[contenteditable]')
    )
      return;
    const v = curView();
    const b = { accordi: $('tplay'), metronomo: $('mplay'), cerchio: $('csong').querySelector('[data-a="play"]') }[v];
    if (b) {
      e.preventDefault();
      b.click();
    }
  });
  /* ---------- tuner: microphone → YIN pitch → note written for the instrument ---------- */
  /* YIN: the lag where the signal best matches itself; returns Hz, or 0 when there is no clear note */
  let yinBuf = null;
  function pitchOf(buf, sr) {
    const n = buf.length,
      W = n >> 1;
    let e = 0;
    for (let i = 0; i < n; i++) e += buf[i] * buf[i];
    if (Math.sqrt(e / n) < 0.01) return 0;
    const lo = Math.floor(sr / 2600),
      hi = Math.min(W - 2, Math.floor(sr / 38));
    /* one work buffer, reused: no new allocation on every reading */
    if (!yinBuf || yinBuf.length < hi + 2) yinBuf = new Float32Array(hi + 2);
    const d = yinBuf;
    for (let tau = 1; tau <= hi + 1; tau++) {
      let s = 0;
      for (let i = 0; i < W; i++) {
        const x = buf[i] - buf[i + tau];
        s += x * x;
      }
      d[tau] = s;
    }
    let run = 0,
      tau = -1;
    for (let t = 1; t <= hi + 1; t++) {
      run += d[t];
      d[t] = run ? (d[t] * t) / run : 1;
    }
    for (let t = lo; t <= hi; t++)
      if (d[t] < 0.12) {
        while (t + 1 <= hi && d[t + 1] < d[t]) t++;
        tau = t;
        break;
      }
    if (tau < 0) return 0;
    /* measure several periods at once: the sub-sample error shrinks by that many times */
    const k = Math.max(1, Math.min(8, Math.floor(hi / tau)));
    let t = k * tau;
    for (let j = k * tau - k; j <= k * tau + k; j++) if (j > 0 && j <= hi && d[j] < d[t]) t = j;
    if (t >= hi) t = hi - 1;
    const a = d[t - 1],
      b = d[t],
      c = d[t + 1],
      den = a - 2 * b + c;
    return (sr * k) / (t + (den ? (a - c) / (2 * den) : 0));
  }
  const tn = { on: false };
  const TUNER_MS = 100;
  /* a point on the dial: c cents (±50) at radius r around the needle's pivot */
  const tpt = (c, r) => {
    const a = ((c * 1.1 - 90) * Math.PI) / 180;
    return `${(150 + r * Math.cos(a)).toFixed(1)} ${(158 + r * Math.sin(a)).toFixed(1)}`;
  };
  const tarc = (c0, c1, r) => `M${tpt(c0, r)}A${r} ${r} 0 0 1 ${tpt(c1, r)}`;
  const REST = -61;
  $('tscale').innerHTML =
    `<path class="arc" d="${tarc(-50, 50, 142)}"/><path class="glow" d="${tarc(-5, 5, 136)}"/><path class="zone" d="${tarc(-5, 5, 136)}"/>` +
    Array.from({ length: 21 }, (_, i) => {
      const c = (i - 10) * 5,
        big = i % 5 === 0;
      return `<path class="${c === 0 ? 'z' : big ? 'b' : 't'}" d="M${tpt(c, 142)}L${tpt(c, big ? 125 : 133)}"/>${
        big && c ? `<text x="${tpt(c, 108).replace(' ', '" y="')}">${c > 0 ? '+' : '−'}${Math.abs(c)}</text>` : ''
      }`;
    }).join('') +
    `<text class="fs" x="${tpt(-38, 88).replace(' ', '" y="')}">♭</text><text class="fs" x="${tpt(38, 88).replace(' ', '" y="')}">♯</text>` +
    `<circle class="pin" cx="${tpt(REST / 1.1 - 2.2, 120).replace(' ', '" cy="')}" r="2.6"/>` +
    `<g class="needle" id="tneedle" style="transform:rotate(${REST}deg)"><path d="M148.9 158 149.6 26h.8l.7 132z"/></g>`;
  /* the black keys as players read them: C♯ E♭ F♯ A♭ B♭ on B♭, E♭ and F instruments, sharps on C instruments */
  const USUAL = [0, 1, 0, -1, 0, 0, 1, 0, -1, 0, -1, 0];
  const tunerName = (pc) => simple(pc, SAX[st.sax].k === 'C' ? 1 : USUAL[pc] || 1);
  /* screen readers hear the note only when it changes, not the 20 readings a second */
  function tunerSay(s) {
    if (s === tn.said) return;
    tn.said = s;
    $('tsay').textContent = s;
  }
  function tunerShow(f) {
    const dial = $('tdial');
    if (!f) {
      tunerSay('');
      dial.classList.remove('ok', 'live');
      /* with no sound the needle falls back on its pin, like that of a real meter, and the dial invites a note */
      $('tnote').textContent = T('Suona una nota');
      $('tcents').textContent = tn.on ? T('Ti sto ascoltando…') : T("Avvia l'accordatore e suona una nota lunga.");
      $('tneedle').style.transform = `rotate(${REST}deg)`;
      return;
    }
    const mc = 69 + 12 * Math.log2(f / st.ref),
      m = Math.round(mc),
      cents = Math.round((mc - m) * 100),
      w = m - SAX[st.sax].snd,
      n = tunerName(((w % 12) + 12) % 12),
      concert = tunerName(((m % 12) + 12) % 12),
      same = SAX[st.sax].snd % 12 === 0;
    $('tnote').innerHTML = `${esc(nm(n))}<sub>${Math.floor(w / 12) - 1}</sub>`;
    tunerSay(nm(n) + (Math.floor(w / 12) - 1));
    $('tcents').textContent =
      (Math.abs(cents) < 5
        ? T('intonato')
        : (cents > 0 ? '+' : '') + cents + ' cent · ' + T(cents > 0 ? 'crescente' : 'calante')) +
      (same ? '' : ' · ' + T('suona') + ' ' + nm(concert)) +
      ' · ' +
      f.toFixed(1) +
      ' Hz';
    $('tneedle').style.transform = `rotate(${Math.max(-50, Math.min(50, cents)) * 1.1}deg)`;
    dial.classList.add('live');
    dial.classList.toggle('ok', Math.abs(cents) < 5);
  }
  function tunerLoop() {
    if (!tn.on) return;
    tn.an.getFloatTimeDomainData(tn.buf);
    const f = pitchOf(tn.buf, ctx.sampleRate);
    /* 10 readings a second: the median of the last 3 keeps the needle steady and quick,
       and about half a second without a note puts it back to rest */
    if (f) {
      tn.hist.push(f);
      if (tn.hist.length > 3) tn.hist.shift();
      tn.miss = 0;
      tunerShow([...tn.hist].sort((a, b) => a - b)[tn.hist.length >> 1]);
    } else if (++tn.miss > 4) {
      tn.hist = [];
      tunerShow(0);
    }
    tn.timer = setTimeout(tunerLoop, TUNER_MS);
  }
  async function tunerStart() {
    /* a second tap while the browser is still asking for the microphone does nothing */
    if (tn.on || tn.asking) return;
    const msg = $('tmsg');
    msg.textContent = '';
    if (!navigator.mediaDevices?.getUserMedia) {
      msg.textContent = T(
        "L'accordatore ha bisogno del microfono, che il browser concede solo alle pagine sicure: apri Tonica dal suo indirizzo https o installata.",
      );
      return;
    }
    setSession('play-and-record');
    tn.asking = true;
    tn.cancel = false;
    try {
      tn.stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
    } catch (e) {
      tn.asking = false;
      setSession('playback');
      msg.textContent = T(
        e.name === 'NotFoundError'
          ? 'Nessun microfono trovato.'
          : 'Permesso negato: consenti il microfono nelle impostazioni del sito, poi riprova.',
      );
      return;
    }
    tn.asking = false;
    /* the permission came after leaving the tuner: the microphone must not stay on in the background */
    if (tn.cancel || curView() !== 'accordatore') {
      tn.stream.getTracks().forEach((t) => t.stop());
      tn.stream = null;
      setSession('playback');
      return;
    }
    ac();
    tn.src = ctx.createMediaStreamSource(tn.stream);
    tn.an = ctx.createAnalyser();
    tn.an.fftSize = 4096;
    tn.buf = new Float32Array(tn.an.fftSize);
    tn.src.connect(tn.an);
    tn.on = true;
    tn.hist = [];
    tn.miss = 0;
    tunerUi();
    tunerShow(0);
    tunerLoop();
  }
  function tunerStop() {
    if (tn.asking) tn.cancel = true;
    if (!tn.on) return;
    tn.on = false;
    clearTimeout(tn.timer);
    tn.src.disconnect();
    tn.stream.getTracks().forEach((t) => t.stop());
    setSession('playback');
    tunerUi();
    tunerShow(0);
  }
  function tunerUi() {
    $('tmic').textContent = T(tn.on ? "Ferma l'accordatore" : "Avvia l'accordatore");
    $('refv').innerHTML = `${st.ref}<small>Hz</small>`;
    const p = refPc();
    $('trefn').innerHTML = REFS.map(
      (pc) => `<button data-v="${pc}" aria-pressed="${pc === p}">${esc(nm(simple(pc, -1)))}</button>`,
    ).join('');
  }
  /* the reference note, written for the instrument: saxophones tune on their G, the others on A;
     each instrument remembers its own choice */
  const REFS = [10, 0, 2, 3, 5, 7, 9];
  function refPc() {
    const v = st.refn[st.sax];
    return REFS.includes(v) ? v : ['alto', 'bari', 'tenor', 'sop'].includes(st.sax) ? 7 : 9;
  }
  /* as it sounds: the written note above middle C, moved by octaves into the instrument's range, at the chosen A */
  function refMidi() {
    let m = 60 + refPc() + SAX[st.sax].snd;
    const [lo, hi] = soundRange();
    while (m > hi - 4) m -= 12;
    while (m < lo) m += 12;
    return m + 12 * Math.log2(st.ref / 440);
  }
  function playRef() {
    newBus();
    voice(refMidi(), ctx.currentTime + 0.05, 2, 0.35);
  }
  $('trefn').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    st.refn = { ...st.refn, [st.sax]: Number(b.dataset.v) };
    tunerUi();
    save();
    playRef();
  };
  $('tmic').onclick = () => (tn.on ? tunerStop() : tunerStart());
  const setRef = (v) => {
    st.ref = Math.max(415, Math.min(466, v));
    tunerUi();
    save();
  };
  $('refm').onclick = () => setRef(st.ref - 1);
  $('refp').onclick = () => setRef(st.ref + 1);
  $('tref').onclick = playRef;
  tunerShow(0);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) tunerStop();
  });
  tunerUi();
  /* phones with few cores or little memory get the light effects automatically. Apple devices are left out of the
     count: every iPhone reports 4 cores, however fast it is */
  const APPLE = /^(iPhone|iPad|Mac)/.test(navigator.platform || ''),
    LOWEND = !APPLE && ((navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 3),
    FEEBLE = !APPLE && ((navigator.hardwareConcurrency || 8) <= 2 || (navigator.deviceMemory || 8) <= 1);
  const VIEWS = ['accordi', 'tonalita', 'cerchio', 'scale', 'metronomo', 'accordatore'];
  function curView() {
    const h = location.hash.slice(1);
    return VIEWS.includes(h) ? h : 'accordi';
  }
  function route() {
    const v = curView();
    if (v !== 'accordi') standClose();
    VIEWS.forEach((x) => ($('v-' + x).hidden = x !== v));
    document.body.classList.remove('bars-off');
    if (v !== 'accordatore') tunerStop();
    else if (eng) stop(); /* the microphone would hear the app's own playback */
    if (v === 'cerchio') wheelOpen();
    if (v === 'metronomo') metroOpen();
    $('tabs')
      .querySelectorAll('button')
      .forEach((b) => (b.dataset.v === v ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')));
    fitQ();
  }
  window.addEventListener('resize', fitQ);
  /* phones: the tab bar slides away while you scroll down and comes back as soon as you scroll up */
  let lastY = window.scrollY;
  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY,
        d = y - lastY;
      if (Math.abs(d) < 6) return;
      document.body.classList.toggle('bars-off', d > 0 && y > 120);
      lastY = y;
    },
    { passive: true },
  );
  $('tabs').addEventListener('focusin', () => document.body.classList.remove('bars-off'));
  $('tabs').onclick = (e) => {
    const b = e.target.closest('button');
    if (b) {
      if (location.hash.slice(1) !== b.dataset.v) location.hash = b.dataset.v;
      else route();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  window.addEventListener('hashchange', route);
  $('q').value = st.q;
  $('key').value = st.key;
  $('q').oninput = (e) => {
    st.q = e.target.value;
    render();
    save();
  };
  /* clearing can be undone: one wrong tap must not lose a long chart */
  $('clr').onclick = () => {
    const was = st.q,
      wasSong = curSong;
    st.q = '';
    curSong = null;
    $('q').value = '';
    render();
    save();
    songsRender();
    $('q').focus();
    if (was.trim())
      toast(T('Accordi cancellati'), {
        l: T('Annulla'),
        f: () => {
          st.q = was;
          curSong = wasSong;
          $('q').value = was;
          render();
          save();
          songsRender();
          fitQ();
        },
      });
  };
  $('key').oninput = (e) => {
    st.key = e.target.value;
    keyRender();
    save();
  };
  $('ver').textContent = T('Versione') + ' ' + APP_VERSION;
  translatePage(document.body);
  /* a shared link: ?q=…&from=… opens those chords */
  {
    const u = new URLSearchParams(location.search);
    if (u.has('q')) {
      st.q = u.get('q').slice(0, 2000);
      if (INS[u.get('from')]) st.from = u.get('from');
      $('q').value = st.q;
      history.replaceState(null, '', location.pathname + '#accordi');
      setTimeout(
        () =>
          toast(T('Accordi aperti dal link'), {
            l: T('Salva'),
            f: () => {
              $('saveform').hidden = false;
              $('savename').focus();
            },
          }),
        400,
      );
    }
  }
  /* =================================================================================================
     MOTION AND DEPTH — all of it skipped with reduced motion; the costly parts skipped in light mode
     ================================================================================================= */
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const light = () => document.documentElement.classList.contains('lite');

  /* the brass note of the icon in real depth: the same outline stacked in layers, each a little further back and
     darker; the one in front has a lit edge */
  const NOTE =
    'M10.53 -9.12 -3.22 -10.91V5.9Q-3.22 8.82 -4.93 10.76Q-6.64 12.7 -9.51 12.7Q-12.37 12.7 -12.37 10.25Q-12.37 9.02 -11.7 7.92Q-11.04 6.82 -9.91 6.13Q-8.79 5.44 -7.46 5.44Q-6.18 5.44 -5.06 5.9V-15L12.37 -12.7V8.15Q12.37 10.25 11.45 11.81Q10.53 13.36 9.12 14.18Q7.72 15 6.13 15Q3.27 15 3.27 12.5Q3.27 10.45 4.8 9.07Q6.34 7.69 8.28 7.69Q9.45 7.69 10.53 8.15Z';
  function note3d(size) {
    const L = 9,
      layer = (k) =>
        `<svg viewBox="-16 -17 32 34" style="transform:translateZ(${(-k * size * 0.0105).toFixed(2)}px)">${
          k
            ? `<path d="${NOTE}" fill="hsl(33 62% ${40 - k * 2.6}%)" stroke="hsl(33 62% ${40 - k * 2.6}%)" stroke-width=".7" stroke-linejoin="round"/>`
            : `<defs><linearGradient id="n3g" x1=".1" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#fff3cf"/><stop offset=".38" stop-color="#e6b95f"/><stop offset=".7" stop-color="#b9812f"/><stop offset="1" stop-color="#e9c274"/></linearGradient><linearGradient id="n3e" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#fffbe9"/><stop offset=".5" stop-color="#fff0c4" stop-opacity=".35"/><stop offset="1" stop-color="#6d430f"/></linearGradient></defs><path d="${NOTE}" fill="url(#n3g)" stroke="url(#n3e)" stroke-width=".7" stroke-linejoin="round"/>`
        }</svg>`;
    return `<div class="n3d" style="--s:${size}px" aria-hidden="true"><div class="n3d-r">${Array.from({ length: L }, (_, i) => layer(L - 1 - i)).join('')}</div><i class="n3d-sh"></i></div>`;
  }
  const iv = document.querySelector('#intro .intro-in');
  if (iv) iv.querySelector('svg')?.replaceWith(document.createRange().createContextualFragment(note3d(112)));

  /* cards and displays lean towards the pointer, with a highlight that follows it (transform only) */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const SEL = '.card:not(.empty), .dial:not(.solid), .tdial, .keyres';
    let cur = null,
      raf = 0,
      ev = null;
    const apply = () => {
      raf = 0;
      if (!cur || !ev) return;
      const r = cur.getBoundingClientRect(),
        x = (ev.clientX - r.left) / r.width,
        y = (ev.clientY - r.top) / r.height,
        k = cur.classList.contains('card') ? 3.2 : 6;
      cur.style.transform = `perspective(1100px) rotateX(${((0.5 - y) * k).toFixed(2)}deg) rotateY(${((x - 0.5) * k).toFixed(2)}deg) translateZ(0)`;
      const g = cur.querySelector(':scope > .glare');
      if (g)
        g.style.transform = `translate(${(x * r.width - r.width * 0.7).toFixed(0)}px, ${(y * r.height - r.width * 0.7).toFixed(0)}px)`;
    };
    document.addEventListener(
      'pointermove',
      (e) => {
        if (calm() || light()) return;
        const t = e.target.closest?.(SEL);
        if (t !== cur) {
          if (cur) {
            cur.classList.remove('tilt');
            cur.style.transform = '';
          }
          cur = t;
          cur?.classList.add('tilt');
        }
        ev = e;
        if (cur && !raf) raf = requestAnimationFrame(apply);
      },
      { passive: true },
    );
    document.addEventListener('pointerleave', () => {
      if (cur) {
        cur.classList.remove('tilt');
        cur.style.transform = '';
        cur = null;
      }
    });
  }

  /* the ground: the velvet lining of an instrument case, hanging in soft folds under a lamp and swaying a little.
     One small WebGL shader at half resolution and 30 frames a second, paused when the page is hidden, a single
     still frame with reduced motion, nothing at all with light effects or without WebGL (the page has its own
     velvet, still, in the stylesheet). */
  let stage = null;
  function stageBeat(v) {
    if (stage) stage.beat = Math.max(stage.beat, v);
  }
  (function stageInit() {
    if (light()) return;
    const cv = document.createElement('canvas');
    cv.className = 'stage';
    cv.setAttribute('aria-hidden', 'true');
    let gl = null;
    try {
      gl = cv.getContext('webgl', {
        alpha: false,
        antialias: false,
        powerPreference: 'low-power',
      });
    } catch (e) {}
    if (!gl) return;
    const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    /* folds of different widths: a wave whose pace is bent by slow noise. Velvet is dark where it faces the light and
       bright along the flanks, where its nap is seen sideways. The grain at the end hides the steps between nearly
       equal dark colours */
    const FS = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 R;uniform float T,B;uniform vec2 M;uniform vec3 V,S;
float h(float n){return fract(sin(n)*43758.5453);}
float nz(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);float a=h(i.x+i.y*57.),b=h(i.x+1.+i.y*57.),c=h(i.x+(i.y+1.)*57.),d=h(i.x+1.+(i.y+1.)*57.);return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
void main(){
 vec2 p=gl_FragCoord.xy/R.y;p.x-=.5*R.x/R.y;float y=1.-p.y;
 float x=p.x+.010*sin(T*.21+p.x*2.3)*(.25+y)+.004*sin(T*.34-p.x*5.);
 float a=x*21.+4.2*nz(vec2(x*2.3+9.,.35*y+T*.012))+1.3*nz(vec2(x*7.+3.,1.4*y+4.))+x*y*1.6;
 float c=cos(a),s=sin(a);
 /* the flank towards the lamp catches more of it than the other one */
 float flank=smoothstep(.15,1.,abs(s))*(.72+.28*s*clamp((M.x*.35-p.x)*2.5,-1.,1.));
 float fold=.50+.34*flank+.13*pow(max(c,0.),2.5)-.26*pow(max(-c,0.),1.7);
 vec2 d=p-vec2(M.x*.10,1.06);d.x*=.72;
 float lamp=exp(-dot(d,d)*1.55)*(1.+.16*B);
 vec3 col=mix(S,V,clamp(lamp*1.08*(.45+fold),0.,1.15))*(.62+.62*fold);
 col+=V*V*flank*lamp*.22;
 col+=(h(gl_FragCoord.x*.713+gl_FragCoord.y*1.917)-.5)*.010;
 gl_FragColor=vec4(max(col,vec3(0.)),1.);
}`;
    const sh = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = sh(gl.VERTEX_SHADER, VS),
      fs = sh(gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) return;
    const pr = gl.createProgram();
    gl.attachShader(pr, vs);
    gl.attachShader(pr, fs);
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n) => gl.getUniformLocation(pr, n);
    const uR = U('R'),
      uT = U('T'),
      uB = U('B'),
      uM = U('M'),
      uV = U('V'),
      uS = U('S');
    document.body.prepend(cv);
    stage = { beat: 0 };
    let mx = 0,
      my = 0,
      tx = 0,
      ty = 0,
      last = 0,
      run = false,
      /* quality: 1, then lower if the device struggles; 0 means a still frame only */
      q = 1,
      slow = 0,
      prev = 0;
    const size = () => {
      /* soft light needs few pixels: at most ~260k, whatever the screen */
      let w = innerWidth * 0.5 * q,
        h = innerHeight * 0.5 * q;
      const k = Math.min(1, Math.sqrt(260000 / Math.max(1, w * h)));
      cv.width = Math.max(2, Math.round(w * k));
      cv.height = Math.max(2, Math.round(h * k));
      gl.viewport(0, 0, cv.width, cv.height);
    };
    size();
    addEventListener('resize', size);
    addEventListener(
      'pointermove',
      (e) => {
        tx = (e.clientX / innerWidth) * 2 - 1;
        ty = 1 - (e.clientY / innerHeight) * 2;
      },
      { passive: true },
    );
    /* the colours of the cloth come from the stylesheet: lit, and in the shade */
    let lit = [0, 0, 0],
      deep = lit;
    const cloth = (name) => {
      const n = parseInt(getComputedStyle(document.documentElement).getPropertyValue(name).trim().slice(1), 16);
      return [n >> 16, (n >> 8) & 255, n & 255].map((x) => x / 255);
    };
    const draw = (t) => {
      mx += (tx - mx) * 0.04;
      my += (ty - my) * 0.04;
      stage.beat *= 0.9;
      gl.uniform2f(uR, cv.width, cv.height);
      gl.uniform1f(uT, t / 1000);
      gl.uniform1f(uB, stage.beat);
      gl.uniform2f(uM, mx, my);
      gl.uniform3fv(uV, lit);
      gl.uniform3fv(uS, deep);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (t) => {
      if (!run) return;
      /* frames arriving late, again and again: lower the quality, and in the end keep a still frame */
      if (prev && t - prev > 50) slow++;
      else if (slow > 0) slow -= 0.25;
      prev = t;
      if (slow > 20) {
        slow = 0;
        q = q > 0.6 ? 0.55 : 0;
        if (!q) {
          run = false;
          return;
        }
        size();
      }
      requestAnimationFrame(loop);
      if (t - last < 33) return;
      last = t;
      draw(t);
    };
    const go = () => {
      lit = cloth('--velvet-lit');
      deep = cloth('--velvet-deep');
      const want = q > 0 && !document.hidden && !calm() && !light();
      if (want && !run) {
        run = true;
        prev = 0;
        requestAnimationFrame(loop);
      } else if (!want) {
        run = false;
        draw(20000);
      }
      cv.hidden = light();
    };
    document.addEventListener('visibilitychange', go);
    matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change', go);
    matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', go);
    new MutationObserver(go).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme', 'data-velvet'],
    });
    cv.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      run = false;
      cv.remove();
      stage = null;
    });
    go();
  })();

  sync();
  route();
  ui();
  /* the opening animation removes itself when it is over */
  setTimeout(() => {
    /* by id, so nothing else can match */
    document.getElementById('intro')?.remove();
    document.documentElement.classList.remove('opening');
  }, 1800);
  /* hooks for the automated tests in tests/ and the store screenshots: only when a test browser drives the page */
  if (navigator.webdriver)
    window.__tonica = {
      chart,
      timeline,
      chord,
      cards: () => cards,
      st,
      nthFifth,
      cirKey,
      cirChords,
      findKey,
      songKey,
      lead,
      sharps: (p) => signs(p),
      wheel: () => W,
      metro: () => N,
      pace,
      pitchOf,
      tunerShow,
      refMidi,
      part: () => partRange(chart()),
      dicts: () => DICTS,
      /* every label the app builds from its tables, so tests can check each one is translated */
      labels: () => [
        ...Object.values(Q).map((q) => q[1]),
        ...Object.values(SC).flatMap((s) => [s[0], s[2]]),
        ...Object.values(SAX).flatMap((s) => [s.s, s.n]),
        ...PRE.map((p) => p[0]),
      ],
      sounding,
      bassPlan,
      audio: () => (
        ac(),
        { noise: noise.duration, ksBuf, ksBytes: () => [...ksCache.values()].reduce((s, r) => s + r.b.length * 4, 0) }
      ),
    };
  /* installable app (PWA) */
  let deferredInstall = null;
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  let framed = true;
  try {
    framed = window.top !== window;
  } catch (e) {}
  if (standalone || framed) {
    $('appbox').hidden = true;
  } else {
    $('apptxt').textContent = /iphone|ipad/i.test(navigator.userAgent)
      ? T('In Safari tocca Condividi → Aggiungi alla schermata Home: si apre a schermo intero e funziona offline.')
      : T(
          'In Chrome apri il menu ⋮ → Installa app (o Aggiungi a schermata Home): si apre a schermo intero e funziona offline.',
        );
  }
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstall = e;
    $('installbtn').hidden = false;
    $('apptxt').textContent = T('Un tocco e la trovi tra le tue app, a schermo intero e anche offline.');
  });
  $('installbtn').onclick = async () => {
    if (!deferredInstall) return;
    deferredInstall.prompt();
    try {
      const r = await deferredInstall.userChoice;
      if (r.outcome === 'accepted') toast(T('Tonica installata'));
    } catch (e) {}
    deferredInstall = null;
    $('installbtn').hidden = true;
  };
  window.addEventListener('appinstalled', () => {
    $('appbox').hidden = true;
  });
  /* offline support; when a new version takes over, offer to reload */
  try {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      const had = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.register('sw.js').catch(() => {});
      let shown = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!had || shown) return;
        shown = true;
        toast(T('Nuova versione disponibile'), { l: T('Aggiorna'), f: () => location.reload() });
      });
    }
  } catch (e) {}
}
