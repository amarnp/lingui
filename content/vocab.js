/* =============================================================================
   vocab.js — the dictionary. One "further reading" entry per vocabulary word
   introduced in the A1 lessons. Keyed by slug; lesson prose links to these via
   [[slug]] or [[slug|display text]].
   Fields: word, pos, gender, plural, pron (IPA), definition, register,
   examples[], etymology, synonyms[], antonyms[], dialect, family[],
   conjugation (verbs), lessons[].
   Sources: RAE DLE (definitions/register/etymology), DPD (usage/variants), IPA.
   ========================================================================== */
(function () {
  const C = (window.SP_CONTENT = window.SP_CONTENT || {});
  const V = (C.vocab = C.vocab || {});

  function add(slug, e) { e.slug = slug; V[slug] = e; }

  /* ---------- Lesson 1: greetings, courtesy, identity ---------- */
  add("hola", {
    word: "hola", pos: "interjección", gender: null, plural: null, pron: "/ˈo.la/",
    definition: "Greeting used to address someone; 'hi', 'hello'.",
    register: "neutral — works in informal and most formal contexts",
    examples: [{ es: "¡Hola! ¿Qué tal?", en: "Hi! How's it going?" },
               { es: "Hola, buenos días.", en: "Hello, good morning." }],
    etymology: "Uncertain; attested in Spanish since the 1500s, perhaps an expressive interjection. The initial h is silent.",
    synonyms: ["buenas", "qué tal"], antonyms: ["adiós"],
    dialect: "buenas (clipped from buenos días/buenas tardes) is a very common informal greeting throughout Latin America.",
    family: [], lessons: ["a1-01"],
  });
  add("adios", {
    word: "adiós", pos: "interjección / m.", gender: "m. (as noun)", plural: "adioses", pron: "/aˈðjos/",
    definition: "Farewell expression; 'goodbye'. As a noun, a leave-taking.",
    register: "neutral",
    examples: [{ es: "Adiós, hasta mañana.", en: "Goodbye, see you tomorrow." },
               { es: "Se despidió con un adiós triste.", en: "She said goodbye sadly." }],
    etymology: "From a Dios ('to God'), short for te encomiendo a Dios. Parallels French adieu and Italian addio.",
    synonyms: ["chao", "hasta luego"], antonyms: ["hola"],
    dialect: "chao / chau (from Italian ciao) is extremely common for 'bye' across South America, especially the Southern Cone.",
    family: ["adiós"], lessons: ["a1-01"],
  });
  add("buenos-dias", {
    word: "buenos días", pos: "loc. interjectiva", gender: null, plural: null, pron: "/ˈbwe.nos ˈdi.as/",
    definition: "Daytime greeting used until around midday; 'good morning'.",
    register: "neutral to formal",
    examples: [{ es: "Buenos días, ¿cómo está usted?", en: "Good morning, how are you?" }],
    etymology: "Literally 'good days', a plural courtesy formula (compare buenas tardes, buenas noches).",
    synonyms: ["buenas"], antonyms: ["buenas noches"],
    dialect: "In much of Latin America the clipped buen día (singular) is also heard, especially in the Río de la Plata.",
    family: ["bueno", "día"], lessons: ["a1-01"],
  });
  add("buenas-tardes", {
    word: "buenas tardes", pos: "loc. interjectiva", gender: null, plural: null, pron: "/ˈbwe.nas ˈtaɾ.ðes/",
    definition: "Greeting used from midday until nightfall; 'good afternoon / good evening'.",
    register: "neutral to formal",
    examples: [{ es: "Buenas tardes, señora.", en: "Good afternoon, ma'am." }],
    etymology: "From buenas + tarde ('afternoon'), plural courtesy formula.",
    synonyms: ["buenas"], antonyms: ["buenos días"],
    dialect: "The boundary with buenas noches falls at dusk, not at a fixed clock time.",
    family: ["bueno", "tarde"], lessons: ["a1-01"],
  });
  add("buenas-noches", {
    word: "buenas noches", pos: "loc. interjectiva", gender: null, plural: null, pron: "/ˈbwe.nas ˈno.t͡ʃes/",
    definition: "Greeting or farewell used after nightfall; 'good evening / good night'.",
    register: "neutral to formal",
    examples: [{ es: "Buenas noches, hasta mañana.", en: "Good night, see you tomorrow." }],
    etymology: "From buenas + noche ('night').",
    synonyms: ["buenas"], antonyms: ["buenos días"],
    dialect: "Used both on arrival (greeting) and on leaving (farewell), unlike English which splits 'good evening' / 'good night'.",
    family: ["bueno", "noche"], lessons: ["a1-01"],
  });
  add("que-tal", {
    word: "¿qué tal?", pos: "loc. interrogativa", gender: null, plural: null, pron: "/ke ˈtal/",
    definition: "Informal enquiry after someone's well-being; 'how are you? / how's it going?'.",
    register: "informal",
    examples: [{ es: "¡Hola! ¿Qué tal?", en: "Hi! How's it going?" },
               { es: "¿Qué tal el trabajo?", en: "How's work?" }],
    etymology: "From qué ('what') + tal ('such, so'). Literally 'how so?'.",
    synonyms: ["¿cómo estás?", "¿cómo te va?"], antonyms: [],
    dialect: "¿Cómo te va? and ¿Qué onda? (Mexico) are common informal equivalents.",
    family: ["qué", "tal"], lessons: ["a1-01"],
  });
  add("como-estas", {
    word: "¿cómo estás?", pos: "oración interrogativa", gender: null, plural: null, pron: "/ˈko.mo esˈtas/",
    definition: "Informal (tú) question asking how someone is; 'how are you?'.",
    register: "informal (tú form)",
    examples: [{ es: "Hola, María. ¿Cómo estás?", en: "Hi, María. How are you?" }],
    etymology: "From cómo ('how') + estás, 2nd-person singular of estar.",
    synonyms: ["¿qué tal?", "¿cómo te va?"], antonyms: [],
    dialect: "Formal: ¿Cómo está (usted)? — With vos (Argentina, etc.): ¿Cómo estás? is unchanged in form here.",
    family: ["cómo", "estar"], lessons: ["a1-01"],
  });
  add("bien", {
    word: "bien", pos: "adverbio / m.", gender: "m. (as noun: el bien)", plural: "bienes (noun)", pron: "/bjen/",
    definition: "In a good way; well. Common reply to greetings: 'fine, well'.",
    register: "neutral",
    examples: [{ es: "—¿Cómo estás? —Bien, gracias.", en: "—How are you? —Fine, thanks." },
               { es: "Habla muy bien español.", en: "She speaks Spanish very well." }],
    etymology: "From Latin bene ('well').",
    synonyms: ["estupendamente", "fenomenal"], antonyms: ["mal"],
    dialect: "Reinforced colloquially as muy bien, súper bien, re bien (Argentina), bien bien.",
    family: ["bueno", "bienestar", "bienvenido"], lessons: ["a1-01"],
  });
  add("mal", {
    word: "mal", pos: "adverbio / m.", gender: "m. (as noun: el mal)", plural: "males (noun)", pron: "/mal/",
    definition: "In a bad way; badly. As a reply: 'bad, not well'.",
    register: "neutral",
    examples: [{ es: "—¿Qué tal? —Un poco mal hoy.", en: "—How's it going? —A bit bad today." }],
    etymology: "From Latin male ('badly'). Apocopated form of malo before a noun (mal día).",
    synonyms: ["fatal", "regular"], antonyms: ["bien"],
    dialect: "regular ('so-so') is a frequent middle answer everywhere.",
    family: ["malo", "maldad"], lessons: ["a1-01"],
  });
  add("gracias", {
    word: "gracias", pos: "interjección / f. pl.", gender: "f.", plural: "(used in plural)", pron: "/ˈɡɾa.sjas/",
    definition: "Expression of thanks; 'thank you'.",
    register: "neutral",
    examples: [{ es: "Muchas gracias por todo.", en: "Thank you very much for everything." },
               { es: "Mil gracias.", en: "Thanks a million." }],
    etymology: "Plural of gracia, from Latin gratia ('favor, grace'). The thanking sense is plural, as in Italian grazie.",
    synonyms: ["muchas gracias", "mil gracias"], antonyms: [],
    dialect: "In neutral Latin American speech the c is /s/ (seseo); in central/northern Spain it is /θ/ ('th').",
    family: ["gracia", "agradecer", "gratitud"], lessons: ["a1-01"],
  });
  add("de-nada", {
    word: "de nada", pos: "loc. interjectiva", gender: null, plural: null, pron: "/de ˈna.ða/",
    definition: "Polite reply to thanks; 'you're welcome'.",
    register: "neutral",
    examples: [{ es: "—Gracias. —De nada.", en: "—Thanks. —You're welcome." }],
    etymology: "Literally 'of nothing' — i.e. 'it was nothing'.",
    synonyms: ["no hay de qué", "con gusto"], antonyms: [],
    dialect: "con gusto and a la orden are common 'you're welcome' replies in Colombia, Mexico and Central America.",
    family: ["nada"], lessons: ["a1-01"],
  });
  add("por-favor", {
    word: "por favor", pos: "loc. adverbial", gender: null, plural: null, pron: "/poɾ faˈβoɾ/",
    definition: "Courtesy formula accompanying a request; 'please'.",
    register: "neutral to formal",
    examples: [{ es: "Un café, por favor.", en: "A coffee, please." }],
    etymology: "From por ('for, by') + favor ('favor'), from Latin favor.",
    synonyms: ["si es tan amable", "porfa (coll.)"], antonyms: [],
    dialect: "porfa / porfis is the playful clipped form, very common among younger speakers everywhere.",
    family: ["favor", "favorable"], lessons: ["a1-01"],
  });
  add("perdon", {
    word: "perdón", pos: "interjección / m.", gender: "m.", plural: "perdones", pron: "/peɾˈðon/",
    definition: "Used to apologize or to get attention; 'sorry; excuse me; pardon'.",
    register: "neutral",
    examples: [{ es: "Perdón, ¿puedo pasar?", en: "Excuse me, may I come through?" }],
    etymology: "From perdonar, from Latin per- + donare ('to give').",
    synonyms: ["disculpe", "lo siento", "perdona"], antonyms: [],
    dialect: "disculpe (formal) / disculpá (vos) is the preferred 'excuse me' to get attention in much of Latin America.",
    family: ["perdonar", "perdonable"], lessons: ["a1-01"],
  });
  add("si", {
    word: "sí", pos: "adverbio de afirmación / m.", gender: "m.", plural: "síes", pron: "/si/",
    definition: "Affirmative reply; 'yes'. (Written with an accent to distinguish it from si, 'if'.)",
    register: "neutral",
    examples: [{ es: "—¿Hablas español? —Sí, un poco.", en: "—Do you speak Spanish? —Yes, a little." }],
    etymology: "From Latin sic ('thus, so').",
    synonyms: ["claro", "por supuesto"], antonyms: ["no"],
    dialect: "Reinforced colloquially as sí, claro; ¡claro que sí!; dale (Argentina, as 'yes/ok').",
    family: [], lessons: ["a1-01"],
  });
  add("no", {
    word: "no", pos: "adverbio de negación", gender: null, plural: "noes (as noun)", pron: "/no/",
    definition: "Negative reply or sentence negator; 'no; not'.",
    register: "neutral",
    examples: [{ es: "No, gracias.", en: "No, thank you." },
               { es: "No hablo francés.", en: "I don't speak French." }],
    etymology: "From Latin non.",
    synonyms: ["para nada (emphatic)"], antonyms: ["sí"],
    dialect: "Spanish negates simply by placing no before the verb — no auxiliary 'do' as in English.",
    family: [], lessons: ["a1-01", "a1-03"],
  });
  add("me-llamo", {
    word: "me llamo", pos: "construcción verbal (llamarse)", gender: null, plural: null, pron: "/me ˈʝa.mo/",
    definition: "'My name is…' — literally 'I call myself…', from the reflexive verb llamarse.",
    register: "neutral",
    examples: [{ es: "Me llamo Ana. ¿Y tú?", en: "My name is Ana. And you?" }],
    etymology: "Reflexive of llamar ('to call'), from Latin clamare ('to cry out').",
    synonyms: ["mi nombre es", "soy"], antonyms: [],
    dialect: "soy + name ('Soy Ana') is an equally common neutral alternative.",
    family: ["llamar", "llamada", "llamarse"], lessons: ["a1-01"],
  });
  add("como-te-llamas", {
    word: "¿cómo te llamas?", pos: "oración interrogativa", gender: null, plural: null, pron: "/ˈko.mo te ˈʝa.mas/",
    definition: "Informal question: 'what's your name?' (literally 'how do you call yourself?').",
    register: "informal (tú)",
    examples: [{ es: "Hola, ¿cómo te llamas?", en: "Hi, what's your name?" }],
    etymology: "cómo + reflexive llamarse.",
    synonyms: ["¿cuál es tu nombre?"], antonyms: [],
    dialect: "Formal: ¿Cómo se llama (usted)? — Vos: ¿Cómo te llamás? (note the stress on the last syllable).",
    family: ["llamar", "llamarse"], lessons: ["a1-01"],
  });
  add("mucho-gusto", {
    word: "mucho gusto", pos: "loc. interjectiva", gender: null, plural: null, pron: "/ˈmu.t͡ʃo ˈɡus.to/",
    definition: "Said on being introduced; 'pleased to meet you'.",
    register: "neutral to formal",
    examples: [{ es: "—Soy Carlos. —Mucho gusto.", en: "—I'm Carlos. —Pleased to meet you." }],
    etymology: "From mucho ('much') + gusto ('pleasure'), from Latin gustus ('taste').",
    synonyms: ["encantado/a", "un placer"], antonyms: [],
    dialect: "mucho gusto is the most neutral pan-Hispanic option; encantado/encantada is more frequent in Spain.",
    family: ["gusto", "gustar"], lessons: ["a1-01"],
  });
  add("hasta-luego", {
    word: "hasta luego", pos: "loc. interjectiva", gender: null, plural: null, pron: "/ˈas.ta ˈlwe.ɣo/",
    definition: "Farewell; 'see you later'.",
    register: "neutral",
    examples: [{ es: "Hasta luego, ¡cuídate!", en: "See you later, take care!" }],
    etymology: "From hasta ('until', from Arabic ḥattā) + luego ('then, later').",
    synonyms: ["hasta pronto", "nos vemos", "chao"], antonyms: ["hola"],
    dialect: "nos vemos is the most common casual 'see you' across Latin America.",
    family: ["luego"], lessons: ["a1-01"],
  });
  add("hasta-manana", {
    word: "hasta mañana", pos: "loc. interjectiva", gender: null, plural: null, pron: "/ˈas.ta maˈɲa.na/",
    definition: "Farewell; 'see you tomorrow'.",
    register: "neutral",
    examples: [{ es: "Buenas noches, hasta mañana.", en: "Good night, see you tomorrow." }],
    etymology: "hasta + mañana ('tomorrow; morning'), from Latin mane.",
    synonyms: ["hasta el lunes (etc.)"], antonyms: [],
    dialect: "Note mañana means both 'tomorrow' and 'morning'; la mañana (noun) vs. mañana (adverb).",
    family: ["mañana"], lessons: ["a1-01"],
  });
  add("senor", {
    word: "señor", pos: "m.", gender: "m. (f. señora)", plural: "señores", pron: "/seˈɲoɾ/",
    definition: "Form of address or title for a man; 'sir, Mr., gentleman'.",
    register: "formal; abbrev. Sr.",
    examples: [{ es: "Buenos días, señor López.", en: "Good morning, Mr. López." }],
    etymology: "From Latin senior ('older'), comparative of senex ('old man').",
    synonyms: ["caballero", "don (+ first name)"], antonyms: ["señora"],
    dialect: "don / doña + first name is a respectful address common with older or esteemed people throughout the Spanish-speaking world.",
    family: ["señora", "señorita", "señorío"], lessons: ["a1-01"],
  });
  add("senora", {
    word: "señora", pos: "f.", gender: "f.", plural: "señoras", pron: "/seˈɲo.ɾa/",
    definition: "Form of address or title for a woman, esp. married or adult; 'madam, Mrs., lady'.",
    register: "formal; abbrev. Sra.",
    examples: [{ es: "¿Cómo está, señora?", en: "How are you, ma'am?" }],
    etymology: "Feminine of señor.",
    synonyms: ["dama", "doña (+ first name)"], antonyms: ["señor"],
    dialect: "Increasingly señora is used regardless of marital status; señorita is now often avoided as it marks youth/unmarried status.",
    family: ["señor", "señorita"], lessons: ["a1-01"],
  });
  add("senorita", {
    word: "señorita", pos: "f.", gender: "f.", plural: "señoritas", pron: "/se.ɲoˈɾi.ta/",
    definition: "Title for a young or unmarried woman; 'miss'.",
    register: "formal; abbrev. Srta.",
    examples: [{ es: "La señorita Gómez, por favor.", en: "Miss Gómez, please." }],
    etymology: "Diminutive of señora (-ita).",
    synonyms: [], antonyms: [],
    dialect: "Falling out of use as a marker of marital status; many speakers prefer señora for adult women. Still common when addressing e.g. a young waitress.",
    family: ["señora", "señor"], lessons: ["a1-01"],
  });

  /* ---------- Lesson 2: nouns, gender, number, articles ---------- */
  add("el", {
    word: "el", pos: "artículo determinado m. sg.", gender: "m.", plural: "los", pron: "/el/",
    definition: "The definite article for masculine singular nouns; 'the'.",
    register: "neutral",
    examples: [{ es: "el libro, el hombre, el día", en: "the book, the man, the day" }],
    etymology: "From Latin ille ('that').",
    synonyms: [], antonyms: ["un"],
    dialect: "Used (as el) before feminine nouns beginning with a stressed a-/ha-: el agua, el hambre — though the noun stays feminine (el agua fría).",
    family: ["la", "los", "las", "lo"], lessons: ["a1-02"],
  });
  add("la", {
    word: "la", pos: "artículo determinado f. sg.", gender: "f.", plural: "las", pron: "/la/",
    definition: "The definite article for feminine singular nouns; 'the'.",
    register: "neutral",
    examples: [{ es: "la casa, la mujer, la mesa", en: "the house, the woman, the table" }],
    etymology: "From Latin illa.",
    synonyms: [], antonyms: ["una"],
    dialect: "Replaced by el before a stressed a-: el agua, but las aguas in the plural.",
    family: ["el", "los", "las"], lessons: ["a1-02"],
  });
  add("los", {
    word: "los", pos: "artículo determinado m. pl.", gender: "m.", plural: null, pron: "/los/",
    definition: "The definite article for masculine plural (and mixed-gender) nouns; 'the'.",
    register: "neutral",
    examples: [{ es: "los libros, los niños", en: "the books, the children" }],
    etymology: "From Latin illos.",
    synonyms: [], antonyms: ["unos"],
    dialect: "A masculine plural can cover a mixed group: los padres = 'the parents' (mother + father).",
    family: ["el", "la", "las"], lessons: ["a1-02"],
  });
  add("las", {
    word: "las", pos: "artículo determinado f. pl.", gender: "f.", plural: null, pron: "/las/",
    definition: "The definite article for feminine plural nouns; 'the'.",
    register: "neutral",
    examples: [{ es: "las casas, las mujeres", en: "the houses, the women" }],
    etymology: "From Latin illas.",
    synonyms: [], antonyms: ["unas"],
    dialect: "",
    family: ["el", "la", "los"], lessons: ["a1-02"],
  });
  add("un", {
    word: "un", pos: "artículo indeterminado m. sg.", gender: "m.", plural: "unos", pron: "/un/",
    definition: "The indefinite article for masculine singular nouns; 'a, an'.",
    register: "neutral",
    examples: [{ es: "un libro, un amigo", en: "a book, a friend" }],
    etymology: "From Latin unus ('one'); also the numeral 'one'.",
    synonyms: [], antonyms: ["el"],
    dialect: "Like el, used before stressed a-/ha-: un águila ('an eagle', still feminine).",
    family: ["una", "unos", "unas", "uno"], lessons: ["a1-02"],
  });
  add("una", {
    word: "una", pos: "artículo indeterminado f. sg.", gender: "f.", plural: "unas", pron: "/ˈu.na/",
    definition: "The indefinite article for feminine singular nouns; 'a, an'.",
    register: "neutral",
    examples: [{ es: "una casa, una amiga", en: "a house, a (female) friend" }],
    etymology: "Feminine of uno, from Latin una.",
    synonyms: [], antonyms: ["la"],
    dialect: "",
    family: ["un", "unos", "unas"], lessons: ["a1-02"],
  });
  add("unos", {
    word: "unos", pos: "artículo indeterminado m. pl.", gender: "m.", plural: null, pron: "/ˈu.nos/",
    definition: "Indefinite article / quantifier, masculine plural; 'some, a few'.",
    register: "neutral",
    examples: [{ es: "unos libros, unos amigos", en: "some books, some friends" }],
    etymology: "From Latin unos.",
    synonyms: ["algunos"], antonyms: ["los"],
    dialect: "With numbers, unos means 'about': unos veinte ('around twenty').",
    family: ["un", "una", "unas"], lessons: ["a1-02"],
  });
  add("unas", {
    word: "unas", pos: "artículo indeterminado f. pl.", gender: "f.", plural: null, pron: "/ˈu.nas/",
    definition: "Indefinite article / quantifier, feminine plural; 'some, a few'.",
    register: "neutral",
    examples: [{ es: "unas mesas, unas amigas", en: "some tables, some (female) friends" }],
    etymology: "From Latin unas.",
    synonyms: ["algunas"], antonyms: ["las"],
    dialect: "",
    family: ["un", "una", "unos"], lessons: ["a1-02"],
  });
  add("casa", {
    word: "casa", pos: "f.", gender: "f.", plural: "casas", pron: "/ˈka.sa/",
    definition: "Building for living in; home, house.",
    register: "neutral",
    examples: [{ es: "Mi casa es pequeña.", en: "My house is small." },
               { es: "Estoy en casa.", en: "I'm at home." }],
    etymology: "From Latin casa ('hut, cottage'), which displaced domus.",
    synonyms: ["hogar", "vivienda", "domicilio"], antonyms: [],
    dialect: "en casa = 'at home'; the phrase usually drops the article.",
    family: ["casero", "caserío", "casona"], lessons: ["a1-02"],
  });
  add("libro", {
    word: "libro", pos: "m.", gender: "m.", plural: "libros", pron: "/ˈli.βɾo/",
    definition: "A set of printed or written pages bound together; a book.",
    register: "neutral",
    examples: [{ es: "Leo un libro de historia.", en: "I'm reading a history book." }],
    etymology: "From Latin liber, libri ('inner bark of a tree', on which texts were written).",
    synonyms: ["obra", "ejemplar", "tomo"], antonyms: [],
    dialect: "",
    family: ["librería ('bookshop')", "librero", "libreta"], lessons: ["a1-02"],
  });
  add("mesa", {
    word: "mesa", pos: "f.", gender: "f.", plural: "mesas", pron: "/ˈme.sa/",
    definition: "A piece of furniture with a flat top and legs; a table.",
    register: "neutral",
    examples: [{ es: "Los libros están en la mesa.", en: "The books are on the table." }],
    etymology: "From Latin mensa ('table').",
    synonyms: ["mesita (dim.)"], antonyms: [],
    dialect: "poner la mesa = 'to set the table'.",
    family: ["mesita", "mesero ('waiter', Mexico/LatAm)", "sobremesa"], lessons: ["a1-02"],
  });
  add("silla", {
    word: "silla", pos: "f.", gender: "f.", plural: "sillas", pron: "/ˈsi.ʝa/",
    definition: "A seat for one person, with a back; a chair.",
    register: "neutral",
    examples: [{ es: "Hay cuatro sillas en la cocina.", en: "There are four chairs in the kitchen." }],
    etymology: "From Latin sella ('seat').",
    synonyms: ["asiento", "butaca (armchair)"], antonyms: [],
    dialect: "silla de ruedas = 'wheelchair'.",
    family: ["sillón ('armchair')", "sillín"], lessons: ["a1-02"],
  });
  add("perro", {
    word: "perro", pos: "m.", gender: "m. (f. perra)", plural: "perros", pron: "/ˈpe.ro/",
    definition: "A domestic canine animal; a dog.",
    register: "neutral",
    examples: [{ es: "Mi perro se llama Toby.", en: "My dog is named Toby." }],
    etymology: "Of uncertain, probably expressive origin (perr-); it replaced the older can (Latin canis).",
    synonyms: ["can (formal/literary)"], antonyms: ["gato"],
    dialect: "The feminine perra can be a vulgar insult in some regions — context matters.",
    family: ["perrito", "perrera", "perruno"], lessons: ["a1-02"],
  });
  add("gato", {
    word: "gato", pos: "m.", gender: "m. (f. gata)", plural: "gatos", pron: "/ˈɡa.to/",
    definition: "A small domestic feline; a cat. Also a car jack.",
    register: "neutral",
    examples: [{ es: "El gato duerme en la silla.", en: "The cat sleeps on the chair." }],
    etymology: "From Late Latin cattus.",
    synonyms: ["minino (coll.)", "felino"], antonyms: ["perro"],
    dialect: "In Argentina, el gato can be a strong insult in slang; el gato also names a traditional folk dance.",
    family: ["gatito", "gatear ('to crawl')"], lessons: ["a1-02"],
  });
  add("hombre", {
    word: "hombre", pos: "m.", gender: "m.", plural: "hombres", pron: "/ˈom.bɾe/",
    definition: "An adult male human; a man. Also 'mankind, human being' in general.",
    register: "neutral; as interjection ¡hombre! is informal",
    examples: [{ es: "Ese hombre es mi profesor.", en: "That man is my teacher." }],
    etymology: "From Latin homo, hominis ('human being'). The h is silent.",
    synonyms: ["varón", "tipo (coll.)", "señor"], antonyms: ["mujer"],
    dialect: "¡Hombre! as an interjection ('come on!, well!') is especially frequent in Spain.",
    family: ["hombría", "humano"], lessons: ["a1-02"],
  });
  add("mujer", {
    word: "mujer", pos: "f.", gender: "f.", plural: "mujeres", pron: "/muˈxeɾ/",
    definition: "An adult female human; a woman. Also 'wife'.",
    register: "neutral",
    examples: [{ es: "Es una mujer muy inteligente.", en: "She is a very intelligent woman." }],
    etymology: "From Latin mulier, mulieris.",
    synonyms: ["señora", "dama", "esposa (wife)"], antonyms: ["hombre"],
    dialect: "mi mujer commonly means 'my wife'; esposa is the more formal term.",
    family: ["mujercita", "mujeriego"], lessons: ["a1-02"],
  });
  add("nino", {
    word: "niño", pos: "m.", gender: "m. (f. niña)", plural: "niños", pron: "/ˈni.ɲo/",
    definition: "A child, esp. a boy; a young human.",
    register: "neutral",
    examples: [{ es: "El niño juega en el parque.", en: "The boy plays in the park." }],
    etymology: "Of expressive origin (the syllable niñ- imitates child speech).",
    synonyms: ["chico", "crío (Spain)", "chamaco (Mexico)", "pibe (Argentina)"], antonyms: ["adulto"],
    dialect: "Rich regional words for 'kid': chamaco/escuincle (Mexico), pibe/nene (Argentina), chamo (Venezuela), guagua (Andes, 'baby').",
    family: ["niña", "niñez", "niñera ('nanny')"], lessons: ["a1-02"],
  });
  add("nina", {
    word: "niña", pos: "f.", gender: "f.", plural: "niñas", pron: "/ˈni.ɲa/",
    definition: "A child, esp. a girl. Also 'pupil of the eye' (niña del ojo).",
    register: "neutral",
    examples: [{ es: "La niña lee un cuento.", en: "The girl reads a story." }],
    etymology: "Feminine of niño.",
    synonyms: ["chica", "nena"], antonyms: [],
    dialect: "la niña de mis ojos = 'the apple of my eye'.",
    family: ["niño", "niñez"], lessons: ["a1-02"],
  });
  add("amigo", {
    word: "amigo", pos: "m.", gender: "m. (f. amiga)", plural: "amigos", pron: "/aˈmi.ɣo/",
    definition: "A person one has a bond of affection with; a friend.",
    register: "neutral",
    examples: [{ es: "Carlos es mi mejor amigo.", en: "Carlos is my best friend." }],
    etymology: "From Latin amicus, related to amare ('to love').",
    synonyms: ["compañero", "cuate (Mexico)", "pana (Caribbean/Andes)"], antonyms: ["enemigo"],
    dialect: "Informal 'friend/buddy': cuate (Mexico), pana (Ecuador/Venezuela), parce (Colombia), che/boludo (Argentina, very colloquial).",
    family: ["amiga", "amistad", "amigable"], lessons: ["a1-02"],
  });
  add("amiga", {
    word: "amiga", pos: "f.", gender: "f.", plural: "amigas", pron: "/aˈmi.ɣa/",
    definition: "A female friend.",
    register: "neutral",
    examples: [{ es: "Mi amiga vive en México.", en: "My friend lives in Mexico." }],
    etymology: "Feminine of amigo.",
    synonyms: ["compañera"], antonyms: ["enemiga"],
    dialect: "",
    family: ["amigo", "amistad"], lessons: ["a1-02"],
  });
  add("ciudad", {
    word: "ciudad", pos: "f.", gender: "f.", plural: "ciudades", pron: "/sjuˈðað/",
    definition: "A large, densely populated town; a city.",
    register: "neutral",
    examples: [{ es: "Buenos Aires es una ciudad grande.", en: "Buenos Aires is a big city." }],
    etymology: "From Latin civitas, civitatis ('citizenry, city').",
    synonyms: ["urbe", "metrópoli"], antonyms: ["pueblo ('village')", "campo"],
    dialect: "Final -d is often pronounced softly /ð/ or dropped: [sjuˈða]. Stronger /θ/ ending in parts of Spain.",
    family: ["ciudadano ('citizen')", "ciudadela"], lessons: ["a1-02"],
  });
  add("pais", {
    word: "país", pos: "m.", gender: "m.", plural: "países", pron: "/paˈis/",
    definition: "A nation with its own territory and government; a country.",
    register: "neutral",
    examples: [{ es: "¿De qué país eres?", en: "What country are you from?" }],
    etymology: "From French pays, ultimately from Latin pagus ('rural district').",
    synonyms: ["nación", "Estado"], antonyms: [],
    dialect: "Note the accent on í (país, países) marking the hiatus a-í.",
    family: ["paisaje ('landscape')", "paisano ('fellow countryman')"], lessons: ["a1-02"],
  });
  add("dia", {
    word: "día", pos: "m.", gender: "m. (irregular — masculine despite -a)", plural: "días", pron: "/ˈdi.a/",
    definition: "A 24-hour period; the time of daylight; a day.",
    register: "neutral",
    examples: [{ es: "Buenos días.", en: "Good morning." },
               { es: "Todos los días estudio.", en: "I study every day." }],
    etymology: "From Latin dies. Masculine despite ending in -a — a classic A1 exception.",
    synonyms: ["jornada"], antonyms: ["noche"],
    dialect: "Other masculine -a nouns of Greek origin: el problema, el día, el mapa, el clima, el idioma.",
    family: ["diario ('daily; newspaper; diary')", "diariamente"], lessons: ["a1-02"],
  });
  add("mano", {
    word: "mano", pos: "f.", gender: "f. (irregular — feminine despite -o)", plural: "manos", pron: "/ˈma.no/",
    definition: "The end part of the arm, used for grasping; a hand.",
    register: "neutral",
    examples: [{ es: "Levanta la mano derecha.", en: "Raise your right hand." }],
    etymology: "From Latin manus (a feminine 4th-declension noun) — which is why mano is feminine despite ending in -o.",
    synonyms: [], antonyms: [],
    dialect: "In Mexico/Central America ¡mano! / ¡manito! (from hermano) is informal for 'buddy'. dar una mano = 'to lend a hand'.",
    family: ["manejar", "manual", "manija"], lessons: ["a1-02"],
  });
  add("agua", {
    word: "agua", pos: "f.", gender: "f. (takes el in the singular)", plural: "aguas", pron: "/ˈa.ɣwa/",
    definition: "The clear liquid essential to life; water.",
    register: "neutral",
    examples: [{ es: "Un vaso de agua, por favor.", en: "A glass of water, please." },
               { es: "El agua está fría.", en: "The water is cold." }],
    etymology: "From Latin aqua.",
    synonyms: [], antonyms: [],
    dialect: "Feminine, but takes el/un in the singular because it starts with a stressed a- (el agua, un agua); adjectives stay feminine (el agua clara) and the plural is las aguas.",
    family: ["aguacero ('downpour')", "acuático", "aguar"], lessons: ["a1-02"],
  });
  add("problema", {
    word: "problema", pos: "m.", gender: "m. (despite -a)", plural: "problemas", pron: "/pɾoˈβle.ma/",
    definition: "A matter to be resolved; a problem, an issue.",
    register: "neutral",
    examples: [{ es: "No hay ningún problema.", en: "There's no problem at all." }],
    etymology: "From Greek próblēma via Latin. Greek-origin -ma nouns are masculine in Spanish.",
    synonyms: ["dificultad", "inconveniente", "lío (coll.)"], antonyms: ["solución"],
    dialect: "Like el tema, el sistema, el programa — all masculine despite -a.",
    family: ["problemático", "problematizar"], lessons: ["a1-02"],
  });

  document.dispatchEvent(new Event("sp-content-partial"));
})();
