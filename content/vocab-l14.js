/* =============================================================================
   vocab-l14.js — dictionary entries for Lesson 14 (the city, directions and
   prepositions of place). Place nouns take conjugation: null; the direction
   verbs seguir, doblar and cruzar carry a present-indicative block.
   Extends window.SP_CONTENT.vocab.
   ========================================================================== */
(function () {
  const C = (window.SP_CONTENT = window.SP_CONTENT || {});
  const V = (C.vocab = C.vocab || {});
  function add(slug, e) { e.slug = slug; V[slug] = e; }

  /* ---------- Places in the city ---------- */
  add("banco", {
    word: "banco", pos: "sustantivo", gender: "m.", plural: "bancos", pron: "/ˈbaŋ.ko/",
    definition: "Bank (financial institution); also a bench to sit on.",
    register: "neutral",
    examples: [{ es: "El banco está en la avenida principal.", en: "The bank is on the main avenue." },
               { es: "Voy al banco a las nueve.", en: "I'm going to the bank at nine." }],
    etymology: "From Italian banco ('bench, counter'), the table on which medieval money-changers worked.",
    synonyms: [], antonyms: [],
    dialect: "The same word means both 'bank' and 'bench'; context disambiguates. A park bench is often una banca in Latin America.",
    family: ["banca", "bancario"], lessons: ["a1-14"], conjugation: null,
  });
  add("museo", {
    word: "museo", pos: "sustantivo", gender: "m.", plural: "museos", pron: "/muˈse.o/",
    definition: "Museum.",
    register: "neutral",
    examples: [{ es: "El museo está cerca de la plaza.", en: "The museum is near the square." }],
    etymology: "From Latin museum, from Greek mouseîon ('seat of the Muses').",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["museístico"], lessons: ["a1-14"], conjugation: null,
  });
  add("plaza", {
    word: "plaza", pos: "sustantivo", gender: "f.", plural: "plazas", pron: "/ˈpla.sa/",
    definition: "Square, town square, plaza; also a place or vacancy (una plaza de trabajo).",
    register: "neutral",
    examples: [{ es: "La plaza está en el centro de la ciudad.", en: "The square is in the center of the city." },
               { es: "Nos vemos en la plaza mayor.", en: "Let's meet at the main square." }],
    etymology: "From Latin platea ('broad street, open space'), from Greek plateîa.",
    synonyms: ["plazoleta (small)"], antonyms: [],
    dialect: "The Plaza de Armas or Plaza Mayor is the central square of most Spanish-American colonial cities.",
    family: ["plazoleta", "plazuela"], lessons: ["a1-14"], conjugation: null,
  });
  add("calle", {
    word: "calle", pos: "sustantivo", gender: "f.", plural: "calles", pron: "/ˈka.ʝe/",
    definition: "Street.",
    register: "neutral",
    examples: [{ es: "El hotel está en esta calle.", en: "The hotel is on this street." },
               { es: "Cruza la calle con cuidado.", en: "Cross the street carefully." }],
    etymology: "From Latin callis ('path, track').",
    synonyms: [], antonyms: [],
    dialect: "Note calle is feminine: la calle. Addresses read 'Calle Bolívar 45'.",
    family: ["callejón", "callejero"], lessons: ["a1-14"], conjugation: null,
  });
  add("avenida", {
    word: "avenida", pos: "sustantivo", gender: "f.", plural: "avenidas", pron: "/a.βeˈni.ða/",
    definition: "Avenue (a wide, major street). Abbrev. Av. / Avda.",
    register: "neutral",
    examples: [{ es: "El museo está en la avenida Reforma.", en: "The museum is on Reforma Avenue." }],
    etymology: "From avenir ('to come/flow toward'), from Latin advenire; originally the approach or flow toward a place.",
    synonyms: ["bulevar", "paseo"], antonyms: [],
    dialect: "",
    family: ["avenir"], lessons: ["a1-14"], conjugation: null,
  });
  add("parque", {
    word: "parque", pos: "sustantivo", gender: "m.", plural: "parques", pron: "/ˈpaɾ.ke/",
    definition: "Park.",
    register: "neutral",
    examples: [{ es: "El parque está enfrente del hospital.", en: "The park is across from the hospital." }],
    etymology: "From French parc, ultimately from a Germanic root meaning 'enclosure'.",
    synonyms: [], antonyms: [],
    dialect: "In many Latin American towns the central plaza is called el parque and doubles as the main gathering place.",
    family: ["parqueadero", "parquear"], lessons: ["a1-14"], conjugation: null,
  });
  add("mercado", {
    word: "mercado", pos: "sustantivo", gender: "m.", plural: "mercados", pron: "/meɾˈka.ðo/",
    definition: "Market (esp. a traditional or open-air food/goods market).",
    register: "neutral",
    examples: [{ es: "Compro fruta en el mercado.", en: "I buy fruit at the market." }],
    etymology: "From Latin mercatus ('trade, marketplace'), from mercari ('to trade').",
    synonyms: ["mercadillo", "tianguis (Mexico)", "feria"], antonyms: [],
    dialect: "An open-air street market is a tianguis in Mexico and a feria in much of the Southern Cone.",
    family: ["mercadillo", "mercader", "mercancía"], lessons: ["a1-14"], conjugation: null,
  });
  add("supermercado", {
    word: "supermercado", pos: "sustantivo", gender: "m.", plural: "supermercados", pron: "/su.peɾ.meɾˈka.ðo/",
    definition: "Supermarket, grocery store.",
    register: "neutral",
    examples: [{ es: "El supermercado está al lado del banco.", en: "The supermarket is next to the bank." }],
    etymology: "From super- ('above, beyond') + mercado.",
    synonyms: ["súper (coll.)", "abarrotes (Mexico)"], antonyms: [],
    dialect: "Colloquially el súper. A small corner store is la tienda / el almacén (Southern Cone) / la bodega (Caribbean).",
    family: ["mercado"], lessons: ["a1-14"], conjugation: null,
  });
  add("farmacia", {
    word: "farmacia", pos: "sustantivo", gender: "f.", plural: "farmacias", pron: "/faɾˈma.sja/",
    definition: "Pharmacy, chemist's, drugstore.",
    register: "neutral",
    examples: [{ es: "¿Hay una farmacia cerca de aquí?", en: "Is there a pharmacy near here?" }],
    etymology: "From Greek pharmakeía ('use of drugs, medication').",
    synonyms: ["botica (older)", "droguería (Colombia)"], antonyms: [],
    dialect: "In Colombia a pharmacy is often una droguería; botica is an older or literary term elsewhere.",
    family: ["farmacéutico", "fármaco"], lessons: ["a1-14"], conjugation: null,
  });
  add("hospital", {
    word: "hospital", pos: "sustantivo", gender: "m.", plural: "hospitales", pron: "/os.piˈtal/",
    definition: "Hospital.",
    register: "neutral",
    examples: [{ es: "El hospital está lejos del centro.", en: "The hospital is far from the center." }],
    etymology: "From Latin hospitalis ('of a guest'), from hospes ('guest, host'); the h is silent.",
    synonyms: ["clínica", "sanatorio"], antonyms: [],
    dialect: "A clínica is typically a smaller or private facility; sanatorio is used for hospitals/clinics in the Southern Cone.",
    family: ["hospitalario", "hospitalizar"], lessons: ["a1-14"], conjugation: null,
  });
  add("iglesia", {
    word: "iglesia", pos: "sustantivo", gender: "f.", plural: "iglesias", pron: "/iˈɣle.sja/",
    definition: "Church.",
    register: "neutral",
    examples: [{ es: "La iglesia está frente a la plaza.", en: "The church faces the square." }],
    etymology: "From Latin ecclesia, from Greek ekklēsía ('assembly').",
    synonyms: ["templo", "catedral (a cathedral)"], antonyms: [],
    dialect: "The main church on the central plaza is often la catedral or la parroquia.",
    family: ["eclesiástico"], lessons: ["a1-14"], conjugation: null,
  });
  add("estacion", {
    word: "estación", pos: "sustantivo", gender: "f.", plural: "estaciones", pron: "/es.taˈsjon/",
    definition: "Station (train, bus, metro); also a season of the year.",
    register: "neutral",
    examples: [{ es: "La estación de tren está a dos cuadras.", en: "The train station is two blocks away." }],
    etymology: "From Latin statio ('a standing, a post'), from stare ('to stand').",
    synonyms: ["terminal (bus)", "parada (stop)"], antonyms: [],
    dialect: "A long-distance bus station is often la terminal (de autobuses/ómnibus). estación also means 'season' (las cuatro estaciones).",
    family: ["estacionar", "estacionamiento"], lessons: ["a1-14"], conjugation: null,
  });
  add("hotel", {
    word: "hotel", pos: "sustantivo", gender: "m.", plural: "hoteles", pron: "/oˈtel/",
    definition: "Hotel.",
    register: "neutral",
    examples: [{ es: "¿Dónde está el hotel Colón?", en: "Where is the Hotel Colón?" }],
    etymology: "From French hôtel, from Latin hospitale ('guest lodging'); the h is silent.",
    synonyms: ["hostal", "posada"], antonyms: [],
    dialect: "A hostal or posada is a smaller, more modest lodging.",
    family: ["hostal", "hotelero"], lessons: ["a1-14"], conjugation: null,
  });
  add("correo", {
    word: "correo", pos: "sustantivo", gender: "m.", plural: "correos", pron: "/koˈre.o/",
    definition: "Post office (the building, often la oficina de correos / el correo); also mail and email (correo electrónico).",
    register: "neutral",
    examples: [{ es: "El correo está al lado de la iglesia.", en: "The post office is next to the church." },
               { es: "Voy a la oficina de correos.", en: "I'm going to the post office." }],
    etymology: "From correr ('to run'), via the couriers who ran the mail; from Latin currere.",
    synonyms: ["oficina de correos", "casa de correos"], antonyms: [],
    dialect: "The building is called el correo, la oficina de correos, or in some countries el correo central.",
    family: ["correr", "correspondencia", "cartero"], lessons: ["a1-14"], conjugation: null,
  });
  add("cuadra", {
    word: "cuadra", pos: "sustantivo", gender: "f.", plural: "cuadras", pron: "/ˈkwa.ðɾa/",
    definition: "City block (Latin America) — the stretch of street between two corners; used for distances (a dos cuadras).",
    register: "neutral",
    examples: [{ es: "El banco está a tres cuadras de aquí.", en: "The bank is three blocks from here." }],
    etymology: "From Latin quadra ('a square'), because colonial city blocks were laid out as squares.",
    synonyms: ["manzana (Spain / general)"], antonyms: [],
    dialect: "LATIN AMERICA: distance is measured in cuadras. In Spain the block is la manzana and distances are given differently. Both cuadra and manzana can name the block as a unit of land.",
    family: ["cuadrado", "cuadrícula"], lessons: ["a1-14"], conjugation: null,
  });
  add("esquina", {
    word: "esquina", pos: "sustantivo", gender: "f.", plural: "esquinas", pron: "/esˈki.na/",
    definition: "(Street) corner — where two streets meet.",
    register: "neutral",
    examples: [{ es: "La farmacia está en la esquina.", en: "The pharmacy is on the corner." },
               { es: "Doble a la derecha en la esquina.", en: "Turn right at the corner." }],
    etymology: "From esquena ('back, spine'), from a Germanic root; the corner as the 'edge' of a building.",
    synonyms: ["rincón (an inside corner)"], antonyms: [],
    dialect: "esquina = an outside/street corner; rincón = an inside corner of a room.",
    family: ["esquinazo"], lessons: ["a1-14"], conjugation: null,
  });

  /* ---------- Prepositions and locatives of place ---------- */
  add("en", {
    word: "en", pos: "preposición", gender: null, plural: null, pron: "/en/",
    definition: "In, on, at — locates something within or at a place.",
    register: "neutral",
    examples: [{ es: "Estoy en el parque.", en: "I'm at the park." },
               { es: "El libro está en la mesa.", en: "The book is on the table." }],
    etymology: "From Latin in.",
    synonyms: [], antonyms: [],
    dialect: "en covers English 'in', 'on' and 'at' for static location. Direction 'to' uses a, not en.",
    family: [], lessons: ["a1-14"], conjugation: null,
  });
  add("sobre", {
    word: "sobre", pos: "preposición / sustantivo (m.)", gender: null, plural: null, pron: "/ˈso.βɾe/",
    definition: "On, on top of, over; also 'about (a topic)'. As a noun, an envelope.",
    register: "neutral",
    examples: [{ es: "El mapa está sobre la mesa.", en: "The map is on the table." }],
    etymology: "From Latin super ('above, over').",
    synonyms: ["encima de"], antonyms: ["debajo de"],
    dialect: "sobre and encima de both mean 'on top of'; en is the more everyday word for 'on'.",
    family: ["sobrar", "sobrero"], lessons: ["a1-14"], conjugation: null,
  });
  add("debajo-de", {
    word: "debajo de", pos: "locución preposicional", gender: null, plural: null, pron: "/deˈβa.xo ðe/",
    definition: "Under, underneath, below.",
    register: "neutral",
    examples: [{ es: "El perro está debajo de la mesa.", en: "The dog is under the table." }],
    etymology: "From de + bajo ('low'), from Latin bassus.",
    synonyms: ["bajo"], antonyms: ["encima de", "sobre"],
    dialect: "Contracts with el: debajo del banco ('under the bench').",
    family: ["bajo", "abajo"], lessons: ["a1-14"], conjugation: null,
  });
  add("encima-de", {
    word: "encima de", pos: "locución preposicional", gender: null, plural: null, pron: "/enˈsi.ma ðe/",
    definition: "On top of, above, over.",
    register: "neutral",
    examples: [{ es: "La lámpara está encima de la mesa.", en: "The lamp is on top of the table." }],
    etymology: "From en + cima ('summit, top'), from Latin cyma.",
    synonyms: ["sobre"], antonyms: ["debajo de"],
    dialect: "Contracts with el: encima del armario.",
    family: ["cima", "encimar"], lessons: ["a1-14"], conjugation: null,
  });
  add("al-lado-de", {
    word: "al lado de", pos: "locución preposicional", gender: null, plural: null, pron: "/al ˈla.ðo ðe/",
    definition: "Next to, beside.",
    register: "neutral",
    examples: [{ es: "La farmacia está al lado del supermercado.", en: "The pharmacy is next to the supermarket." }],
    etymology: "From a + el + lado ('side'), from Latin latus. Note the built-in contraction a + el = al.",
    synonyms: ["junto a"], antonyms: [],
    dialect: "Already contains al (a + el); the following de also contracts: al lado del banco.",
    family: ["lado", "junto a"], lessons: ["a1-14"], conjugation: null,
  });
  add("cerca-de", {
    word: "cerca de", pos: "locución preposicional", gender: null, plural: null, pron: "/ˈseɾ.ka ðe/",
    definition: "Near, close to.",
    register: "neutral",
    examples: [{ es: "El hotel está cerca de la estación.", en: "The hotel is near the station." }],
    etymology: "From Latin circa ('around, near').",
    synonyms: ["próximo a", "junto a"], antonyms: ["lejos de"],
    dialect: "cerca alone is an adverb ('nearby'); cerca de + noun = 'near (something)'. Contracts: cerca del parque.",
    family: ["cercano", "acercar"], lessons: ["a1-14"], conjugation: null,
  });
  add("lejos-de", {
    word: "lejos de", pos: "locución preposicional", gender: null, plural: null, pron: "/ˈle.xos ðe/",
    definition: "Far from.",
    register: "neutral",
    examples: [{ es: "El aeropuerto está lejos del centro.", en: "The airport is far from the center." }],
    etymology: "From Latin laxius ('more loosely, more widely').",
    synonyms: ["distante de"], antonyms: ["cerca de"],
    dialect: "lejos alone = 'far away' (adverb); lejos de + noun = 'far from'. Contracts: lejos del centro.",
    family: ["lejano", "alejar"], lessons: ["a1-14"], conjugation: null,
  });
  add("enfrente-de", {
    word: "enfrente de", pos: "locución preposicional", gender: null, plural: null, pron: "/enˈfɾen.te ðe/",
    definition: "Across from, opposite, in front of (facing).",
    register: "neutral",
    examples: [{ es: "El museo está enfrente de la catedral.", en: "The museum is across from the cathedral." }],
    etymology: "From en + frente ('front, forehead'), from Latin frons.",
    synonyms: ["frente a", "delante de (in front of)"], antonyms: ["detrás de"],
    dialect: "enfrente de and frente a both mean 'facing / across from'. Contracts: enfrente del banco.",
    family: ["frente", "afrontar"], lessons: ["a1-14"], conjugation: null,
  });
  add("entre", {
    word: "entre", pos: "preposición", gender: null, plural: null, pron: "/ˈen.tɾe/",
    definition: "Between; among.",
    register: "neutral",
    examples: [{ es: "El restaurante está entre el banco y la farmacia.", en: "The restaurant is between the bank and the pharmacy." }],
    etymology: "From Latin inter ('between, among').",
    synonyms: ["en medio de"], antonyms: [],
    dialect: "entre does NOT contract with el: entre el banco y la plaza.",
    family: ["entretanto"], lessons: ["a1-14"], conjugation: null,
  });
  add("detras-de", {
    word: "detrás de", pos: "locución preposicional", gender: null, plural: null, pron: "/deˈtɾas ðe/",
    definition: "Behind, in back of.",
    register: "neutral",
    examples: [{ es: "El parque está detrás del hospital.", en: "The park is behind the hospital." }],
    etymology: "From de + tras ('after, behind'), from Latin trans.",
    synonyms: ["atrás de (LatAm coll.)"], antonyms: ["delante de", "enfrente de"],
    dialect: "detrás de is universal; atrás de is common in Latin American speech. Contracts: detrás del museo.",
    family: ["tras", "atrás", "trasero"], lessons: ["a1-14"], conjugation: null,
  });
  add("delante-de", {
    word: "delante de", pos: "locución preposicional", gender: null, plural: null, pron: "/deˈlan.te ðe/",
    definition: "In front of, ahead of.",
    register: "neutral",
    examples: [{ es: "Hay un taxi delante del hotel.", en: "There's a taxi in front of the hotel." }],
    etymology: "From de + delante (de + en + ante, 'before'), from Latin ante.",
    synonyms: ["frente a", "adelante de (LatAm coll.)"], antonyms: ["detrás de"],
    dialect: "delante de = 'in front of'; enfrente de = 'facing / across from'. Contracts: delante del correo.",
    family: ["ante", "adelante", "delantero"], lessons: ["a1-14"], conjugation: null,
  });

  /* ---------- Direction verbs and function words ---------- */
  add("seguir", {
    word: "seguir", pos: "verbo (3.ª conj. -ir), irregular (e→i)", gender: null, plural: null, pron: "/seˈɣiɾ/",
    definition: "To follow; to continue, keep going. In directions: 'sigue/siga todo recto' — go straight ahead.",
    register: "neutral",
    examples: [{ es: "Sigue todo recto hasta la plaza.", en: "Go straight ahead to the square." },
               { es: "Siga derecho y doble a la izquierda.", en: "Keep going straight and turn left. (formal)" }],
    etymology: "From Latin sequi ('to follow'). Stem-changing e→i: sigo, sigues.",
    synonyms: ["continuar", "proseguir"], antonyms: ["detenerse", "parar"],
    dialect: "Directions to a stranger use the usted command siga; to a friend, the tú command sigue. gu keeps the /g/ sound before e/i.",
    family: ["seguido", "seguidor", "seguimiento"], lessons: ["a1-14"],
    conjugation: { label: "Presente de indicativo — seguir (e→i)",
      rows: [["yo", "sigo"], ["tú / vos", "sigues / seguís"], ["él, ella, usted", "sigue"],
             ["nosotros/as", "seguimos"], ["vosotros/as", "seguís"], ["ellos/as, ustedes", "siguen"]] },
  });
  add("doblar", {
    word: "doblar", pos: "verbo (1.ª conj. -ar), transitivo/intransitivo", gender: null, plural: null, pron: "/doˈβlaɾ/",
    definition: "To turn (a corner); also to fold, to double, to dub (a film). In directions: 'dobla/doble a la derecha' — turn right.",
    register: "neutral",
    examples: [{ es: "Doble a la derecha en la esquina.", en: "Turn right at the corner. (formal)" },
               { es: "Dobla a la izquierda después del banco.", en: "Turn left after the bank. (informal)" }],
    etymology: "From Latin duplare ('to double'), from duplus.",
    synonyms: ["girar", "voltear (Mexico)", "torcer", "dar vuelta (Southern Cone)"], antonyms: [],
    dialect: "'To turn' varies: doblar and girar are widely understood; voltear (Mexico), dar (la) vuelta (Southern Cone), torcer (Spain).",
    family: ["doble", "doblez", "doblaje"], lessons: ["a1-14"],
    conjugation: { label: "Presente de indicativo — doblar",
      rows: [["yo", "doblo"], ["tú / vos", "doblas / doblás"], ["él, ella, usted", "dobla"],
             ["nosotros/as", "doblamos"], ["vosotros/as", "dobláis"], ["ellos/as, ustedes", "doblan"]] },
  });
  add("cruzar", {
    word: "cruzar", pos: "verbo (1.ª conj. -ar), transitivo", gender: null, plural: null, pron: "/kɾuˈsaɾ/",
    definition: "To cross (a street, a square). In directions: 'cruza/cruce la calle' — cross the street.",
    register: "neutral",
    examples: [{ es: "Cruza la avenida en el semáforo.", en: "Cross the avenue at the traffic light." },
               { es: "Cruce la plaza y siga recto.", en: "Cross the square and keep going straight. (formal)" }],
    etymology: "From cruz ('cross'), from Latin crux. Spelling change z→c before e (crucé, cruce).",
    synonyms: ["atravesar", "pasar"], antonyms: [],
    dialect: "The z→c spelling change appears in the usted command (cruce) and the yo preterite (crucé).",
    family: ["cruz", "cruce", "crucero"], lessons: ["a1-14"],
    conjugation: { label: "Presente de indicativo — cruzar",
      rows: [["yo", "cruzo"], ["tú / vos", "cruzas / cruzás"], ["él, ella, usted", "cruza"],
             ["nosotros/as", "cruzamos"], ["vosotros/as", "cruzáis"], ["ellos/as, ustedes", "cruzan"]] },
  });
  add("recto", {
    word: "recto", pos: "adjetivo / adverbio", gender: "m. (f. recta)", plural: "rectos", pron: "/ˈrek.to/",
    definition: "Straight; as an adverb in directions, 'todo recto' = straight ahead. Synonym derecho.",
    register: "neutral",
    examples: [{ es: "Siga todo recto dos cuadras.", en: "Go straight ahead for two blocks." }],
    etymology: "From Latin rectus ('straight, upright'), from regere ('to guide, rule').",
    synonyms: ["derecho"], antonyms: [],
    dialect: "'Straight ahead' is (todo) recto or (todo) derecho. Note derecho also means 'right' (the direction) and 'law/right', so recto avoids ambiguity.",
    family: ["rectitud", "rectángulo", "recta"], lessons: ["a1-14"], conjugation: null,
  });
  add("derecha", {
    word: "derecha", pos: "sustantivo / adjetivo (f.)", gender: "f.", plural: "derechas", pron: "/deˈɾe.tʃa/",
    definition: "The right (side/direction): 'a la derecha' = to/on the right.",
    register: "neutral",
    examples: [{ es: "Doble a la derecha.", en: "Turn right." },
               { es: "La farmacia está a la derecha.", en: "The pharmacy is on the right." }],
    etymology: "From Latin directus ('straight, direct').",
    synonyms: [], antonyms: ["izquierda"],
    dialect: "a la derecha = 'to/on the right'. Don't confuse with derecho ('straight ahead' / 'law').",
    family: ["derecho", "diestro"], lessons: ["a1-14"], conjugation: null,
  });
  add("izquierda", {
    word: "izquierda", pos: "sustantivo / adjetivo (f.)", gender: "f.", plural: "izquierdas", pron: "/isˈkjeɾ.ða/",
    definition: "The left (side/direction): 'a la izquierda' = to/on the left.",
    register: "neutral",
    examples: [{ es: "Doble a la izquierda en la segunda calle.", en: "Turn left on the second street." }],
    etymology: "From a pre-Roman Basque root (ezkerra), one of the few Basque loanwords in Spanish.",
    synonyms: [], antonyms: ["derecha"],
    dialect: "a la izquierda = 'to/on the left'.",
    family: ["izquierdo"], lessons: ["a1-14"], conjugation: null,
  });
  add("donde", {
    word: "dónde", pos: "adverbio interrogativo", gender: null, plural: null, pron: "/ˈdon.de/",
    definition: "Where (in questions). Accented dónde in questions; unaccented donde as a relative ('the place where').",
    register: "neutral",
    examples: [{ es: "¿Dónde está el correo?", en: "Where is the post office?" },
               { es: "¿Dónde queda la estación?", en: "Where is the station? (LatAm quedar = to be located)" }],
    etymology: "From Latin de + unde ('from where').",
    synonyms: ["adónde (to where)"], antonyms: [],
    dialect: "For 'where is (a place)', Latin Americans very often use quedar: '¿Dónde queda…?'. Use adónde with verbs of motion: '¿Adónde vas?'.",
    family: ["adónde", "dondequiera"], lessons: ["a1-14"], conjugation: null,
  });

  document.dispatchEvent(new Event("sp-content-ready"));
})();
