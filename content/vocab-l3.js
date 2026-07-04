/* =============================================================================
   vocab-l3.js — dictionary entries for Lesson 3 (subject pronouns and the
   regular present tense, plus ser). Verbs include a `conjugation` block with
   the present indicative. Extends window.SP_CONTENT.vocab.
   ========================================================================== */
(function () {
  const C = (window.SP_CONTENT = window.SP_CONTENT || {});
  const V = (C.vocab = C.vocab || {});
  function add(slug, e) { e.slug = slug; V[slug] = e; }

  /* ---------- Subject pronouns ---------- */
  add("yo", {
    word: "yo", pos: "pronombre personal (1.ª sg.)", gender: null, plural: "nosotros/nosotras", pron: "/ʝo/",
    definition: "First-person singular subject pronoun; 'I'.",
    register: "neutral",
    examples: [{ es: "Yo hablo español.", en: "I speak Spanish." }],
    etymology: "From Latin ego.",
    synonyms: [], antonyms: [],
    dialect: "Pronounced with a soft 'y' in most regions; in the Río de la Plata yo sounds like 'sho' (yeísmo rehilado / sheísmo).",
    family: ["mí", "me", "conmigo"], lessons: ["a1-03"], conjugation: null,
  });
  add("tu-pron", {
    word: "tú", pos: "pronombre personal (2.ª sg., informal)", gender: null, plural: "vosotros / ustedes", pron: "/tu/",
    definition: "Informal second-person singular subject pronoun; 'you'. (Accent distinguishes it from tu, 'your'.)",
    register: "informal",
    examples: [{ es: "¿Tú hablas inglés?", en: "Do you speak English?" }],
    etymology: "From Latin tu.",
    synonyms: ["vos (regional)"], antonyms: ["usted"],
    dialect: "Default informal address in Mexico, Colombia, Peru, the Caribbean and Spain. Replaced by vos in Argentina, Uruguay, Paraguay and much of Central America.",
    family: ["te", "ti", "contigo", "tuyo"], lessons: ["a1-03"], conjugation: null,
  });
  add("vos", {
    word: "vos", pos: "pronombre personal (2.ª sg., informal regional)", gender: null, plural: "ustedes", pron: "/bos/",
    definition: "Informal second-person singular pronoun used instead of tú in many regions; 'you'.",
    register: "informal (regional standard)",
    examples: [{ es: "Vos hablás muy bien.", en: "You speak very well." },
               { es: "¿De dónde sos vos?", en: "Where are you from?" }],
    etymology: "From Latin vos (originally plural/polite); voseo preserves an older Peninsular usage that disappeared in Spain.",
    synonyms: ["tú"], antonyms: ["usted"],
    dialect: "Standard in Argentina, Uruguay, Paraguay and Central America; also widespread in Colombia (Medellín), Chile and parts of Central America. Has its own verb forms: vos hablás, comés, vivís, sos.",
    family: [], lessons: ["a1-03"], conjugation: null,
  });
  add("usted", {
    word: "usted", pos: "pronombre personal (2.ª sg., formal)", gender: null, plural: "ustedes", pron: "/usˈteð/",
    definition: "Formal second-person singular pronoun; 'you' (polite). Takes third-person verb forms. Abbrev. Ud./Vd.",
    register: "formal / respectful",
    examples: [{ es: "¿Cómo está usted?", en: "How are you? (formal)" }],
    etymology: "Contraction of vuestra merced ('your grace'), which is why it takes 3rd-person verb endings.",
    synonyms: [], antonyms: ["tú", "vos"],
    dialect: "In Colombia (esp. Bogotá/Antioquia) and Costa Rica, usted is also used affectionately among family and friends, not only formally.",
    family: ["ustedes"], lessons: ["a1-03"], conjugation: null,
  });
  add("el-pron", {
    word: "él", pos: "pronombre personal (3.ª sg. m.)", gender: "m.", plural: "ellos", pron: "/el/",
    definition: "Third-person masculine singular subject pronoun; 'he, it'. (Accent distinguishes it from el, 'the'.)",
    register: "neutral",
    examples: [{ es: "Él es médico.", en: "He is a doctor." }],
    etymology: "From Latin ille.",
    synonyms: [], antonyms: ["ella"],
    dialect: "",
    family: ["ella", "ellos", "ellas"], lessons: ["a1-03"], conjugation: null,
  });
  add("ella", {
    word: "ella", pos: "pronombre personal (3.ª sg. f.)", gender: "f.", plural: "ellas", pron: "/ˈe.ʝa/",
    definition: "Third-person feminine singular subject pronoun; 'she, it'.",
    register: "neutral",
    examples: [{ es: "Ella vive en Lima.", en: "She lives in Lima." }],
    etymology: "From Latin illa.",
    synonyms: [], antonyms: ["él"],
    dialect: "",
    family: ["él", "ellos", "ellas"], lessons: ["a1-03"], conjugation: null,
  });
  add("nosotros", {
    word: "nosotros", pos: "pronombre personal (1.ª pl.)", gender: "m. (f. nosotras)", plural: null, pron: "/noˈso.tɾos/",
    definition: "First-person plural subject pronoun; 'we'. Feminine nosotras for an all-female group.",
    register: "neutral",
    examples: [{ es: "Nosotros estudiamos juntos.", en: "We study together." }],
    etymology: "From nos + otros ('we others'), reinforcing the plural.",
    synonyms: [], antonyms: [],
    dialect: "A mixed group takes the masculine nosotros.",
    family: ["nos", "nosotras"], lessons: ["a1-03"], conjugation: null,
  });
  add("ustedes", {
    word: "ustedes", pos: "pronombre personal (2.ª pl.)", gender: null, plural: null, pron: "/usˈte.ðes/",
    definition: "Second-person plural pronoun; 'you (all)'. Takes third-person plural verb forms. Abbrev. Uds./Vds.",
    register: "neutral in Latin America; formal in Spain",
    examples: [{ es: "¿Ustedes hablan español?", en: "Do you (all) speak Spanish?" }],
    etymology: "Plural of usted (from vuestras mercedes).",
    synonyms: [], antonyms: [],
    dialect: "KEY DIFFERENCE: in Latin America ustedes is the ONLY plural 'you' (formal and informal alike). In Spain, ustedes is formal and vosotros is the informal plural.",
    family: ["usted", "vosotros"], lessons: ["a1-03"], conjugation: null,
  });
  add("vosotros", {
    word: "vosotros", pos: "pronombre personal (2.ª pl., informal — Spain)", gender: "m. (f. vosotras)", plural: null, pron: "/boˈso.tɾos/",
    definition: "Informal second-person plural pronoun; 'you (all)'. Used in Spain.",
    register: "informal (Peninsular Spanish)",
    examples: [{ es: "¿Vosotros venís a la fiesta?", en: "Are you (all) coming to the party?" }],
    etymology: "From vos + otros.",
    synonyms: ["ustedes (in LatAm)"], antonyms: [],
    dialect: "Not used in Latin America, where ustedes covers all plural 'you'. Has its own verb forms: vosotros habláis, coméis, vivís, sois.",
    family: ["vos", "vosotras"], lessons: ["a1-03"], conjugation: null,
  });
  add("ellos", {
    word: "ellos", pos: "pronombre personal (3.ª pl. m.)", gender: "m. (f. ellas)", plural: null, pron: "/ˈe.ʝos/",
    definition: "Third-person masculine (or mixed) plural subject pronoun; 'they'.",
    register: "neutral",
    examples: [{ es: "Ellos trabajan en el hospital.", en: "They work at the hospital." }],
    etymology: "From Latin illos.",
    synonyms: [], antonyms: [],
    dialect: "A mixed-gender group takes ellos; ellas only for all-female groups.",
    family: ["ellas", "él", "ella"], lessons: ["a1-03"], conjugation: null,
  });

  /* ---------- Regular verbs (with present indicative) ---------- */
  add("hablar", {
    word: "hablar", pos: "verbo (1.ª conj. -ar), transitivo/intransitivo", gender: null, plural: null, pron: "/aˈβlaɾ/",
    definition: "To speak, to talk; to say something using language.",
    register: "neutral",
    examples: [{ es: "Hablo español e inglés.", en: "I speak Spanish and English." },
               { es: "Hablamos por teléfono ayer.", en: "We spoke on the phone yesterday." }],
    etymology: "From Latin fabulari ('to converse, to tell tales'), via popular fablar; the initial f became a silent h.",
    synonyms: ["conversar", "platicar (Mexico/C. America)", "charlar", "decir"], antonyms: ["callar"],
    dialect: "platicar is the everyday word for 'to chat' in Mexico and Central America; charlar is more common in Spain and the Southern Cone.",
    family: ["habla", "hablante", "hablador"], lessons: ["a1-03"],
    conjugation: { label: "Presente de indicativo — hablar (model -AR)",
      rows: [["yo", "hablo"], ["tú / vos", "hablas / hablás"], ["él, ella, usted", "habla"],
             ["nosotros/as", "hablamos"], ["vosotros/as", "habláis"], ["ellos/as, ustedes", "hablan"]] },
  });
  add("comer", {
    word: "comer", pos: "verbo (2.ª conj. -er), transitivo/intransitivo", gender: null, plural: null, pron: "/koˈmeɾ/",
    definition: "To eat; to take in food. As a noun, el comer / la comida ('eating; food; a meal').",
    register: "neutral",
    examples: [{ es: "Como fruta todos los días.", en: "I eat fruit every day." },
               { es: "¿Dónde comemos hoy?", en: "Where shall we eat today?" }],
    etymology: "From Latin comedere ('to eat up'), from com- + edere ('to eat').",
    synonyms: ["almorzar", "cenar", "ingerir (formal)"], antonyms: ["ayunar"],
    dialect: "la comida means 'lunch' in much of Mexico but 'food/meal' generally; almuerzo is 'lunch' in most of South America.",
    family: ["comida", "comedor", "comestible"], lessons: ["a1-03"],
    conjugation: { label: "Presente de indicativo — comer (model -ER)",
      rows: [["yo", "como"], ["tú / vos", "comes / comés"], ["él, ella, usted", "come"],
             ["nosotros/as", "comemos"], ["vosotros/as", "coméis"], ["ellos/as, ustedes", "comen"]] },
  });
  add("vivir", {
    word: "vivir", pos: "verbo (3.ª conj. -ir), intransitivo/transitivo", gender: null, plural: null, pron: "/biˈβiɾ/",
    definition: "To live; to be alive; to reside; to experience.",
    register: "neutral",
    examples: [{ es: "Vivo en Bogotá.", en: "I live in Bogotá." },
               { es: "Viven una vida tranquila.", en: "They live a quiet life." }],
    etymology: "From Latin vivere.",
    synonyms: ["residir", "habitar", "existir"], antonyms: ["morir"],
    dialect: "vivir en + city/country for residence. Note -er and -ir verbs differ only in the nosotros/vosotros forms.",
    family: ["vida", "vivo", "vivienda", "convivir"], lessons: ["a1-03"],
    conjugation: { label: "Presente de indicativo — vivir (model -IR)",
      rows: [["yo", "vivo"], ["tú / vos", "vives / vivís"], ["él, ella, usted", "vive"],
             ["nosotros/as", "vivimos"], ["vosotros/as", "vivís"], ["ellos/as, ustedes", "viven"]] },
  });
  add("estudiar", {
    word: "estudiar", pos: "verbo (1.ª conj. -ar), transitivo/intransitivo", gender: null, plural: null, pron: "/es.tuˈðjaɾ/",
    definition: "To study; to learn about a subject; to be a student.",
    register: "neutral",
    examples: [{ es: "Estudio medicina.", en: "I study medicine." },
               { es: "Estudiamos español juntos.", en: "We study Spanish together." }],
    etymology: "From Latin studere ('to apply oneself, be eager').",
    synonyms: ["aprender", "cursar"], antonyms: [],
    dialect: "",
    family: ["estudio", "estudiante", "estudioso"], lessons: ["a1-03"],
    conjugation: { label: "Presente — estudiar",
      rows: [["yo", "estudio"], ["tú / vos", "estudias / estudiás"], ["él, ella, usted", "estudia"],
             ["nosotros/as", "estudiamos"], ["vosotros/as", "estudiáis"], ["ellos/as, ustedes", "estudian"]] },
  });
  add("trabajar", {
    word: "trabajar", pos: "verbo (1.ª conj. -ar), intransitivo/transitivo", gender: null, plural: null, pron: "/tɾa.βaˈxaɾ/",
    definition: "To work; to be employed; to function.",
    register: "neutral",
    examples: [{ es: "Trabajo en una oficina.", en: "I work in an office." }],
    etymology: "From Vulgar Latin tripaliare ('to torture', from tripalium, an instrument of torture) — a striking semantic shift from 'torment' to 'labor'.",
    synonyms: ["laborar", "currar (Spain, coll.)", "chambear (Mexico, coll.)"], antonyms: ["descansar", "holgazanear"],
    dialect: "Colloquial 'to work': currar (Spain), chambear (Mexico), laburar (Argentina, from Italian lavorare). The noun: trabajo / chamba (Mex.) / laburo (Arg.).",
    family: ["trabajo", "trabajador", "trabajoso"], lessons: ["a1-03"],
    conjugation: { label: "Presente — trabajar",
      rows: [["yo", "trabajo"], ["tú / vos", "trabajas / trabajás"], ["él, ella, usted", "trabaja"],
             ["nosotros/as", "trabajamos"], ["vosotros/as", "trabajáis"], ["ellos/as, ustedes", "trabajan"]] },
  });
  add("aprender", {
    word: "aprender", pos: "verbo (2.ª conj. -er), transitivo", gender: null, plural: null, pron: "/a.pɾenˈdeɾ/",
    definition: "To learn; to acquire knowledge or a skill.",
    register: "neutral",
    examples: [{ es: "Aprendo español con este curso.", en: "I'm learning Spanish with this course." }],
    etymology: "From Latin apprehendere ('to grasp, seize'), from ad- + prehendere.",
    synonyms: ["estudiar", "instruirse"], antonyms: ["olvidar"],
    dialect: "aprender a + infinitive = 'to learn to (do)': aprendo a leer.",
    family: ["aprendizaje", "aprendiz", "aprendido"], lessons: ["a1-03"],
    conjugation: { label: "Presente — aprender",
      rows: [["yo", "aprendo"], ["tú / vos", "aprendes / aprendés"], ["él, ella, usted", "aprende"],
             ["nosotros/as", "aprendemos"], ["vosotros/as", "aprendéis"], ["ellos/as, ustedes", "aprenden"]] },
  });
  add("escribir", {
    word: "escribir", pos: "verbo (3.ª conj. -ir), transitivo/intransitivo", gender: null, plural: null, pron: "/es.kɾiˈβiɾ/",
    definition: "To write; to compose or set down in writing.",
    register: "neutral",
    examples: [{ es: "Escribo una carta a mi abuela.", en: "I'm writing a letter to my grandmother." }],
    etymology: "From Latin scribere. Note its irregular past participle: escrito.",
    synonyms: ["redactar", "anotar", "componer"], antonyms: ["borrar", "leer"],
    dialect: "Regular in the present; only the participle (escrito) is irregular.",
    family: ["escrito", "escritor", "escritura", "escritorio"], lessons: ["a1-03"],
    conjugation: { label: "Presente — escribir",
      rows: [["yo", "escribo"], ["tú / vos", "escribes / escribís"], ["él, ella, usted", "escribe"],
             ["nosotros/as", "escribimos"], ["vosotros/as", "escribís"], ["ellos/as, ustedes", "escriben"]] },
  });
  add("leer", {
    word: "leer", pos: "verbo (2.ª conj. -er), transitivo/intransitivo", gender: null, plural: null, pron: "/leˈeɾ/",
    definition: "To read; to interpret written text.",
    register: "neutral",
    examples: [{ es: "Leo el periódico por la mañana.", en: "I read the newspaper in the morning." }],
    etymology: "From Latin legere ('to gather, choose, read').",
    synonyms: ["ojear", "repasar"], antonyms: ["escribir"],
    dialect: "Regular in the present; spelling change appears elsewhere (leyó, leyendo). The double e is pronounced as a clear /e.e/.",
    family: ["lectura", "lector", "lectivo", "legible"], lessons: ["a1-03"],
    conjugation: { label: "Presente — leer",
      rows: [["yo", "leo"], ["tú / vos", "lees / leés"], ["él, ella, usted", "lee"],
             ["nosotros/as", "leemos"], ["vosotros/as", "leéis"], ["ellos/as, ustedes", "leen"]] },
  });
  add("ser", {
    word: "ser", pos: "verbo copulativo (irregular) / m.", gender: "m. (as noun: el ser, 'being')", plural: null, pron: "/seɾ/",
    definition: "To be — used for identity, definition, origin, nationality, profession, material, time and inherent qualities. Contrast with estar (states/location).",
    register: "neutral",
    examples: [{ es: "Soy estudiante.", en: "I am a student." },
               { es: "Ella es de México.", en: "She is from Mexico." },
               { es: "Somos amigos.", en: "We are friends." }],
    etymology: "A blend of two Latin verbs: esse ('to be') and sedere ('to sit') — hence the mixed, irregular forms.",
    synonyms: ["existir (the 'to exist' sense)"], antonyms: [],
    dialect: "With vos the form is sos: vos sos. Choosing ser vs. estar is one of the central challenges of early Spanish (developed in Lesson 4).",
    family: ["ser (noun)", "esencia"], lessons: ["a1-03"],
    conjugation: { label: "Presente de indicativo — ser (irregular)",
      rows: [["yo", "soy"], ["tú / vos", "eres / sos"], ["él, ella, usted", "es"],
             ["nosotros/as", "somos"], ["vosotros/as", "sois"], ["ellos/as, ustedes", "son"]] },
  });

  document.dispatchEvent(new Event("sp-content-ready"));
})();
