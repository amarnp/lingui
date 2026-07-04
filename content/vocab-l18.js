/* =============================================================================
   vocab-l18.js — dictionary entries for Lesson 18 (the near future:
   ir a + infinitivo and future time markers). The verb "ir" itself is owned
   by Lesson 9 and is only LINKED here, not redefined; this file documents the
   periphrastic construction plus the planning / time-marker vocabulary.
   Extends window.SP_CONTENT.vocab.
   ========================================================================== */
(function () {
  const C = (window.SP_CONTENT = window.SP_CONTENT || {});
  const V = (C.vocab = C.vocab || {});
  function add(slug, e) { e.slug = slug; V[slug] = e; }

  /* ---------- The construction ---------- */
  add("ir-a-infinitivo", {
    word: "ir a + infinitivo",
    pos: "perífrasis verbal (futuro inmediato)", gender: null, plural: null,
    pron: "/ˈiɾ‿a‿+ infinitivo/",
    definition: "The near / immediate future: the conjugated verb ir + the preposition a + an infinitive. Expresses plans, intentions and predictions ('going to do something'). It is the everyday, spoken way to talk about the future, far more common than the synthetic future (hablaré).",
    register: "neutral",
    examples: [
      { es: "Voy a estudiar esta noche.", en: "I'm going to study tonight." },
      { es: "Vamos a comer a las dos.", en: "We're going to eat at two." },
      { es: "¿Qué vas a hacer mañana?", en: "What are you going to do tomorrow?" },
      { es: "Va a llover esta tarde.", en: "It's going to rain this afternoon." },
    ],
    etymology: "A grammaticalization of the verb of motion ir ('to go'): 'I go to eat' → 'I am going to eat', paralleling the English 'going to' future. The linking a is obligatory and never omitted.",
    synonyms: ["pensar + infinitivo (intention)", "futuro sintético (hablaré)"], antonyms: [],
    dialect: "Near-universal across the whole Spanish-speaking world for the everyday future; the synthetic future (hablaré) survives mostly for probability/conjecture (Serán las tres, 'It must be three'). With reflexive/object infinitives the pronoun may attach to the infinitive (voy a levantarme) or climb before ir (me voy a levantar) — both correct.",
    family: ["ir", "vamos a"], lessons: ["a1-18"], conjugation: null,
  });

  /* ---------- Time markers ---------- */
  add("manana-adv", {
    word: "mañana", pos: "adverbio (also f. — la mañana, 'morning')", gender: null, plural: null, pron: "/maˈɲa.na/",
    definition: "Tomorrow (adverb). Note the noun la mañana means 'the morning' — same spelling, different function.",
    register: "neutral",
    examples: [
      { es: "Mañana voy a trabajar.", en: "Tomorrow I'm going to work." },
      { es: "Nos vemos mañana.", en: "See you tomorrow." },
    ],
    etymology: "From Latin *maneana ('early'), from mane ('in the morning').",
    synonyms: [], antonyms: ["ayer", "hoy"],
    dialect: "pasado mañana = 'the day after tomorrow'. Don't confuse the adverb mañana ('tomorrow') with la mañana ('the morning'): por la mañana = 'in the morning'.",
    family: ["pasado-manana", "la mañana"], lessons: ["a1-18"], conjugation: null,
  });
  add("pasado-manana", {
    word: "pasado mañana", pos: "locución adverbial", gender: null, plural: null, pron: "/paˈsa.ðo maˈɲa.na/",
    definition: "The day after tomorrow.",
    register: "neutral",
    examples: [{ es: "Pasado mañana vamos a viajar a la costa.", en: "The day after tomorrow we're going to travel to the coast." }],
    etymology: "Literally 'passed tomorrow' (past-participle pasado + mañana).",
    synonyms: [], antonyms: ["anteayer"],
    dialect: "Written as two words. Some regions also say el día después de mañana.",
    family: ["manana-adv"], lessons: ["a1-18"], conjugation: null,
  });
  add("mas-tarde", {
    word: "más tarde", pos: "locución adverbial", gender: null, plural: null, pron: "/mas ˈtaɾ.ðe/",
    definition: "Later, later on (comparative of tarde, 'late').",
    register: "neutral",
    examples: [{ es: "Más tarde vamos a salir.", en: "Later we're going to go out." }],
    etymology: "más ('more') + tarde ('late'), from Latin magis + tarde.",
    synonyms: ["luego", "después"], antonyms: ["más temprano", "antes"],
    dialect: "más tarde (later) contrasts with más temprano ('earlier').",
    family: ["luego", "tarde"], lessons: ["a1-18"], conjugation: null,
  });
  add("proximo", {
    word: "próximo / próxima", pos: "adjetivo", gender: "m. (f. próxima)", plural: "próximos / próximas", pron: "/ˈpɾok.si.mo/",
    definition: "Next, upcoming. Used with time periods for the future: la próxima semana, el próximo mes, el próximo año.",
    register: "neutral",
    examples: [
      { es: "La próxima semana voy a empezar un curso.", en: "Next week I'm going to start a course." },
      { es: "El próximo año vamos a viajar a España.", en: "Next year we're going to travel to Spain." },
    ],
    etymology: "From Latin proximus ('nearest'), superlative of prope ('near').",
    synonyms: ["que viene (la semana que viene)", "siguiente"], antonyms: ["pasado", "anterior"],
    dialect: "Everyday alternative: la semana que viene, el mes que viene, el año que viene ('the coming week/month/year'), very common in speech across all regions.",
    family: ["próximamente", "que viene"], lessons: ["a1-18"], conjugation: null,
  });
  add("dentro-de", {
    word: "dentro de", pos: "locución preposicional (temporal)", gender: null, plural: null, pron: "/ˈden.tɾo ðe/",
    definition: "In, within (a period of time from now): dentro de dos días = 'in two days', dentro de una hora = 'in an hour'.",
    register: "neutral",
    examples: [
      { es: "Dentro de dos días voy a mudarme.", en: "In two days I'm going to move house." },
      { es: "El tren sale dentro de diez minutos.", en: "The train leaves in ten minutes." },
    ],
    etymology: "dentro ('inside', from Latin de intro) + de. The spatial 'inside of' extends to time.",
    synonyms: ["en (en dos días)"], antonyms: ["hace (hace dos días, 'two days ago')"],
    dialect: "For future time both dentro de dos días and en dos días are used; dentro de is felt as slightly more precise.",
    family: ["dentro", "en"], lessons: ["a1-18"], conjugation: null,
  });

  /* ---------- Planning verbs & nouns ---------- */
  add("plan", {
    word: "plan", pos: "sustantivo, m.", gender: "m.", plural: "planes", pron: "/plan/",
    definition: "A plan; an intention or arrangement. hacer planes = 'to make plans'; ¿tienes planes? = 'do you have plans?'.",
    register: "neutral",
    examples: [
      { es: "¿Cuáles son tus planes para el fin de semana?", en: "What are your plans for the weekend?" },
      { es: "Tengo un plan para hoy.", en: "I have a plan for today." },
    ],
    etymology: "From French plan, ultimately from Latin planus ('flat, level').",
    synonyms: ["proyecto", "intención"], antonyms: [],
    dialect: "The colloquial phrase en plan ('like, sort of', to introduce an attitude or example) is very common in Spain and increasingly in Latin America.",
    family: ["planear", "planificar"], lessons: ["a1-18"], conjugation: null,
  });
  add("planear", {
    word: "planear", pos: "verbo (1.ª conj. -ar), transitivo", gender: null, plural: null, pron: "/pla.neˈaɾ/",
    definition: "To plan; to work out in advance. planear + infinitive = 'to plan to (do)'.",
    register: "neutral",
    examples: [
      { es: "Planeamos un viaje a Perú.", en: "We're planning a trip to Peru." },
      { es: "Planeo estudiar medicina.", en: "I plan to study medicine." },
    ],
    etymology: "Derived from plan; note it is regular in the present (planeo, planeas…).",
    synonyms: ["planificar", "organizar", "pensar"], antonyms: ["improvisar"],
    dialect: "planear also means 'to glide' (a bird, a plane) — context disambiguates.",
    family: ["plan", "planificar"], lessons: ["a1-18"],
    conjugation: { label: "Presente — planear",
      rows: [["yo", "planeo"], ["tú / vos", "planeas / planeás"], ["él, ella, usted", "planea"],
             ["nosotros/as", "planeamos"], ["vosotros/as", "planeáis"], ["ellos/as, ustedes", "planean"]] },
  });
  add("pensar-inf", {
    word: "pensar + infinitivo", pos: "perífrasis verbal (intención); pensar: verbo irregular (e→ie)", gender: null, plural: null, pron: "/penˈsaɾ/",
    definition: "To intend / plan to (do something): pienso viajar = 'I intend to travel'. Also querer + infinitive expresses a wish (quiero salir, 'I want to go out'). Both are recognition-level alternatives to ir a + infinitivo for talking about intentions.",
    register: "neutral",
    examples: [
      { es: "Pienso estudiar más este mes.", en: "I intend to study more this month." },
      { es: "¿Qué piensas hacer el próximo año?", en: "What do you intend to do next year?" },
    ],
    etymology: "From Latin pensare ('to weigh, ponder'). pensar is stem-changing (e→ie): pienso, piensas, piensa, pensamos, pensáis, piensan.",
    synonyms: ["querer + infinitivo", "planear + infinitivo", "ir a + infinitivo"], antonyms: [],
    dialect: "pensar en + noun = 'to think about'; pensar que = 'to think that'; pensar + infinitive = 'to intend to'.",
    family: ["pensamiento", "pensativo"], lessons: ["a1-18"],
    conjugation: { label: "Presente de indicativo — pensar (e→ie)",
      rows: [["yo", "pienso"], ["tú / vos", "piensas / pensás"], ["él, ella, usted", "piensa"],
             ["nosotros/as", "pensamos"], ["vosotros/as", "pensáis"], ["ellos/as, ustedes", "piensan"]] },
  });

  document.dispatchEvent(new Event("sp-content-ready"));
})();
