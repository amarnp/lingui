/* =============================================================================
   vocab-l11.js — dictionary entries for Lesson 11 (gustar and similar verbs of
   affection/affectation — verbos de afección — plus preferir). These verbs use
   an indirect-object pronoun (me/te/le/nos/os/les) and agree with the thing
   liked, so their conjugation blocks show the characteristic 3rd-person forms.
   Extends window.SP_CONTENT.vocab.
   ========================================================================== */
(function () {
  const C = (window.SP_CONTENT = window.SP_CONTENT || {});
  const V = (C.vocab = C.vocab || {});
  function add(slug, e) { e.slug = slug; V[slug] = e; }

  /* ---------- The indirect-object pronoun set ---------- */
  add("me-io", {
    word: "me", pos: "pronombre de objeto indirecto (1.ª sg.)", gender: null, plural: "nos", pron: "/me/",
    definition: "Indirect-object pronoun 'to me'. With gustar-type verbs it marks the person who experiences the feeling: me gusta = 'it is pleasing to me'.",
    register: "neutral",
    examples: [{ es: "Me gusta el café.", en: "I like coffee. (lit. coffee is pleasing to me)" },
               { es: "A mí me encanta bailar.", en: "I love dancing." }],
    etymology: "From Latin mihi / me.",
    synonyms: [], antonyms: [],
    dialect: "The whole set is me / te / le / nos / os / les. It is optionally reinforced by a mí, a ti, a él/ella/usted, a nosotros, a vosotros, a ellos/ustedes for emphasis or to clarify the ambiguous le / les.",
    family: ["te", "le", "nos", "os", "les"], lessons: ["a1-11"], conjugation: null,
  });

  /* ---------- gustar and the verbs of affection ---------- */
  add("gustar", {
    word: "gustar", pos: "verbo (1.ª conj. -ar), intransitivo (verbo de afección)", gender: null, plural: null, pron: "/ɣusˈtaɾ/",
    definition: "To be pleasing (to someone); the usual translation is 'to like', but grammatically the thing liked is the SUBJECT and the person is an indirect object: me gusta el café = 'coffee is pleasing to me'. The verb agrees with the thing: gusta (singular / an infinitive) vs. gustan (plural).",
    register: "neutral",
    examples: [{ es: "Me gusta el chocolate.", en: "I like chocolate." },
               { es: "Me gustan los libros.", en: "I like books." },
               { es: "A ella le gusta leer.", en: "She likes to read." }],
    etymology: "From Latin gustare ('to taste'), from gustus ('taste'). The 'find pleasing' sense grew out of 'taste and savor'.",
    synonyms: ["agradar", "encantar (stronger)"], antonyms: ["disgustar", "molestar"],
    dialect: "Use gusta before an infinitive or a singular noun, gustan before a plural noun: me gusta cantar, me gusta la casa, me gustan las casas. To say you like a person romantically, me gustas / me gustás ('I'm attracted to you').",
    family: ["gusto", "gustoso", "disgusto", "a gusto"], lessons: ["a1-11"],
    conjugation: { label: "Presente — gustar (verbo de afección)",
      rows: [["(a mí) me", "gusta / gustan"], ["(a ti) te", "gusta / gustan"],
             ["(a él/ella/usted) le", "gusta / gustan"], ["(a nosotros) nos", "gusta / gustan"],
             ["(a vosotros) os", "gusta / gustan"], ["(a ellos/ustedes) les", "gusta / gustan"]] },
  });
  add("encantar", {
    word: "encantar", pos: "verbo (1.ª conj. -ar), intransitivo (verbo de afección)", gender: null, plural: null, pron: "/eŋ.kanˈtaɾ/",
    definition: "To delight (someone); as a verb of affection it means 'to love / really like' — stronger than gustar. Me encanta = 'I love it'. (Never say 'me gusta mucho mucho' — use encantar.)",
    register: "neutral",
    examples: [{ es: "Me encanta la música latina.", en: "I love Latin music." },
               { es: "Nos encantan los tacos.", en: "We love tacos." },
               { es: "A mí me encanta viajar.", en: "I love to travel." }],
    etymology: "From Latin incantare ('to cast a spell', from cantare 'to sing'); hence also 'to enchant'.",
    synonyms: ["fascinar", "apasionar"], antonyms: ["odiar", "detestar"],
    dialect: "Because encantar already means 'to like a lot', it is not modified by mucho. Same agreement as gustar: encanta (singular/infinitive) vs. encantan (plural).",
    family: ["encanto", "encantado", "encantador"], lessons: ["a1-11"],
    conjugation: { label: "Presente — encantar (verbo de afección)",
      rows: [["(a mí) me", "encanta / encantan"], ["(a ti) te", "encanta / encantan"],
             ["(a él/ella/usted) le", "encanta / encantan"], ["(a nosotros) nos", "encanta / encantan"],
             ["(a vosotros) os", "encanta / encantan"], ["(a ellos/ustedes) les", "encanta / encantan"]] },
  });
  add("interesar", {
    word: "interesar", pos: "verbo (1.ª conj. -ar), intransitivo (verbo de afección)", gender: null, plural: null, pron: "/in.te.ɾeˈsaɾ/",
    definition: "To interest (someone); to be of interest. Me interesa el arte = 'I'm interested in art' (lit. 'art interests me').",
    register: "neutral",
    examples: [{ es: "Me interesa la historia.", en: "I'm interested in history." },
               { es: "¿Te interesan los deportes?", en: "Are you interested in sports?" }],
    etymology: "From Latin interesse ('to be between, concern'), from inter- + esse ('to be').",
    synonyms: ["atraer", "importar"], antonyms: ["aburrir"],
    dialect: "Same structure as gustar; agrees with the thing: interesa (singular/infinitive) vs. interesan (plural).",
    family: ["interés", "interesante", "interesado"], lessons: ["a1-11"],
    conjugation: { label: "Presente — interesar (verbo de afección)",
      rows: [["(a mí) me", "interesa / interesan"], ["(a ti) te", "interesa / interesan"],
             ["(a él/ella/usted) le", "interesa / interesan"], ["(a nosotros) nos", "interesa / interesan"],
             ["(a vosotros) os", "interesa / interesan"], ["(a ellos/ustedes) les", "interesa / interesan"]] },
  });
  add("molestar", {
    word: "molestar", pos: "verbo (1.ª conj. -ar), transitivo (verbo de afección)", gender: null, plural: null, pron: "/mo.lesˈtaɾ/",
    definition: "To bother, annoy (someone). As a verb of affection: me molesta el ruido = 'the noise bothers me'. False friend — it does NOT mean 'to molest'.",
    register: "neutral",
    examples: [{ es: "Me molesta el ruido.", en: "The noise bothers me." },
               { es: "¿Te molestan los mosquitos?", en: "Do the mosquitoes bother you?" }],
    etymology: "From Latin molestare ('to trouble'), from molestus ('troublesome'), related to moles ('a heavy mass').",
    synonyms: ["fastidiar", "incomodar", "irritar"], antonyms: ["agradar", "gustar"],
    dialect: "Important false friend: molestar = 'to bother/annoy', not 'to molest'. Also used transitively: no me molestes ('don't bother me').",
    family: ["molestia", "molesto"], lessons: ["a1-11"],
    conjugation: { label: "Presente — molestar (verbo de afección)",
      rows: [["(a mí) me", "molesta / molestan"], ["(a ti) te", "molesta / molestan"],
             ["(a él/ella/usted) le", "molesta / molestan"], ["(a nosotros) nos", "molesta / molestan"],
             ["(a vosotros) os", "molesta / molestan"], ["(a ellos/ustedes) les", "molesta / molestan"]] },
  });
  add("doler", {
    word: "doler", pos: "verbo (2.ª conj. -er), irregular (o>ue), intransitivo (verbo de afección)", gender: null, plural: null, pron: "/doˈleɾ/",
    definition: "To hurt, to ache. Stem-changing o>ue. Used like gustar: me duele la cabeza = 'my head hurts' (lit. 'the head hurts to me') — Spanish uses the indirect object + article, not a possessive.",
    register: "neutral",
    examples: [{ es: "Me duele la cabeza.", en: "My head hurts / I have a headache." },
               { es: "Me duelen los pies.", en: "My feet hurt." },
               { es: "¿Te duele algo?", en: "Does something hurt?" }],
    etymology: "From Latin dolere ('to feel pain, grieve'); source of dolor ('pain').",
    synonyms: ["lastimar (transitive)"], antonyms: [],
    dialect: "Note the o>ue stem change (duele) and the agreement with the body part: duele (one part) vs. duelen (several). Say me duele la cabeza, NOT 'me duele mi cabeza'.",
    family: ["dolor", "doloroso", "dolencia"], lessons: ["a1-11"],
    conjugation: { label: "Presente — doler (o>ue, verbo de afección)",
      rows: [["(a mí) me", "duele / duelen"], ["(a ti) te", "duele / duelen"],
             ["(a él/ella/usted) le", "duele / duelen"], ["(a nosotros) nos", "duele / duelen"],
             ["(a vosotros) os", "duele / duelen"], ["(a ellos/ustedes) les", "duele / duelen"]] },
  });
  add("quedar", {
    word: "quedar", pos: "verbo (1.ª conj. -ar), intransitivo (also pronominal quedarse)", gender: null, plural: null, pron: "/keˈðaɾ/",
    definition: "To remain, be left; with an indirect object (like gustar) 'to have (something) left' or 'to look/fit': me quedan dos euros ('I have two euros left'), te queda bien ('it looks good on you').",
    register: "neutral",
    examples: [{ es: "Me queda poco dinero.", en: "I have little money left." },
               { es: "Nos quedan tres días.", en: "We have three days left." },
               { es: "Esa camisa te queda bien.", en: "That shirt looks good on you." }],
    etymology: "From Latin quietare ('to make quiet, to rest'), from quietus ('at rest').",
    synonyms: ["restar", "sobrar"], antonyms: [],
    dialect: "In the gustar-type use it agrees with the thing remaining: queda (singular) vs. quedan (plural). quedar also means 'to arrange to meet': quedamos a las cinco.",
    family: ["quedarse", "queda"], lessons: ["a1-11"],
    conjugation: { label: "Presente — quedar (uso de afección)",
      rows: [["(a mí) me", "queda / quedan"], ["(a ti) te", "queda / quedan"],
             ["(a él/ella/usted) le", "queda / quedan"], ["(a nosotros) nos", "queda / quedan"],
             ["(a vosotros) os", "queda / quedan"], ["(a ellos/ustedes) les", "queda / quedan"]] },
  });
  add("faltar", {
    word: "faltar", pos: "verbo (1.ª conj. -ar), intransitivo (verbo de afección)", gender: null, plural: null, pron: "/falˈtaɾ/",
    definition: "To be missing, be lacking, be needed. Used like gustar: me falta dinero ('I'm short of money'), nos faltan dos sillas ('we're missing two chairs').",
    register: "neutral",
    examples: [{ es: "Me falta un euro.", en: "I'm one euro short." },
               { es: "Nos faltan dos personas.", en: "We're missing two people." },
               { es: "¿Te falta algo?", en: "Are you missing anything?" }],
    etymology: "From Vulgar Latin fallitare, frequentative of fallere ('to fail, deceive').",
    synonyms: ["carecer de", "necesitar"], antonyms: ["sobrar"],
    dialect: "Agrees with the thing lacking: falta (singular) vs. faltan (plural). Also expresses time remaining: falta poco ('not long to go').",
    family: ["falta", "faltante"], lessons: ["a1-11"],
    conjugation: { label: "Presente — faltar (verbo de afección)",
      rows: [["(a mí) me", "falta / faltan"], ["(a ti) te", "falta / faltan"],
             ["(a él/ella/usted) le", "falta / faltan"], ["(a nosotros) nos", "falta / faltan"],
             ["(a vosotros) os", "falta / faltan"], ["(a ellos/ustedes) les", "falta / faltan"]] },
  });

  /* ---------- preferir — preferences ---------- */

  /* ---------- agreement / disagreement responses ---------- */
  add("tambien", {
    word: "también", pos: "adverbio", gender: null, plural: null, pron: "/tamˈbjen/",
    definition: "Also, too. In gustar responses it AGREES with a preceding positive statement: —Me gusta el café. —A mí también ('Me too / I like it too').",
    register: "neutral",
    examples: [{ es: "—Me gusta el café. —A mí también.", en: "—I like coffee. —Me too." },
               { es: "Yo también estudio español.", en: "I study Spanish too." }],
    etymology: "From tan ('so') + bien ('well'): 'so well' → 'likewise, also'.",
    synonyms: ["asimismo", "igualmente"], antonyms: ["tampoco"],
    dialect: "Use también to agree with an affirmative; use tampoco to agree with a negative. Contrast with a mí sí / a mí no, which DISAGREE.",
    family: ["tan", "bien"], lessons: ["a1-11"], conjugation: null,
  });
  add("tampoco", {
    word: "tampoco", pos: "adverbio (negación)", gender: null, plural: null, pron: "/tamˈpo.ko/",
    definition: "Neither, not either. The negative counterpart of también: it agrees with a preceding NEGATIVE statement: —No me gusta. —A mí tampoco ('Me neither').",
    register: "neutral",
    examples: [{ es: "—No me gusta el té. —A mí tampoco.", en: "—I don't like tea. —Me neither." },
               { es: "Yo tampoco fumo.", en: "I don't smoke either." }],
    etymology: "From tan + poco ('so little'), reanalyzed as a negative 'neither'.",
    synonyms: [], antonyms: ["también"],
    dialect: "Pairs with a negative: agree with 'no me gusta' by saying a mí tampoco. To DISAGREE with a negative, say a mí sí ('I do').",
    family: ["poco", "tan", "también"], lessons: ["a1-11"], conjugation: null,
  });

  document.dispatchEvent(new Event("sp-content-ready"));
})();
