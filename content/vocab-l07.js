/* =============================================================================
   vocab-l07.js — dictionary entries for Lesson 7 (numbers, telling time and
   prices). Number words are invariable-ish forms with no conjugation; costar
   carries a present-indicative block (o>ue stem change). Extends
   window.SP_CONTENT.vocab.
   ========================================================================== */
(function () {
  const C = (window.SP_CONTENT = window.SP_CONTENT || {});
  const V = (C.vocab = C.vocab || {});
  function add(slug, e) { e.slug = slug; V[slug] = e; }

  /* ---------- Cardinal numbers 0–20 ---------- */
  add("cero", {
    word: "cero", pos: "numeral cardinal / m.", gender: "m.", plural: "ceros", pron: "/ˈse.ɾo/",
    definition: "Zero; the number 0. As a noun, 'a zero'.",
    register: "neutral",
    examples: [{ es: "Tengo cero pesos.", en: "I have zero pesos." }],
    etymology: "From Italian zero, from Medieval Latin zephirum, from Arabic ṣifr ('empty, nothing') — the same root as 'cipher'.",
    synonyms: ["nada (informal)"], antonyms: [],
    dialect: "In phone numbers, cero is read digit by digit.",
    family: ["cifra"], lessons: ["a1-07"], conjugation: null,
  });
  add("uno-num", {
    word: "uno", pos: "numeral cardinal / pronombre", gender: "m. (f. una)", plural: null, pron: "/ˈu.no/",
    definition: "One; the number 1. Shortens to un before a masculine noun (un libro) and agrees as una before a feminine noun (una mesa).",
    register: "neutral",
    examples: [{ es: "Tengo un hermano y una hermana.", en: "I have one brother and one sister." },
               { es: "—¿Cuántos quieres? —Uno.", en: "—How many do you want? —One." }],
    etymology: "From Latin unus.",
    synonyms: [], antonyms: [],
    dialect: "The apocope un applies to compounds too: veintiún libros, treinta y un días.",
    family: ["un", "una", "unos", "unas", "primero", "único"], lessons: ["a1-07"], conjugation: null,
  });
  add("dos", {
    word: "dos", pos: "numeral cardinal", gender: null, plural: null, pron: "/dos/",
    definition: "Two; the number 2. Invariable — no gender or number agreement.",
    register: "neutral",
    examples: [{ es: "Son las dos de la tarde.", en: "It's two in the afternoon." }],
    etymology: "From Latin duos (accusative of duo).",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["segundo", "doble", "doce", "veinte"], lessons: ["a1-07"], conjugation: null,
  });
  add("tres", {
    word: "tres", pos: "numeral cardinal", gender: null, plural: null, pron: "/tɾes/",
    definition: "Three; the number 3. Invariable.",
    register: "neutral",
    examples: [{ es: "Tengo tres libros.", en: "I have three books." }],
    etymology: "From Latin tres.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["tercero", "trece", "treinta", "trescientos"], lessons: ["a1-07"], conjugation: null,
  });
  add("cuatro", {
    word: "cuatro", pos: "numeral cardinal", gender: null, plural: null, pron: "/ˈkwa.tɾo/",
    definition: "Four; the number 4. Invariable.",
    register: "neutral",
    examples: [{ es: "Son las cuatro y media.", en: "It's half past four." }],
    etymology: "From Latin quattuor.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["cuarto", "catorce", "cuarenta", "cuatrocientos"], lessons: ["a1-07"], conjugation: null,
  });
  add("cinco", {
    word: "cinco", pos: "numeral cardinal", gender: null, plural: null, pron: "/ˈsiŋ.ko/",
    definition: "Five; the number 5. Invariable.",
    register: "neutral",
    examples: [{ es: "Cuesta cinco euros.", en: "It costs five euros." }],
    etymology: "From Latin quinque.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["quinto", "quince", "cincuenta", "quinientos"], lessons: ["a1-07"], conjugation: null,
  });
  add("seis", {
    word: "seis", pos: "numeral cardinal", gender: null, plural: null, pron: "/seis/",
    definition: "Six; the number 6. Invariable.",
    register: "neutral",
    examples: [{ es: "Son las seis de la mañana.", en: "It's six in the morning." }],
    etymology: "From Latin sex.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["sexto", "dieciséis", "sesenta", "seiscientos"], lessons: ["a1-07"], conjugation: null,
  });
  add("siete", {
    word: "siete", pos: "numeral cardinal", gender: null, plural: null, pron: "/ˈsje.te/",
    definition: "Seven; the number 7. Invariable.",
    register: "neutral",
    examples: [{ es: "El tren sale a las siete.", en: "The train leaves at seven." }],
    etymology: "From Latin septem.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["séptimo", "diecisiete", "setenta", "setecientos"], lessons: ["a1-07"], conjugation: null,
  });
  add("ocho", {
    word: "ocho", pos: "numeral cardinal", gender: null, plural: null, pron: "/ˈo.t͡ʃo/",
    definition: "Eight; the number 8. Invariable.",
    register: "neutral",
    examples: [{ es: "Trabajo ocho horas al día.", en: "I work eight hours a day." }],
    etymology: "From Latin octo.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["octavo", "dieciocho", "ochenta", "ochocientos"], lessons: ["a1-07"], conjugation: null,
  });
  add("nueve", {
    word: "nueve", pos: "numeral cardinal", gender: null, plural: null, pron: "/ˈnwe.βe/",
    definition: "Nine; the number 9. Invariable.",
    register: "neutral",
    examples: [{ es: "Son las nueve de la noche.", en: "It's nine at night." }],
    etymology: "From Latin novem.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["noveno", "diecinueve", "noventa", "novecientos"], lessons: ["a1-07"], conjugation: null,
  });
  add("diez", {
    word: "diez", pos: "numeral cardinal", gender: null, plural: null, pron: "/djes/",
    definition: "Ten; the number 10. Invariable.",
    register: "neutral",
    examples: [{ es: "Cuesta diez pesos.", en: "It costs ten pesos." }],
    etymology: "From Latin decem.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["décimo", "diecinueve", "diezmo"], lessons: ["a1-07"], conjugation: null,
  });
  add("once", {
    word: "once", pos: "numeral cardinal", gender: null, plural: null, pron: "/ˈon.se/",
    definition: "Eleven; the number 11. Invariable.",
    register: "neutral",
    examples: [{ es: "Son las once.", en: "It's eleven o'clock." }],
    etymology: "From Latin undecim.",
    synonyms: [], antonyms: [],
    dialect: "In Chile, tomar once refers to an afternoon tea/snack.",
    family: ["undécimo"], lessons: ["a1-07"], conjugation: null,
  });
  add("doce", {
    word: "doce", pos: "numeral cardinal", gender: null, plural: null, pron: "/ˈdo.se/",
    definition: "Twelve; the number 12. Invariable.",
    register: "neutral",
    examples: [{ es: "A las doce es el mediodía.", en: "At twelve it's noon." }],
    etymology: "From Latin duodecim.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["docena", "duodécimo"], lessons: ["a1-07"], conjugation: null,
  });
  add("trece", {
    word: "trece", pos: "numeral cardinal", gender: null, plural: null, pron: "/ˈtɾe.se/",
    definition: "Thirteen; the number 13. Invariable.",
    register: "neutral",
    examples: [{ es: "Tengo trece años.", en: "I'm thirteen years old." }],
    etymology: "From Latin tredecim.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["tres"], lessons: ["a1-07"], conjugation: null,
  });
  add("catorce", {
    word: "catorce", pos: "numeral cardinal", gender: null, plural: null, pron: "/kaˈtoɾ.se/",
    definition: "Fourteen; the number 14. Invariable.",
    register: "neutral",
    examples: [{ es: "Son las catorce horas.", en: "It's 14:00 (2 p.m.)." }],
    etymology: "From Latin quattuordecim.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["cuatro"], lessons: ["a1-07"], conjugation: null,
  });
  add("quince", {
    word: "quince", pos: "numeral cardinal", gender: null, plural: null, pron: "/ˈkin.se/",
    definition: "Fifteen; the number 15. Invariable.",
    register: "neutral",
    examples: [{ es: "Son las tres y quince.", en: "It's fifteen past three." }],
    etymology: "From Latin quindecim.",
    synonyms: [], antonyms: [],
    dialect: "A quinceañera is a girl's fifteenth-birthday celebration across Latin America.",
    family: ["cinco", "quinceañera"], lessons: ["a1-07"], conjugation: null,
  });
  add("dieciseis", {
    word: "dieciséis", pos: "numeral cardinal", gender: null, plural: null, pron: "/dje.siˈseis/",
    definition: "Sixteen; the number 16. Written as one word (with an accent).",
    register: "neutral",
    examples: [{ es: "Cuesta dieciséis pesos.", en: "It costs sixteen pesos." }],
    etymology: "From diez y seis; the numbers 16–19 (and 21–29) are now written solid: dieciséis, diecisiete…",
    synonyms: [], antonyms: [],
    dialect: "The older spellings diez y seis are archaic; use the one-word form.",
    family: ["diez", "seis"], lessons: ["a1-07"], conjugation: null,
  });
  add("diecisiete", {
    word: "diecisiete", pos: "numeral cardinal", gender: null, plural: null, pron: "/dje.siˈsje.te/",
    definition: "Seventeen; the number 17. Written as one word.",
    register: "neutral",
    examples: [{ es: "Tengo diecisiete años.", en: "I'm seventeen years old." }],
    etymology: "From diez y siete.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["diez", "siete"], lessons: ["a1-07"], conjugation: null,
  });
  add("dieciocho", {
    word: "dieciocho", pos: "numeral cardinal", gender: null, plural: null, pron: "/dje.siˈo.t͡ʃo/",
    definition: "Eighteen; the number 18. Written as one word.",
    register: "neutral",
    examples: [{ es: "A los dieciocho años.", en: "At eighteen years old." }],
    etymology: "From diez y ocho.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["diez", "ocho"], lessons: ["a1-07"], conjugation: null,
  });
  add("diecinueve", {
    word: "diecinueve", pos: "numeral cardinal", gender: null, plural: null, pron: "/dje.siˈnwe.βe/",
    definition: "Nineteen; the number 19. Written as one word.",
    register: "neutral",
    examples: [{ es: "Son las diecinueve horas.", en: "It's 19:00 (7 p.m.)." }],
    etymology: "From diez y nueve.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["diez", "nueve"], lessons: ["a1-07"], conjugation: null,
  });
  add("veinte", {
    word: "veinte", pos: "numeral cardinal", gender: null, plural: null, pron: "/ˈbein.te/",
    definition: "Twenty; the number 20. The 20s are written solid: veintiuno, veintidós…",
    register: "neutral",
    examples: [{ es: "Cuesta veinte pesos.", en: "It costs twenty pesos." },
               { es: "Tengo veintiún años.", en: "I'm twenty-one years old." }],
    etymology: "From Latin viginti.",
    synonyms: [], antonyms: [],
    dialect: "veintiún (apocope) before a masculine noun: veintiún años. veintidós, veintitrés, veintiséis carry a written accent.",
    family: ["veintiuno", "veintidós", "dos"], lessons: ["a1-07"], conjugation: null,
  });

  /* ---------- Tens ---------- */
  add("treinta", {
    word: "treinta", pos: "numeral cardinal", gender: null, plural: null, pron: "/ˈtɾein.ta/",
    definition: "Thirty; the number 30. From 31 on, tens and units join with y: treinta y uno.",
    register: "neutral",
    examples: [{ es: "Cuesta treinta y cinco pesos.", en: "It costs thirty-five pesos." },
               { es: "Hay treinta y un días.", en: "There are thirty-one days." }],
    etymology: "From Latin triginta.",
    synonyms: [], antonyms: [],
    dialect: "31–99 are written as three words with y: treinta y uno, cuarenta y dos… (never *treintiuno).",
    family: ["tres", "trece"], lessons: ["a1-07"], conjugation: null,
  });
  add("cuarenta", {
    word: "cuarenta", pos: "numeral cardinal", gender: null, plural: null, pron: "/kwaˈɾen.ta/",
    definition: "Forty; the number 40.",
    register: "neutral",
    examples: [{ es: "Mi padre tiene cuarenta años.", en: "My father is forty years old." }],
    etymology: "From Latin quadraginta.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["cuatro", "catorce"], lessons: ["a1-07"], conjugation: null,
  });
  add("cincuenta", {
    word: "cincuenta", pos: "numeral cardinal", gender: null, plural: null, pron: "/siŋˈkwen.ta/",
    definition: "Fifty; the number 50.",
    register: "neutral",
    examples: [{ es: "Cuesta cincuenta pesos.", en: "It costs fifty pesos." }],
    etymology: "From Latin quinquaginta.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["cinco", "quince"], lessons: ["a1-07"], conjugation: null,
  });
  add("sesenta", {
    word: "sesenta", pos: "numeral cardinal", gender: null, plural: null, pron: "/seˈsen.ta/",
    definition: "Sixty; the number 60.",
    register: "neutral",
    examples: [{ es: "Una hora tiene sesenta minutos.", en: "An hour has sixty minutes." }],
    etymology: "From Latin sexaginta.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["seis", "dieciséis"], lessons: ["a1-07"], conjugation: null,
  });
  add("setenta", {
    word: "setenta", pos: "numeral cardinal", gender: null, plural: null, pron: "/seˈten.ta/",
    definition: "Seventy; the number 70.",
    register: "neutral",
    examples: [{ es: "Mi abuela tiene setenta años.", en: "My grandmother is seventy years old." }],
    etymology: "From Latin septuaginta.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["siete", "diecisiete"], lessons: ["a1-07"], conjugation: null,
  });
  add("ochenta", {
    word: "ochenta", pos: "numeral cardinal", gender: null, plural: null, pron: "/oˈt͡ʃen.ta/",
    definition: "Eighty; the number 80.",
    register: "neutral",
    examples: [{ es: "Cuesta ochenta pesos.", en: "It costs eighty pesos." }],
    etymology: "From Latin octoginta.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["ocho", "dieciocho"], lessons: ["a1-07"], conjugation: null,
  });
  add("noventa", {
    word: "noventa", pos: "numeral cardinal", gender: null, plural: null, pron: "/noˈβen.ta/",
    definition: "Ninety; the number 90.",
    register: "neutral",
    examples: [{ es: "Noventa y nueve pesos.", en: "Ninety-nine pesos." }],
    etymology: "From Latin nonaginta.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["nueve", "diecinueve"], lessons: ["a1-07"], conjugation: null,
  });

  /* ---------- Hundreds & thousand ---------- */
  add("cien", {
    word: "cien", pos: "numeral cardinal", gender: null, plural: null, pron: "/sjen/",
    definition: "One hundred; the number 100. Use cien exactly before a noun or before mil (cien libros, cien mil); use ciento in 101–199 (ciento uno).",
    register: "neutral",
    examples: [{ es: "Tengo cien pesos.", en: "I have one hundred pesos." },
               { es: "Son ciento veinte pesos.", en: "That's one hundred and twenty pesos." }],
    etymology: "From Latin centum; cien is the apocopated form of ciento.",
    synonyms: ["centena (noun)"], antonyms: [],
    dialect: "cien before a noun or mil; ciento when followed by more digits (ciento cincuenta). Never *cien y uno.",
    family: ["ciento", "cientos", "porciento", "centavo"], lessons: ["a1-07"], conjugation: null,
  });
  add("ciento", {
    word: "ciento", pos: "numeral cardinal", gender: null, plural: null, pron: "/ˈsjen.to/",
    definition: "Hundred — the form used for 101–199 and in the compounds (ciento uno, ciento cincuenta). The exact 100 before a noun is cien.",
    register: "neutral",
    examples: [{ es: "Ciento uno.", en: "One hundred and one." },
               { es: "El diez por ciento.", en: "Ten percent." }],
    etymology: "From Latin centum.",
    synonyms: [], antonyms: [],
    dialect: "No y between hundreds and tens: ciento veinte (not *ciento y veinte). The hundreds 200–900 agree in gender: doscientos/doscientas.",
    family: ["cien", "doscientos", "por ciento"], lessons: ["a1-07"], conjugation: null,
  });
  add("mil", {
    word: "mil", pos: "numeral cardinal", gender: null, plural: "miles", pron: "/mil/",
    definition: "One thousand; the number 1000. Invariable in counting (dos mil, tres mil); as a noun 'thousands' it is miles.",
    register: "neutral",
    examples: [{ es: "Cuesta mil pesos.", en: "It costs one thousand pesos." },
               { es: "Dos mil veinticinco.", en: "Two thousand and twenty-five." }],
    etymology: "From Latin mille.",
    synonyms: ["millar (noun)"], antonyms: [],
    dialect: "Say mil, not *un mil, for 1000. Years are read as full numbers: mil novecientos noventa (1990).",
    family: ["miles", "millar", "millón"], lessons: ["a1-07"], conjugation: null,
  });

  /* ---------- Time & money nouns ---------- */
  add("hora", {
    word: "hora", pos: "sustantivo", gender: "f.", plural: "horas", pron: "/ˈo.ɾa/",
    definition: "Hour; time (of day). ¿Qué hora es? = 'What time is it?'; ¿A qué hora…? = 'At what time…?'.",
    register: "neutral",
    examples: [{ es: "¿Qué hora es?", en: "What time is it?" },
               { es: "¿A qué hora es la clase?", en: "At what time is the class?" }],
    etymology: "From Latin hora, from Greek hṓra ('season, time').",
    synonyms: ["momento"], antonyms: [],
    dialect: "The initial h is silent. In schedules Latin America often uses the 24-hour clock (las 14:00).",
    family: ["horario", "ahora", "minuto"], lessons: ["a1-07"], conjugation: null,
  });
  add("minuto", {
    word: "minuto", pos: "sustantivo", gender: "m.", plural: "minutos", pron: "/miˈnu.to/",
    definition: "Minute; a unit of time (one sixtieth of an hour).",
    register: "neutral",
    examples: [{ es: "Faltan diez minutos.", en: "There are ten minutes to go." },
               { es: "Son las tres y veinte minutos.", en: "It's twenty minutes past three." }],
    etymology: "From Latin minutus ('small'); a 'minute' part of the hour.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["hora", "segundo", "minuero"], lessons: ["a1-07"], conjugation: null,
  });
  add("cuarto", {
    word: "cuarto", pos: "sustantivo / numeral ordinal", gender: "m.", plural: "cuartos", pron: "/ˈkwaɾ.to/",
    definition: "Quarter (a fourth); used in telling time: y cuarto ('quarter past'), menos cuarto ('quarter to'). Also 'room' and the ordinal 'fourth'.",
    register: "neutral",
    examples: [{ es: "Son las dos y cuarto.", en: "It's a quarter past two." },
               { es: "Son las cinco menos cuarto.", en: "It's a quarter to five." }],
    etymology: "From Latin quartus ('fourth').",
    synonyms: ["cuarto de hora"], antonyms: [],
    dialect: "In parts of Latin America 'quarter to' is also un cuarto para las cinco.",
    family: ["cuatro", "cuarta", "cuarenta"], lessons: ["a1-07"], conjugation: null,
  });
  add("media", {
    word: "media", pos: "adjetivo / sustantivo", gender: "f.", plural: "medias", pron: "/ˈme.ðja/",
    definition: "Half. In telling time, y media = 'half past' (media hora = 'half an hour').",
    register: "neutral",
    examples: [{ es: "Son las nueve y media.", en: "It's half past nine." },
               { es: "Media hora más.", en: "Half an hour more." }],
    etymology: "From Latin media (feminine of medius, 'middle').",
    synonyms: [], antonyms: [],
    dialect: "Agrees as feminine because it modifies hora: y media.",
    family: ["medio", "mediodía", "medianoche"], lessons: ["a1-07"], conjugation: null,
  });
  add("cuanto", {
    word: "cuánto", pos: "interrogativo / cuantificador", gender: "m. (f. cuánta)", plural: "cuántos/cuántas", pron: "/ˈkwan.to/",
    definition: "How much / how many. Agrees with its noun: ¿cuánto dinero?, ¿cuántos pesos?, ¿cuánta agua? Price question: ¿Cuánto cuesta(n)?",
    register: "neutral",
    examples: [{ es: "¿Cuánto cuesta?", en: "How much does it cost?" },
               { es: "¿Cuántos años tienes?", en: "How old are you?" }],
    etymology: "From Latin quantus.",
    synonyms: [], antonyms: [],
    dialect: "The interrogative/exclamative cuánto carries a written accent; the relative cuanto does not.",
    family: ["cuánta", "cuántos", "cuánto tiempo"], lessons: ["a1-07"], conjugation: null,
  });
  add("dinero", {
    word: "dinero", pos: "sustantivo", gender: "m.", plural: null, pron: "/diˈne.ɾo/",
    definition: "Money; currency in general.",
    register: "neutral",
    examples: [{ es: "No tengo dinero.", en: "I don't have any money." },
               { es: "¿Cuánto dinero cuesta?", en: "How much money does it cost?" }],
    etymology: "From Latin denarius, a Roman coin — the same root as the abbreviation 'd.' for old British pennies.",
    synonyms: ["plata (LatAm, coll.)", "lana (Mexico, coll.)", "efectivo (cash)"], antonyms: [],
    dialect: "Colloquial 'money': plata is widespread in South America; lana and feria in Mexico; pasta in Spain.",
    family: ["dinerito", "monetario"], lessons: ["a1-07"], conjugation: null,
  });
  add("peso", {
    word: "peso", pos: "sustantivo", gender: "m.", plural: "pesos", pron: "/ˈpe.so/",
    definition: "Peso — the currency of Mexico, Argentina, Colombia, Chile and several other Latin American countries. Also 'weight'.",
    register: "neutral",
    examples: [{ es: "Cuesta cincuenta pesos.", en: "It costs fifty pesos." }],
    etymology: "From Latin pensum ('something weighed'); the coin was named for its weight in silver.",
    synonyms: [], antonyms: [],
    dialect: "Currencies vary by country: peso (Mexico, Argentina, Colombia, Chile…), sol (Peru), euro (Spain), quetzal (Guatemala), colón (Costa Rica).",
    family: ["pesar", "peseta"], lessons: ["a1-07"], conjugation: null,
  });

  /* ---------- Verb: costar (o>ue) ---------- */
  add("costar", {
    word: "costar", pos: "verbo (1.ª conj. -ar, irregular o>ue), intransitivo", gender: null, plural: null, pron: "/kosˈtaɾ/",
    definition: "To cost; to have a price. Also 'to be difficult' (me cuesta = 'it's hard for me'). Stem-changing: the o becomes ue in the stressed forms (cuesta, cuestan).",
    register: "neutral",
    examples: [{ es: "¿Cuánto cuesta el café?", en: "How much does the coffee cost?" },
               { es: "Los libros cuestan veinte pesos.", en: "The books cost twenty pesos." }],
    etymology: "From Latin constare ('to stand together, be fixed at a price').",
    synonyms: ["valer"], antonyms: [],
    dialect: "Mostly used in the third person for prices: cuesta (singular thing), cuestan (plural things). ¿Cuánto cuesta? / ¿Cuánto cuestan?",
    family: ["costo", "coste", "costoso"], lessons: ["a1-07"],
    conjugation: { label: "Presente de indicativo — costar (o>ue)",
      rows: [["yo", "cuesto"], ["tú / vos", "cuestas / costás"], ["él, ella, usted", "cuesta"],
             ["nosotros/as", "costamos"], ["vosotros/as", "costáis"], ["ellos/as, ustedes", "cuestan"]] },
  });

  document.dispatchEvent(new Event("sp-content-ready"));
})();
