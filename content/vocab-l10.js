/* =============================================================================
   vocab-l10.js — dictionary entries for Lesson 10 (reflexive verbs and the
   daily routine). Reflexive verbs carry a `conjugation` block showing the
   reflexive pronoun + form; several are also stem-changing. Sequencing and
   time-of-day markers round out the set. Extends window.SP_CONTENT.vocab.
   ========================================================================== */
(function () {
  const C = (window.SP_CONTENT = window.SP_CONTENT || {});
  const V = (C.vocab = C.vocab || {});
  function add(slug, e) { e.slug = slug; V[slug] = e; }

  /* ---------- Reflexive routine verbs (with reflexive present) ---------- */
  add("levantarse", {
    word: "levantarse", pos: "verbo pronominal (reflexivo, -ar)", gender: null, plural: null, pron: "/le.βanˈtaɾ.se/",
    definition: "To get up, to rise (from bed or a seat). Reflexive: the action falls back on the subject. The non-reflexive levantar means 'to lift, raise' (something else).",
    register: "neutral",
    examples: [{ es: "Me levanto a las siete.", en: "I get up at seven." },
               { es: "¿A qué hora te levantas?", en: "What time do you get up?" }],
    etymology: "From levantar ('to lift'), from Vulgar Latin levantare, from Latin levare ('to raise'), + the reflexive -se.",
    synonyms: ["pararse (LatAm, 'to stand up')"], antonyms: ["acostarse", "sentarse"],
    dialect: "In much of Latin America pararse means 'to stand up / get up'; in Spain pararse means 'to stop'. With vos: vos te levantás.",
    family: ["levantar", "levantamiento"], lessons: ["a1-10"],
    conjugation: { label: "Presente — levantarse (reflexive, regular -ar)",
      rows: [["yo", "me levanto"], ["tú / vos", "te levantas / te levantás"], ["él, ella, usted", "se levanta"],
             ["nosotros/as", "nos levantamos"], ["vosotros/as", "os levantáis"], ["ellos/as, ustedes", "se levantan"]] },
  });
  add("despertarse", {
    word: "despertarse", pos: "verbo pronominal (reflexivo, -ar, e>ie)", gender: null, plural: null, pron: "/des.peɾˈtaɾ.se/",
    definition: "To wake up (on one's own). Stem-changing e>ie in the stressed forms. Non-reflexive despertar = 'to wake (someone) up'.",
    register: "neutral",
    examples: [{ es: "Me despierto temprano.", en: "I wake up early." },
               { es: "Nos despertamos con el ruido.", en: "We wake up with the noise." }],
    etymology: "From des- + Latin expergiscere / vulgar expertare ('to awaken'), + reflexive -se.",
    synonyms: [], antonyms: ["dormirse"],
    dialect: "Note the e>ie stem change disappears in nosotros/vosotros: nos despertamos (not *despiertamos). With vos: vos te despertás.",
    family: ["despertar", "despertador"], lessons: ["a1-10"],
    conjugation: { label: "Presente — despertarse (reflexive, e>ie)",
      rows: [["yo", "me despierto"], ["tú / vos", "te despiertas / te despertás"], ["él, ella, usted", "se despierta"],
             ["nosotros/as", "nos despertamos"], ["vosotros/as", "os despertáis"], ["ellos/as, ustedes", "se despiertan"]] },
  });
  add("acostarse", {
    word: "acostarse", pos: "verbo pronominal (reflexivo, -ar, o>ue)", gender: null, plural: null, pron: "/a.kosˈtaɾ.se/",
    definition: "To go to bed, to lie down. Stem-changing o>ue in the stressed forms. Non-reflexive acostar = 'to put (someone) to bed'.",
    register: "neutral",
    examples: [{ es: "Me acuesto a las once.", en: "I go to bed at eleven." },
               { es: "Los niños se acuestan temprano.", en: "The children go to bed early." }],
    etymology: "From a- + costa ('rib, side'), from Latin costa; literally 'to lay on one's side', + reflexive -se.",
    synonyms: ["echarse (coll., 'to lie down')"], antonyms: ["levantarse"],
    dialect: "The o>ue change vanishes in nosotros/vosotros: nos acostamos. With vos: vos te acostás.",
    family: ["acostado", "costar"], lessons: ["a1-10"],
    conjugation: { label: "Presente — acostarse (reflexive, o>ue)",
      rows: [["yo", "me acuesto"], ["tú / vos", "te acuestas / te acostás"], ["él, ella, usted", "se acuesta"],
             ["nosotros/as", "nos acostamos"], ["vosotros/as", "os acostáis"], ["ellos/as, ustedes", "se acuestan"]] },
  });
  add("dormirse", {
    word: "dormirse", pos: "verbo pronominal (reflexivo, -ir, o>ue)", gender: null, plural: null, pron: "/doɾˈmiɾ.se/",
    definition: "To fall asleep. Stem-changing o>ue. Contrast dormir ('to sleep', the state) with dormirse ('to fall asleep', the moment).",
    register: "neutral",
    examples: [{ es: "Me duermo rápido.", en: "I fall asleep quickly." },
               { es: "El bebé se duerme en el auto.", en: "The baby falls asleep in the car." }],
    etymology: "From Latin dormire ('to sleep'), + reflexive -se for the inchoative 'to fall asleep'.",
    synonyms: [], antonyms: ["despertarse"],
    dialect: "dormir = to sleep; dormirse = to fall asleep. With vos: vos te dormís.",
    family: ["dormir", "dormido", "dormitorio"], lessons: ["a1-10"],
    conjugation: { label: "Presente — dormirse (reflexive, o>ue)",
      rows: [["yo", "me duermo"], ["tú / vos", "te duermes / te dormís"], ["él, ella, usted", "se duerme"],
             ["nosotros/as", "nos dormimos"], ["vosotros/as", "os dormís"], ["ellos/as, ustedes", "se duermen"]] },
  });
  add("vestirse", {
    word: "vestirse", pos: "verbo pronominal (reflexivo, -ir, e>i)", gender: null, plural: null, pron: "/besˈtiɾ.se/",
    definition: "To get dressed. Stem-changing e>i in the stressed forms. Non-reflexive vestir = 'to dress (someone)'.",
    register: "neutral",
    examples: [{ es: "Me visto rápido por la mañana.", en: "I get dressed quickly in the morning." },
               { es: "Se viste de negro.", en: "He/She dresses in black." }],
    etymology: "From Latin vestire ('to clothe'), from vestis ('garment'), + reflexive -se.",
    synonyms: [], antonyms: ["desvestirse", "quitarse"],
    dialect: "e>i change disappears in nosotros/vosotros: nos vestimos. With vos: vos te vestís.",
    family: ["vestir", "vestido", "vestimenta"], lessons: ["a1-10"],
    conjugation: { label: "Presente — vestirse (reflexive, e>i)",
      rows: [["yo", "me visto"], ["tú / vos", "te vistes / te vestís"], ["él, ella, usted", "se viste"],
             ["nosotros/as", "nos vestimos"], ["vosotros/as", "os vestís"], ["ellos/as, ustedes", "se visten"]] },
  });
  add("ducharse", {
    word: "ducharse", pos: "verbo pronominal (reflexivo, -ar)", gender: null, plural: null, pron: "/duˈt͡ʃaɾ.se/",
    definition: "To take a shower. Regular -ar reflexive. Related noun: la ducha ('the shower').",
    register: "neutral",
    examples: [{ es: "Me ducho por la mañana.", en: "I shower in the morning." },
               { es: "¿Te duchas antes o después de desayunar?", en: "Do you shower before or after breakfast?" }],
    etymology: "From ducha ('shower'), borrowed from Italian doccia, + reflexive -se.",
    synonyms: ["bañarse (LatAm)"], antonyms: [],
    dialect: "In much of Latin America bañarse covers 'to shower' as well as 'to bathe'; ducharse is more explicit. With vos: vos te duchás.",
    family: ["ducha"], lessons: ["a1-10"],
    conjugation: { label: "Presente — ducharse (reflexive, regular -ar)",
      rows: [["yo", "me ducho"], ["tú / vos", "te duchas / te duchás"], ["él, ella, usted", "se ducha"],
             ["nosotros/as", "nos duchamos"], ["vosotros/as", "os ducháis"], ["ellos/as, ustedes", "se duchan"]] },
  });
  add("banarse", {
    word: "bañarse", pos: "verbo pronominal (reflexivo, -ar)", gender: null, plural: null, pron: "/baˈɲaɾ.se/",
    definition: "To bathe; in much of Latin America, 'to take a shower'. Regular -ar reflexive. Related noun: el baño ('bathroom; bath').",
    register: "neutral",
    examples: [{ es: "Me baño todas las mañanas.", en: "I shower every morning." },
               { es: "Los niños se bañan antes de dormir.", en: "The children bathe before sleeping." }],
    etymology: "From baño ('bath'), from Latin balneum, + reflexive -se.",
    synonyms: ["ducharse"], antonyms: [],
    dialect: "KEY: in much of Latin America (Mexico, Colombia, the Andes) bañarse is the everyday word for 'to shower'; in Spain it leans toward 'to take a bath / go swimming' and ducharse is used for showering. With vos: vos te bañás.",
    family: ["baño", "bañera", "bañista"], lessons: ["a1-10"],
    conjugation: { label: "Presente — bañarse (reflexive, regular -ar)",
      rows: [["yo", "me baño"], ["tú / vos", "te bañas / te bañás"], ["él, ella, usted", "se baña"],
             ["nosotros/as", "nos bañamos"], ["vosotros/as", "os bañáis"], ["ellos/as, ustedes", "se bañan"]] },
  });
  add("lavarse", {
    word: "lavarse", pos: "verbo pronominal (reflexivo, -ar)", gender: null, plural: null, pron: "/laˈβaɾ.se/",
    definition: "To wash (oneself). Used with a body part it takes no possessive: me lavo las manos ('I wash my hands'). Non-reflexive lavar = 'to wash (something)'.",
    register: "neutral",
    examples: [{ es: "Me lavo los dientes después de comer.", en: "I brush my teeth after eating." },
               { es: "Se lava la cara con agua fría.", en: "He/She washes his/her face with cold water." }],
    etymology: "From Latin lavare ('to wash'), + reflexive -se.",
    synonyms: [], antonyms: ["ensuciarse"],
    dialect: "With body parts, use the definite article, not a possessive: me lavo LAS manos (not *mis manos). 'To brush one's teeth' is lavarse los dientes or cepillarse los dientes. With vos: vos te lavás.",
    family: ["lavar", "lavado", "lavabo", "lavadora"], lessons: ["a1-10"],
    conjugation: { label: "Presente — lavarse (reflexive, regular -ar)",
      rows: [["yo", "me lavo"], ["tú / vos", "te lavas / te lavás"], ["él, ella, usted", "se lava"],
             ["nosotros/as", "nos lavamos"], ["vosotros/as", "os laváis"], ["ellos/as, ustedes", "se lavan"]] },
  });
  add("peinarse", {
    word: "peinarse", pos: "verbo pronominal (reflexivo, -ar)", gender: null, plural: null, pron: "/pei̯ˈnaɾ.se/",
    definition: "To comb / do one's hair. Regular -ar reflexive. Related noun: el peine ('comb').",
    register: "neutral",
    examples: [{ es: "Me peino antes de salir.", en: "I comb my hair before going out." }],
    etymology: "From peine ('comb'), from Latin pecten, + reflexive -se.",
    synonyms: [], antonyms: [],
    dialect: "With vos: vos te peinás.",
    family: ["peine", "peinado", "peluquería"], lessons: ["a1-10"],
    conjugation: { label: "Presente — peinarse (reflexive, regular -ar)",
      rows: [["yo", "me peino"], ["tú / vos", "te peinas / te peinás"], ["él, ella, usted", "se peina"],
             ["nosotros/as", "nos peinamos"], ["vosotros/as", "os peináis"], ["ellos/as, ustedes", "se peinan"]] },
  });
  add("afeitarse", {
    word: "afeitarse", pos: "verbo pronominal (reflexivo, -ar)", gender: null, plural: null, pron: "/a.fei̯ˈtaɾ.se/",
    definition: "To shave (oneself). Regular -ar reflexive.",
    register: "neutral",
    examples: [{ es: "Me afeito cada dos días.", en: "I shave every other day." }],
    etymology: "From Arabic al-ḫayṭ ('the thread'), via afeitar (originally 'to adorn'), + reflexive -se.",
    synonyms: ["rasurarse (Mexico)"], antonyms: [],
    dialect: "rasurarse is common in Mexico for 'to shave'. With vos: vos te afeitás.",
    family: ["afeitado", "afeitadora"], lessons: ["a1-10"],
    conjugation: { label: "Presente — afeitarse (reflexive, regular -ar)",
      rows: [["yo", "me afeito"], ["tú / vos", "te afeitas / te afeitás"], ["él, ella, usted", "se afeita"],
             ["nosotros/as", "nos afeitamos"], ["vosotros/as", "os afeitáis"], ["ellos/as, ustedes", "se afeitan"]] },
  });
  add("ponerse", {
    word: "ponerse", pos: "verbo pronominal (reflexivo, irregular)", gender: null, plural: null, pron: "/poˈneɾ.se/",
    definition: "To put on (clothing). Irregular in the yo form (me pongo). Non-reflexive poner = 'to put, place'.",
    register: "neutral",
    examples: [{ es: "Me pongo los zapatos.", en: "I put on my shoes." },
               { es: "Se pone un abrigo en invierno.", en: "He/She puts on a coat in winter." }],
    etymology: "From Latin ponere ('to place'), + reflexive -se.",
    synonyms: [], antonyms: ["quitarse"],
    dialect: "Irregular yo: me pongo. With clothing use the article, not a possessive: me pongo LOS zapatos. With vos: vos te ponés.",
    family: ["poner", "puesto"], lessons: ["a1-10"],
    conjugation: { label: "Presente — ponerse (reflexive, irregular yo)",
      rows: [["yo", "me pongo"], ["tú / vos", "te pones / te ponés"], ["él, ella, usted", "se pone"],
             ["nosotros/as", "nos ponemos"], ["vosotros/as", "os ponéis"], ["ellos/as, ustedes", "se ponen"]] },
  });
  add("quitarse", {
    word: "quitarse", pos: "verbo pronominal (reflexivo, -ar)", gender: null, plural: null, pron: "/kiˈtaɾ.se/",
    definition: "To take off (clothing). Regular -ar reflexive. Non-reflexive quitar = 'to remove, take away (something)'.",
    register: "neutral",
    examples: [{ es: "Me quito los zapatos en casa.", en: "I take off my shoes at home." }],
    etymology: "From Latin quietare ('to make quiet, settle'), + reflexive -se.",
    synonyms: ["sacarse (LatAm coll.)"], antonyms: ["ponerse"],
    dialect: "In parts of Latin America sacarse la ropa is heard for 'to take off clothes'. With vos: vos te quitás.",
    family: ["quitar"], lessons: ["a1-10"],
    conjugation: { label: "Presente — quitarse (reflexive, regular -ar)",
      rows: [["yo", "me quito"], ["tú / vos", "te quitas / te quitás"], ["él, ella, usted", "se quita"],
             ["nosotros/as", "nos quitamos"], ["vosotros/as", "os quitáis"], ["ellos/as, ustedes", "se quitan"]] },
  });
  add("sentarse", {
    word: "sentarse", pos: "verbo pronominal (reflexivo, -ar, e>ie)", gender: null, plural: null, pron: "/senˈtaɾ.se/",
    definition: "To sit down. Stem-changing e>ie in the stressed forms. Non-reflexive sentar = 'to seat (someone)'.",
    register: "neutral",
    examples: [{ es: "Me siento a desayunar.", en: "I sit down to have breakfast." },
               { es: "Nos sentamos a la mesa a las dos.", en: "We sit down at the table at two." }],
    etymology: "From Latin sedentare, from sedere ('to sit'), + reflexive -se.",
    synonyms: [], antonyms: ["levantarse", "pararse (LatAm)"],
    dialect: "Do not confuse sentarse ('to sit down') with sentirse ('to feel'). e>ie change drops in nosotros: nos sentamos. With vos: vos te sentás.",
    family: ["sentar", "asiento", "sentado"], lessons: ["a1-10"],
    conjugation: { label: "Presente — sentarse (reflexive, e>ie)",
      rows: [["yo", "me siento"], ["tú / vos", "te sientas / te sentás"], ["él, ella, usted", "se sienta"],
             ["nosotros/as", "nos sentamos"], ["vosotros/as", "os sentáis"], ["ellos/as, ustedes", "se sientan"]] },
  });

  /* ---------- Routine noun ---------- */
  add("rutina", {
    word: "rutina", pos: "sustantivo", gender: "f.", plural: "rutinas", pron: "/ruˈti.na/",
    definition: "Routine; a fixed, habitual sequence of activities. la rutina diaria = 'the daily routine'.",
    register: "neutral",
    examples: [{ es: "Mi rutina diaria empieza a las seis.", en: "My daily routine starts at six." }],
    etymology: "From French routine, from route ('route'), from Latin rupta (via) ('broken/beaten path').",
    synonyms: ["hábito", "costumbre"], antonyms: [],
    dialect: "",
    family: ["rutinario"], lessons: ["a1-10"], conjugation: null,
  });

  /* ---------- Sequencing & time-of-day markers ---------- */
  add("primero-adv", {
    word: "primero", pos: "adverbio (secuencia)", gender: null, plural: null, pron: "/pɾiˈme.ɾo/",
    definition: "First; before anything else (as a sequence marker). As an adjective/ordinal it means 'first' and shortens to primer before a masculine noun.",
    register: "neutral",
    examples: [{ es: "Primero me levanto, luego me ducho.", en: "First I get up, then I shower." }],
    etymology: "From Latin primarius ('of the first rank'), from primus ('first').",
    synonyms: ["en primer lugar"], antonyms: ["finalmente", "último"],
    dialect: "As an ordinal it shortens before a masculine singular noun: el primer día.",
    family: ["primer", "primera", "primario"], lessons: ["a1-10"], conjugation: null,
  });
  add("luego", {
    word: "luego", pos: "adverbio (secuencia / tiempo)", gender: null, plural: null, pron: "/ˈlwe.ɣo/",
    definition: "Then, next; later. As a sequence marker, links one action to the following one. Also 'hasta luego' = 'see you later'.",
    register: "neutral",
    examples: [{ es: "Desayuno y luego voy al trabajo.", en: "I have breakfast and then I go to work." }],
    etymology: "From Latin loco ('in place'), from locus ('place').",
    synonyms: ["después", "entonces"], antonyms: ["antes"],
    dialect: "In parts of Mexico and Central America luego luego means 'right away'. In Chile luego can mean 'soon'.",
    family: [], lessons: ["a1-10"], conjugation: null,
  });
  add("despues", {
    word: "después", pos: "adverbio (secuencia / tiempo)", gender: null, plural: null, pron: "/desˈpwes/",
    definition: "After, afterward, then. As a preposition: después de + noun/infinitive = 'after (doing)'.",
    register: "neutral",
    examples: [{ es: "Me lavo los dientes después del desayuno.", en: "I brush my teeth after breakfast." },
               { es: "Después de comer, descanso.", en: "After eating, I rest." }],
    etymology: "From de + ex + post ('after'), from Latin.",
    synonyms: ["luego", "más tarde"], antonyms: ["antes"],
    dialect: "después de + infinitive expresses 'after doing something': después de comer.",
    family: [], lessons: ["a1-10"], conjugation: null,
  });
  add("finalmente", {
    word: "finalmente", pos: "adverbio (secuencia)", gender: null, plural: null, pron: "/fi.nalˈmen.te/",
    definition: "Finally, lastly; used to mark the last step in a sequence.",
    register: "neutral",
    examples: [{ es: "Finalmente, me acuesto a las once.", en: "Finally, I go to bed at eleven." }],
    etymology: "From final (from Latin finalis, from finis 'end') + the adverbial suffix -mente.",
    synonyms: ["por último", "al final"], antonyms: ["primero"],
    dialect: "",
    family: ["final", "finalizar"], lessons: ["a1-10"], conjugation: null,
  });
  add("por-la-manana", {
    word: "por la mañana", pos: "locución adverbial (tiempo)", gender: null, plural: null, pron: "/poɾ.la.maˈɲa.na/",
    definition: "In the morning. Time-of-day phrase; use por (not en) for a general part of the day.",
    register: "neutral",
    examples: [{ es: "Por la mañana me despierto a las seis.", en: "In the morning I wake up at six." }],
    etymology: "por ('through, during') + la mañana ('the morning', from Latin *maneana, from mane 'early').",
    synonyms: ["en la mañana (LatAm)"], antonyms: ["por la noche"],
    dialect: "Much of Latin America also says en la mañana / de la mañana; Spain prefers por la mañana. With a clock time use de la mañana: a las ocho de la mañana.",
    family: ["mañana"], lessons: ["a1-10"], conjugation: null,
  });
  add("por-la-tarde", {
    word: "por la tarde", pos: "locución adverbial (tiempo)", gender: null, plural: null, pron: "/poɾ.laˈtaɾ.ðe/",
    definition: "In the afternoon / early evening. La tarde runs roughly from lunch until dark in the Hispanic world.",
    register: "neutral",
    examples: [{ es: "Por la tarde estudio en la biblioteca.", en: "In the afternoon I study in the library." }],
    etymology: "por + la tarde ('the afternoon', from Latin tarde 'late').",
    synonyms: ["en la tarde (LatAm)"], antonyms: [],
    dialect: "La tarde stretches later than English 'afternoon' — often until 8 p.m. LatAm also uses en la tarde.",
    family: ["tarde"], lessons: ["a1-10"], conjugation: null,
  });
  add("por-la-noche", {
    word: "por la noche", pos: "locución adverbial (tiempo)", gender: null, plural: null, pron: "/poɾ.laˈno.t͡ʃe/",
    definition: "At night, in the evening. Time-of-day phrase for the night hours.",
    register: "neutral",
    examples: [{ es: "Por la noche ceno y veo la televisión.", en: "At night I have dinner and watch TV." }],
    etymology: "por + la noche ('the night', from Latin nox, noctem).",
    synonyms: ["en la noche / de noche (LatAm)"], antonyms: ["por la mañana"],
    dialect: "LatAm also says en la noche / de noche. 'Good evening/night' as a greeting is buenas noches.",
    family: ["noche", "anochecer"], lessons: ["a1-10"], conjugation: null,
  });

  document.dispatchEvent(new Event("sp-content-ready"));
})();
