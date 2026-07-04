/* =============================================================================
   vocab-l19.js — dictionary entries for Lesson 19 (el pretérito perfecto
   compuesto). Includes the auxiliary haber with its present-tense conjugation
   block, a set of high-frequency IRREGULAR PARTICIPLES (word = the participle,
   pos = "participio"), and the key time markers. Extends window.SP_CONTENT.vocab.
   ========================================================================== */
(function () {
  const C = (window.SP_CONTENT = window.SP_CONTENT || {});
  const V = (C.vocab = C.vocab || {});
  function add(slug, e) { e.slug = slug; V[slug] = e; }

  /* ---------- The auxiliary ---------- */
  add("haber", {
    word: "haber", pos: "verbo auxiliar (irregular)", gender: null, plural: null, pron: "/aˈβeɾ/",
    definition: "Auxiliary 'to have', used with a past participle to form the compound tenses. In the pretérito perfecto it is the present of haber + participle (he hablado). Not to be confused with tener ('to have, possess'); haber is only a helper here. Also impersonal hay ('there is/are').",
    register: "neutral",
    examples: [
      { es: "He comido en casa.", en: "I have eaten at home." },
      { es: "¿Has visto la película?", en: "Have you seen the film?" },
      { es: "Todavía no hemos llegado.", en: "We haven't arrived yet." },
    ],
    etymology: "From Latin habere ('to have, hold'). Once meant full possession; that sense passed to tener, leaving haber as the auxiliary and the impersonal 'there is'.",
    synonyms: [], antonyms: [],
    dialect: "The 2nd-person plural habéis is used only in Spain (with vosotros). In Latin America the compound tenses use he/has/ha/hemos/han. Note: the pretérito perfecto itself is far more frequent in Spain than in most of Latin America (see Lesson 19).",
    family: ["hay", "había", "habrá", "haya"], lessons: ["a1-19"],
    conjugation: { label: "Presente de indicativo — haber (auxiliar)",
      rows: [["yo", "he"], ["tú / vos", "has"], ["él, ella, usted", "ha"],
             ["nosotros/as", "hemos"], ["vosotros/as", "habéis"], ["ellos/as, ustedes", "han"]] },
  });

  /* ---------- Irregular past participles (word = the participle) ---------- */
  add("hecho", {
    word: "hecho", pos: "participio (de hacer)", gender: null, plural: null, pron: "/ˈe.t͡ʃo/",
    definition: "Irregular past participle of hacer ('to do, make'); 'done, made'. With haber it forms the pretérito perfecto: he hecho ('I have done/made'). As the compound-tense participle it is invariable (always -o).",
    register: "neutral",
    examples: [{ es: "He hecho la tarea.", en: "I have done the homework." },
               { es: "¿Qué has hecho hoy?", en: "What have you done today?" }],
    etymology: "From Latin factus, participle of facere; the -ct- became -ch-, as in Latin factum → hecho.",
    synonyms: [], antonyms: [],
    dialect: "Distinguish el hecho ('the fact') — same spelling, a noun. In much of Latin America a simple past is preferred for recent events: 'Hoy hice la tarea' vs. Spain's 'Hoy he hecho la tarea'.",
    family: ["hacer", "deshecho", "el hecho"], lessons: ["a1-19"], conjugation: null,
  });
  add("visto", {
    word: "visto", pos: "participio (de ver)", gender: null, plural: null, pron: "/ˈbis.to/",
    definition: "Irregular past participle of ver ('to see'); 'seen'. Forms the pretérito perfecto: he visto ('I have seen'). Invariable as a compound-tense participle.",
    register: "neutral",
    examples: [{ es: "No lo he visto hoy.", en: "I haven't seen him today." },
               { es: "¿Has visto mi teléfono?", en: "Have you seen my phone?" }],
    etymology: "From Latin visus, participle of videre ('to see').",
    synonyms: [], antonyms: [],
    dialect: "Reflexive/object pronouns go BEFORE haber: 'no lo he visto', never 'he no visto lo'.",
    family: ["ver", "previsto", "la vista"], lessons: ["a1-19"], conjugation: null,
  });
  add("dicho", {
    word: "dicho", pos: "participio (de decir)", gender: null, plural: null, pron: "/ˈdi.t͡ʃo/",
    definition: "Irregular past participle of decir ('to say, tell'); 'said, told'. Forms the pretérito perfecto: he dicho ('I have said'). Invariable in the compound tense.",
    register: "neutral",
    examples: [{ es: "Te he dicho la verdad.", en: "I have told you the truth." },
               { es: "Nunca he dicho eso.", en: "I have never said that." }],
    etymology: "From Latin dictus, participle of dicere ('to say').",
    synonyms: [], antonyms: [],
    dialect: "Also a noun/adjective: un dicho ('a saying'). As the compound participle it never changes: he dicho, has dicho.",
    family: ["decir", "el dicho", "predicho"], lessons: ["a1-19"], conjugation: null,
  });
  add("escrito", {
    word: "escrito", pos: "participio (de escribir)", gender: null, plural: null, pron: "/esˈkɾi.to/",
    definition: "Irregular past participle of escribir ('to write'); 'written'. Forms the pretérito perfecto: he escrito ('I have written'). Invariable in the compound tense.",
    register: "neutral",
    examples: [{ es: "He escrito una carta.", en: "I have written a letter." },
               { es: "Todavía no he escrito el correo.", en: "I haven't written the email yet." }],
    etymology: "From Latin scriptus, participle of scribere ('to write').",
    synonyms: [], antonyms: [],
    dialect: "Compounds keep it: descrito (describir), inscrito (inscribir).",
    family: ["escribir", "describir", "el escrito"], lessons: ["a1-19"], conjugation: null,
  });
  add("puesto", {
    word: "puesto", pos: "participio (de poner)", gender: null, plural: null, pron: "/ˈpwes.to/",
    definition: "Irregular past participle of poner ('to put, place, set'); 'put, placed'. Forms the pretérito perfecto: he puesto ('I have put'). Invariable in the compound tense.",
    register: "neutral",
    examples: [{ es: "He puesto la mesa.", en: "I have set the table." },
               { es: "¿Dónde has puesto las llaves?", en: "Where have you put the keys?" }],
    etymology: "From Latin positus, participle of ponere ('to place').",
    synonyms: [], antonyms: [],
    dialect: "Also a noun: el puesto ('post, stall, job'). Compounds: compuesto, propuesto, supuesto.",
    family: ["poner", "compuesto", "el puesto"], lessons: ["a1-19"], conjugation: null,
  });
  add("vuelto", {
    word: "vuelto", pos: "participio (de volver)", gender: null, plural: null, pron: "/ˈbwel.to/",
    definition: "Irregular past participle of volver ('to return, come/go back'); 'returned, come back'. Forms the pretérito perfecto: he vuelto ('I have returned'). Invariable in the compound tense.",
    register: "neutral",
    examples: [{ es: "Ha vuelto de su viaje.", en: "He/she has come back from the trip." },
               { es: "Todavía no hemos vuelto a casa.", en: "We haven't returned home yet." }],
    etymology: "From Latin volutus / volvitus, related to volvere ('to turn, roll').",
    synonyms: [], antonyms: [],
    dialect: "In much of Latin America el vuelto is 'change' (money returned); Spain says la vuelta. Compound: devuelto (devolver).",
    family: ["volver", "devuelto", "la vuelta"], lessons: ["a1-19"], conjugation: null,
  });
  add("abierto", {
    word: "abierto", pos: "participio (de abrir)", gender: null, plural: null, pron: "/aˈβjeɾ.to/",
    definition: "Irregular past participle of abrir ('to open'); 'opened, open'. Forms the pretérito perfecto: he abierto ('I have opened'). Invariable in the compound tense.",
    register: "neutral",
    examples: [{ es: "Han abierto una tienda nueva.", en: "They have opened a new shop." },
               { es: "¿Ya has abierto el regalo?", en: "Have you already opened the present?" }],
    etymology: "From Latin apertus, participle of aperire ('to open').",
    synonyms: [], antonyms: ["cerrado"],
    dialect: "Also an adjective: una puerta abierta ('an open door'). Compound: cubierto (cubrir), descubierto (descubrir).",
    family: ["abrir", "cubierto", "descubierto"], lessons: ["a1-19"], conjugation: null,
  });
  add("roto", {
    word: "roto", pos: "participio (de romper)", gender: null, plural: null, pron: "/ˈro.to/",
    definition: "Irregular past participle of romper ('to break'); 'broken'. Forms the pretérito perfecto: he roto ('I have broken'). Invariable in the compound tense.",
    register: "neutral",
    examples: [{ es: "He roto el vaso.", en: "I have broken the glass." },
               { es: "Se ha roto la silla.", en: "The chair has broken." }],
    etymology: "From Latin ruptus, participle of rumpere ('to break').",
    synonyms: [], antonyms: [],
    dialect: "Also an adjective: un plato roto ('a broken plate'). In Chile un roto is a colloquial (often pejorative) term for a person — unrelated to the tense.",
    family: ["romper", "corrupto", "roto (adj.)"], lessons: ["a1-19"], conjugation: null,
  });

  /* ---------- The generic 'past participle' concept ---------- */
  add("participio", {
    word: "participio", pos: "sustantivo, m.", gender: "m.", plural: "participios", pron: "/paɾ.tiˈsi.pjo/",
    definition: "Past participle: the verb form that combines with haber to build the pretérito perfecto and other compound tenses. Regular: -ar → -ado (hablado), -er/-ir → -ido (comido, vivido). Some verbs have irregular participles (hecho, visto, dicho…). In the compound tense it never changes form (always -o).",
    register: "neutral (grammatical term)",
    examples: [{ es: "El participio de hablar es hablado.", en: "The participle of hablar is hablado." },
               { es: "He comido — 'comido' es el participio.", en: "He comido — 'comido' is the participle." }],
    etymology: "From Latin participium ('a sharing'), because it 'participates' in both verb and adjective.",
    synonyms: [], antonyms: [],
    dialect: "As an adjective the participle DOES agree (una carta escrita), but with haber it stays invariable (he escrito una carta).",
    family: ["participar", "gerundio", "infinitivo"], lessons: ["a1-19"], conjugation: null,
  });

  /* ---------- Time markers ---------- */
  add("ya", {
    word: "ya", pos: "adverbio", gender: null, plural: null, pron: "/ʝa/",
    definition: "Already; now; by now. A frequent time marker with the pretérito perfecto to say something has happened: '¿Ya has comido?' ('Have you eaten already?').",
    register: "neutral",
    examples: [{ es: "Ya he terminado.", en: "I have already finished." },
               { es: "¿Ya lo has visto?", en: "Have you seen it already?" }],
    etymology: "From Latin iam ('already, now').",
    synonyms: [], antonyms: ["todavía no", "aún no"],
    dialect: "Very versatile: ya voy ('I'm coming'), ¡ya está! ('done!'). In some regions ya alone can mean 'yes, okay'.",
    family: ["ya no", "ya que"], lessons: ["a1-19"], conjugation: null,
  });
  add("todavia", {
    word: "todavía", pos: "adverbio", gender: null, plural: null, pron: "/to.ðaˈβi.a/",
    definition: "Still; yet. In todavía no + pretérito perfecto it marks something not-yet-done: 'Todavía no he comido' ('I haven't eaten yet'). Synonym aún.",
    register: "neutral",
    examples: [{ es: "Todavía no ha llegado.", en: "He/she hasn't arrived yet." },
               { es: "Todavía vivo aquí.", en: "I still live here." }],
    etymology: "From toda vía ('all the way'), i.e. 'the whole time still'.",
    synonyms: ["aún"], antonyms: ["ya"],
    dialect: "todavía no and aún no are interchangeable. aún (with accent) = 'still/yet'; aun (no accent) = 'even' — different words.",
    family: ["aún", "todavía no"], lessons: ["a1-19"], conjugation: null,
  });
  add("alguna-vez", {
    word: "alguna vez", pos: "locución adverbial", gender: null, plural: null, pron: "/alˈɣu.na βes/",
    definition: "Ever; at some time. Used to ask about life experience with the pretérito perfecto: '¿Has estado alguna vez en México?' ('Have you ever been to Mexico?'). The negative answer is nunca ('never').",
    register: "neutral",
    examples: [{ es: "¿Has viajado alguna vez a España?", en: "Have you ever travelled to Spain?" },
               { es: "Alguna vez he probado el mate.", en: "I have tried mate at some point." }],
    etymology: "From alguna ('some') + vez ('time, occasion', from Latin vice).",
    synonyms: ["en alguna ocasión"], antonyms: ["nunca", "jamás"],
    dialect: "In experience questions Latin America often prefers the simple past: '¿Alguna vez estuviste en México?' rather than '¿has estado?'.",
    family: ["nunca", "una vez", "a veces"], lessons: ["a1-19"], conjugation: null,
  });

  document.dispatchEvent(new Event("sp-content-ready"));
})();
