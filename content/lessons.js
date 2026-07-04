/* =============================================================================
   lessons.js — the three fully-authored A1 lessons, written as structured,
   readable content blocks with embedded interactive widgets. Vocabulary words
   are linked inline with [[slug]] or [[slug|display]]; the app turns these into
   clickable links to the dictionary (vocab.js).

   Block types the renderer understands:
     heading, prose, grammar, pronunciation, table, vocabtable, examples,
     cultural, variant, collapsible, media, pronpractice, summarybox
   Exercises live in lesson.exercises and are rendered after the lesson and on
   the Exercises page. Answer keys / self-check logic travel with each exercise.
   Sources: CEFR (objectives), PCIC (sequence), RAE DLE/DPD (forms & usage).
   ========================================================================== */
(function () {
  const C = (window.SP_CONTENT = window.SP_CONTENT || {});
  C.lessons = C.lessons || {};

  /* ======================================================================= */
  /* LESSON 1 */
  /* ======================================================================= */
  C.lessons["a1-01"] = {
    id: "a1-01", order: 1, level: "A1",
    slug: "saludos-alfabeto-sonidos",
    title: "Saludos, presentaciones, el alfabeto y los sonidos del español",
    gloss: "Greetings, introductions, the alphabet & the sounds of Spanish",
    estMinutes: 45,
    sources: ["cefr", "pcic", "rae-ortografia", "ipa"],
    objectives: [
      "Greet people and take your leave at different times of day.",
      "Introduce yourself, ask someone's name, and respond to an introduction.",
      "Name and spell with the 27 letters of the Spanish alphabet.",
      "Produce the five pure Spanish vowels and the consonants that most trouble English speakers.",
      "Use the core courtesy formulas: por favor, gracias, de nada, perdón.",
    ],
    vocabIndex: [
      "hola","adios","buenos-dias","buenas-tardes","buenas-noches","que-tal","como-estas",
      "bien","mal","gracias","de-nada","por-favor","perdon","si","no","me-llamo",
      "como-te-llamas","mucho-gusto","hasta-luego","hasta-manana","senor","senora","senorita",
    ],
    blocks: [
      { type: "prose", html:
        "Welcome to your first lesson. Spanish is, by most counts, the world's second language by number of native speakers — around 500 million — and the official language of twenty countries. We begin where every speaker begins: with the sounds, the alphabet, and the everyday formulas of contact. Master the vowels now and everything that follows will be easier, because — unlike English — written Spanish is an almost perfectly faithful map of its pronunciation." },

      { type: "heading", text: "1 · El alfabeto — the alphabet" },
      { type: "prose", html:
        "The modern Spanish alphabet has <b>27 letters</b>: the 26 of the Latin alphabet plus <b>ñ</b>. Since 2010 the Real Academia Española no longer counts <i>ch</i> and <i>ll</i> as separate letters (they are digraphs), and the letters are now named <i>be</i>, <i>uve</i>, <i>i</i>, <i>ye</i>, and <i>doble uve</i> in the official scheme." },
      { type: "table", title: "The 27 letters, their names and a key sound",
        head: ["Letter", "Name", "Sounds like"],
        rows: [
          ["a", "a", "father (always /a/)"], ["b", "be", "boy (soft between vowels)"],
          ["c", "ce", "/k/ before a,o,u · /s/ before e,i*"], ["d", "de", "day (soft /ð/ between vowels)"],
          ["e", "e", "bet (always /e/)"], ["f", "efe", "fun"],
          ["g", "ge", "go · /x/ (harsh h) before e,i"], ["h", "hache", "always silent"],
          ["i", "i", "machine (always /i/)"], ["j", "jota", "harsh h (loch) /x/"],
          ["k", "ka", "kilo (rare, loanwords)"], ["l", "ele", "let"],
          ["m", "eme", "man"], ["n", "ene", "no"],
          ["ñ", "eñe", "canyon /ɲ/"], ["o", "o", "or (always /o/)"],
          ["p", "pe", "spin (unaspirated)"], ["q", "cu", "always qu = /k/ (que, qui)"],
          ["r", "erre", "tapped; rolled at word start"], ["s", "ese", "see"],
          ["t", "te", "stop (unaspirated)"], ["u", "u", "rule (silent in que, qui, gue, gui)"],
          ["v", "uve", "same as b in Spanish"], ["w", "uve doble", "rare (loanwords)"],
          ["x", "equis", "/ks/; /x/ in México"], ["y", "ye", "yes; 'and' when alone"],
          ["z", "zeta", "/s/* in Latin America"],
        ] },
      { type: "variant", title: "How the letters c and z sound",
        la: "Across Latin America, c (before e, i) and z are pronounced /s/ — exactly like s. So casa (house) and caza (hunt) sound identical, and gracias sounds like 'grah-syas'. (Linguists call this merging-into-one-sound seseo, from ese, the letter S.)",
        eu: "In central and northern Spain, c (before e, i) and z are pronounced /θ/ — the 'th' in 'think' — kept separate from s, so they don't merge. (Linguists call this keeping-apart distinción, literally 'distinction'.) Example: gracias = /ˈɡɾaθjas/.",
        note: "Our default audio uses the Latin American /s/. Neither is 'more correct' — both are fully standard; you only need the one you choose to speak." },

      { type: "heading", text: "2 · Las vocales — the five pure vowels" },
      { type: "prose", html:
        "Spanish has just <b>five vowel sounds</b>, one per letter, and they almost never change or glide the way English vowels do. Keep them short, crisp and equal in length:" },
      { type: "pronunciation",
        html: "Tap each to hear it. Say them in front of a mirror — Spanish vowels use tighter, more forward lip and tongue positions than English.",
        items: [
          { text: "a", ipa: "/a/", note: "as in 'father' — casa, mañana" },
          { text: "e", ipa: "/e/", note: "as in 'bet' — mesa, café" },
          { text: "i", ipa: "/i/", note: "as in 'machine' — sí, libro" },
          { text: "o", ipa: "/o/", note: "as in 'or' — hola, no" },
          { text: "u", ipa: "/u/", note: "as in 'rule' — uno, mucho" },
        ] },
      { type: "grammar", title: "Word stress in one rule",
        html: "Spanish marks where to stress a word with great regularity: <b>(1)</b> words ending in a vowel, <i>-n</i> or <i>-s</i> are stressed on the <b>next-to-last</b> syllable (<i>ca-<b>sa</b>... no: <b>ca</b>-sa</i>, <i>li-bro → <b>li</b>-bro</i>, <i>ha-blan → <b>ha</b>-blan</i>); <b>(2)</b> words ending in any other consonant are stressed on the <b>last</b> syllable (<i>ciu-<b>dad</b></i>, <i>se-<b>ñor</b></i>); <b>(3)</b> any exception carries a written accent that tells you exactly where to stress: <i>ca-<b>fé</b></i>, <i><b>á</b>r-bol</i>, <i><b>ú</b>l-ti-mo</i>. The accent never changes the vowel's quality — only its prominence." },

      { type: "heading", text: "3 · Saludos y despedidas — greetings & farewells" },
      { type: "prose", html:
        "The first words of any encounter. Notice that the daytime greetings are grammatically <i>plural</i> ([[buenos-dias|buenos días]], [[buenas-tardes|buenas tardes]], [[buenas-noches|buenas noches]]) — a courtesy formula frozen since medieval Spanish." },
      { type: "vocabtable", title: "Core vocabulary — greetings & courtesy", kind: "core",
        rows: [
          { slug: "hola", word: "hola", pron: "/ˈo.la/", meaning: "hi, hello", register: "neutral" },
          { slug: "buenos-dias", word: "buenos días", pron: "/ˈbwe.nos ˈdi.as/", meaning: "good morning", register: "neutral–formal" },
          { slug: "buenas-tardes", word: "buenas tardes", pron: "/ˈbwe.nas ˈtaɾ.ðes/", meaning: "good afternoon", register: "neutral–formal" },
          { slug: "buenas-noches", word: "buenas noches", pron: "/ˈbwe.nas ˈno.t͡ʃes/", meaning: "good evening / good night", register: "neutral–formal" },
          { slug: "adios", word: "adiós", pron: "/aˈðjos/", meaning: "goodbye", register: "neutral" },
          { slug: "hasta-luego", word: "hasta luego", pron: "/ˈas.ta ˈlwe.ɣo/", meaning: "see you later", register: "neutral" },
          { slug: "hasta-manana", word: "hasta mañana", pron: "/ˈas.ta maˈɲa.na/", meaning: "see you tomorrow", register: "neutral" },
          { slug: "por-favor", word: "por favor", pron: "/poɾ faˈβoɾ/", meaning: "please", register: "neutral–formal" },
          { slug: "gracias", word: "gracias", pron: "/ˈɡɾa.sjas/", meaning: "thank you", register: "neutral" },
          { slug: "de-nada", word: "de nada", pron: "/de ˈna.ða/", meaning: "you're welcome", register: "neutral" },
          { slug: "perdon", word: "perdón", pron: "/peɾˈðon/", meaning: "sorry / excuse me", register: "neutral" },
          { slug: "si", word: "sí", pron: "/si/", meaning: "yes", register: "neutral" },
          { slug: "no", word: "no", pron: "/no/", meaning: "no / not", register: "neutral" },
        ] },
      { type: "variant", title: "Saying 'bye'",
        la: "chao (also spelled chau, from Italian ciao) is everywhere in South America for a casual 'bye'. nos vemos ('see you') is the most common neutral parting.",
        eu: "hasta luego is the workhorse farewell in Spain, often even with strangers (e.g. leaving a shop).",
        note: "All are interchangeable at A1; pick adiós when in doubt." },

      { type: "heading", text: "4 · Presentaciones — introducing yourself" },
      { type: "prose", html:
        "To give your name, Spanish uses the reflexive verb <i>llamarse</i> — literally 'to call oneself'. So [[me-llamo|me llamo]] Ana = 'I call myself Ana'. To ask informally: [[como-te-llamas|¿cómo te llamas?]]. On being introduced, say [[mucho-gusto|mucho gusto]]." },
      { type: "examples", title: "A first dialogue",
        items: [
          { es: "—¡Hola! Buenos días.", en: "—Hi! Good morning." },
          { es: "—Buenos días. ¿Cómo te llamas?", en: "—Good morning. What's your name?" },
          { es: "—Me llamo Sofía. ¿Y tú?", en: "—My name is Sofía. And you?" },
          { es: "—Soy Diego. Mucho gusto.", en: "—I'm Diego. Pleased to meet you." },
          { es: "—Mucho gusto. Hasta luego.", en: "—Pleased to meet you. See you later." },
        ] },
      { type: "vocabtable", title: "Core vocabulary — names & well-being", kind: "core",
        rows: [
          { slug: "me-llamo", word: "me llamo…", pron: "/me ˈʝa.mo/", meaning: "my name is…", register: "neutral" },
          { slug: "como-te-llamas", word: "¿cómo te llamas?", pron: "/ˈko.mo te ˈʝa.mas/", meaning: "what's your name? (inf.)", register: "informal" },
          { slug: "mucho-gusto", word: "mucho gusto", pron: "/ˈmu.t͡ʃo ˈɡus.to/", meaning: "pleased to meet you", register: "neutral–formal" },
          { slug: "que-tal", word: "¿qué tal?", pron: "/ke ˈtal/", meaning: "how's it going?", register: "informal" },
          { slug: "como-estas", word: "¿cómo estás?", pron: "/ˈko.mo esˈtas/", meaning: "how are you? (inf.)", register: "informal" },
          { slug: "bien", word: "bien", pron: "/bjen/", meaning: "well, fine", register: "neutral" },
          { slug: "mal", word: "mal", pron: "/mal/", meaning: "badly, not well", register: "neutral" },
        ] },

      { type: "heading", text: "5 · Tratamiento — addressing people" },
      { type: "prose", html:
        "Titles of respect: [[senor|señor]] (Sr., 'Mr./sir'), [[senora|señora]] (Sra., 'Mrs./ma'am'), [[senorita|señorita]] (Srta., 'Miss'). In writing they are capitalized only when abbreviated. You will meet the deeper <i>tú / usted</i> distinction in Lesson 3." },
      { type: "cultural", title: "Greeting with a cheek kiss",
        html: "In most of the Spanish-speaking world, people who know each other greet with a light kiss on the cheek. In <b>Spain</b> it is customarily <b>two</b> kisses (one per cheek); across most of <b>Latin America</b> it is a <b>single</b> kiss. Between men a handshake or, among friends, an <i>abrazo</i> (hug) is more usual. When in doubt, a handshake and a warm <i>mucho gusto</i> are always safe." },

      { type: "heading", text: "6 · Práctica de pronunciación" },
      { type: "prose", html: "Listen to the model, then record yourself and compare. Aim for crisp, equal vowels and a silent <i>h</i>." },
      { type: "pronpractice", text: "Hola, me llamo Ana. Mucho gusto.", note: "Keep each vowel pure; the h in hola is silent." },
      { type: "pronpractice", text: "Buenos días. ¿Cómo estás?", note: "Stress: BUE-nos DÍ-as. The accent on cómo marks the question word." },

      { type: "heading", text: "Vocabulario complementario — supplementary" },
      { type: "vocabtable", title: "Useful extras (recognition)", kind: "supp",
        rows: [
          { slug: null, word: "chao / chau", pron: "/t͡ʃao/", meaning: "bye (casual, S. America)", register: "informal" },
          { slug: null, word: "nos vemos", pron: "/nos ˈβe.mos/", meaning: "see you", register: "informal" },
          { slug: null, word: "encantado / encantada", pron: "/eŋ.kanˈta.ðo/", meaning: "delighted (to meet you)", register: "neutral–formal" },
          { slug: null, word: "igualmente", pron: "/i.ɣwalˈmen.te/", meaning: "likewise", register: "neutral" },
          { slug: null, word: "lo siento", pron: "/lo ˈsjen.to/", meaning: "I'm sorry (apology)", register: "neutral" },
          { slug: null, word: "disculpe", pron: "/disˈkul.pe/", meaning: "excuse me (formal)", register: "formal" },
          { slug: null, word: "¿cómo está usted?", pron: "/ˈko.mo esˈta usˈteð/", meaning: "how are you? (formal)", register: "formal" },
        ] },
    ],
    summary: [
      "Spanish has 27 letters (the Latin alphabet + ñ) and only five pure vowel sounds: a e i o u.",
      "Written Spanish maps onto pronunciation very reliably; the letter h is always silent.",
      "Stress rule: vowel/-n/-s → next-to-last syllable; other consonant → last syllable; a written accent marks any exception.",
      "Greetings: hola, buenos días, buenas tardes, buenas noches; farewells: adiós, hasta luego, chao.",
      "Introduce yourself with me llamo… / soy…; respond with mucho gusto.",
      "Courtesy core: por favor, gracias, de nada, perdón.",
      "Variant note: c and z are said as /s/ in Latin America (merged into one s-sound — called seseo) but as /θ/, the 'th' in think, in central/northern Spain (kept separate — called distinción).",
    ],
    exercises: [
      { id: "a1-01-ex1", kind: "mcq", title: "Greetings in context",
        instructions: "Choose the most appropriate option.",
        items: [
          { q: "It is 9 p.m. You arrive at a friend's home. You say…", options: ["Buenos días", "Buenas tardes", "Buenas noches"], answer: 2,
            explain: "After nightfall, buenas noches works both as a greeting and as a farewell." },
          { q: "Someone says “Mucho gusto.” The natural reply is…", options: ["De nada", "Mucho gusto / Igualmente", "Hasta mañana"], answer: 1,
            explain: "You mirror the courtesy: Mucho gusto or Igualmente ('likewise')." },
          { q: "Which word has a silent letter?", options: ["hola", "gato", "mesa"], answer: 0,
            explain: "The h in hola is silent — Spanish h is always silent." },
          { q: "In Latin America, the z in 'feliz' is pronounced…", options: ["like 'th' in think", "like 's' in see", "like 'z' in zoo"], answer: 1,
            explain: "Latin American seseo pronounces z and soft c as /s/." },
        ] },
      { id: "a1-01-ex2", kind: "fill", title: "Complete the dialogue",
        instructions: "Type the missing word. Accents are checked but small slips are tolerated.",
        items: [
          { prompt: "—¡Hola! ¿Cómo te ______? —Me llamo Luis.", answer: ["llamas"], hint: "verb llamarse, tú form", explain: "¿Cómo te llamas? = 'what's your name?'" },
          { prompt: "—Gracias. —De ______.", answer: ["nada"], hint: "'you're welcome'", explain: "De nada = 'it was nothing'." },
          { prompt: "Para pedir algo con cortesía: 'Un café, por ______.'", answer: ["favor"], hint: "'please'", explain: "por favor = 'please'." },
          { prompt: "Despedida por la noche: 'Buenas ______.'", answer: ["noches"], hint: "plural", explain: "buenas noches." },
        ] },
      { id: "a1-01-ex3", kind: "translate", title: "Translate (EN → ES)",
        instructions: "Write a natural Spanish version. Several answers may be accepted.",
        items: [
          { prompt: "Hello, what's your name?", direction: "en-es", answer: ["hola, ¿cómo te llamas?", "hola ¿como te llamas?", "hola, como te llamas"], note: "Informal tú." },
          { prompt: "Pleased to meet you.", direction: "en-es", answer: ["mucho gusto", "encantado", "encantada"], note: "" },
          { prompt: "Good morning, see you later.", direction: "en-es", answer: ["buenos días, hasta luego", "buenos dias hasta luego"], note: "" },
        ] },
      { id: "a1-01-ex4", kind: "flashcards", title: "Vocabulary recall", instructions: "Flip each card and grade yourself honestly.",
        items: [
          { front: "gracias", back: "thank you" }, { front: "de nada", back: "you're welcome" },
          { front: "perdón", back: "sorry / excuse me" }, { front: "hasta mañana", back: "see you tomorrow" },
          { front: "mucho gusto", back: "pleased to meet you" }, { front: "¿qué tal?", back: "how's it going?" },
        ] },
    ],
  };

  /* ======================================================================= */
  /* LESSON 2 */
  /* ======================================================================= */
  C.lessons["a1-02"] = {
    id: "a1-02", order: 2, level: "A1",
    slug: "sustantivo-genero-numero-articulos",
    title: "El sustantivo: género, número y los artículos",
    gloss: "Nouns: gender, number & the articles",
    estMinutes: 50,
    sources: ["pcic", "rae-gramatica", "rae-dle"],
    objectives: [
      "Recognize that every Spanish noun has grammatical gender, masculine or feminine.",
      "Predict gender from typical endings — and learn the high-frequency exceptions.",
      "Form the plural of nouns ending in vowels and consonants.",
      "Select the correct definite (el/la/los/las) and indefinite (un/una/unos/unas) article.",
      "Name everyday people and objects around you.",
    ],
    vocabIndex: [
      "el","la","los","las","un","una","unos","unas","casa","libro","mesa","silla",
      "perro","gato","hombre","mujer","nino","nina","amigo","amiga","ciudad","pais",
      "dia","mano","agua","problema",
    ],
    blocks: [
      { type: "prose", html:
        "In Spanish, every noun carries a <b>gender</b> — masculine or feminine — and this gender controls the words around it: articles, adjectives, and some pronouns must <i>agree</i>. Gender here is grammatical, not biological: [[mesa|la mesa]] ('table') is feminine and [[libro|el libro]] ('book') is masculine for purely historical reasons. The good news: endings let you predict gender most of the time." },

      { type: "heading", text: "1 · El género — grammatical gender" },
      { type: "grammar", title: "The reliable 70–80% rule",
        html: "Nouns ending in <b>-o</b> are usually <b>masculine</b> (<i>el libro, el gato, el amigo</i>). Nouns ending in <b>-a</b> are usually <b>feminine</b> (<i>la casa, la mesa, la amiga</i>). Endings that point to feminine: <b>-ción, -sión, -dad, -tad, -tud, -umbre</b> (<i>la ciudad, la nación, la libertad</i>). Endings often masculine: <b>-or, -aje, -ema</b> (<i>el color, el viaje, el problema</i>). People and many animals have a natural pair: <i>niño/niña, profesor/profesora, gato/gata</i>." },
      { type: "grammar", title: "The exceptions you must simply memorize",
        html: "A small set of very common words breaks the -o/-a expectation: <b>el [[dia|día]]</b> ('day', masculine despite -a), <b>el [[problema|problema]]</b>, <b>el tema, el mapa, el sistema, el programa</b> (Greek-origin <i>-ma</i> words are masculine); and <b>la [[mano|mano]]</b> ('hand', feminine despite -o), <b>la foto</b>, <b>la moto</b> (shortened from <i>fotografía, motocicleta</i>). Learn each noun together with its article — say <i>la mano</i>, not just <i>mano</i>." },
      { type: "variant", title: "Gender of borrowed words",
        la: "Many Latin American countries treat some loanwords differently, e.g. la computadora ('computer', f.), el celular ('cell phone').",
        eu: "Spain says el ordenador for 'computer' and el móvil for 'mobile phone'.",
        note: "When you learn a new noun, always store its gender — it is part of the word." },

      { type: "heading", text: "2 · Los artículos — the articles" },
      { type: "prose", html:
        "Articles agree with their noun in gender and number. Definite articles ('the') point to something specific; indefinite articles ('a/an, some') introduce something new." },
      { type: "table", title: "The article system",
        head: ["", "Masculine sg.", "Feminine sg.", "Masculine pl.", "Feminine pl."],
        rows: [
          ["Definite ('the')", "el libro", "la casa", "los libros", "las casas"],
          ["Indefinite ('a/some')", "un libro", "una casa", "unos libros", "unas casas"],
        ] },
      { type: "grammar", title: "The el-before-stressed-a trap",
        html: "A feminine noun that begins with a <b>stressed</b> a- or ha- takes <b>el / un</b> in the singular for ease of pronunciation: <b>el [[agua|agua]]</b>, <b>el hambre</b>, <b>un águila</b>. The noun stays feminine, so adjectives agree as feminine (<i>el agua <b>fría</b></i>) and the plural restores <i>las</i> (<i>las aguas</i>). This only happens when the stress falls on that first a-: it is <i>la amiga</i> (stress on the second syllable), but <i>el agua</i> (stress on the first)." },

      { type: "heading", text: "3 · El número — making nouns plural" },
      { type: "grammar", title: "Three plural patterns",
        html: "<b>(1)</b> Ends in an unstressed vowel → add <b>-s</b>: <i>casa → casas, libro → libros</i>. <b>(2)</b> Ends in a consonant (or stressed -í/-ú) → add <b>-es</b>: <i>ciudad → ciudades, señor → señores, país → países</i>. <b>(3)</b> Ends in <b>-z</b> → change z to c and add <b>-es</b>: <i>luz → luces, lápiz → lápices</i>. A masculine plural can cover a mixed-gender group: <i>los niños</i> can mean 'the children' (boys and girls), <i>los padres</i> = 'the parents'." },
      { type: "vocabtable", title: "Core vocabulary — articles", kind: "core",
        rows: [
          { slug: "el", word: "el", pron: "/el/", meaning: "the (m. sg.)", register: "neutral" },
          { slug: "la", word: "la", pron: "/la/", meaning: "the (f. sg.)", register: "neutral" },
          { slug: "los", word: "los", pron: "/los/", meaning: "the (m. pl.)", register: "neutral" },
          { slug: "las", word: "las", pron: "/las/", meaning: "the (f. pl.)", register: "neutral" },
          { slug: "un", word: "un", pron: "/un/", meaning: "a/an (m.)", register: "neutral" },
          { slug: "una", word: "una", pron: "/ˈu.na/", meaning: "a/an (f.)", register: "neutral" },
          { slug: "unos", word: "unos", pron: "/ˈu.nos/", meaning: "some (m.)", register: "neutral" },
          { slug: "unas", word: "unas", pron: "/ˈu.nas/", meaning: "some (f.)", register: "neutral" },
        ] },

      { type: "heading", text: "4 · Vocabulario — people & everyday objects" },
      { type: "vocabtable", title: "Core vocabulary — nouns", kind: "core",
        rows: [
          { slug: "casa", word: "la casa", pron: "/ˈka.sa/", meaning: "house, home", register: "neutral" },
          { slug: "libro", word: "el libro", pron: "/ˈli.βɾo/", meaning: "book", register: "neutral" },
          { slug: "mesa", word: "la mesa", pron: "/ˈme.sa/", meaning: "table", register: "neutral" },
          { slug: "silla", word: "la silla", pron: "/ˈsi.ʝa/", meaning: "chair", register: "neutral" },
          { slug: "perro", word: "el perro", pron: "/ˈpe.ro/", meaning: "dog", register: "neutral" },
          { slug: "gato", word: "el gato", pron: "/ˈɡa.to/", meaning: "cat", register: "neutral" },
          { slug: "hombre", word: "el hombre", pron: "/ˈom.bɾe/", meaning: "man", register: "neutral" },
          { slug: "mujer", word: "la mujer", pron: "/muˈxeɾ/", meaning: "woman", register: "neutral" },
          { slug: "nino", word: "el niño", pron: "/ˈni.ɲo/", meaning: "boy, child", register: "neutral" },
          { slug: "nina", word: "la niña", pron: "/ˈni.ɲa/", meaning: "girl, child", register: "neutral" },
          { slug: "amigo", word: "el amigo", pron: "/aˈmi.ɣo/", meaning: "friend (m.)", register: "neutral" },
          { slug: "amiga", word: "la amiga", pron: "/aˈmi.ɣa/", meaning: "friend (f.)", register: "neutral" },
          { slug: "ciudad", word: "la ciudad", pron: "/sjuˈðað/", meaning: "city", register: "neutral" },
          { slug: "pais", word: "el país", pron: "/paˈis/", meaning: "country", register: "neutral" },
          { slug: "dia", word: "el día", pron: "/ˈdi.a/", meaning: "day", register: "neutral" },
          { slug: "mano", word: "la mano", pron: "/ˈma.no/", meaning: "hand", register: "neutral" },
          { slug: "agua", word: "el agua (f.)", pron: "/ˈa.ɣwa/", meaning: "water", register: "neutral" },
          { slug: "problema", word: "el problema", pron: "/pɾoˈβle.ma/", meaning: "problem", register: "neutral" },
        ] },
      { type: "examples", title: "Articles & nouns in sentences",
        items: [
          { es: "El perro y el gato están en la casa.", en: "The dog and the cat are in the house." },
          { es: "Hay unos libros en la mesa.", en: "There are some books on the table." },
          { es: "La ciudad es grande.", en: "The city is big." },
          { es: "El agua está fría.", en: "The water is cold." },
          { es: "Los niños tienen un problema.", en: "The children have a problem." },
        ] },

      { type: "cultural", title: "Why does gender exist? A note from Latin",
        html: "Spanish inherited grammatical gender from <b>Latin</b>, which had three genders (masculine, feminine and neuter). Over centuries the neuter mostly merged into the masculine, leaving today's two-gender system. This is why a few 'irregular' words still surprise us: <i>la mano</i> was feminine in Latin (<i>manus</i>), and the Greek-derived <i>-ma</i> words (<i>el problema, el tema</i>) kept the masculine of their source. Knowing the history turns exceptions into a story rather than a list." },

      { type: "heading", text: "5 · Práctica de pronunciación" },
      { type: "pronpractice", text: "El perro está en la casa.", note: "Soft b/v and d between vowels: 'está' [esˈta], 'casa' [ˈkasa]." },
      { type: "pronpractice", text: "Hay unas sillas y una mesa.", note: "Watch the ll in silla — /ʝ/ (or 'sh' in the Río de la Plata)." },

      { type: "heading", text: "Vocabulario complementario — supplementary" },
      { type: "vocabtable", title: "Around the home (recognition)", kind: "supp",
        rows: [
          { slug: null, word: "el coche / el carro", pron: "/ˈko.t͡ʃe/", meaning: "car (Spain / LatAm)", register: "neutral" },
          { slug: null, word: "la computadora / el ordenador", pron: "/kom.pu.taˈðo.ɾa/", meaning: "computer (LatAm / Spain)", register: "neutral" },
          { slug: null, word: "el teléfono", pron: "/teˈle.fo.no/", meaning: "telephone", register: "neutral" },
          { slug: null, word: "la puerta", pron: "/ˈpwer.ta/", meaning: "door", register: "neutral" },
          { slug: null, word: "la ventana", pron: "/benˈta.na/", meaning: "window", register: "neutral" },
          { slug: null, word: "la ciudad / el pueblo", pron: "/ˈpwe.βlo/", meaning: "city / town, village", register: "neutral" },
        ] },
    ],
    summary: [
      "Every noun is masculine or feminine; the article and adjectives must agree.",
      "Rule of thumb: -o → masculine, -a → feminine; -ción/-dad/-tad/-tud → feminine.",
      "Memorize exceptions with their article: el día, el problema, el mapa; la mano, la foto, la moto.",
      "Definite: el / la / los / las ('the'). Indefinite: un / una / unos / unas ('a/some').",
      "A stressed initial a- takes el/un in the singular (el agua) but stays feminine (el agua fría, las aguas).",
      "Plurals: +s after a vowel; +es after a consonant; -z → -ces (luz → luces).",
    ],
    exercises: [
      { id: "a1-02-ex1", kind: "mcq", title: "Choose the article",
        instructions: "Pick the correct definite article.",
        items: [
          { q: "___ mano", options: ["el", "la"], answer: 1, explain: "mano is feminine despite ending in -o: la mano." },
          { q: "___ día", options: ["el", "la"], answer: 0, explain: "día is masculine despite -a: el día." },
          { q: "___ agua (singular)", options: ["el", "la"], answer: 0, explain: "Stressed initial a- takes el in the singular: el agua (still feminine)." },
          { q: "___ problema", options: ["el", "la"], answer: 0, explain: "Greek -ma noun → masculine: el problema." },
          { q: "___ ciudad", options: ["el", "la"], answer: 1, explain: "-dad → feminine: la ciudad." },
        ] },
      { id: "a1-02-ex2", kind: "fill", title: "Make it plural",
        instructions: "Write the plural form of the noun (article + noun).",
        items: [
          { prompt: "la casa → ______", answer: ["las casas"], hint: "vowel → +s", explain: "casa → casas; article becomes las." },
          { prompt: "el país → ______", answer: ["los países"], hint: "consonant/stressed í → +es, keep accent pattern", explain: "país → países (the í keeps the hiatus)." },
          { prompt: "la ciudad → ______", answer: ["las ciudades"], hint: "consonant → +es", explain: "ciudad → ciudades." },
          { prompt: "el lápiz → ______", answer: ["los lápices"], hint: "-z → -ces", explain: "z changes to c before -es: lápices." },
        ] },
      { id: "a1-02-ex3", kind: "mcq", title: "Gender from the ending",
        instructions: "Masculine or feminine?",
        items: [
          { q: "libertad", options: ["masculine", "feminine"], answer: 1, explain: "-tad → feminine." },
          { q: "color", options: ["masculine", "feminine"], answer: 0, explain: "-or → usually masculine: el color." },
          { q: "nación", options: ["masculine", "feminine"], answer: 1, explain: "-ción → feminine." },
          { q: "mapa", options: ["masculine", "feminine"], answer: 0, explain: "Exception: el mapa is masculine." },
        ] },
      { id: "a1-02-ex4", kind: "translate", title: "Translate (EN → ES)",
        instructions: "Use the correct article and noun.",
        items: [
          { prompt: "the house and the dog", direction: "en-es", answer: ["la casa y el perro"], note: "" },
          { prompt: "some books", direction: "en-es", answer: ["unos libros"], note: "" },
          { prompt: "The water is cold.", direction: "en-es", answer: ["el agua está fría", "el agua esta fria"], note: "el agua, but feminine adjective fría." },
        ] },
    ],
  };

  /* ======================================================================= */
  /* LESSON 3 */
  /* ======================================================================= */
  C.lessons["a1-03"] = {
    id: "a1-03", order: 3, level: "A1",
    slug: "pronombres-presente-regular-ser",
    title: "Pronombres de sujeto y el presente de los verbos regulares",
    gloss: "Subject pronouns & the regular present tense (-ar/-er/-ir); intro to ser",
    estMinutes: 55,
    sources: ["pcic", "rae-gramatica", "rae-dpd", "cefr"],
    objectives: [
      "Use the full set of subject pronouns, including usted, ustedes, vosotros and vos.",
      "Conjugate regular -ar, -er and -ir verbs in the present indicative.",
      "Use ser to identify, define and state origin or profession.",
      "Build affirmative, negative and simple yes/no questions.",
      "Understand when Spanish drops the subject pronoun.",
    ],
    vocabIndex: [
      "yo","tu-pron","vos","usted","el-pron","ella","nosotros","ustedes","vosotros","ellos",
      "hablar","comer","vivir","estudiar","trabajar","aprender","escribir","leer","ser","no",
    ],
    blocks: [
      { type: "prose", html:
        "Now we make sentences <i>move</i>. Spanish verbs change their ending to show <i>who</i> does the action, so the subject pronoun is often unnecessary. This lesson gives you the three regular verb families and the single most important verb in the language, <b>[[ser|ser]]</b> ('to be')." },

      { type: "heading", text: "1 · Pronombres de sujeto — subject pronouns" },
      { type: "table", title: "The subject pronouns",
        head: ["Person", "Singular", "Plural"],
        rows: [
          ["1st", "yo — I", "nosotros / nosotras — we"],
          ["2nd informal", "tú (vos) — you", "vosotros / vosotras — you all (Spain)"],
          ["2nd formal", "usted — you", "ustedes — you all"],
          ["3rd", "él / ella — he / she", "ellos / ellas — they"],
        ] },
      { type: "variant", title: "The plural 'you' — a true split",
        la: "Latin America uses ustedes for ALL plural 'you', formal and informal alike. vosotros is not used in everyday speech.",
        eu: "Spain keeps two plurals: vosotros/vosotras (informal) and ustedes (formal).",
        note: "This is one of the most systematic Latin America vs. Spain differences. We default to ustedes." },
      { type: "grammar", title: "vos — the other 'you'",
        html: "In <b>Argentina, Uruguay, Paraguay</b> and much of <b>Central America</b> (and informally in parts of Colombia, Chile and beyond), the informal singular is <b>[[vos|vos]]</b>, not tú. It has its own present-tense endings, stressed on the last syllable: <i>vos habl<b>ás</b>, com<b>és</b>, viv<b>ís</b></i>, and <i>vos <b>sos</b></i> ('you are'). We teach tú as the default but flag the vos form so you will recognize it instantly." },
      { type: "grammar", title: "Why Spanish drops the pronoun",
        html: "Because the verb ending already identifies the subject, Spanish normally <b>omits</b> the subject pronoun: <i>Hablo español</i> ('I speak Spanish') — no <i>yo</i> needed. You add the pronoun only for <b>emphasis or contrast</b>: <i><b>Yo</b> hablo español, pero <b>él</b> habla inglés</i>. Beginners tend to over-use <i>yo</i>; trust the ending." },

      { type: "heading", text: "2 · El presente de los verbos regulares" },
      { type: "prose", html:
        "Spanish verbs come in three families by infinitive ending: <b>-ar</b> ([[hablar|hablar]]), <b>-er</b> ([[comer|comer]]), <b>-ir</b> ([[vivir|vivir]]). To conjugate, drop the ending and add the present-tense endings for that family." },
      { type: "table", title: "Present indicative — the three regular models",
        head: ["Subject", "hablar (-ar)", "comer (-er)", "vivir (-ir)"],
        rows: [
          ["yo", "hablo", "como", "vivo"],
          ["tú", "hablas", "comes", "vives"],
          ["vos", "hablás", "comés", "vivís"],
          ["él / ella / usted", "habla", "come", "vive"],
          ["nosotros/as", "hablamos", "comemos", "vivimos"],
          ["vosotros/as", "habláis", "coméis", "vivís"],
          ["ellos/as / ustedes", "hablan", "comen", "viven"],
        ] },
      { type: "grammar", title: "Notice the pattern",
        html: "The <b>-er</b> and <b>-ir</b> verbs are identical except in the <i>nosotros</i> and <i>vosotros</i> forms (<i>comemos / vivimos</i>; <i>coméis / vivís</i>). The endings carry the meaning: <i>-o</i> = I, <i>-s</i> = you (tú), <i>-mos</i> = we, <i>-n</i> = they/ustedes. Learn one model per family and you can conjugate hundreds of regular verbs." },
      { type: "vocabtable", title: "Core vocabulary — regular verbs", kind: "core",
        rows: [
          { slug: "hablar", word: "hablar", pron: "/aˈβlaɾ/", meaning: "to speak, talk", register: "neutral" },
          { slug: "estudiar", word: "estudiar", pron: "/es.tuˈðjaɾ/", meaning: "to study", register: "neutral" },
          { slug: "trabajar", word: "trabajar", pron: "/tɾa.βaˈxaɾ/", meaning: "to work", register: "neutral" },
          { slug: "comer", word: "comer", pron: "/koˈmeɾ/", meaning: "to eat", register: "neutral" },
          { slug: "aprender", word: "aprender", pron: "/a.pɾenˈdeɾ/", meaning: "to learn", register: "neutral" },
          { slug: "leer", word: "leer", pron: "/leˈeɾ/", meaning: "to read", register: "neutral" },
          { slug: "vivir", word: "vivir", pron: "/biˈβiɾ/", meaning: "to live", register: "neutral" },
          { slug: "escribir", word: "escribir", pron: "/es.kɾiˈβiɾ/", meaning: "to write", register: "neutral" },
        ] },
      { type: "examples", title: "Regular verbs at work",
        items: [
          { es: "Hablo español y estudio en la universidad.", en: "I speak Spanish and study at the university." },
          { es: "¿Dónde vives?", en: "Where do you live?" },
          { es: "Comemos en casa los domingos.", en: "We eat at home on Sundays." },
          { es: "Ellos trabajan y aprenden mucho.", en: "They work and learn a lot." },
          { es: "Vos escribís muy bien.", en: "You (vos) write very well." },
        ] },

      { type: "heading", text: "3 · El verbo ser — to be (identity)" },
      { type: "prose", html:
        "[[ser|Ser]] is irregular and essential. Use it to say who or what someone is: identity, definition, origin, nationality and profession. (Its partner <i>estar</i>, for states and location, comes in Lesson 4.)" },
      { type: "table", title: "ser — present indicative",
        head: ["Subject", "Form", "Example"],
        rows: [
          ["yo", "soy", "Soy estudiante."],
          ["tú / vos", "eres / sos", "¿Eres de México? / ¿Sos de Argentina?"],
          ["él / ella / usted", "es", "Ella es profesora."],
          ["nosotros/as", "somos", "Somos amigos."],
          ["vosotros/as", "sois", "¿Sois españoles?"],
          ["ellos/as / ustedes", "son", "Ellos son médicos."],
        ] },
      { type: "grammar", title: "Negation & yes/no questions",
        html: "To make a sentence <b>negative</b>, put <b>[[no|no]]</b> directly before the verb: <i>No hablo francés</i>; <i>No soy de aquí</i>. For a <b>yes/no question</b>, you need no extra words — just rising intonation and the inverted question marks: <i>¿Hablas inglés?</i> The subject, if present, usually follows the verb: <i>¿Es usted el profesor?</i>" },
      { type: "examples", title: "Affirmative · negative · question",
        items: [
          { es: "Soy de Colombia.", en: "I'm from Colombia." },
          { es: "No soy de Colombia, soy de Perú.", en: "I'm not from Colombia, I'm from Peru." },
          { es: "¿Eres estudiante?", en: "Are you a student?" },
          { es: "¿Ustedes hablan español?", en: "Do you (all) speak Spanish?" },
        ] },

      { type: "cultural", title: "The history behind 'vos'",
        html: "The <i>vos</i> of Buenos Aires is not slang or error: it preserves a form of address that was once polite across the whole Spanish world. When the colonies were settled, <i>vos</i> and <i>tú</i> competed; in regions with constant contact with Spain (Mexico, Peru) <i>tú</i> won, while more peripheral regions (the Río de la Plata, Central America) kept <i>vos</i>. So the Argentine <i>vos sos</i> is, in a sense, older Spanish than the Madrid <i>tú eres</i>. Pronouns carry history — a first taste of the cultural depth you are building toward." },

      { type: "heading", text: "4 · Práctica de pronunciación" },
      { type: "pronpractice", text: "Yo hablo español y vivo en México.", note: "Link vowels smoothly: 'hablo_español'. The j in México is /x/ (harsh h)." },
      { type: "pronpractice", text: "¿Eres estudiante o trabajas?", note: "Rising intonation at the end signals the question." },

      { type: "heading", text: "Vocabulario complementario — supplementary" },
      { type: "vocabtable", title: "More regular verbs (recognition)", kind: "supp",
        rows: [
          { slug: null, word: "cantar", pron: "/kanˈtaɾ/", meaning: "to sing (-ar)", register: "neutral" },
          { slug: null, word: "bailar", pron: "/baiˈlaɾ/", meaning: "to dance (-ar)", register: "neutral" },
          { slug: null, word: "beber", pron: "/beˈβeɾ/", meaning: "to drink (-er)", register: "neutral" },
          { slug: null, word: "comprender", pron: "/kom.pɾenˈdeɾ/", meaning: "to understand (-er)", register: "neutral" },
          { slug: null, word: "abrir", pron: "/aˈβɾiɾ/", meaning: "to open (-ir)", register: "neutral" },
          { slug: null, word: "recibir", pron: "/re.siˈβiɾ/", meaning: "to receive (-ir)", register: "neutral" },
        ] },
    ],
    summary: [
      "Subject pronouns: yo, tú (vos), usted, él/ella; nosotros, vosotros (Spain), ustedes, ellos/ellas.",
      "Latin America uses ustedes for all plural 'you'; Spain splits vosotros (informal) / ustedes (formal).",
      "The verb ending shows the subject, so Spanish usually drops the subject pronoun (use it only for emphasis).",
      "Regular present endings — hablar: -o -as -a -amos -áis -an; comer/vivir share endings except nosotros/vosotros.",
      "vos has its own forms: vos hablás, comés, vivís, sos.",
      "ser (soy, eres/sos, es, somos, sois, son) = identity, origin, profession. Negate with no before the verb.",
    ],
    exercises: [
      { id: "a1-03-ex1", kind: "fill", title: "Conjugate in the present",
        instructions: "Write the correct present-tense form.",
        items: [
          { prompt: "yo (hablar) ______ español", answer: ["hablo"], hint: "-ar, yo", explain: "hablar → yo hablo." },
          { prompt: "nosotros (comer) ______ en casa", answer: ["comemos"], hint: "-er, nosotros", explain: "comer → nosotros comemos." },
          { prompt: "ella (vivir) ______ en Lima", answer: ["vive"], hint: "-ir, él/ella", explain: "vivir → ella vive." },
          { prompt: "ellos (trabajar) ______ mucho", answer: ["trabajan"], hint: "-ar, ellos", explain: "trabajar → ellos trabajan." },
          { prompt: "vos (escribir) ______ bien", answer: ["escribís"], hint: "vos, -ir → -ís", explain: "vos escribís (stress on the last syllable)." },
        ] },
      { id: "a1-03-ex2", kind: "fill", title: "The verb ser",
        instructions: "Complete with the correct form of ser.",
        items: [
          { prompt: "Yo ______ estudiante.", answer: ["soy"], hint: "yo", explain: "yo soy." },
          { prompt: "¿De dónde ______ tú?", answer: ["eres"], hint: "tú", explain: "tú eres (vos: sos)." },
          { prompt: "Nosotros ______ amigos.", answer: ["somos"], hint: "nosotros", explain: "nosotros somos." },
          { prompt: "Ellos ______ médicos.", answer: ["son"], hint: "ellos", explain: "ellos son." },
        ] },
      { id: "a1-03-ex3", kind: "mcq", title: "Grammar choices",
        instructions: "Choose the correct option.",
        items: [
          { q: "Which is the standard plural 'you' in Latin America?", options: ["vosotros", "ustedes", "vos"], answer: 1, explain: "Latin America uses ustedes for all plural 'you'." },
          { q: "Make it negative: 'Hablo inglés.'", options: ["Hablo no inglés.", "No hablo inglés.", "Hablo inglés no."], answer: 1, explain: "no goes directly before the verb." },
          { q: "Why can Spanish omit 'yo' in 'Hablo español'?", options: ["It's optional decoration", "The ending -o already means 'I'", "It's a mistake to omit it"], answer: 1, explain: "The verb ending identifies the subject." },
          { q: "vos hablás corresponds to…", options: ["tú hablas", "usted habla", "nosotros hablamos"], answer: 0, explain: "vos is the informal singular, equivalent to tú." },
        ] },
      { id: "a1-03-ex4", kind: "translate", title: "Translate (ES ↔ EN)",
        instructions: "Translate each sentence.",
        items: [
          { prompt: "I study and work.", direction: "en-es", answer: ["estudio y trabajo"], note: "Drop the subject pronoun." },
          { prompt: "Where do you (tú) live?", direction: "en-es", answer: ["¿dónde vives?", "donde vives", "¿dónde vivís?"], note: "vos: ¿dónde vivís?" },
          { prompt: "Ella es profesora.", direction: "es-en", answer: ["she is a teacher", "she's a teacher", "she is a professor"], note: "No article before the profession with ser." },
          { prompt: "No somos de aquí.", direction: "es-en", answer: ["we are not from here", "we aren't from here", "we're not from here"], note: "" },
        ] },
      { id: "a1-03-ex5", kind: "flashcards", title: "Verb recall", instructions: "Recall the meaning, then grade yourself.",
        items: [
          { front: "hablar", back: "to speak / talk" }, { front: "comer", back: "to eat" },
          { front: "vivir", back: "to live" }, { front: "aprender", back: "to learn" },
          { front: "escribir", back: "to write" }, { front: "ser", back: "to be (identity)" },
        ] },
    ],
  };

  document.dispatchEvent(new Event("sp-content-ready"));
})();
