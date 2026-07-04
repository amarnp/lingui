/* =============================================================================
   vocab-l13.js — dictionary entries for Lesson 13 (food & drink, the restaurant,
   and quantities/partitives). Meal verbs (desayunar, almorzar o>ue, cenar) carry
   present-indicative conjugation blocks; nouns have conjugation: null. Rich
   `dialect` notes cover the many regional food words (almuerzo/comida,
   frijoles/porotos/habichuelas/judías, jugo/zumo, papa/patata, camarón/gamba).
   Note: querer (e>ie), agua and comer are owned by earlier lessons — this lesson
   LINKS to them ([[querer]], [[agua]], [[comer]]) and does not redefine them.
   Extends window.SP_CONTENT.vocab.
   ========================================================================== */
(function () {
  const C = (window.SP_CONTENT = window.SP_CONTENT || {});
  const V = (C.vocab = C.vocab || {});
  function add(slug, e) { e.slug = slug; V[slug] = e; }

  /* ---------- The three meals (nouns) ---------- */
  add("desayuno", {
    word: "desayuno", pos: "sustantivo", gender: "m.", plural: "desayunos", pron: "/de.saˈʝu.no/",
    definition: "Breakfast; the first meal of the day.",
    register: "neutral",
    examples: [{ es: "El desayuno es a las ocho.", en: "Breakfast is at eight." },
               { es: "Tomo café con pan en el desayuno.", en: "I have coffee with bread for breakfast." }],
    etymology: "From des- ('un-') + ayuno ('fast'): the meal that breaks the overnight fast — literally 'un-fasting'. Compare English 'break-fast'.",
    synonyms: [], antonyms: [],
    dialect: "Universal across the Spanish-speaking world. The verb is desayunar.",
    family: ["desayunar", "ayuno", "almuerzo", "cena"], lessons: ["a1-13"], conjugation: null,
  });
  add("almuerzo", {
    word: "almuerzo", pos: "sustantivo", gender: "m.", plural: "almuerzos", pron: "/alˈmweɾ.so/",
    definition: "Lunch; the midday meal, often the main meal of the day in Spanish-speaking countries.",
    register: "neutral",
    examples: [{ es: "El almuerzo es la comida principal del día.", en: "Lunch is the main meal of the day." },
               { es: "¿A qué hora es el almuerzo?", en: "What time is lunch?" }],
    etymology: "From Arabic-influenced medieval al-muerzo, ultimately from Latin admordium ('a bite').",
    synonyms: ["comida (Mexico/Spain)"], antonyms: [],
    dialect: "In most of Latin America almuerzo = 'lunch'. In Mexico and Spain the midday meal is usually called la comida, while almuerzo can mean a lighter mid-morning snack. This lesson uses almuerzo for 'lunch' (neutral LatAm).",
    family: ["almorzar", "desayuno", "cena", "comida"], lessons: ["a1-13"], conjugation: null,
  });
  add("cena", {
    word: "cena", pos: "sustantivo", gender: "f.", plural: "cenas", pron: "/ˈse.na/",
    definition: "Dinner, supper; the evening meal.",
    register: "neutral",
    examples: [{ es: "La cena es ligera.", en: "Dinner is light." },
               { es: "Preparamos la cena juntos.", en: "We make dinner together." }],
    etymology: "From Latin cena ('the main meal'), which in Roman times was eaten in the late afternoon.",
    synonyms: [], antonyms: [],
    dialect: "Universal. The verb is cenar. In much of Latin America dinner is later and lighter than the midday almuerzo.",
    family: ["cenar", "desayuno", "almuerzo"], lessons: ["a1-13"], conjugation: null,
  });

  /* ---------- Meal verbs (with present indicative) ---------- */
  add("desayunar", {
    word: "desayunar", pos: "verbo (1.ª conj. -ar), transitivo/intransitivo", gender: null, plural: null, pron: "/de.sa.ʝuˈnaɾ/",
    definition: "To have breakfast; to eat (something) for breakfast.",
    register: "neutral",
    examples: [{ es: "Desayuno huevos y café.", en: "I have eggs and coffee for breakfast." },
               { es: "¿Ya desayunaste?", en: "Have you had breakfast yet?" }],
    etymology: "From desayuno; regular -ar verb.",
    synonyms: [], antonyms: [],
    dialect: "Fully regular. Can be transitive (desayuno pan) or intransitive (desayuno a las siete).",
    family: ["desayuno", "almorzar", "cenar"], lessons: ["a1-13"],
    conjugation: { label: "Presente de indicativo — desayunar (regular -AR)",
      rows: [["yo", "desayuno"], ["tú / vos", "desayunas / desayunás"], ["él, ella, usted", "desayuna"],
             ["nosotros/as", "desayunamos"], ["vosotros/as", "desayunáis"], ["ellos/as, ustedes", "desayunan"]] },
  });
  add("almorzar", {
    word: "almorzar", pos: "verbo (1.ª conj. -ar, irregular o>ue), transitivo/intransitivo", gender: null, plural: null, pron: "/al.moɾˈsaɾ/",
    definition: "To have lunch; to eat (something) for lunch.",
    register: "neutral",
    examples: [{ es: "Almuerzo a la una.", en: "I have lunch at one." },
               { es: "¿Dónde almuerzan ustedes?", en: "Where do you (all) have lunch?" }],
    etymology: "From almuerzo; a stem-changing verb (o→ue in stressed syllables).",
    synonyms: ["comer (Mexico/Spain, 'to have lunch')"], antonyms: [],
    dialect: "Stem-changing: the o becomes ue when stressed (almuerzo, almuerzas, almuerza, almuerzan) but stays o in nosotros/vosotros (almorzamos, almorzáis). In Mexico/Spain 'to have lunch' is often comer.",
    family: ["almuerzo", "desayunar", "cenar"], lessons: ["a1-13"],
    conjugation: { label: "Presente de indicativo — almorzar (o>ue stem change)",
      rows: [["yo", "almuerzo"], ["tú / vos", "almuerzas / almorzás"], ["él, ella, usted", "almuerza"],
             ["nosotros/as", "almorzamos"], ["vosotros/as", "almorzáis"], ["ellos/as, ustedes", "almuerzan"]] },
  });
  add("cenar", {
    word: "cenar", pos: "verbo (1.ª conj. -ar), transitivo/intransitivo", gender: null, plural: null, pron: "/seˈnaɾ/",
    definition: "To have dinner; to eat (something) for dinner.",
    register: "neutral",
    examples: [{ es: "Cenamos a las nueve.", en: "We have dinner at nine." },
               { es: "Esta noche ceno sopa.", en: "Tonight I'm having soup for dinner." }],
    etymology: "From cena; regular -ar verb.",
    synonyms: [], antonyms: [],
    dialect: "Fully regular. Note the many countries dine late — cenar at 9 or 10 p.m. is common.",
    family: ["cena", "desayunar", "almorzar"], lessons: ["a1-13"],
    conjugation: { label: "Presente de indicativo — cenar (regular -AR)",
      rows: [["yo", "ceno"], ["tú / vos", "cenas / cenás"], ["él, ella, usted", "cena"],
             ["nosotros/as", "cenamos"], ["vosotros/as", "cenáis"], ["ellos/as, ustedes", "cenan"]] },
  });

  /* ---------- Staple foods (nouns) ---------- */
  add("pan", {
    word: "pan", pos: "sustantivo", gender: "m.", plural: "panes", pron: "/pan/",
    definition: "Bread.",
    register: "neutral",
    examples: [{ es: "Quiero pan, por favor.", en: "I'd like some bread, please." },
               { es: "El pan está fresco.", en: "The bread is fresh." }],
    etymology: "From Latin panis.",
    synonyms: [], antonyms: [],
    dialect: "Universal. Note: no partitive article — 'I want (some) bread' is Quiero pan, never *Quiero del pan.",
    family: ["panadería", "panadero"], lessons: ["a1-13"], conjugation: null,
  });
  add("leche", {
    word: "leche", pos: "sustantivo", gender: "f.", plural: "leches", pron: "/ˈle.tʃe/",
    definition: "Milk.",
    register: "neutral",
    examples: [{ es: "Un café con leche, por favor.", en: "A coffee with milk, please." },
               { es: "No tomo leche.", en: "I don't drink milk." }],
    etymology: "From Latin lac, lactis.",
    synonyms: [], antonyms: [],
    dialect: "Feminine despite ending in -e. In Spain ¡leche! is also a mild interjection.",
    family: ["lechería", "lácteo"], lessons: ["a1-13"], conjugation: null,
  });
  add("cafe", {
    word: "café", pos: "sustantivo", gender: "m.", plural: "cafés", pron: "/kaˈfe/",
    definition: "Coffee; also a café (the place).",
    register: "neutral",
    examples: [{ es: "Tomo café por la mañana.", en: "I drink coffee in the morning." },
               { es: "Nos vemos en el café.", en: "See you at the café." }],
    etymology: "From Turkish kahve, from Arabic qahwa.",
    synonyms: ["tinto (Colombia: black coffee)"], antonyms: [],
    dialect: "In Colombia a small black coffee is un tinto; un cortado (espresso with a little milk) is widespread; café con leche is the standard milky coffee.",
    family: ["cafetería", "cafetera"], lessons: ["a1-13"], conjugation: null,
  });
  add("carne", {
    word: "carne", pos: "sustantivo", gender: "f.", plural: "carnes", pron: "/ˈkaɾ.ne/",
    definition: "Meat; flesh. On its own, carne often implies beef.",
    register: "neutral",
    examples: [{ es: "No como carne.", en: "I don't eat meat." },
               { es: "La carne está muy rica.", en: "The meat is delicious." }],
    etymology: "From Latin caro, carnis.",
    synonyms: ["res (beef, Mexico)"], antonyms: [],
    dialect: "carne de res = beef (esp. Mexico/Central America); carne de vaca / carne vacuna in the Southern Cone. Argentina and Uruguay are famous for their asado (barbecue).",
    family: ["carnicería", "carnicero", "carnívoro"], lessons: ["a1-13"], conjugation: null,
  });
  add("pollo", {
    word: "pollo", pos: "sustantivo", gender: "m.", plural: "pollos", pron: "/ˈpo.ʝo/",
    definition: "Chicken (the meat and the bird).",
    register: "neutral",
    examples: [{ es: "Quisiera pollo con arroz.", en: "I'd like chicken with rice." }],
    etymology: "From Latin pullus ('young animal, chick').",
    synonyms: [], antonyms: [],
    dialect: "Universal. Pollo a la brasa (rotisserie chicken) is a Peruvian classic; pollo asado is roast chicken more generally.",
    family: ["pollería", "gallina"], lessons: ["a1-13"], conjugation: null,
  });
  add("pescado", {
    word: "pescado", pos: "sustantivo", gender: "m.", plural: "pescados", pron: "/pesˈka.ðo/",
    definition: "Fish (as food, once caught). Contrast pez = a live fish.",
    register: "neutral",
    examples: [{ es: "El pescado está fresco.", en: "The fish is fresh." },
               { es: "Como pescado los viernes.", en: "I eat fish on Fridays." }],
    etymology: "Past participle of pescar ('to fish'), from Latin piscari — literally 'that which has been fished'.",
    synonyms: [], antonyms: [],
    dialect: "Key distinction: pescado (caught, for eating) vs pez (alive, in the water). Peru's ceviche (raw fish 'cooked' in lime) is a signature dish.",
    family: ["pescar", "pez", "pescadería"], lessons: ["a1-13"], conjugation: null,
  });
  add("arroz", {
    word: "arroz", pos: "sustantivo", gender: "m.", plural: "arroces", pron: "/aˈros/",
    definition: "Rice.",
    register: "neutral",
    examples: [{ es: "Arroz con pollo, por favor.", en: "Chicken with rice, please." }],
    etymology: "From Arabic ar-ruzz, ultimately from Greek óryza.",
    synonyms: [], antonyms: [],
    dialect: "Universal staple. arroz con pollo and arroz con frijoles are everyday dishes across Latin America; gallo pinto (rice and beans) is emblematic in Costa Rica and Nicaragua.",
    family: ["arrocera"], lessons: ["a1-13"], conjugation: null,
  });
  add("frijoles", {
    word: "frijoles", pos: "sustantivo", gender: "m. (pl.)", plural: "frijoles (usually plural)", pron: "/fɾiˈxo.les/",
    definition: "Beans (the everyday legume).",
    register: "neutral",
    examples: [{ es: "Arroz con frijoles es un plato típico.", en: "Rice and beans is a typical dish." }],
    etymology: "From Latin phaseolus ('bean'), via Spanish fréjol/frijol.",
    synonyms: ["porotos (Southern Cone)", "habichuelas (Caribbean)", "judías (Spain)"], antonyms: [],
    dialect: "A striking regional split for the same food: frijoles (Mexico, Central America), porotos (Chile, Argentina, Uruguay), habichuelas (Puerto Rico, Dominican Republic), judías / alubias (Spain). We use frijoles as neutral LatAm.",
    family: ["frijol"], lessons: ["a1-13"], conjugation: null,
  });
  add("verduras", {
    word: "verduras", pos: "sustantivo", gender: "f. (usually pl.)", plural: "verduras", pron: "/beɾˈðu.ɾas/",
    definition: "Vegetables (esp. green/leafy); produce.",
    register: "neutral",
    examples: [{ es: "Como muchas verduras.", en: "I eat a lot of vegetables." }],
    etymology: "From verde ('green') + -ura.",
    synonyms: ["vegetales", "hortalizas"], antonyms: [],
    dialect: "verduras and vegetales are both used; vegetales is more common in the Caribbean and under English influence. hortalizas is the more technical/market term.",
    family: ["verde", "verdulería"], lessons: ["a1-13"], conjugation: null,
  });
  add("fruta", {
    word: "fruta", pos: "sustantivo", gender: "f.", plural: "frutas", pron: "/ˈfɾu.ta/",
    definition: "Fruit (as food, collectively). Contrast fruto = the botanical fruit of a plant.",
    register: "neutral",
    examples: [{ es: "Como fruta todos los días.", en: "I eat fruit every day." }],
    etymology: "From Latin fructa, plural of fructus ('produce, fruit').",
    synonyms: [], antonyms: [],
    dialect: "Universal. Latin America's tropical fruits (mango, papaya, maracuyá, guanábana) fuel a huge culture of jugos and licuados (fruit juices and smoothies).",
    family: ["fruto", "frutería", "frutal"], lessons: ["a1-13"], conjugation: null,
  });
  add("huevo", {
    word: "huevo", pos: "sustantivo", gender: "m.", plural: "huevos", pron: "/ˈwe.βo/",
    definition: "Egg.",
    register: "neutral",
    examples: [{ es: "Desayuno huevos con pan.", en: "I have eggs with bread for breakfast." }],
    etymology: "From Latin ovum; the initial h- and ue- were added to mark the diphthong in Spanish spelling.",
    synonyms: [], antonyms: [],
    dialect: "huevos rancheros (Mexico) and huevos pericos (Colombia) are classic breakfasts. Beware: in several countries huevos is also crude slang, so context and plurals matter.",
    family: ["huevera", "ovalado"], lessons: ["a1-13"], conjugation: null,
  });
  add("queso", {
    word: "queso", pos: "sustantivo", gender: "m.", plural: "quesos", pron: "/ˈke.so/",
    definition: "Cheese.",
    register: "neutral",
    examples: [{ es: "Una arepa con queso.", en: "An arepa with cheese." }],
    etymology: "From Latin caseus.",
    synonyms: [], antonyms: [],
    dialect: "Fresh cheeses dominate: queso fresco / queso blanco across Latin America; queso Oaxaca (Mexico), queso llanero (Venezuela/Colombia). In Spain, aged quesos like manchego are prized.",
    family: ["quesería", "quesadilla"], lessons: ["a1-13"], conjugation: null,
  });
  add("sopa", {
    word: "sopa", pos: "sustantivo", gender: "f.", plural: "sopas", pron: "/ˈso.pa/",
    definition: "Soup.",
    register: "neutral",
    examples: [{ es: "De primero, una sopa.", en: "For the first course, a soup." }],
    etymology: "From Germanic suppa ('bread soaked in broth').",
    synonyms: ["caldo (broth)"], antonyms: [],
    dialect: "caldo is a thinner broth; sopa is fuller. Regional soups abound: sancocho (Colombia/Caribbean), locro (Andes/Southern Cone), pozole (Mexico, technically a stew).",
    family: ["caldo", "sopera"], lessons: ["a1-13"], conjugation: null,
  });

  /* ---------- The restaurant ---------- */
  add("restaurante", {
    word: "restaurante", pos: "sustantivo", gender: "m.", plural: "restaurantes", pron: "/res.tauˈɾan.te/",
    definition: "Restaurant.",
    register: "neutral",
    examples: [{ es: "Comemos en un restaurante.", en: "We're eating at a restaurant." }],
    etymology: "From French restaurant ('restoring', from a restorative broth), from Latin restaurare.",
    synonyms: ["restorán (coll./older)"], antonyms: [],
    dialect: "restaurante is standard; the older spelling restaurant and the colloquial restorán also appear. A very simple, cheap eatery is a fonda or comedor in Mexico.",
    family: ["mesero", "camarero", "menú", "cuenta"], lessons: ["a1-13"], conjugation: null,
  });
  add("mesero", {
    word: "mesero", pos: "sustantivo", gender: "m. (f. mesera)", plural: "meseros", pron: "/meˈse.ɾo/",
    definition: "Waiter, server.",
    register: "neutral",
    examples: [{ es: "El mesero trae el menú.", en: "The waiter brings the menu." },
               { es: "¿Me trae la cuenta, por favor?", en: "Could you bring me the bill, please?" }],
    etymology: "From mesa ('table') + -ero.",
    synonyms: ["mozo (Southern Cone)", "camarero (Spain)", "garzón (Chile)"], antonyms: [],
    dialect: "Regional split for 'waiter': mesero/a (Mexico, Colombia, Central America), mozo (Argentina, Uruguay, Peru), garzón (Chile), camarero/a (Spain). Politely address the server with usted.",
    family: ["mesa", "mesera"], lessons: ["a1-13"], conjugation: null,
  });
  add("menu", {
    word: "menú", pos: "sustantivo", gender: "m.", plural: "menús", pron: "/meˈnu/",
    definition: "Menu; also a fixed-price set meal (menú del día).",
    register: "neutral",
    examples: [{ es: "¿Me trae el menú, por favor?", en: "Could you bring me the menu, please?" }],
    etymology: "From French menu ('detailed list'), from Latin minutus ('small').",
    synonyms: ["carta (the à-la-carte list)"], antonyms: [],
    dialect: "la carta is the full à-la-carte list of dishes; el menú (or menú del día) often means the fixed set meal. In Spain the distinction menú vs carta is especially clear.",
    family: ["carta"], lessons: ["a1-13"], conjugation: null,
  });
  add("cuenta", {
    word: "cuenta", pos: "sustantivo", gender: "f.", plural: "cuentas", pron: "/ˈkwen.ta/",
    definition: "The bill, the check (at a restaurant); also an account or a count.",
    register: "neutral",
    examples: [{ es: "La cuenta, por favor.", en: "The bill, please." },
               { es: "¿Nos trae la cuenta?", en: "Could you bring us the bill?" }],
    etymology: "From contar ('to count'), from Latin computare.",
    synonyms: [], antonyms: [],
    dialect: "'The bill, please' is La cuenta, por favor everywhere. Tipping (la propina) customs vary: often ~10% in Latin America, sometimes already included (servicio incluido).",
    family: ["contar", "cuento", "propina"], lessons: ["a1-13"], conjugation: null,
  });
  add("propina", {
    word: "propina", pos: "sustantivo", gender: "f.", plural: "propinas", pron: "/pɾoˈpi.na/",
    definition: "Tip, gratuity.",
    register: "neutral",
    examples: [{ es: "¿La propina está incluida?", en: "Is the tip included?" }],
    etymology: "From Latin propinare ('to drink to someone's health'), later 'to give a small gift'.",
    synonyms: [], antonyms: [],
    dialect: "Around 10% is common in much of Latin America; in some places servicio (service) is added automatically. Always worth asking ¿Está incluida la propina?",
    family: ["cuenta"], lessons: ["a1-13"], conjugation: null,
  });

  /* ---------- Quantities / partitives ---------- */
  add("kilo", {
    word: "kilo", pos: "sustantivo", gender: "m.", plural: "kilos", pron: "/ˈki.lo/",
    definition: "Kilogram (kilo); the everyday unit for buying food by weight.",
    register: "neutral",
    examples: [{ es: "Un kilo de arroz, por favor.", en: "A kilo of rice, please." }],
    etymology: "Short for kilogramo, from Greek khílioi ('thousand') + gramo.",
    synonyms: ["kilogramo (full form)"], antonyms: [],
    dialect: "Latin America uses the metric kilo. In markets you'll hear medio kilo ('half a kilo') and cuarto (de kilo). Note the partitive de: un kilo DE arroz.",
    family: ["kilogramo", "gramo"], lessons: ["a1-13"], conjugation: null,
  });
  add("vaso", {
    word: "vaso", pos: "sustantivo", gender: "m.", plural: "vasos", pron: "/ˈba.so/",
    definition: "A (drinking) glass; a glassful. False friend of English 'vase' (that is un florero / un jarrón).",
    register: "neutral",
    examples: [{ es: "Un vaso de agua, por favor.", en: "A glass of water, please." }],
    etymology: "From Latin vasum ('vessel').",
    synonyms: [], antonyms: [],
    dialect: "Universal. False friend: vaso = drinking glass, NOT 'vase'. A stemmed wine glass is una copa. Partitive: un vaso DE agua.",
    family: ["copa", "vasija"], lessons: ["a1-13"], conjugation: null,
  });
  add("taza", {
    word: "taza", pos: "sustantivo", gender: "f.", plural: "tazas", pron: "/ˈta.sa/",
    definition: "A cup; a cupful (for coffee, tea, etc.).",
    register: "neutral",
    examples: [{ es: "Una taza de café.", en: "A cup of coffee." }],
    etymology: "From Arabic tassa, from Persian tašt.",
    synonyms: [], antonyms: [],
    dialect: "Universal. Partitive de: una taza DE café. A small espresso cup is un pocillo in several countries (Colombia, Southern Cone).",
    family: ["pocillo"], lessons: ["a1-13"], conjugation: null,
  });
  add("botella", {
    word: "botella", pos: "sustantivo", gender: "f.", plural: "botellas", pron: "/boˈte.ʝa/",
    definition: "A bottle; a bottleful.",
    register: "neutral",
    examples: [{ es: "Una botella de agua, por favor.", en: "A bottle of water, please." }],
    etymology: "From French bouteille, from Late Latin butticula ('small cask').",
    synonyms: [], antonyms: [],
    dialect: "Universal. Ordering water, you'll be asked ¿con gas o sin gas? ('sparkling or still?'). Partitive: una botella DE agua.",
    family: [], lessons: ["a1-13"], conjugation: null,
  });
  add("plato", {
    word: "plato", pos: "sustantivo", gender: "m.", plural: "platos", pron: "/ˈpla.to/",
    definition: "A plate; a dish (of food); a course in a meal.",
    register: "neutral",
    examples: [{ es: "Un plato de sopa.", en: "A plate/bowl of soup." },
               { es: "Es un plato típico.", en: "It's a typical dish." }],
    etymology: "From Latin plattus ('flat'), via Greek platýs.",
    synonyms: [], antonyms: [],
    dialect: "Three senses at once: the physical plate, a dish, and a course. el primer plato / el segundo plato = the first/second course; el plato fuerte = the main course.",
    family: ["platillo", "platón"], lessons: ["a1-13"], conjugation: null,
  });
  add("mucho", {
    word: "mucho", pos: "adjetivo/adverbio de cantidad", gender: "m. (f. mucha)", plural: "muchos / muchas", pron: "/ˈmu.tʃo/",
    definition: "Much, a lot (of), many. As an adjective it agrees with the noun; as an adverb it is invariable.",
    register: "neutral",
    examples: [{ es: "Como mucha fruta.", en: "I eat a lot of fruit." },
               { es: "Hay muchos platos.", en: "There are many dishes." },
               { es: "Me gusta mucho.", en: "I like it a lot." }],
    etymology: "From Latin multus ('much, many').",
    synonyms: ["bastante", "un montón de (coll.)"], antonyms: ["poco"],
    dialect: "As an adjective, mucho agrees in gender and number (mucho pan, mucha agua, muchos platos, muchas verduras). As an adverb after a verb, it does not change (Como mucho). No de is needed: mucha fruta, not *mucha de fruta.",
    family: ["muchísimo", "muy"], lessons: ["a1-13"], conjugation: null,
  });
  add("poco", {
    word: "poco", pos: "adjetivo/adverbio de cantidad", gender: "m. (f. poca)", plural: "pocos / pocas", pron: "/ˈpo.ko/",
    definition: "Little, few, not much. The phrase un poco de = 'a little (bit of)'.",
    register: "neutral",
    examples: [{ es: "Un poco de sal, por favor.", en: "A little salt, please." },
               { es: "Como poca carne.", en: "I eat little meat." }],
    etymology: "From Latin paucus ('few, little').",
    synonyms: ["un poquito (dim.)"], antonyms: ["mucho"],
    dialect: "un poco de + noun = 'a little of' (un poco de agua). Bare poco/poca means 'little/not much' and agrees with the noun (poca carne, pocos platos).",
    family: ["poquito", "poquísimo"], lessons: ["a1-13"], conjugation: null,
  });
  add("demasiado", {
    word: "demasiado", pos: "adjetivo/adverbio de cantidad", gender: "m. (f. demasiada)", plural: "demasiados / demasiadas", pron: "/de.maˈsja.ðo/",
    definition: "Too much, too many; (as adverb) too, excessively.",
    register: "neutral",
    examples: [{ es: "Es demasiada comida.", en: "It's too much food." },
               { es: "El café está demasiado caliente.", en: "The coffee is too hot." }],
    etymology: "From de + demasía ('excess'), from Latin nimius via Old Spanish.",
    synonyms: ["excesivo"], antonyms: ["poco"],
    dialect: "As a quantity word it agrees (demasiado pan, demasiada azúcar, demasiados platos); as an adverb modifying an adjective it is invariable (demasiado caliente).",
    family: ["demasía"], lessons: ["a1-13"], conjugation: null,
  });

  document.dispatchEvent(new Event("sp-content-ready"));
})();
