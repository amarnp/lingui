/* =============================================================================
   vocab-l20.js — dictionary entries for Lesson 20, the A1 capstone: survival
   Spanish for travel, health and keeping a conversation alive. Highly regional
   vocabulary (transport, pharmacy, "having a cold") carries rich dialect notes,
   including the constipado false-friend warning. Words owned by earlier lessons
   (doler, farmacia, hotel, hospital, medico, estar, tener, gustar, poder, mano,
   perdon) are LINKED from the lesson, not redefined here. Extends
   window.SP_CONTENT.vocab.
   ========================================================================== */
(function () {
  const C = (window.SP_CONTENT = window.SP_CONTENT || {});
  const V = (C.vocab = C.vocab || {});
  function add(slug, e) { e.slug = slug; V[slug] = e; }

  /* ---------- Travel: places & documents ---------- */
  add("aeropuerto", {
    word: "aeropuerto", pos: "sustantivo, m.", gender: "m.", plural: "aeropuertos", pron: "/ae.ɾoˈpweɾ.to/",
    definition: "Airport; the place where aircraft take off and land.",
    register: "neutral",
    examples: [{ es: "¿Cómo llego al aeropuerto?", en: "How do I get to the airport?" },
               { es: "El vuelo sale del aeropuerto a las seis.", en: "The flight leaves the airport at six." }],
    etymology: "From aero- ('air', Greek aēr) + puerto ('port'), modeled on 'port' for ships.",
    synonyms: [], antonyms: [],
    dialect: "Universal. The terminal is la terminal; a boarding gate is la puerta (de embarque).",
    family: ["puerto", "aéreo", "aerolínea"], lessons: ["a1-20"], conjugation: null,
  });
  add("vuelo", {
    word: "vuelo", pos: "sustantivo, m.", gender: "m.", plural: "vuelos", pron: "/ˈbwe.lo/",
    definition: "Flight; a trip by aircraft.",
    register: "neutral",
    examples: [{ es: "¿A qué hora sale el vuelo?", en: "What time does the flight leave?" },
               { es: "Mi vuelo llega mañana.", en: "My flight arrives tomorrow." }],
    etymology: "From volar ('to fly'), from Latin volare.",
    synonyms: [], antonyms: [],
    dialect: "Universal. A domestic flight is un vuelo nacional; international, internacional.",
    family: ["volar", "volador"], lessons: ["a1-20"], conjugation: null,
  });
  add("boleto", {
    word: "boleto", pos: "sustantivo, m.", gender: "m.", plural: "boletos", pron: "/boˈle.to/",
    definition: "Ticket; a document giving the right to travel or enter.",
    register: "neutral",
    examples: [{ es: "Quisiera un boleto para Guadalajara.", en: "I'd like a ticket to Guadalajara." },
               { es: "¿Cuánto cuesta el boleto de tren?", en: "How much is the train ticket?" }],
    etymology: "Diminutive of boleta ('slip, receipt'), from bola.",
    synonyms: ["pasaje", "tiquete", "billete (Spain)"], antonyms: [],
    dialect: "boleto is the everyday word in Mexico and much of Latin America. pasaje is common for transport tickets across South America; tiquete/tíquet in Colombia and Central America; billete in Spain (see variant note). A round-trip ticket is de ida y vuelta.",
    family: ["boleta", "boletería"], lessons: ["a1-20"], conjugation: null,
  });
  add("pasaporte", {
    word: "pasaporte", pos: "sustantivo, m.", gender: "m.", plural: "pasaportes", pron: "/pa.saˈpoɾ.te/",
    definition: "Passport; the official document identifying a traveler abroad.",
    register: "neutral",
    examples: [{ es: "Su pasaporte, por favor.", en: "Your passport, please." },
               { es: "No encuentro mi pasaporte.", en: "I can't find my passport." }],
    etymology: "From French passeport, 'pass through a port/gate'.",
    synonyms: [], antonyms: [],
    dialect: "Universal. Officials use usted: '¿Me muestra su pasaporte?' Other documents: la visa (LatAm) / el visado (Spain); el documento de identidad.",
    family: ["pasar", "puerto"], lessons: ["a1-20"], conjugation: null,
  });
  add("maleta", {
    word: "maleta", pos: "sustantivo, f.", gender: "f.", plural: "maletas", pron: "/maˈle.ta/",
    definition: "Suitcase; a case for carrying clothes and belongings when traveling.",
    register: "neutral",
    examples: [{ es: "Mi maleta es muy pesada.", en: "My suitcase is very heavy." },
               { es: "Perdí una maleta en el aeropuerto.", en: "I lost a suitcase at the airport." }],
    etymology: "From Old French malette, diminutive of male ('bag, trunk').",
    synonyms: ["valija (Southern Cone)", "petaca (Mex., regional)"], antonyms: [],
    dialect: "maleta is the general word; valija is usual in Argentina and Uruguay. Hand luggage is el equipaje de mano; luggage in general is el equipaje.",
    family: ["maletín", "maletero"], lessons: ["a1-20"], conjugation: null,
  });
  add("reserva", {
    word: "reserva", pos: "sustantivo, f.", gender: "f.", plural: "reservas", pron: "/reˈseɾ.βa/",
    definition: "Reservation, booking (for a hotel, flight, table, etc.).",
    register: "neutral",
    examples: [{ es: "Tengo una reserva a nombre de García.", en: "I have a reservation under the name García." },
               { es: "Quisiera hacer una reserva.", en: "I'd like to make a reservation." }],
    etymology: "From reservar ('to reserve'), from Latin reservare.",
    synonyms: ["reservación (Mexico/C. America)"], antonyms: [],
    dialect: "reserva is standard; in Mexico and Central America reservación is equally common. The verb is reservar: 'Quisiera reservar una habitación.'",
    family: ["reservar", "reservado"], lessons: ["a1-20"], conjugation: null,
  });
  add("habitacion", {
    word: "habitación", pos: "sustantivo, f.", gender: "f.", plural: "habitaciones", pron: "/a.βi.taˈsjon/",
    definition: "Room (esp. a hotel room or a bedroom).",
    register: "neutral",
    examples: [{ es: "¿Tiene una habitación libre?", en: "Do you have a room available?" },
               { es: "Una habitación doble, por favor.", en: "A double room, please." }],
    etymology: "From Latin habitatio, from habitare ('to live in').",
    synonyms: ["cuarto", "pieza (Southern Cone/Chile)"], antonyms: [],
    dialect: "In a hotel, habitación is the safest word everywhere; cuarto is very common in Mexico and much of LatAm; pieza in Chile and the Río de la Plata. libre = 'available/vacant'; sencilla = single, doble = double.",
    family: ["habitar", "hábitat"], lessons: ["a1-20"], conjugation: null,
  });

  /* ---------- Travel: transport ---------- */
  add("tren", {
    word: "tren", pos: "sustantivo, m.", gender: "m.", plural: "trenes", pron: "/tɾen/",
    definition: "Train; a line of connected railway cars.",
    register: "neutral",
    examples: [{ es: "El tren sale a las ocho.", en: "The train leaves at eight." },
               { es: "Voy a tomar el tren.", en: "I'm going to take the train." }],
    etymology: "From French train, from traîner ('to drag').",
    synonyms: [], antonyms: [],
    dialect: "Universal. 'To take' a train/bus: tomar (LatAm) or coger (Spain — but coger has a strong vulgar meaning in much of LatAm, so tomar is the safer choice there). The station: la estación.",
    family: ["estación", "ferrocarril"], lessons: ["a1-20"], conjugation: null,
  });
  add("autobus", {
    word: "autobús", pos: "sustantivo, m.", gender: "m.", plural: "autobuses", pron: "/au.toˈβus/",
    definition: "Bus; a large road vehicle carrying passengers.",
    register: "neutral",
    examples: [{ es: "El autobús para en la esquina.", en: "The bus stops on the corner." },
               { es: "¿Este autobús va al centro?", en: "Does this bus go downtown?" }],
    etymology: "From auto- (self) + (omni)bus ('for all', Latin dative plural).",
    synonyms: ["bus", "camión (Mexico)", "guagua (Caribbean/Canary Is.)", "colectivo (Argentina)", "micro (Chile)", "ómnibus (Peru/Uruguay)"], antonyms: [],
    dialect: "One of the most regionally varied words in Spanish (see variant note): camión in Mexico, guagua in Cuba, Puerto Rico, the Dominican Republic and the Canary Islands, colectivo in Argentina, micro in Chile, ómnibus in Peru and Uruguay, bus and autobús widely understood everywhere.",
    family: ["bus", "autobusero"], lessons: ["a1-20"], conjugation: null,
  });
  add("taxi", {
    word: "taxi", pos: "sustantivo, m.", gender: "m.", plural: "taxis", pron: "/ˈtak.si/",
    definition: "Taxi, cab; a car with a driver you pay for a trip.",
    register: "neutral",
    examples: [{ es: "¿Puede llamar un taxi, por favor?", en: "Can you call a taxi, please?" },
               { es: "Voy a tomar un taxi al hotel.", en: "I'm going to take a taxi to the hotel." }],
    etymology: "Shortened from taxímetro ('taximeter'), the fare-measuring device.",
    synonyms: ["libre (Mex., informal)"], antonyms: [],
    dialect: "Universal. The driver is el taxista; el chofer/chófer for a driver generally. In Mexico a street taxi is sometimes un libre.",
    family: ["taxista", "taxímetro"], lessons: ["a1-20"], conjugation: null,
  });

  /* ---------- Health: the body ---------- */
  add("cabeza", {
    word: "cabeza", pos: "sustantivo, f.", gender: "f.", plural: "cabezas", pron: "/kaˈβe.sa/",
    definition: "Head; the top part of the body containing the brain.",
    register: "neutral",
    examples: [{ es: "Me duele la cabeza.", en: "My head hurts / I have a headache." },
               { es: "Tengo dolor de cabeza.", en: "I have a headache." }],
    etymology: "From Latin capitia, from caput ('head').",
    synonyms: [], antonyms: [],
    dialect: "A headache is un dolor de cabeza. With body parts Spanish uses the definite article (la cabeza), not the possessive: 'me duele la cabeza', not 'mi cabeza'.",
    family: ["cabezal", "encabezar", "cabecera"], lessons: ["a1-20"], conjugation: null,
  });
  add("estomago", {
    word: "estómago", pos: "sustantivo, m.", gender: "m.", plural: "estómagos", pron: "/esˈto.ma.ɣo/",
    definition: "Stomach; the organ that digests food.",
    register: "neutral",
    examples: [{ es: "Me duele el estómago.", en: "My stomach hurts." },
               { es: "Tengo dolor de estómago.", en: "I have a stomachache." }],
    etymology: "From Latin stomachus, from Greek stómachos.",
    synonyms: ["panza (coll.)", "barriga (coll.)"], antonyms: [],
    dialect: "For an upset stomach many say estoy mal del estómago. The colloquial 'belly' is la panza or la barriga.",
    family: ["estomacal", "gástrico"], lessons: ["a1-20"], conjugation: null,
  });
  add("garganta", {
    word: "garganta", pos: "sustantivo, f.", gender: "f.", plural: "gargantas", pron: "/ɡaɾˈɡan.ta/",
    definition: "Throat; the passage at the back of the mouth.",
    register: "neutral",
    examples: [{ es: "Me duele la garganta.", en: "My throat hurts / I have a sore throat." },
               { es: "Tengo dolor de garganta.", en: "I have a sore throat." }],
    etymology: "Of onomatopoeic origin (garg-, imitating the throat), related to gárgaras ('gargle').",
    synonyms: [], antonyms: [],
    dialect: "A sore throat is dolor de garganta. To gargle: hacer gárgaras.",
    family: ["gárgaras", "gargantilla"], lessons: ["a1-20"], conjugation: null,
  });
  add("espalda", {
    word: "espalda", pos: "sustantivo, f.", gender: "f.", plural: "espaldas", pron: "/esˈpal.da/",
    definition: "Back; the rear part of the body from shoulders to hips.",
    register: "neutral",
    examples: [{ es: "Me duele la espalda.", en: "My back hurts." },
               { es: "Tengo dolor de espalda.", en: "I have back pain." }],
    etymology: "From Late Latin spatula ('shoulder blade'), diminutive of spatha.",
    synonyms: [], antonyms: [],
    dialect: "Note: espalda is a false friend — it is the 'back', not the 'shoulder' (that is el hombro). 'Behind someone's back' = a espaldas de alguien.",
    family: ["espaldar", "respaldo"], lessons: ["a1-20"], conjugation: null,
  });
  add("pie", {
    word: "pie", pos: "sustantivo, m.", gender: "m.", plural: "pies", pron: "/pje/",
    definition: "Foot; the part of the body at the end of the leg.",
    register: "neutral",
    examples: [{ es: "Me duele el pie.", en: "My foot hurts." },
               { es: "Vamos a pie.", en: "Let's go on foot / let's walk." }],
    etymology: "From Latin pes, pedem ('foot').",
    synonyms: [], antonyms: [],
    dialect: "a pie = 'on foot'. de pie = 'standing'. The leg is la pierna; don't confuse pie (foot) with pierna (leg).",
    family: ["pierna", "peatón", "pedal"], lessons: ["a1-20"], conjugation: null,
  });
  add("muela", {
    word: "muela", pos: "sustantivo, f.", gender: "f.", plural: "muelas", pron: "/ˈmwe.la/",
    definition: "Molar; a back tooth (loosely, a 'tooth' when it aches).",
    register: "neutral",
    examples: [{ es: "Me duele una muela.", en: "One of my (back) teeth hurts." },
               { es: "Tengo dolor de muelas.", en: "I have a toothache." }],
    etymology: "From Latin mola ('millstone'), for its grinding function.",
    synonyms: ["diente (front tooth)"], antonyms: [],
    dialect: "A toothache is classically dolor de muelas even when a front tooth (diente) hurts. The dentist is el/la dentista; the wisdom tooth, la muela del juicio.",
    family: ["muelas", "diente", "molar"], lessons: ["a1-20"], conjugation: null,
  });

  /* ---------- Health: symptoms & help ---------- */
  add("fiebre", {
    word: "fiebre", pos: "sustantivo, f.", gender: "f.", plural: "fiebres", pron: "/ˈfje.βɾe/",
    definition: "Fever; an abnormally high body temperature.",
    register: "neutral",
    examples: [{ es: "Tengo fiebre.", en: "I have a fever." },
               { es: "El niño tiene mucha fiebre.", en: "The child has a high fever." }],
    etymology: "From Latin febris.",
    synonyms: ["calentura (coll.)", "temperatura"], antonyms: [],
    dialect: "One has a fever (tener fiebre), one is not it. Colloquially calentura or 'tener temperatura' in some regions.",
    family: ["febril", "afiebrado"], lessons: ["a1-20"], conjugation: null,
  });
  add("tos", {
    word: "tos", pos: "sustantivo, f.", gender: "f. (irregular — feminine)", plural: "toses", pron: "/tos/",
    definition: "Cough; a sudden noisy expulsion of air from the lungs.",
    register: "neutral",
    examples: [{ es: "Tengo tos.", en: "I have a cough." },
               { es: "Necesito un jarabe para la tos.", en: "I need some cough syrup." }],
    etymology: "From Latin tussis.",
    synonyms: [], antonyms: [],
    dialect: "Feminine despite ending in -s: la tos. The verb 'to cough' is toser. Cough syrup: jarabe (para la tos).",
    family: ["toser", "tosferina"], lessons: ["a1-20"], conjugation: null,
  });
  add("gripe", {
    word: "gripe", pos: "sustantivo, f.", gender: "f.", plural: "gripes", pron: "/ˈɡɾi.pe/",
    definition: "Flu, influenza; a common contagious respiratory illness.",
    register: "neutral",
    examples: [{ es: "Tengo gripe.", en: "I have the flu." },
               { es: "Estoy en cama con gripe.", en: "I'm in bed with the flu." }],
    etymology: "From French grippe, originally 'seizure', from gripper ('to seize').",
    synonyms: ["gripa (Mexico/Colombia)"], antonyms: [],
    dialect: "In Mexico and Colombia the everyday form is la gripa; elsewhere la gripe. A milder cold is un resfriado / resfrío (see the constipado warning in the variant note).",
    family: ["gripa", "gripal"], lessons: ["a1-20"], conjugation: null,
  });
  add("emergencia", {
    word: "emergencia", pos: "sustantivo, f.", gender: "f.", plural: "emergencias", pron: "/e.meɾˈxen.sja/",
    definition: "Emergency; a serious, urgent situation requiring immediate action.",
    register: "neutral",
    examples: [{ es: "¡Es una emergencia!", en: "It's an emergency!" },
               { es: "¿Dónde está la sala de emergencias?", en: "Where is the emergency room?" }],
    etymology: "From Latin emergentia, from emergere ('to rise up, come forth').",
    synonyms: ["urgencia"], antonyms: [],
    dialect: "The ER is la sala de emergencias in much of LatAm but urgencias in Spain and some countries. Emergency numbers vary by country (e.g. 911 in Mexico, 112 in Spain).",
    family: ["emergente", "urgencia"], lessons: ["a1-20"], conjugation: null,
  });
  add("ambulancia", {
    word: "ambulancia", pos: "sustantivo, f.", gender: "f.", plural: "ambulancias", pron: "/am.buˈlan.sja/",
    definition: "Ambulance; a vehicle for transporting sick or injured people.",
    register: "neutral",
    examples: [{ es: "Llame a una ambulancia, por favor.", en: "Call an ambulance, please." },
               { es: "Necesitamos una ambulancia.", en: "We need an ambulance." }],
    etymology: "From French ambulance, from Latin ambulare ('to walk'), originally a mobile field hospital.",
    synonyms: [], antonyms: [],
    dialect: "Universal. 'Call an ambulance' with a stranger uses usted: 'Llame a una ambulancia'.",
    family: ["ambulante", "ambulatorio"], lessons: ["a1-20"], conjugation: null,
  });
  add("enfermo-adj", {
    word: "enfermo, enferma", pos: "adjetivo / sustantivo", gender: "m. (f. enferma)", plural: "enfermos / enfermas", pron: "/enˈfeɾ.mo/",
    definition: "Sick, ill; (as a noun) a sick person, patient.",
    register: "neutral",
    examples: [{ es: "Estoy enfermo.", en: "I'm sick. (male speaker)" },
               { es: "Ella está enferma.", en: "She is sick." }],
    etymology: "From Latin infirmus ('not firm, weak').",
    synonyms: ["malo (coll., 'estar malo')", "indispuesto (formal)"], antonyms: ["sano", "bien"],
    dialect: "Being sick is a temporary state, so it takes estar, not ser: 'estoy enfermo/a'. In Spain 'estar malo/a' is a common colloquial equivalent. A patient (in care) is el/la paciente; a nurse, el enfermero / la enfermera.",
    family: ["enfermedad", "enfermera", "enfermería"], lessons: ["a1-20"], conjugation: null,
  });

  /* ---------- Verbs ---------- */
  add("necesitar", {
    word: "necesitar", pos: "verbo (1.ª conj. -ar), transitivo", gender: null, plural: null, pron: "/ne.se.siˈtaɾ/",
    definition: "To need; to require something. necesitar + infinitive = 'to need to (do)'.",
    register: "neutral",
    examples: [{ es: "Necesito un médico.", en: "I need a doctor." },
               { es: "Necesito ir al hospital.", en: "I need to go to the hospital." }],
    etymology: "From necesidad, from Latin necessitas ('necessity').",
    synonyms: ["requerir", "hacer falta"], antonyms: [],
    dialect: "Regular -ar verb. 'I need to…' = necesito + infinitive. An impersonal alternative is hacer falta: 'me hace falta…'.",
    family: ["necesidad", "necesario"], lessons: ["a1-20"],
    conjugation: { label: "Presente — necesitar",
      rows: [["yo", "necesito"], ["tú / vos", "necesitas / necesitás"], ["él, ella, usted", "necesita"],
             ["nosotros/as", "necesitamos"], ["vosotros/as", "necesitáis"], ["ellos/as, ustedes", "necesitan"]] },
  });
  add("ayudar", {
    word: "ayudar", pos: "verbo (1.ª conj. -ar), transitivo", gender: null, plural: null, pron: "/a.ʝuˈðaɾ/",
    definition: "To help, to assist. ayudar a + infinitive = 'to help (to do)'.",
    register: "neutral",
    examples: [{ es: "¿Puede ayudarme, por favor?", en: "Can you help me, please?" },
               { es: "¿Me puede ayudar?", en: "Can you help me?" }],
    etymology: "From Latin adiutare, frequentative of adiuvare ('to help').",
    synonyms: ["asistir", "auxiliar", "socorrer"], antonyms: [],
    dialect: "Regular -ar. To ask a stranger for help, use usted: '¿Puede ayudarme?' / '¿Me puede ayudar?' The pronoun me may attach to the infinitive (ayudarme) or come before puede (me puede ayudar).",
    family: ["ayuda", "ayudante"], lessons: ["a1-20"],
    conjugation: { label: "Presente — ayudar",
      rows: [["yo", "ayudo"], ["tú / vos", "ayudas / ayudás"], ["él, ella, usted", "ayuda"],
             ["nosotros/as", "ayudamos"], ["vosotros/as", "ayudáis"], ["ellos/as, ustedes", "ayudan"]] },
  });
  add("significar", {
    word: "significar", pos: "verbo (1.ª conj. -ar), transitivo", gender: null, plural: null, pron: "/siɡ.ni.fiˈkaɾ/",
    definition: "To mean, to signify. Used to ask what a word means: ¿Qué significa…?",
    register: "neutral",
    examples: [{ es: "¿Qué significa esta palabra?", en: "What does this word mean?" },
               { es: "No sé qué significa.", en: "I don't know what it means." }],
    etymology: "From Latin significare, from signum ('sign') + facere ('to make').",
    synonyms: ["querer decir"], antonyms: [],
    dialect: "'What does X mean?' = ¿Qué significa X? or, more colloquially, ¿Qué quiere decir X? Spelling change c→qu before e in some forms (significa, but signifiqué in the past).",
    family: ["significado", "signo", "significativo"], lessons: ["a1-20"],
    conjugation: { label: "Presente — significar",
      rows: [["yo", "significo"], ["tú / vos", "significas / significás"], ["él, ella, usted", "significa"],
             ["nosotros/as", "significamos"], ["vosotros/as", "significáis"], ["ellos/as, ustedes", "significan"]] },
  });

  /* ---------- Survival phrases & courtesy ---------- */
  add("quisiera", {
    word: "quisiera", pos: "verbo (querer, imperf. de subjuntivo — fórmula de cortesía)", gender: null, plural: null, pron: "/kiˈsje.ɾa/",
    definition: "'I would like' — the polite, softened form of quiero, used for requests.",
    register: "polite / formal",
    examples: [{ es: "Quisiera reservar una habitación.", en: "I would like to reserve a room." },
               { es: "Quisiera un boleto, por favor.", en: "I would like a ticket, please." }],
    etymology: "Past subjunctive of querer ('to want'), from Latin quaerere; used as a courtesy conditional.",
    synonyms: ["me gustaría", "querría"], antonyms: [],
    dialect: "quisiera is softer and more polite than quiero and is the natural way to make a request of a stranger or in a shop/hotel. me gustaría ('I would like') is an equally polite alternative. Same form for yo and él/ella/usted.",
    family: ["querer", "quisiéramos"], lessons: ["a1-20"], conjugation: null,
  });
  add("disculpe", {
    word: "disculpe", pos: "interjección (imperativo de usted, disculpar)", gender: null, plural: null, pron: "/disˈkul.pe/",
    definition: "'Excuse me; pardon me' — polite way to get attention or apologize (formal, to usted).",
    register: "polite / formal",
    examples: [{ es: "Disculpe, ¿dónde está el baño?", en: "Excuse me, where is the bathroom?" },
               { es: "Disculpe, no entiendo.", en: "Excuse me, I don't understand." }],
    etymology: "Formal imperative of disculpar ('to excuse'), from dis- + culpa ('fault').",
    synonyms: ["perdón", "perdone", "disculpa (informal, tú)"], antonyms: [],
    dialect: "disculpe (to usted) and perdón are the standard openers to stop a stranger or apologize. The tú form is disculpa. Very common in Mexico and much of LatAm to preface a question to a stranger.",
    family: ["disculpar", "disculpa"], lessons: ["a1-20"], conjugation: null,
  });
  add("despacio", {
    word: "despacio", pos: "adverbio", gender: null, plural: null, pron: "/desˈpa.sjo/",
    definition: "Slowly; at a slow pace. Más despacio = 'more slowly'.",
    register: "neutral",
    examples: [{ es: "Más despacio, por favor.", en: "More slowly, please." },
               { es: "¿Puede hablar más despacio?", en: "Can you speak more slowly?" }],
    etymology: "From de + espacio, originally 'with room/time'.",
    synonyms: ["lentamente", "lento (adv., coll.)"], antonyms: ["rápido", "deprisa"],
    dialect: "The single most useful phrase for a beginner in conversation: 'Más despacio, por favor.' Colloquially many say 'más lento'.",
    family: ["despacioso", "espacio"], lessons: ["a1-20"], conjugation: null,
  });

  document.dispatchEvent(new Event("sp-content-ready"));
})();
