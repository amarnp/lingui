/* =============================================================================
   vocab-l04.js — dictionary entries for Lesson 4 (ser vs. estar; nationalities
   and professions). estar carries a `conjugation` block with the present
   indicative. Extends window.SP_CONTENT.vocab.
   ========================================================================== */
(function () {
  const C = (window.SP_CONTENT = window.SP_CONTENT || {});
  const V = (C.vocab = C.vocab || {});
  function add(slug, e) { e.slug = slug; V[slug] = e; }

  /* ---------- The verb estar ---------- */
  add("estar", {
    word: "estar", pos: "verbo copulativo (irregular)", gender: null, plural: null, pron: "/esˈtaɾ/",
    definition: "To be — used for location, temporary states, physical/emotional condition, health, and the result of a change. Contrast with ser (identity, origin, inherent qualities).",
    register: "neutral",
    examples: [{ es: "Estoy en casa.", en: "I am at home." },
               { es: "¿Cómo estás?", en: "How are you?" },
               { es: "La sopa está caliente.", en: "The soup is hot (right now)." }],
    etymology: "From Latin stare ('to stand, to stay'), which is why estar leans toward states and location rather than essence.",
    synonyms: ["hallarse (formal, 'to be located')", "encontrarse"], antonyms: [],
    dialect: "The yo form estoy and the accented forms (estás, está, están) are irregular; the stress falls on the ending. With vos the form is estás (same as tú).",
    family: ["estado", "estancia", "estable"], lessons: ["a1-04"],
    conjugation: { label: "Presente de indicativo — estar (irregular)",
      rows: [["yo", "estoy"], ["tú / vos", "estás"], ["él, ella, usted", "está"],
             ["nosotros/as", "estamos"], ["vosotros/as", "estáis"], ["ellos/as, ustedes", "están"]] },
  });

  /* ---------- Grammatical / thematic nouns ---------- */
  add("nacionalidad", {
    word: "nacionalidad", pos: "sustantivo, f.", gender: "f.", plural: "nacionalidades", pron: "/na.sjo.na.liˈðað/",
    definition: "Nationality; the country or nation a person belongs to.",
    register: "neutral",
    examples: [{ es: "¿Cuál es tu nacionalidad?", en: "What is your nationality?" },
               { es: "Tengo la nacionalidad mexicana.", en: "I have Mexican nationality." }],
    etymology: "From nación ('nation'), from Latin natio ('birth, people'), from nasci ('to be born').",
    synonyms: ["origen (context-dependent)"], antonyms: [],
    dialect: "Adjectives of nationality are written in lowercase in Spanish (mexicano, not *Mexicano), even though the country name (México) is capitalized.",
    family: ["nación", "nacional", "nacer"], lessons: ["a1-04"], conjugation: null,
  });
  add("profesion", {
    word: "profesión", pos: "sustantivo, f.", gender: "f.", plural: "profesiones", pron: "/pɾo.feˈsjon/",
    definition: "Profession, occupation; the job or career someone practices.",
    register: "neutral",
    examples: [{ es: "¿Cuál es su profesión?", en: "What is your (formal) profession?" },
               { es: "La medicina es una profesión exigente.", en: "Medicine is a demanding profession." }],
    etymology: "From Latin professio ('public declaration'), from profiteri ('to declare openly').",
    synonyms: ["oficio", "ocupación", "trabajo"], antonyms: [],
    dialect: "With ser, professions take NO indefinite article: Soy médico (not *Soy un médico), unless the noun is modified: Soy un médico excelente.",
    family: ["profesional", "profesor", "profesar"], lessons: ["a1-04"], conjugation: null,
  });

  /* ---------- Nationalities (adjectives; two- or one-ending) ---------- */
  add("mexicano", {
    word: "mexicano, mexicana", pos: "adjetivo / sustantivo", gender: "m. (f. mexicana)", plural: "mexicanos / mexicanas", pron: "/me.xiˈka.no/",
    definition: "Mexican; of or from Mexico.",
    register: "neutral",
    examples: [{ es: "Soy mexicano.", en: "I am Mexican (m.)." },
               { es: "Ella es mexicana.", en: "She is Mexican (f.)." }],
    etymology: "From México, from Nahuatl Mēxihco. The x is pronounced /x/ (like the j in juego), a spelling preserved for historical reasons.",
    synonyms: [], antonyms: [],
    dialect: "The RAE prefers the spelling México / mexicano with x (pronounced /x/); the older Méjico / mejicano is now rare.",
    family: ["México", "mexicanismo"], lessons: ["a1-04"], conjugation: null,
  });
  add("argentino", {
    word: "argentino, argentina", pos: "adjetivo / sustantivo", gender: "m. (f. argentina)", plural: "argentinos / argentinas", pron: "/aɾ.xenˈti.no/",
    definition: "Argentine, Argentinian; of or from Argentina.",
    register: "neutral",
    examples: [{ es: "Mi amigo es argentino.", en: "My friend is Argentine." },
               { es: "Ellas son argentinas.", en: "They (f.) are Argentine." }],
    etymology: "From Argentina, from Latin argentum ('silver'), a name tied to the Río de la Plata ('River of Silver').",
    synonyms: [], antonyms: [],
    dialect: "In Argentina the informal address is vos, and yeísmo rehilado makes ll/y sound like 'sh': argentino stays regular, but you will hear this accent widely.",
    family: ["Argentina"], lessons: ["a1-04"], conjugation: null,
  });
  add("colombiano", {
    word: "colombiano, colombiana", pos: "adjetivo / sustantivo", gender: "m. (f. colombiana)", plural: "colombianos / colombianas", pron: "/ko.lomˈbja.no/",
    definition: "Colombian; of or from Colombia.",
    register: "neutral",
    examples: [{ es: "Somos colombianos.", en: "We are Colombian." },
               { es: "Una escritora colombiana.", en: "A Colombian writer (f.)." }],
    etymology: "From Colombia, named after Cristóbal Colón (Christopher Columbus).",
    synonyms: [], antonyms: [],
    dialect: "Spelled with mb (Colombia), unlike English 'Columbia'. In much of Colombia usted is used even affectionately.",
    family: ["Colombia"], lessons: ["a1-04"], conjugation: null,
  });
  add("espanol", {
    word: "español, española", pos: "adjetivo / sustantivo", gender: "m. (f. española)", plural: "españoles / españolas", pron: "/es.paˈɲol/",
    definition: "Spanish; of or from Spain. Also the name of the language (el español).",
    register: "neutral",
    examples: [{ es: "Él es español, de Madrid.", en: "He is Spanish, from Madrid." },
               { es: "Hablo español.", en: "I speak Spanish." }],
    etymology: "From Provençal espaignol, from Medieval Latin Hispaniolus ('of Hispania').",
    synonyms: ["castellano (for the language)"], antonyms: [],
    dialect: "For the language, español and castellano are both used; castellano is preferred in much of South America and in Spain's regional contexts.",
    family: ["España", "españolizar"], lessons: ["a1-04"], conjugation: null,
  });
  add("estadounidense", {
    word: "estadounidense", pos: "adjetivo / sustantivo (invariable en género)", gender: "m./f. (same form)", plural: "estadounidenses", pron: "/es.ta.ðo.u.niˈðen.se/",
    definition: "American, of or from the United States (of America).",
    register: "neutral",
    examples: [{ es: "Soy estadounidense.", en: "I am American (from the U.S.)." },
               { es: "Dos turistas estadounidenses.", en: "Two American tourists." }],
    etymology: "From Estados Unidos ('United States') + -ense; a precise term coined to distinguish U.S. citizens from other Americans.",
    synonyms: ["norteamericano", "americano (loose usage)"], antonyms: [],
    dialect: "estadounidense is the exact, neutral term. americano properly means 'of the American continent'; using it for 'U.S.' is common colloquially but imprecise. Like other -ense adjectives, it has ONE form for both genders.",
    family: ["Estados Unidos", "norteamericano"], lessons: ["a1-04"], conjugation: null,
  });
  add("chileno", {
    word: "chileno, chilena", pos: "adjetivo / sustantivo", gender: "m. (f. chilena)", plural: "chilenos / chilenas", pron: "/tʃiˈle.no/",
    definition: "Chilean; of or from Chile.",
    register: "neutral",
    examples: [{ es: "Pablo Neruda fue chileno.", en: "Pablo Neruda was Chilean." },
               { es: "La cordillera chilena.", en: "The Chilean mountain range." }],
    etymology: "From Chile, a name of debated Indigenous origin (possibly Quechua or Mapudungun).",
    synonyms: [], antonyms: [],
    dialect: "Chilean Spanish is known for rapid speech, aspirated s (/h/), and vocabulary such as cachai ('you get it?').",
    family: ["Chile"], lessons: ["a1-04"], conjugation: null,
  });
  add("peruano", {
    word: "peruano, peruana", pos: "adjetivo / sustantivo", gender: "m. (f. peruana)", plural: "peruanos / peruanas", pron: "/peˈɾwa.no/",
    definition: "Peruvian; of or from Peru.",
    register: "neutral",
    examples: [{ es: "La comida peruana es famosa.", en: "Peruvian food is famous." },
               { es: "Ellos son peruanos.", en: "They are Peruvian." }],
    etymology: "From Perú, a name likely derived from that of a local ruler or river encountered by early Spanish explorers.",
    synonyms: [], antonyms: [],
    dialect: "Lima Spanish is often taken as a clear, neutral Latin American reference accent.",
    family: ["Perú"], lessons: ["a1-04"], conjugation: null,
  });

  /* ---------- Professions (two-ending, one-ending, invariable) ---------- */
  add("medico", {
    word: "médico, médica", pos: "sustantivo, m./f.", gender: "m. (f. médica)", plural: "médicos / médicas", pron: "/ˈme.ði.ko/",
    definition: "Doctor, physician.",
    register: "neutral",
    examples: [{ es: "Mi madre es médica.", en: "My mother is a doctor." },
               { es: "Soy médico.", en: "I am a doctor." }],
    etymology: "From Latin medicus, from mederi ('to heal').",
    synonyms: ["doctor, doctora", "facultativo (formal)"], antonyms: [],
    dialect: "The feminine médica is fully standard and recommended by the RAE. doctor/doctora is also common, and el/la doctor(a) doubles as a title.",
    family: ["medicina", "medicar"], lessons: ["a1-04"], conjugation: null,
  });
  add("profesor", {
    word: "profesor, profesora", pos: "sustantivo, m./f.", gender: "m. (f. profesora)", plural: "profesores / profesoras", pron: "/pɾo.feˈsoɾ/",
    definition: "Teacher, professor, instructor.",
    register: "neutral",
    examples: [{ es: "Ella es profesora de español.", en: "She is a Spanish teacher." },
               { es: "Mis profesores son buenos.", en: "My teachers are good." }],
    etymology: "From Latin professor ('one who declares publicly, teacher'), from profiteri.",
    synonyms: ["maestro, maestra (esp. school)", "docente"], antonyms: ["alumno", "estudiante"],
    dialect: "maestro/a often refers to a primary-school teacher; profesor/a to secondary/university. docente is the neutral, institutional term.",
    family: ["profesión", "profesorado"], lessons: ["a1-04"], conjugation: null,
  });
  add("ingeniero", {
    word: "ingeniero, ingeniera", pos: "sustantivo, m./f.", gender: "m. (f. ingeniera)", plural: "ingenieros / ingenieras", pron: "/in.xeˈnje.ɾo/",
    definition: "Engineer.",
    register: "neutral",
    examples: [{ es: "Mi hermana es ingeniera.", en: "My sister is an engineer." },
               { es: "Trabajo como ingeniero.", en: "I work as an engineer." }],
    etymology: "From ingenio ('ingenuity, engine'), from Latin ingenium ('natural talent').",
    synonyms: [], antonyms: [],
    dialect: "The feminine ingeniera is standard. In several countries Ingeniero/a (abbrev. Ing.) is used as a courtesy title before the name.",
    family: ["ingeniería", "ingenio"], lessons: ["a1-04"], conjugation: null,
  });
  add("abogado", {
    word: "abogado, abogada", pos: "sustantivo, m./f.", gender: "m. (f. abogada)", plural: "abogados / abogadas", pron: "/a.βoˈɣa.ðo/",
    definition: "Lawyer, attorney.",
    register: "neutral",
    examples: [{ es: "Su padre es abogado.", en: "His/her father is a lawyer." },
               { es: "Necesito una abogada.", en: "I need a lawyer (f.)." }],
    etymology: "From Latin advocatus ('one called to aid, advocate'), from advocare.",
    synonyms: ["letrado, letrada (formal)", "jurista"], antonyms: [],
    dialect: "The feminine abogada is fully standard.",
    family: ["abogacía", "abogar"], lessons: ["a1-04"], conjugation: null,
  });
  add("enfermero", {
    word: "enfermero, enfermera", pos: "sustantivo, m./f.", gender: "m. (f. enfermera)", plural: "enfermeros / enfermeras", pron: "/en.feɾˈme.ɾo/",
    definition: "Nurse.",
    register: "neutral",
    examples: [{ es: "Él es enfermero.", en: "He is a nurse." },
               { es: "Las enfermeras trabajan de noche.", en: "The nurses work at night." }],
    etymology: "From enfermo ('sick'), from Latin infirmus ('not firm, weak').",
    synonyms: [], antonyms: [],
    dialect: "The masculine enfermero is standard and increasingly common as the profession diversifies.",
    family: ["enfermo", "enfermedad", "enfermería"], lessons: ["a1-04"], conjugation: null,
  });
  add("estudiante", {
    word: "estudiante", pos: "sustantivo, m./f. (invariable en género)", gender: "m./f. (same form)", plural: "estudiantes", pron: "/es.tuˈðjan.te/",
    definition: "Student.",
    register: "neutral",
    examples: [{ es: "Soy estudiante de medicina.", en: "I am a medical student." },
               { es: "Las estudiantes están en clase.", en: "The (female) students are in class." }],
    etymology: "From the present participle of estudiar ('to study'), from Latin studere.",
    synonyms: ["alumno, alumna", "aprendiz"], antonyms: ["profesor", "maestro"],
    dialect: "estudiante has one form for both genders; the article shows gender: el estudiante / la estudiante. alumno/a is more common for school pupils.",
    family: ["estudiar", "estudio"], lessons: ["a1-04"], conjugation: null,
  });

  document.dispatchEvent(new Event("sp-content-ready"));
})();
