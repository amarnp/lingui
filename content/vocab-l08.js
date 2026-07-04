/* =============================================================================
   vocab-l08.js — dictionary entries for Lesson 8 (days, months, seasons, dates
   and weather). Days and months are masculine and written lowercase. The
   weather verbs llover and nevar are stem-changing and used impersonally
   (3rd-person singular only). Extends window.SP_CONTENT.vocab.
   ========================================================================== */
(function () {
  const C = (window.SP_CONTENT = window.SP_CONTENT || {});
  const V = (C.vocab = C.vocab || {});
  function add(slug, e) { e.slug = slug; V[slug] = e; }

  /* ---------- Days of the week (masculine, lowercase) ---------- */
  add("lunes", {
    word: "lunes", pos: "sustantivo m.", gender: "m.", plural: "los lunes (invariable)", pron: "/ˈlu.nes/",
    definition: "Monday. The first day of the week in the Spanish-speaking world.",
    register: "neutral",
    examples: [{ es: "El lunes tengo clase.", en: "On Monday I have class." },
               { es: "Los lunes voy al gimnasio.", en: "On Mondays I go to the gym." }],
    etymology: "From Latin dies Lunae ('day of the Moon').",
    synonyms: [], antonyms: [],
    dialect: "Written lowercase, unlike English 'Monday'. The plural is identical (los lunes) because it already ends in -s.",
    family: ["luna", "lunar"], lessons: ["a1-08"], conjugation: null,
  });
  add("martes", {
    word: "martes", pos: "sustantivo m.", gender: "m.", plural: "los martes (invariable)", pron: "/ˈmaɾ.tes/",
    definition: "Tuesday.",
    register: "neutral",
    examples: [{ es: "El martes es mi cumpleaños.", en: "My birthday is on Tuesday." }],
    etymology: "From Latin dies Martis ('day of Mars').",
    synonyms: [], antonyms: [],
    dialect: "Martes 13 (Tuesday the 13th), not Friday the 13th, is the unlucky day in Hispanic culture.",
    family: ["Marte"], lessons: ["a1-08"], conjugation: null,
  });
  add("miercoles", {
    word: "miércoles", pos: "sustantivo m.", gender: "m.", plural: "los miércoles (invariable)", pron: "/ˈmjeɾ.ko.les/",
    definition: "Wednesday.",
    register: "neutral",
    examples: [{ es: "Nos vemos el miércoles.", en: "See you on Wednesday." }],
    etymology: "From Latin dies Mercurii ('day of Mercury').",
    synonyms: [], antonyms: [],
    dialect: "Note the written accent: miércoles.",
    family: ["Mercurio"], lessons: ["a1-08"], conjugation: null,
  });
  add("jueves", {
    word: "jueves", pos: "sustantivo m.", gender: "m.", plural: "los jueves (invariable)", pron: "/ˈxwe.βes/",
    definition: "Thursday.",
    register: "neutral",
    examples: [{ es: "El jueves salgo temprano.", en: "On Thursday I leave early." }],
    etymology: "From Latin dies Iovis ('day of Jupiter/Jove').",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["Júpiter"], lessons: ["a1-08"], conjugation: null,
  });
  add("viernes", {
    word: "viernes", pos: "sustantivo m.", gender: "m.", plural: "los viernes (invariable)", pron: "/ˈbjeɾ.nes/",
    definition: "Friday.",
    register: "neutral",
    examples: [{ es: "Los viernes salgo con amigos.", en: "On Fridays I go out with friends." }],
    etymology: "From Latin dies Veneris ('day of Venus').",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["Venus"], lessons: ["a1-08"], conjugation: null,
  });
  add("sabado", {
    word: "sábado", pos: "sustantivo m.", gender: "m.", plural: "sábados", pron: "/ˈsa.βa.ðo/",
    definition: "Saturday.",
    register: "neutral",
    examples: [{ es: "El sábado descanso.", en: "On Saturday I rest." }],
    etymology: "From Latin sabbatum, from Hebrew shabbāt ('day of rest').",
    synonyms: [], antonyms: [],
    dialect: "Unlike the other days, sábado and domingo do take a plural -s: los sábados, los domingos.",
    family: ["sabático"], lessons: ["a1-08"], conjugation: null,
  });
  add("domingo", {
    word: "domingo", pos: "sustantivo m.", gender: "m.", plural: "domingos", pron: "/doˈmiŋ.ɡo/",
    definition: "Sunday. The last day of the week in the Spanish calendar (the week begins on Monday).",
    register: "neutral",
    examples: [{ es: "Los domingos comemos en familia.", en: "On Sundays we eat as a family." }],
    etymology: "From Latin dies Dominica ('the Lord's day').",
    synonyms: [], antonyms: [],
    dialect: "In the Spanish calendar the week starts on lunes and ends on domingo, so Sunday appears last, not first.",
    family: ["dominical"], lessons: ["a1-08"], conjugation: null,
  });

  /* ---------- Seasons ---------- */
  add("primavera", {
    word: "primavera", pos: "sustantivo f.", gender: "f.", plural: "primaveras", pron: "/pɾi.maˈβe.ɾa/",
    definition: "Spring (the season).",
    register: "neutral",
    examples: [{ es: "En primavera hace buen tiempo.", en: "In spring the weather is nice." }],
    etymology: "From Latin prima ('first') + vera (from ver, 'spring').",
    synonyms: [], antonyms: ["otoño"],
    dialect: "",
    family: ["primaveral"], lessons: ["a1-08"], conjugation: null,
  });
  add("verano", {
    word: "verano", pos: "sustantivo m.", gender: "m.", plural: "veranos", pron: "/beˈɾa.no/",
    definition: "Summer.",
    register: "neutral",
    examples: [{ es: "En verano hace mucho calor.", en: "In summer it is very hot." }],
    etymology: "From Latin veranum (tempus), 'spring/warm season'.",
    synonyms: ["estío (literary)"], antonyms: ["invierno"],
    dialect: "",
    family: ["veraniego", "veranear"], lessons: ["a1-08"], conjugation: null,
  });
  add("otono", {
    word: "otoño", pos: "sustantivo m.", gender: "m.", plural: "otoños", pron: "/oˈto.ɲo/",
    definition: "Autumn, fall.",
    register: "neutral",
    examples: [{ es: "En otoño llueve mucho.", en: "In autumn it rains a lot." }],
    etymology: "From Latin autumnus.",
    synonyms: [], antonyms: ["primavera"],
    dialect: "",
    family: ["otoñal"], lessons: ["a1-08"], conjugation: null,
  });
  add("invierno", {
    word: "invierno", pos: "sustantivo m.", gender: "m.", plural: "inviernos", pron: "/imˈbjeɾ.no/",
    definition: "Winter.",
    register: "neutral",
    examples: [{ es: "En invierno hace frío y nieva.", en: "In winter it is cold and it snows." }],
    etymology: "From Latin hibernum (tempus), 'the winter season'.",
    synonyms: [], antonyms: ["verano"],
    dialect: "",
    family: ["invernal", "invernar"], lessons: ["a1-08"], conjugation: null,
  });

  /* ---------- Time / date words ---------- */
  add("mes", {
    word: "mes", pos: "sustantivo m.", gender: "m.", plural: "meses", pron: "/mes/",
    definition: "Month.",
    register: "neutral",
    examples: [{ es: "Enero es el primer mes del año.", en: "January is the first month of the year." }],
    etymology: "From Latin mensis.",
    synonyms: [], antonyms: [],
    dialect: "Month names are written lowercase in Spanish: enero, febrero…",
    family: ["mensual"], lessons: ["a1-08"], conjugation: null,
  });
  add("ano", {
    word: "año", pos: "sustantivo m.", gender: "m.", plural: "años", pron: "/ˈa.ɲo/",
    definition: "Year.",
    register: "neutral",
    examples: [{ es: "El año 2026.", en: "The year 2026." },
               { es: "Tengo veinte años.", en: "I am twenty years old." }],
    etymology: "From Latin annus. The ñ is essential — ano (without the tilde) means something very different.",
    synonyms: [], antonyms: [],
    dialect: "In dates: el 12 de octubre de 2026 (day de month de year).",
    family: ["anual", "aniversario"], lessons: ["a1-08"], conjugation: null,
  });
  add("fecha", {
    word: "fecha", pos: "sustantivo f.", gender: "f.", plural: "fechas", pron: "/ˈfe.t͡ʃa/",
    definition: "Date (calendar date).",
    register: "neutral",
    examples: [{ es: "¿A qué fecha estamos?", en: "What's the date?" },
               { es: "La fecha de hoy es el 4 de julio.", en: "Today's date is the 4th of July." }],
    etymology: "From the Latin phrase fecha ('done, made'), which closed old letters (fecha en… 'done at…').",
    synonyms: [], antonyms: [],
    dialect: "Format: day de month de year — el 4 de julio de 2026, never month-first as in the US.",
    family: ["fechar"], lessons: ["a1-08"], conjugation: null,
  });
  add("hoy", {
    word: "hoy", pos: "adverbio", gender: null, plural: null, pron: "/oi/",
    definition: "Today.",
    register: "neutral",
    examples: [{ es: "Hoy es lunes.", en: "Today is Monday." }],
    etymology: "From Latin hodie.",
    synonyms: [], antonyms: [],
    dialect: "hoy en día = 'nowadays'.",
    family: ["ayer", "mañana"], lessons: ["a1-08"], conjugation: null,
  });

  /* ---------- Weather nouns ---------- */
  add("tiempo", {
    word: "tiempo", pos: "sustantivo m.", gender: "m.", plural: "tiempos", pron: "/ˈtjem.po/",
    definition: "Weather; also 'time' and grammatical 'tense'. ¿Qué tiempo hace? = 'What's the weather like?'",
    register: "neutral",
    examples: [{ es: "¿Qué tiempo hace hoy?", en: "What's the weather like today?" },
               { es: "Hace buen tiempo.", en: "The weather is nice." }],
    etymology: "From Latin tempus ('time, season').",
    synonyms: ["clima (climate)"], antonyms: [],
    dialect: "tiempo = the weather right now; clima = the general climate of a place. Don't confuse them.",
    family: ["temporal", "temporada"], lessons: ["a1-08"], conjugation: null,
  });
  add("calor", {
    word: "calor", pos: "sustantivo m.", gender: "m.", plural: "calores", pron: "/kaˈloɾ/",
    definition: "Heat, warmth. In weather: hace calor = 'it's hot'; tengo calor = 'I'm hot'.",
    register: "neutral",
    examples: [{ es: "Hoy hace mucho calor.", en: "It's very hot today." }],
    etymology: "From Latin calor.",
    synonyms: [], antonyms: ["frío"],
    dialect: "Standard gender is masculine (el calor); feminine 'la calor' survives in some rural/older speech but is non-standard.",
    family: ["caluroso", "calentar", "caliente"], lessons: ["a1-08"], conjugation: null,
  });
  add("frio", {
    word: "frío", pos: "sustantivo m. / adjetivo", gender: "m.", plural: "fríos", pron: "/ˈfɾi.o/",
    definition: "Cold. In weather: hace frío = 'it's cold'; tengo frío = 'I'm cold'. As an adjective: 'cold'.",
    register: "neutral",
    examples: [{ es: "En invierno hace frío.", en: "In winter it's cold." },
               { es: "El agua está fría.", en: "The water is cold." }],
    etymology: "From Latin frigidus.",
    synonyms: [], antonyms: ["calor"],
    dialect: "",
    family: ["frialdad", "refrigerar", "friolento"], lessons: ["a1-08"], conjugation: null,
  });
  add("sol", {
    word: "sol", pos: "sustantivo m.", gender: "m.", plural: "soles", pron: "/sol/",
    definition: "Sun. In weather: hace sol = 'it's sunny'.",
    register: "neutral",
    examples: [{ es: "Hoy hace sol.", en: "It's sunny today." }],
    etymology: "From Latin sol.",
    synonyms: [], antonyms: ["luna"],
    dialect: "El sol is also the currency of Peru (el sol peruano).",
    family: ["soleado", "solar", "girasol"], lessons: ["a1-08"], conjugation: null,
  });
  add("viento", {
    word: "viento", pos: "sustantivo m.", gender: "m.", plural: "vientos", pron: "/ˈbjen.to/",
    definition: "Wind. In weather: hace viento = 'it's windy'.",
    register: "neutral",
    examples: [{ es: "Hace mucho viento.", en: "It's very windy." }],
    etymology: "From Latin ventus.",
    synonyms: ["brisa (breeze)"], antonyms: [],
    dialect: "",
    family: ["ventoso", "ventilar", "ventana"], lessons: ["a1-08"], conjugation: null,
  });
  add("lluvia", {
    word: "lluvia", pos: "sustantivo f.", gender: "f.", plural: "lluvias", pron: "/ˈʝu.βja/",
    definition: "Rain. Related verb: llover.",
    register: "neutral",
    examples: [{ es: "La lluvia es frecuente en otoño.", en: "Rain is frequent in autumn." }],
    etymology: "From Latin pluvia (the initial pl- became ll- in Spanish).",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["llover", "lluvioso"], lessons: ["a1-08"], conjugation: null,
  });
  add("nieve", {
    word: "nieve", pos: "sustantivo f.", gender: "f.", plural: "nieves", pron: "/ˈnje.βe/",
    definition: "Snow. Related verb: nevar.",
    register: "neutral",
    examples: [{ es: "La nieve cubre las montañas.", en: "Snow covers the mountains." }],
    etymology: "From Latin nix, nivem.",
    synonyms: [], antonyms: [],
    dialect: "In Mexico, la nieve also means a kind of 'sorbet / ice cream'.",
    family: ["nevar", "nevado", "nevada"], lessons: ["a1-08"], conjugation: null,
  });
  add("niebla", {
    word: "niebla", pos: "sustantivo f.", gender: "f.", plural: "nieblas", pron: "/ˈnje.βla/",
    definition: "Fog, mist. In weather: hay niebla = 'it's foggy'.",
    register: "neutral",
    examples: [{ es: "Por la mañana hay niebla.", en: "In the morning it's foggy." }],
    etymology: "From Latin nebula.",
    synonyms: ["neblina", "bruma"], antonyms: [],
    dialect: "niebla is used with hay (existence), not hace: hay niebla, not 'hace niebla'.",
    family: ["neblina", "nublado"], lessons: ["a1-08"], conjugation: null,
  });

  /* ---------- Weather / date verbs ---------- */
  add("hacer-tiempo", {
    word: "hacer (tiempo)", pos: "verbo impersonal (meteorológico)", gender: null, plural: null, pron: "/aˈseɾ/",
    definition: "To be (a certain weather), used impersonally in the 3rd-person singular: hace calor/frío/sol/viento; hace buen/mal tiempo. Also the verb 'to make/do'.",
    register: "neutral",
    examples: [{ es: "Hace buen tiempo.", en: "The weather is nice." },
               { es: "Ayer hizo mucho frío.", en: "Yesterday it was very cold." }],
    etymology: "From Latin facere ('to make, do'). Weather use is impersonal, like French il fait.",
    synonyms: [], antonyms: [],
    dialect: "Only the impersonal 3rd-person form is used for weather: hace calor (never 'hago calor'). To say a person feels hot/cold, use tener: tengo calor, tengo frío.",
    family: ["hecho", "hacedor"], lessons: ["a1-08"],
    conjugation: { label: "Impersonal weather use — hacer (3rd sg. only)",
      rows: [["Present", "hace (calor / frío / sol / viento)"],
             ["Preterite", "hizo (calor / frío…)"],
             ["Imperfect", "hacía (calor / frío…)"]] },
  });
  add("llover", {
    word: "llover", pos: "verbo impersonal (irregular: o→ue)", gender: null, plural: null, pron: "/ʝoˈβeɾ/",
    definition: "To rain. Impersonal verb, used only in the 3rd-person singular: llueve = 'it rains / it's raining'.",
    register: "neutral",
    examples: [{ es: "Llueve mucho en primavera.", en: "It rains a lot in spring." },
               { es: "Está lloviendo.", en: "It's raining (right now)." }],
    etymology: "From Latin pluere; the pl- became ll- and the stem gained the o→ue diphthong.",
    synonyms: ["lloviznar (to drizzle)"], antonyms: [],
    dialect: "Stem-changing o→ue, but only the 3rd-person singular exists because it's impersonal. Related noun: la lluvia.",
    family: ["lluvia", "lluvioso", "llovizna"], lessons: ["a1-08"],
    conjugation: { label: "Impersonal — llover (o→ue, 3rd sg. only)",
      rows: [["Present", "llueve"],
             ["Preterite", "llovió"],
             ["Imperfect", "llovía"],
             ["Gerund", "lloviendo"]] },
  });
  add("nevar", {
    word: "nevar", pos: "verbo impersonal (irregular: e→ie)", gender: null, plural: null, pron: "/neˈβaɾ/",
    definition: "To snow. Impersonal verb, used only in the 3rd-person singular: nieva = 'it snows / it's snowing'.",
    register: "neutral",
    examples: [{ es: "En invierno nieva en las montañas.", en: "In winter it snows in the mountains." },
               { es: "Está nevando.", en: "It's snowing (right now)." }],
    etymology: "From Latin nivare, from nix, nivem ('snow'); the stem takes the e→ie diphthong.",
    synonyms: [], antonyms: [],
    dialect: "Stem-changing e→ie, but only the 3rd-person singular exists because it's impersonal. Related noun: la nieve.",
    family: ["nieve", "nevado", "nevada"], lessons: ["a1-08"],
    conjugation: { label: "Impersonal — nevar (e→ie, 3rd sg. only)",
      rows: [["Present", "nieva"],
             ["Preterite", "nevó"],
             ["Imperfect", "nevaba"],
             ["Gerund", "nevando"]] },
  });

  document.dispatchEvent(new Event("sp-content-ready"));
})();
