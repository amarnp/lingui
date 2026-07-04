/* =============================================================================
   vocab-l15.js — dictionary entries for Lesson 15 (the home, furniture and
   household chores). Nouns (rooms, furniture, objects) take conjugation: null;
   the chore verbs lavar / limpiar / cocinar / barrer / planchar carry a present
   indicative. Household words with strong regional variation carry rich
   `dialect` notes. Extends window.SP_CONTENT.vocab.
   NOTE: casa, mesa and silla belong to Lesson 2 — linked, not redefined here.
   ========================================================================== */
(function () {
  const C = (window.SP_CONTENT = window.SP_CONTENT || {});
  const V = (C.vocab = C.vocab || {});
  function add(slug, e) { e.slug = slug; V[slug] = e; }

  /* ---------- Rooms & parts of the home ---------- */
  add("departamento", {
    word: "departamento", pos: "sustantivo", gender: "m.", plural: "departamentos", pron: "/de.paɾ.taˈmen.to/",
    definition: "Apartment; a self-contained dwelling within a larger building.",
    register: "neutral",
    examples: [{ es: "Vivo en un departamento pequeño.", en: "I live in a small apartment." },
               { es: "El departamento tiene dos dormitorios.", en: "The apartment has two bedrooms." }],
    etymology: "From departir ('to divide, distribute'), from Latin departire; a 'divided-off' space.",
    synonyms: ["apartamento", "piso (Spain)"], antonyms: [],
    dialect: "REGIONAL: departamento in Mexico and most of South America; apartamento in Colombia, Venezuela, Central America and the Caribbean; piso in Spain. Often shortened to depa in Mexico.",
    family: ["departir"], lessons: ["a1-15"], conjugation: null,
  });
  add("cocina", {
    word: "cocina", pos: "sustantivo", gender: "f.", plural: "cocinas", pron: "/koˈsi.na/",
    definition: "Kitchen; the room where food is prepared. Also 'cooking' and, in some regions, the stove itself.",
    register: "neutral",
    examples: [{ es: "En la cocina hay una mesa y cuatro sillas.", en: "In the kitchen there is a table and four chairs." },
               { es: "Preparo el desayuno en la cocina.", en: "I make breakfast in the kitchen." }],
    etymology: "From Latin coquina, from coquere ('to cook').",
    synonyms: [], antonyms: [],
    dialect: "In Spain and parts of Latin America la cocina can also mean the cooking appliance ('stove'); Latin America more often uses la estufa for the appliance.",
    family: ["cocinar", "cocinero", "cocido"], lessons: ["a1-15"], conjugation: null,
  });
  add("dormitorio", {
    word: "dormitorio", pos: "sustantivo", gender: "m.", plural: "dormitorios", pron: "/doɾ.miˈto.ɾjo/",
    definition: "Bedroom; the room where one sleeps.",
    register: "neutral",
    examples: [{ es: "Mi dormitorio es tranquilo.", en: "My bedroom is quiet." },
               { es: "La casa tiene tres dormitorios.", en: "The house has three bedrooms." }],
    etymology: "From Latin dormitorium, from dormire ('to sleep').",
    synonyms: ["habitación", "cuarto", "recámara (Mexico)", "pieza (Southern Cone)"], antonyms: [],
    dialect: "REGIONAL: recámara in Mexico; habitación or cuarto widely; pieza in Argentina, Chile and Uruguay; dormitorio is the neutral, pan-Hispanic term.",
    family: ["dormir"], lessons: ["a1-15"], conjugation: null,
  });
  add("bano", {
    word: "baño", pos: "sustantivo", gender: "m.", plural: "baños", pron: "/ˈba.ɲo/",
    definition: "Bathroom; also the act of bathing and, by extension, the toilet.",
    register: "neutral",
    examples: [{ es: "¿Dónde está el baño?", en: "Where is the bathroom?" },
               { es: "El baño está al final del pasillo.", en: "The bathroom is at the end of the hall." }],
    etymology: "From Latin balneum ('bath').",
    synonyms: ["servicio", "aseo (Spain)", "sanitario (Mexico)", "lavabo (Spain)"], antonyms: [],
    dialect: "baño is the everyday word across Latin America (for both the room and asking to 'use the restroom'). In Spain also aseo or servicio; el váter (from English 'water closet') refers to the toilet.",
    family: ["bañar", "bañera", "bañista"], lessons: ["a1-15"], conjugation: null,
  });
  add("sala", {
    word: "sala", pos: "sustantivo", gender: "f.", plural: "salas", pron: "/ˈsa.la/",
    definition: "Living room; the main room for sitting and receiving guests. Also a hall or large room in general.",
    register: "neutral",
    examples: [{ es: "Vemos la televisión en la sala.", en: "We watch television in the living room." },
               { es: "En la sala hay un sofá grande.", en: "In the living room there is a big sofa." }],
    etymology: "From Germanic sal ('hall, large room'), via Latin.",
    synonyms: ["salón", "living (Southern Cone)", "sala de estar"], antonyms: [],
    dialect: "REGIONAL: sala or sala de estar widely in Latin America; el living in Argentina, Chile and Uruguay (from English); el salón in Spain (sala there often means a hall or venue).",
    family: ["salón", "salita"], lessons: ["a1-15"], conjugation: null,
  });
  add("comedor", {
    word: "comedor", pos: "sustantivo", gender: "m.", plural: "comedores", pron: "/ko.meˈðoɾ/",
    definition: "Dining room; the room where meals are eaten.",
    register: "neutral",
    examples: [{ es: "Comemos en el comedor los domingos.", en: "We eat in the dining room on Sundays." },
               { es: "El comedor está junto a la cocina.", en: "The dining room is next to the kitchen." }],
    etymology: "From comer ('to eat') + -dor (place suffix): 'the eating place'.",
    synonyms: [], antonyms: [],
    dialect: "Pan-Hispanic. Also names a cafeteria or communal dining hall (comedor escolar, 'school cafeteria').",
    family: ["comer", "comida"], lessons: ["a1-15"], conjugation: null,
  });
  add("jardin", {
    word: "jardín", pos: "sustantivo", gender: "m.", plural: "jardines", pron: "/xaɾˈðin/",
    definition: "Garden; a cultivated outdoor area with plants or flowers.",
    register: "neutral",
    examples: [{ es: "La casa tiene un jardín con flores.", en: "The house has a garden with flowers." },
               { es: "Los niños juegan en el jardín.", en: "The children play in the garden." }],
    etymology: "From Old French jardin, from Frankish gardo ('enclosure, garden').",
    synonyms: ["patio (paved yard)"], antonyms: [],
    dialect: "jardín de niños / jardín infantil also means 'kindergarten' in several countries. A paved back area is more often el patio.",
    family: ["jardinero", "jardinería"], lessons: ["a1-15"], conjugation: null,
  });
  add("garaje", {
    word: "garaje", pos: "sustantivo", gender: "m.", plural: "garajes", pron: "/gaˈɾa.xe/",
    definition: "Garage; a covered space for parking a car.",
    register: "neutral",
    examples: [{ es: "El coche está en el garaje.", en: "The car is in the garage." },
               { es: "Guardamos las bicicletas en el garaje.", en: "We keep the bicycles in the garage." }],
    etymology: "From French garage, from garer ('to shelter, dock').",
    synonyms: ["cochera (Mexico)", "garage (variant spelling)"], antonyms: [],
    dialect: "cochera is common in Mexico and parts of South America. The spelling garage (with -ge) also appears, but the RAE prefers garaje.",
    family: [], lessons: ["a1-15"], conjugation: null,
  });

  /* ---------- Furniture & household objects ---------- */
  add("cama", {
    word: "cama", pos: "sustantivo", gender: "f.", plural: "camas", pron: "/ˈka.ma/",
    definition: "Bed; the piece of furniture for sleeping.",
    register: "neutral",
    examples: [{ es: "Hago la cama todas las mañanas.", en: "I make the bed every morning." },
               { es: "En el dormitorio hay una cama grande.", en: "In the bedroom there is a big bed." }],
    etymology: "From Late Latin cama ('low bed, resting place'), of pre-Roman Iberian origin.",
    synonyms: [], antonyms: [],
    dialect: "hacer la cama = 'to make the bed'. cama matrimonial / cama de plaza y media are common size names in Latin America.",
    family: ["camilla", "cama nido"], lessons: ["a1-15"], conjugation: null,
  });
  add("sofa", {
    word: "sofá", pos: "sustantivo", gender: "m.", plural: "sofás", pron: "/soˈfa/",
    definition: "Sofa, couch; a long upholstered seat for several people.",
    register: "neutral",
    examples: [{ es: "El sofá está en la sala.", en: "The sofa is in the living room." },
               { es: "Descanso en el sofá por la tarde.", en: "I rest on the sofa in the afternoon." }],
    etymology: "From Arabic ṣuffa ('a raised, cushioned bench'), via French sofa.",
    synonyms: ["sillón (armchair)"], antonyms: [],
    dialect: "Note it is masculine despite ending in -á: el sofá, los sofás. A single-seat armchair is el sillón.",
    family: ["sillón"], lessons: ["a1-15"], conjugation: null,
  });
  add("armario", {
    word: "armario", pos: "sustantivo", gender: "m.", plural: "armarios", pron: "/aɾˈma.ɾjo/",
    definition: "Wardrobe, closet, cupboard; a piece of furniture for storing clothes or objects.",
    register: "neutral",
    examples: [{ es: "Guardo la ropa en el armario.", en: "I keep my clothes in the wardrobe." },
               { es: "El armario está en el dormitorio.", en: "The wardrobe is in the bedroom." }],
    etymology: "From Latin armarium ('cupboard, chest for tools/arms'), from arma.",
    synonyms: ["clóset (LatAm)", "ropero", "placard (Río de la Plata)"], antonyms: [],
    dialect: "REGIONAL: clóset (from English 'closet') for a built-in clothes closet in Mexico, Colombia and much of Latin America; el placard in Argentina and Uruguay; ropero for a free-standing wardrobe.",
    family: [], lessons: ["a1-15"], conjugation: null,
  });
  add("refrigerador", {
    word: "refrigerador", pos: "sustantivo", gender: "m.", plural: "refrigeradores", pron: "/re.fɾi.xe.ɾaˈðoɾ/",
    definition: "Refrigerator, fridge; the appliance that keeps food cold.",
    register: "neutral",
    examples: [{ es: "La leche está en el refrigerador.", en: "The milk is in the refrigerator." },
               { es: "El refrigerador está en la cocina.", en: "The refrigerator is in the kitchen." }],
    etymology: "From refrigerar ('to cool'), from Latin refrigerare (re- + frigus, 'cold').",
    synonyms: ["refri (coll.)", "nevera", "heladera (Río de la Plata)", "frigorífico (Spain)"], antonyms: [],
    dialect: "REGIONAL: refrigerador(a) in Mexico, Chile, Peru and Central America (often refri); nevera in Colombia, Venezuela and the Caribbean; heladera in Argentina, Uruguay and Paraguay; frigorífico or nevera in Spain.",
    family: ["refrigerar", "refrigeración"], lessons: ["a1-15"], conjugation: null,
  });
  add("estufa", {
    word: "estufa", pos: "sustantivo", gender: "f.", plural: "estufas", pron: "/esˈtu.fa/",
    definition: "Stove, cooker; the appliance for cooking. (In Spain, more often a heater.)",
    register: "neutral",
    examples: [{ es: "Cocino el arroz en la estufa.", en: "I cook the rice on the stove." },
               { es: "La estufa tiene cuatro quemadores.", en: "The stove has four burners." }],
    etymology: "From Vulgar Latin extufare ('to heat with steam').",
    synonyms: ["cocina (Spain, Southern Cone)", "hornilla / anafe"], antonyms: [],
    dialect: "IMPORTANT REGIONAL SPLIT: estufa = 'cooking stove' in Mexico, Colombia and much of Latin America. In Spain (and Argentina/Chile) estufa is a 'heater', and the cooking appliance is la cocina. Context matters.",
    family: [], lessons: ["a1-15"], conjugation: null,
  });
  add("lavabo", {
    word: "lavabo", pos: "sustantivo", gender: "m.", plural: "lavabos", pron: "/laˈβa.βo/",
    definition: "Washbasin, bathroom sink; the basin where one washes the hands and face.",
    register: "neutral",
    examples: [{ es: "Me lavo las manos en el lavabo.", en: "I wash my hands at the washbasin." },
               { es: "El lavabo está junto a la ducha.", en: "The washbasin is next to the shower." }],
    etymology: "From Latin lavabo ('I will wash'), the first word of a liturgical hand-washing verse.",
    synonyms: ["lavamanos", "lavatorio (Andes/Southern Cone)", "pileta (Río de la Plata)"], antonyms: [],
    dialect: "REGIONAL: lavamanos in Colombia and much of Latin America; lavatorio in the Andes and Southern Cone; el fregadero is specifically the KITCHEN sink. In Spain, lavabo can also stand for the whole bathroom.",
    family: ["lavar", "lavamanos"], lessons: ["a1-15"], conjugation: null,
  });
  add("ducha", {
    word: "ducha", pos: "sustantivo", gender: "f.", plural: "duchas", pron: "/ˈdu.tʃa/",
    definition: "Shower; the fixture, and the act of showering.",
    register: "neutral",
    examples: [{ es: "Me doy una ducha por la mañana.", en: "I take a shower in the morning." },
               { es: "La ducha está en el baño.", en: "The shower is in the bathroom." }],
    etymology: "From French douche, from Italian doccia ('water pipe').",
    synonyms: ["regadera (Mexico)"], antonyms: [],
    dialect: "REGIONAL: ducha widely; in Mexico the shower fixture is often la regadera. To shower: ducharse (bañarse is also used for showering in much of Latin America).",
    family: ["ducharse"], lessons: ["a1-15"], conjugation: null,
  });
  add("lampara", {
    word: "lámpara", pos: "sustantivo", gender: "f.", plural: "lámparas", pron: "/ˈlam.pa.ɾa/",
    definition: "Lamp; a device that gives light.",
    register: "neutral",
    examples: [{ es: "Enciendo la lámpara para leer.", en: "I turn on the lamp to read." },
               { es: "Hay una lámpara sobre la mesa.", en: "There is a lamp on the table." }],
    etymology: "From Latin lampada, from Greek lampás ('torch').",
    synonyms: ["luz (light)"], antonyms: [],
    dialect: "Pan-Hispanic. A ceiling lamp is a lámpara de techo; a desk lamp, lámpara de escritorio.",
    family: ["lamparita", "lampista"], lessons: ["a1-15"], conjugation: null,
  });
  add("espejo", {
    word: "espejo", pos: "sustantivo", gender: "m.", plural: "espejos", pron: "/esˈpe.xo/",
    definition: "Mirror; a reflective surface.",
    register: "neutral",
    examples: [{ es: "Me miro en el espejo.", en: "I look at myself in the mirror." },
               { es: "El espejo está sobre el lavabo.", en: "The mirror is above the washbasin." }],
    etymology: "From Latin speculum ('mirror'), from specere ('to look').",
    synonyms: [], antonyms: [],
    dialect: "Pan-Hispanic. The idiom espejo retrovisor = 'rear-view mirror'.",
    family: ["espejismo"], lessons: ["a1-15"], conjugation: null,
  });

  /* ---------- Household chores (verbs) ---------- */
  add("lavar", {
    word: "lavar", pos: "verbo (1.ª conj. -ar), transitivo/pronominal", gender: null, plural: null, pron: "/laˈβaɾ/",
    definition: "To wash; to clean with water. Pronominal lavarse = 'to wash oneself'.",
    register: "neutral",
    examples: [{ es: "Lavo los platos después de comer.", en: "I wash the dishes after eating." },
               { es: "Ella lava la ropa los sábados.", en: "She washes the clothes on Saturdays." }],
    etymology: "From Latin lavare ('to wash').",
    synonyms: ["fregar (dishes/floor, Spain)"], antonyms: ["ensuciar"],
    dialect: "lavar los platos = 'to do the dishes' (also fregar los platos in Spain). lavar la ropa = 'to do the laundry'. lavarse las manos = 'to wash one's hands'.",
    family: ["lavabo", "lavadora", "lavandería", "lavaplatos"], lessons: ["a1-15"],
    conjugation: { label: "Presente de indicativo — lavar (model -AR)",
      rows: [["yo", "lavo"], ["tú / vos", "lavas / lavás"], ["él, ella, usted", "lava"],
             ["nosotros/as", "lavamos"], ["vosotros/as", "laváis"], ["ellos/as, ustedes", "lavan"]] },
  });
  add("limpiar", {
    word: "limpiar", pos: "verbo (1.ª conj. -ar), transitivo", gender: null, plural: null, pron: "/limˈpjaɾ/",
    definition: "To clean; to remove dirt from something.",
    register: "neutral",
    examples: [{ es: "Limpio la casa los fines de semana.", en: "I clean the house on weekends." },
               { es: "Limpiamos el baño una vez por semana.", en: "We clean the bathroom once a week." }],
    etymology: "From limpio ('clean'), from Latin limpidus ('clear').",
    synonyms: ["asear", "sacar brillo (to polish)"], antonyms: ["ensuciar", "manchar"],
    dialect: "General 'to clean' everywhere. hacer la limpieza = 'to do the cleaning'.",
    family: ["limpio", "limpieza", "limpiador"], lessons: ["a1-15"],
    conjugation: { label: "Presente de indicativo — limpiar (model -AR)",
      rows: [["yo", "limpio"], ["tú / vos", "limpias / limpiás"], ["él, ella, usted", "limpia"],
             ["nosotros/as", "limpiamos"], ["vosotros/as", "limpiáis"], ["ellos/as, ustedes", "limpian"]] },
  });
  add("cocinar", {
    word: "cocinar", pos: "verbo (1.ª conj. -ar), transitivo/intransitivo", gender: null, plural: null, pron: "/ko.siˈnaɾ/",
    definition: "To cook; to prepare food with heat.",
    register: "neutral",
    examples: [{ es: "Cocino todos los días.", en: "I cook every day." },
               { es: "Mi hermano cocina muy bien.", en: "My brother cooks very well." }],
    etymology: "From cocina ('kitchen'), from Latin coquere ('to cook').",
    synonyms: ["guisar", "preparar la comida"], antonyms: [],
    dialect: "Pan-Hispanic. cocinar (the verb) vs. la cocina (the room / the appliance in some regions) — same root.",
    family: ["cocina", "cocinero", "cocido"], lessons: ["a1-15"],
    conjugation: { label: "Presente de indicativo — cocinar (model -AR)",
      rows: [["yo", "cocino"], ["tú / vos", "cocinas / cocinás"], ["él, ella, usted", "cocina"],
             ["nosotros/as", "cocinamos"], ["vosotros/as", "cocináis"], ["ellos/as, ustedes", "cocinan"]] },
  });
  add("barrer", {
    word: "barrer", pos: "verbo (2.ª conj. -er), transitivo", gender: null, plural: null, pron: "/baˈreɾ/",
    definition: "To sweep; to clean a floor with a broom.",
    register: "neutral",
    examples: [{ es: "Barro el piso de la cocina.", en: "I sweep the kitchen floor." },
               { es: "Ella barre el patio por la mañana.", en: "She sweeps the patio in the morning." }],
    etymology: "From Latin verrere ('to sweep').",
    synonyms: ["escobar (rare)"], antonyms: [],
    dialect: "Regular -er verb. barrer con la escoba ('to sweep with the broom'). Figuratively barrer con = 'to sweep aside / thrash'.",
    family: ["barrido", "escoba"], lessons: ["a1-15"],
    conjugation: { label: "Presente de indicativo — barrer (model -ER)",
      rows: [["yo", "barro"], ["tú / vos", "barres / barrés"], ["él, ella, usted", "barre"],
             ["nosotros/as", "barremos"], ["vosotros/as", "barréis"], ["ellos/as, ustedes", "barren"]] },
  });
  add("planchar", {
    word: "planchar", pos: "verbo (1.ª conj. -ar), transitivo", gender: null, plural: null, pron: "/planˈtʃaɾ/",
    definition: "To iron; to press clothes smooth with an iron.",
    register: "neutral",
    examples: [{ es: "Plancho las camisas los domingos.", en: "I iron the shirts on Sundays." },
               { es: "No me gusta planchar la ropa.", en: "I don't like ironing clothes." }],
    etymology: "From plancha ('flat plate, iron'), from French planche ('board').",
    synonyms: [], antonyms: [],
    dialect: "Pan-Hispanic. The appliance is la plancha; planchar la ropa = 'to iron the laundry'.",
    family: ["plancha", "planchado"], lessons: ["a1-15"],
    conjugation: { label: "Presente de indicativo — planchar (model -AR)",
      rows: [["yo", "plancho"], ["tú / vos", "planchas / planchás"], ["él, ella, usted", "plancha"],
             ["nosotros/as", "planchamos"], ["vosotros/as", "plancháis"], ["ellos/as, ustedes", "planchan"]] },
  });

  /* ---------- Chore-related nouns ---------- */
  add("basura", {
    word: "basura", pos: "sustantivo", gender: "f.", plural: "basuras", pron: "/baˈsu.ɾa/",
    definition: "Trash, garbage, rubbish. sacar la basura = 'to take out the trash'.",
    register: "neutral",
    examples: [{ es: "Saco la basura todas las noches.", en: "I take out the trash every night." },
               { es: "El bote de basura está lleno.", en: "The trash can is full." }],
    etymology: "From Latin versura ('a sweeping'), from verrere ('to sweep').",
    synonyms: ["desechos", "residuos", "desperdicios"], antonyms: [],
    dialect: "The trash container: bote de basura (Mexico), caneca (Colombia), tacho de basura (Southern Cone), cubo de basura (Spain).",
    family: ["basurero", "basural"], lessons: ["a1-15"], conjugation: null,
  });

  document.dispatchEvent(new Event("sp-content-ready"));
})();
