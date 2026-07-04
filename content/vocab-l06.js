/* =============================================================================
   vocab-l06.js — dictionary entries for Lesson 6 (tener, hay & possession;
   possessive adjectives). Verbs (tener, haber) include a `conjugation` block
   with the present indicative. Extends window.SP_CONTENT.vocab.
   ========================================================================== */
(function () {
  const C = (window.SP_CONTENT = window.SP_CONTENT || {});
  const V = (C.vocab = C.vocab || {});
  function add(slug, e) { e.slug = slug; V[slug] = e; }

  /* ---------- Verbs ---------- */
  add("tener", {
    word: "tener", pos: "verbo (irregular: e→ie, g en 1.ª sg.), transitivo", gender: null, plural: null, pron: "/teˈneɾ/",
    definition: "To have — possession, relationships and physical/mental states; also 'to hold'. Used in many fixed expressions (tener … años for age; tener hambre/sed/frío/calor/sueño/prisa/ganas de).",
    register: "neutral",
    examples: [
      { es: "Tengo dos hermanos.", en: "I have two brothers/siblings." },
      { es: "¿Cuántos años tienes?", en: "How old are you?" },
      { es: "Tenemos mucha hambre.", en: "We are very hungry." },
    ],
    etymology: "From Latin tenere ('to hold, keep'). The stem changes e→ie under stress (tienes) and adds a g in the yo form (tengo).",
    synonyms: ["poseer", "haber (auxiliary/existential)"], antonyms: ["carecer"],
    dialect: "With vos: vos tenés (regular last-syllable stress, no diphthong). Contrast tener (possession) with haber → hay (existence).",
    family: ["tenencia", "contener", "mantener", "obtener"], lessons: ["a1-06"],
    conjugation: { label: "Presente de indicativo — tener (irregular)",
      rows: [["yo", "tengo"], ["tú / vos", "tienes / tenés"], ["él, ella, usted", "tiene"],
             ["nosotros/as", "tenemos"], ["vosotros/as", "tenéis"], ["ellos/as, ustedes", "tienen"]] },
  });
  add("hay", {
    word: "hay", pos: "forma impersonal del verbo haber", gender: null, plural: null, pron: "/ai/",
    definition: "'There is' / 'there are' — the impersonal existential form of haber. Invariable: the same word for singular and plural. States that something exists, usually with an indefinite quantity (un, una, unos, dos, mucho…) or no article.",
    register: "neutral",
    examples: [
      { es: "Hay un libro en la mesa.", en: "There is a book on the table." },
      { es: "Hay tres estudiantes en la clase.", en: "There are three students in the class." },
      { es: "No hay problema.", en: "There is no problem." },
    ],
    etymology: "From Latin habere; the existential hay derives from the medieval ha + the adverb y ('there', from Latin ibi) fused together.",
    synonyms: ["existir (formal)"], antonyms: [],
    dialect: "Always singular — say hay dos libros, NEVER 'han dos libros'. Use hay for existence (indefinite) and estar for the location of something already identified (definite): Hay un banco aquí vs. El banco está aquí.",
    family: ["haber", "había", "habrá"], lessons: ["a1-06"],
    conjugation: { label: "Presente de indicativo — haber (impersonal existential = hay)",
      rows: [["existencial (sg. y pl.)", "hay"], ["pasado", "había / hubo"], ["futuro", "habrá"],
             ["yo (auxiliar)", "he"], ["tú / vos (auxiliar)", "has"], ["nosotros (auxiliar)", "hemos"]] },
  });

  /* ---------- Possessive adjectives ---------- */
  add("mi-pos", {
    word: "mi / mis", pos: "adjetivo posesivo (1.ª sg.)", gender: null, plural: "mis", pron: "/mi/",
    definition: "'My'. Possessive adjective for one owner (yo). Agrees in NUMBER with the thing possessed, not with the owner: mi libro, mis libros. (Unaccented mi — mí with an accent is the pronoun 'me'.)",
    register: "neutral",
    examples: [
      { es: "Mi casa es pequeña.", en: "My house is small." },
      { es: "Mis amigos son de Chile.", en: "My friends are from Chile." },
    ],
    etymology: "From Latin meus/mea via the shortened prenominal form.",
    synonyms: [], antonyms: [],
    dialect: "Only two forms (mi / mis) — it does not change for gender.",
    family: ["mío", "mía", "míos", "mías"], lessons: ["a1-06"], conjugation: null,
  });
  add("tu-pos", {
    word: "tu / tus", pos: "adjetivo posesivo (2.ª sg., informal)", gender: null, plural: "tus", pron: "/tu/",
    definition: "'Your' (informal, tú/vos). Agrees in number with the thing possessed: tu casa, tus casas. (Unaccented tu — tú with an accent is the subject pronoun 'you'.)",
    register: "informal",
    examples: [
      { es: "Tu hermano vive aquí.", en: "Your brother lives here." },
      { es: "¿Dónde están tus llaves?", en: "Where are your keys?" },
    ],
    etymology: "From Latin tuus/tua via the shortened prenominal form.",
    synonyms: [], antonyms: [],
    dialect: "Same possessive tu for both tú and vos: vos tenés tu libro.",
    family: ["tuyo", "tuya", "tuyos", "tuyas"], lessons: ["a1-06"], conjugation: null,
  });
  add("su-pos", {
    word: "su / sus", pos: "adjetivo posesivo (3.ª sg./pl. y formal)", gender: null, plural: "sus", pron: "/su/",
    definition: "'His', 'her', 'its', 'their', or 'your (formal, usted/ustedes)' — su covers all of these. Agrees in number with the thing possessed: su libro, sus libros.",
    register: "neutral",
    examples: [
      { es: "Su casa es grande.", en: "His/Her/Your/Their house is big." },
      { es: "Los estudiantes leen sus libros.", en: "The students read their books." },
    ],
    etymology: "From Latin suus/sua.",
    synonyms: [], antonyms: [],
    dialect: "Ambiguous by design. To disambiguate, Spanish uses de + pronoun after the noun: la casa de él, la casa de ella, la casa de usted, la casa de ellos.",
    family: ["suyo", "suya", "suyos", "suyas"], lessons: ["a1-06"], conjugation: null,
  });
  add("nuestro", {
    word: "nuestro / nuestra / nuestros / nuestras", pos: "adjetivo posesivo (1.ª pl.)", gender: "m. (f. nuestra)", plural: "nuestros / nuestras", pron: "/ˈnwes.tɾo/",
    definition: "'Our'. The only common possessive that agrees in BOTH gender and number with the thing possessed: nuestro coche, nuestra casa, nuestros hijos, nuestras hijas.",
    register: "neutral",
    examples: [
      { es: "Nuestra profesora es de Perú.", en: "Our teacher (f.) is from Peru." },
      { es: "Nuestros abuelos viven en el campo.", en: "Our grandparents live in the countryside." },
    ],
    etymology: "From Latin noster/nostra ('our').",
    synonyms: [], antonyms: [],
    dialect: "Four forms because it agrees in gender and number, unlike mi/tu/su.",
    family: ["nosotros", "nos"], lessons: ["a1-06"], conjugation: null,
  });
  add("vuestro", {
    word: "vuestro / vuestra / vuestros / vuestras", pos: "adjetivo posesivo (2.ª pl., informal — España)", gender: "m. (f. vuestra)", plural: "vuestros / vuestras", pron: "/ˈbwes.tɾo/",
    definition: "'Your (all)' — the informal plural possessive used in Spain, matching vosotros. Agrees in gender and number: vuestro coche, vuestra casa, vuestros libros, vuestras ideas.",
    register: "informal (Peninsular Spanish)",
    examples: [
      { es: "¿Es esta vuestra casa?", en: "Is this your (all) house? (Spain)" },
    ],
    etymology: "From Latin vester/vestra, reshaped as voster/vostra ('your, of you all').",
    synonyms: ["su / sus (in Latin America)"], antonyms: [],
    dialect: "Not used in Latin America: there the plural possessive 'your (all)' is always su/sus, matching ustedes.",
    family: ["vosotros", "su"], lessons: ["a1-06"], conjugation: null,
  });
  add("de-posesion", {
    word: "de", pos: "preposición (posesiva)", gender: null, plural: null, pron: "/de/",
    definition: "'Of' — used to show possession. Spanish has no 's ending: 'Ana's book' becomes el libro de Ana (literally 'the book of Ana'). Also disambiguates su: la casa de ella ('her house').",
    register: "neutral",
    examples: [
      { es: "el libro de Ana", en: "Ana's book" },
      { es: "la casa de mis padres", en: "my parents' house" },
      { es: "¿De quién es esto?", en: "Whose is this?" },
    ],
    etymology: "From Latin de ('from, of, about').",
    synonyms: [], antonyms: [],
    dialect: "de + el contracts to del: el coche del profesor ('the teacher's car'). No contraction with la, los, las.",
    family: ["del", "desde"], lessons: ["a1-06"], conjugation: null,
  });

  /* ---------- Nouns in tener-expressions ---------- */
  add("ano-edad", {
    word: "año", pos: "sustantivo, m.", gender: "m.", plural: "años", pron: "/ˈa.ɲo/",
    definition: "Year. In the age construction tener … años, literally 'to have … years': Tengo veinte años ('I am twenty years old').",
    register: "neutral",
    examples: [
      { es: "Tengo treinta años.", en: "I am thirty years old." },
      { es: "¿Cuántos años tiene tu hermana?", en: "How old is your sister?" },
    ],
    etymology: "From Latin annus ('year'). Note the ñ: año ('year') vs. ano ('anus') — a classic pitfall.",
    synonyms: [], antonyms: [],
    dialect: "Age is expressed with tener, never with ser or estar: never 'soy veinte años'.",
    family: ["anual", "cumpleaños", "aniversario"], lessons: ["a1-06"], conjugation: null,
  });
  add("hambre", {
    word: "hambre", pos: "sustantivo, f.", gender: "f. (takes el in sing.)", plural: "hambres", pron: "/ˈam.bɾe/",
    definition: "Hunger. In the fixed expression tener hambre = 'to be hungry' (literally 'to have hunger').",
    register: "neutral",
    examples: [
      { es: "Tengo hambre.", en: "I'm hungry." },
      { es: "¿Tienes mucha hambre?", en: "Are you very hungry?" },
    ],
    etymology: "From Latin fames; the initial f became a silent h.",
    synonyms: ["apetito"], antonyms: ["saciedad"],
    dialect: "Feminine, but takes el/un in the singular because it starts with a stressed a- (el hambre, un hambre); adjectives stay feminine: mucha hambre. Intensify with tener mucha hambre, not 'muy hambre'.",
    family: ["hambriento", "hambruna"], lessons: ["a1-06"], conjugation: null,
  });
  add("sed", {
    word: "sed", pos: "sustantivo, f.", gender: "f.", plural: "sedes", pron: "/seð/",
    definition: "Thirst. In the fixed expression tener sed = 'to be thirsty' (literally 'to have thirst').",
    register: "neutral",
    examples: [
      { es: "Tengo sed.", en: "I'm thirsty." },
      { es: "Los niños tienen sed.", en: "The children are thirsty." },
    ],
    etymology: "From Latin sitis ('thirst').",
    synonyms: [], antonyms: [],
    dialect: "Intensify with tener mucha sed ('very thirsty'), not 'muy sed' — the intensifier is the adjective mucha, agreeing with the feminine noun.",
    family: ["sediento"], lessons: ["a1-06"], conjugation: null,
  });

  document.dispatchEvent(new Event("sp-content-ready"));
})();
