/* =============================================================================
   vocab-l16.js — dictionary entries for Lesson 16 (clothing, colors and
   shopping). Clothing nouns, color adjectives, demonstratives, the verb
   llevar ('to wear'), plus shopping-transaction vocabulary. Extends
   window.SP_CONTENT.vocab.
   ========================================================================== */
(function () {
  const C = (window.SP_CONTENT = window.SP_CONTENT || {});
  const V = (C.vocab = C.vocab || {});
  function add(slug, e) { e.slug = slug; V[slug] = e; }

  /* ---------- Clothing (la ropa) ---------- */
  add("ropa", {
    word: "ropa", pos: "sustantivo", gender: "f.", plural: "(uncountable)", pron: "/ˈro.pa/",
    definition: "Clothes, clothing (used as an uncountable singular: la ropa = 'the clothes').",
    register: "neutral",
    examples: [{ es: "Me gusta esa ropa.", en: "I like those clothes." },
               { es: "Necesito ropa nueva.", en: "I need new clothes." }],
    etymology: "From Germanic *rauba ('spoils, plunder', hence garments taken as booty), via Gothic/Frankish; related to English 'rob'.",
    synonyms: ["vestimenta", "prendas", "vestuario"], antonyms: [],
    dialect: "Uncountable in Spanish: say una prenda ('a garment') or unas prendas de ropa for individual items, never *una ropa.",
    family: ["prenda", "vestir", "ropero"], lessons: ["a1-16"], conjugation: null,
  });
  add("camisa", {
    word: "camisa", pos: "sustantivo", gender: "f.", plural: "camisas", pron: "/kaˈmi.sa/",
    definition: "Shirt (with a collar and buttons); a dress shirt or button-up.",
    register: "neutral",
    examples: [{ es: "Llevo una camisa blanca.", en: "I'm wearing a white shirt." },
               { es: "Esta camisa es muy elegante.", en: "This shirt is very elegant." }],
    etymology: "From Late Latin camisia ('linen shirt, tunic'), of Celtic or Germanic origin.",
    synonyms: [], antonyms: [],
    dialect: "camisa is the collared/button shirt everywhere; the casual t-shirt is a separate word (see camiseta).",
    family: ["camiseta", "camisón", "camisería"], lessons: ["a1-16"], conjugation: null,
  });
  add("camiseta", {
    word: "camiseta", pos: "sustantivo", gender: "f.", plural: "camisetas", pron: "/ka.miˈse.ta/",
    definition: "T-shirt; a casual, collarless pullover top.",
    register: "neutral",
    examples: [{ es: "Una camiseta y unos pantalones.", en: "A t-shirt and some pants." },
               { es: "¿Tiene esta camiseta en azul?", en: "Do you have this t-shirt in blue?" }],
    etymology: "Diminutive of camisa ('shirt'), literally 'little shirt'.",
    synonyms: ["playera (Mex.)", "remera (Arg./Uru.)", "polera (Chile)", "franela (Ven.)"], antonyms: [],
    dialect: "One of the most regionally variable garments: camiseta (Spain, much of LatAm), playera (Mexico), remera (Argentina, Uruguay), polera (Chile), franela (Venezuela).",
    family: ["camisa"], lessons: ["a1-16"], conjugation: null,
  });
  add("pantalon", {
    word: "pantalón", pos: "sustantivo", gender: "m.", plural: "pantalones", pron: "/pan.taˈlon/",
    definition: "Trousers, pants. Often used in the plural (los pantalones) for a single pair.",
    register: "neutral",
    examples: [{ es: "Este pantalón es negro.", en: "These pants are black." },
               { es: "Busco unos pantalones grises.", en: "I'm looking for grey pants." }],
    etymology: "From French pantalon, named after Pantalone, a Venetian character of the commedia dell'arte who wore such trousers.",
    synonyms: [], antonyms: [],
    dialect: "Both the singular (el pantalón) and the plural (los pantalones) refer to one garment; the plural is common across Latin America.",
    family: ["pantaloneta"], lessons: ["a1-16"], conjugation: null,
  });
  add("falda", {
    word: "falda", pos: "sustantivo", gender: "f.", plural: "faldas", pron: "/ˈfal.da/",
    definition: "Skirt.",
    register: "neutral",
    examples: [{ es: "Ella lleva una falda roja.", en: "She's wearing a red skirt." }],
    etymology: "From Frankish *falda ('fold'), related to English 'fold'.",
    synonyms: ["pollera (S. Cone/Andes)"], antonyms: [],
    dialect: "In Argentina, Uruguay, Bolivia and parts of the Andes, pollera is common for 'skirt'; falda is understood everywhere.",
    family: [], lessons: ["a1-16"], conjugation: null,
  });
  add("vestido", {
    word: "vestido", pos: "sustantivo", gender: "m.", plural: "vestidos", pron: "/besˈti.ðo/",
    definition: "Dress (a woman's one-piece garment). Also the past participle of vestir ('to dress').",
    register: "neutral",
    examples: [{ es: "Un vestido verde muy bonito.", en: "A very pretty green dress." }],
    etymology: "Past participle of vestir, from Latin vestire ('to clothe').",
    synonyms: [], antonyms: [],
    dialect: "'To get dressed' is vestirse; ponerse el vestido = 'to put the dress on'.",
    family: ["vestir", "vestimenta", "vestuario"], lessons: ["a1-16"], conjugation: null,
  });
  add("chaqueta", {
    word: "chaqueta", pos: "sustantivo", gender: "f.", plural: "chaquetas", pron: "/tʃaˈke.ta/",
    definition: "Jacket (a light or medium outer garment).",
    register: "neutral",
    examples: [{ es: "Hace frío; ponte la chaqueta.", en: "It's cold; put your jacket on." }],
    etymology: "From French jaquette, diminutive of jaque ('short coat').",
    synonyms: ["saco (LatAm, suit jacket)", "campera (Arg.)", "chamarra (Mex.)"], antonyms: [],
    dialect: "In Mexico a casual jacket is a chamarra; in Argentina a campera; saco often means a suit/sports jacket in Latin America. Avoid chaqueta as a verb in some countries, where it is vulgar slang.",
    family: ["saco"], lessons: ["a1-16"], conjugation: null,
  });
  add("abrigo", {
    word: "abrigo", pos: "sustantivo", gender: "m.", plural: "abrigos", pron: "/aˈβɾi.ɣo/",
    definition: "Coat, overcoat (a heavy outer garment for cold weather).",
    register: "neutral",
    examples: [{ es: "En invierno uso un abrigo largo.", en: "In winter I wear a long coat." }],
    etymology: "From abrigar ('to shelter, keep warm'), from Latin apricari ('to bask in the sun').",
    synonyms: ["sobretodo", "tapado (S. Cone)"], antonyms: [],
    dialect: "In the Río de la Plata a woman's coat is often a tapado.",
    family: ["abrigar", "abrigado"], lessons: ["a1-16"], conjugation: null,
  });
  add("sueter", {
    word: "suéter", pos: "sustantivo", gender: "m.", plural: "suéteres", pron: "/ˈswe.teɾ/",
    definition: "Sweater, jumper (a knitted pullover).",
    register: "neutral",
    examples: [{ es: "Me pongo un suéter de lana.", en: "I put on a wool sweater." }],
    etymology: "Borrowed from English 'sweater'.",
    synonyms: ["jersey (Spain)", "chompa (Andes)", "pulóver", "buzo (Arg./Uru.)"], antonyms: [],
    dialect: "Highly regional: suéter (Mexico, much of LatAm), jersey (Spain), chompa (Peru, Ecuador, Bolivia), buzo/pulóver (Southern Cone).",
    family: [], lessons: ["a1-16"], conjugation: null,
  });
  add("zapatos", {
    word: "zapatos", pos: "sustantivo", gender: "m. pl.", plural: "(el zapato, sg.)", pron: "/saˈpa.tos/",
    definition: "Shoes. Singular el zapato = 'a shoe'; the pair is los zapatos.",
    register: "neutral",
    examples: [{ es: "¿Qué número de zapatos usa?", en: "What shoe size do you wear?" },
               { es: "Estos zapatos son cómodos.", en: "These shoes are comfortable." }],
    etymology: "From zapato, of uncertain, possibly Turkish (zabata) or pre-Roman origin.",
    synonyms: [], antonyms: [],
    dialect: "Shoe size uses número, not talla: ¿Qué número usa? Clothing uses talla.",
    family: ["zapatilla", "zapatería", "zapatero"], lessons: ["a1-16"], conjugation: null,
  });
  add("zapatillas", {
    word: "zapatillas", pos: "sustantivo", gender: "f. pl.", plural: "(la zapatilla, sg.)", pron: "/sa.paˈti.ʝas/",
    definition: "Sneakers, trainers, athletic shoes.",
    register: "neutral",
    examples: [{ es: "Corro con zapatillas deportivas.", en: "I run in athletic sneakers." }],
    etymology: "Diminutive of zapata ('shoe/boot'), related to zapato.",
    synonyms: ["tenis (Mex./Col.)", "championes (Uru.)", "playeras", "deportivas"], antonyms: [],
    dialect: "Sneakers vary widely: zapatillas (Spain, Argentina, Chile, Peru), tenis (Mexico, Colombia), championes (Uruguay). In Spain, zapatillas can also mean slippers.",
    family: ["zapato", "tenis"], lessons: ["a1-16"], conjugation: null,
  });
  add("gorra", {
    word: "gorra", pos: "sustantivo", gender: "f.", plural: "gorras", pron: "/ˈɡo.ra/",
    definition: "Cap (a soft hat with a visor, e.g. a baseball cap).",
    register: "neutral",
    examples: [{ es: "Lleva una gorra azul.", en: "He's wearing a blue cap." }],
    etymology: "Of uncertain origin, possibly from Basque or an expressive root.",
    synonyms: ["cachucha (Mex./Col.)"], antonyms: [],
    dialect: "In Mexico and Colombia a baseball cap is often a cachucha; gorra is understood everywhere.",
    family: ["gorro"], lessons: ["a1-16"], conjugation: null,
  });
  add("sombrero", {
    word: "sombrero", pos: "sustantivo", gender: "m.", plural: "sombreros", pron: "/somˈbɾe.ɾo/",
    definition: "Hat (typically a brimmed hat).",
    register: "neutral",
    examples: [{ es: "El sol es fuerte; usa un sombrero.", en: "The sun is strong; wear a hat." }],
    etymology: "From sombra ('shade'), from Latin *subumbra — a hat originally to make shade.",
    synonyms: [], antonyms: [],
    dialect: "A brimmed sun/dress hat is a sombrero; a soft peaked cap is a gorra; a knit winter beanie is a gorro.",
    family: ["sombra", "gorro"], lessons: ["a1-16"], conjugation: null,
  });
  add("calcetines", {
    word: "calcetines", pos: "sustantivo", gender: "m. pl.", plural: "(el calcetín, sg.)", pron: "/kal.seˈti.nes/",
    definition: "Socks. Singular el calcetín.",
    register: "neutral",
    examples: [{ es: "Unos calcetines negros, por favor.", en: "Some black socks, please." }],
    etymology: "Diminutive of calceta ('hose, stocking'), from Latin calceus ('shoe').",
    synonyms: ["medias (LatAm)", "soquetes (Arg., ankle socks)"], antonyms: [],
    dialect: "In much of Latin America (Argentina, Colombia, etc.) socks are medias; in Spain and Mexico calcetines. 'Medias' can also mean stockings/tights.",
    family: ["media", "calceta"], lessons: ["a1-16"], conjugation: null,
  });

  /* ---------- Colors (los colores) ---------- */
  add("color", {
    word: "color", pos: "sustantivo", gender: "m.", plural: "colores", pron: "/koˈloɾ/",
    definition: "Color.",
    register: "neutral",
    examples: [{ es: "¿De qué color es?", en: "What color is it?" },
               { es: "Mi color favorito es el azul.", en: "My favorite color is blue." }],
    etymology: "From Latin color.",
    synonyms: [], antonyms: [],
    dialect: "Masculine: el color, los colores. Ask '¿De qué color es…?' for 'What color is…?'.",
    family: ["colorido", "colorear"], lessons: ["a1-16"], conjugation: null,
  });
  add("rojo", {
    word: "rojo", pos: "adjetivo", gender: "m. (f. roja)", plural: "rojos / rojas", pron: "/ˈro.xo/",
    definition: "Red.",
    register: "neutral",
    examples: [{ es: "una camisa roja", en: "a red shirt" },
               { es: "unos zapatos rojos", en: "red shoes" }],
    etymology: "From Latin russeus ('reddish').",
    synonyms: ["colorado", "encarnado"], antonyms: [],
    dialect: "Agrees in gender and number: rojo / roja / rojos / rojas. In parts of LatAm colorado is common for 'red'.",
    family: ["rojizo", "enrojecer"], lessons: ["a1-16"], conjugation: null,
  });
  add("azul", {
    word: "azul", pos: "adjetivo", gender: "invariable (m./f.)", plural: "azules", pron: "/aˈsul/",
    definition: "Blue.",
    register: "neutral",
    examples: [{ es: "un vestido azul", en: "a blue dress" },
               { es: "unos pantalones azules", en: "blue pants" }],
    etymology: "From Arabic lāzaward ('lapis lazuli'), via Old Spanish azur.",
    synonyms: ["celeste (light blue)", "añil"], antonyms: [],
    dialect: "Ends in a consonant, so it has ONE form for m./f. (azul), changing only for number (azules).",
    family: ["azulado", "celeste"], lessons: ["a1-16"], conjugation: null,
  });
  add("verde", {
    word: "verde", pos: "adjetivo", gender: "invariable (m./f.)", plural: "verdes", pron: "/ˈbeɾ.ðe/",
    definition: "Green.",
    register: "neutral",
    examples: [{ es: "una chaqueta verde", en: "a green jacket" },
               { es: "unos ojos verdes", en: "green eyes" }],
    etymology: "From Latin viridis.",
    synonyms: [], antonyms: [],
    dialect: "Ends in -e, so it is invariable for gender (verde for both m./f.), pluralizing to verdes.",
    family: ["verdoso", "verdura"], lessons: ["a1-16"], conjugation: null,
  });
  add("amarillo", {
    word: "amarillo", pos: "adjetivo", gender: "m. (f. amarilla)", plural: "amarillos / amarillas", pron: "/a.maˈri.ʝo/",
    definition: "Yellow.",
    register: "neutral",
    examples: [{ es: "una falda amarilla", en: "a yellow skirt" }],
    etymology: "From Latin amarellus (diminutive of amarus, 'bitter' — the color of bile).",
    synonyms: [], antonyms: [],
    dialect: "Agrees fully: amarillo / amarilla / amarillos / amarillas.",
    family: ["amarillento"], lessons: ["a1-16"], conjugation: null,
  });
  add("negro", {
    word: "negro", pos: "adjetivo", gender: "m. (f. negra)", plural: "negros / negras", pron: "/ˈne.ɣɾo/",
    definition: "Black.",
    register: "neutral",
    examples: [{ es: "un abrigo negro", en: "a black coat" },
               { es: "una chaqueta negra", en: "a black jacket" }],
    etymology: "From Latin niger.",
    synonyms: [], antonyms: ["blanco"],
    dialect: "Agrees fully: negro / negra / negros / negras.",
    family: ["negrura", "ennegrecer"], lessons: ["a1-16"], conjugation: null,
  });
  add("blanco", {
    word: "blanco", pos: "adjetivo", gender: "m. (f. blanca)", plural: "blancos / blancas", pron: "/ˈblaŋ.ko/",
    definition: "White.",
    register: "neutral",
    examples: [{ es: "una camisa blanca", en: "a white shirt" }],
    etymology: "From Germanic *blank ('bright, shining'), related to English 'blank'.",
    synonyms: [], antonyms: ["negro"],
    dialect: "Agrees fully: blanco / blanca / blancos / blancas.",
    family: ["blancura", "blanquear"], lessons: ["a1-16"], conjugation: null,
  });
  add("gris", {
    word: "gris", pos: "adjetivo", gender: "invariable (m./f.)", plural: "grises", pron: "/ɡɾis/",
    definition: "Grey, gray.",
    register: "neutral",
    examples: [{ es: "unos pantalones grises", en: "grey pants" }],
    etymology: "From Frankish *gris ('grey').",
    synonyms: ["plomo (Andes)"], antonyms: [],
    dialect: "Ends in a consonant, so one form for m./f. (gris), plural grises. In parts of the Andes plomo is used for 'grey'.",
    family: ["grisáceo"], lessons: ["a1-16"], conjugation: null,
  });
  add("cafe-color", {
    word: "café", pos: "adjetivo / sustantivo", gender: "m. (invariable as color)", plural: "cafés", pron: "/kaˈfe/",
    definition: "Brown (as a color); also 'coffee'. As a color adjective it is often left invariable: zapatos café.",
    register: "neutral",
    examples: [{ es: "unos zapatos café", en: "brown shoes" },
               { es: "una chaqueta café", en: "a brown jacket" }],
    etymology: "From Arabic qahwa, via Turkish kahve and Italian caffè.",
    synonyms: ["marrón", "castaño (hair/eyes)"], antonyms: [],
    dialect: "'Brown' splits regionally: café (Mexico, Chile, much of LatAm) vs. marrón (Argentina, Spain, Caribbean). As a color, café usually stays invariable (zapatos café); marrón agrees only in number (marrones).",
    family: ["marron"], lessons: ["a1-16"], conjugation: null,
  });
  add("marron", {
    word: "marrón", pos: "adjetivo", gender: "invariable (m./f.)", plural: "marrones", pron: "/maˈron/",
    definition: "Brown.",
    register: "neutral",
    examples: [{ es: "un abrigo marrón", en: "a brown coat" },
               { es: "unos ojos marrones", en: "brown eyes" }],
    etymology: "From French marron ('chestnut'), from Italian marrone.",
    synonyms: ["café (Mex./Chile/LatAm)", "castaño"], antonyms: [],
    dialect: "Preferred word for 'brown' in Argentina, Spain and the Caribbean; elsewhere café is common. Invariable in gender, plural marrones.",
    family: ["cafe-color"], lessons: ["a1-16"], conjugation: null,
  });
  add("rosado", {
    word: "rosado", pos: "adjetivo", gender: "m. (f. rosada)", plural: "rosados / rosadas", pron: "/roˈsa.ðo/",
    definition: "Pink. (Synonym rosa is usually invariable: una camisa rosa.)",
    register: "neutral",
    examples: [{ es: "una camiseta rosada", en: "a pink t-shirt" },
               { es: "una camisa rosa", en: "a pink shirt (rosa, invariable)" }],
    etymology: "From rosa ('rose'), from Latin rosa.",
    synonyms: ["rosa (invariable)"], antonyms: [],
    dialect: "Two options: rosado agrees fully (rosado/rosada/rosados/rosadas); rosa (from the noun 'rose') is normally invariable — camisas rosa, not *rosas. rosado is more common in Latin America, rosa in Spain.",
    family: ["rosa"], lessons: ["a1-16"], conjugation: null,
  });
  add("naranja-color", {
    word: "naranja", pos: "adjetivo / sustantivo", gender: "f. (as fruit); invariable as color", plural: "naranjas", pron: "/naˈɾaŋ.xa/",
    definition: "Orange (the color); also 'an orange' (the fruit). As a color it is usually invariable: camisas naranja.",
    register: "neutral",
    examples: [{ es: "una gorra naranja", en: "an orange cap" },
               { es: "unos zapatos naranja", en: "orange shoes (invariable)" }],
    etymology: "From Arabic nāranj, from Persian nārang.",
    synonyms: ["anaranjado (agreeing form)"], antonyms: [],
    dialect: "Colors named after objects (naranja 'orange', rosa 'pink') are usually left invariable: zapatos naranja. For a fully agreeing form use anaranjado / anaranjada.",
    family: ["anaranjado"], lessons: ["a1-16"], conjugation: null,
  });
  add("morado", {
    word: "morado", pos: "adjetivo", gender: "m. (f. morada)", plural: "morados / moradas", pron: "/moˈɾa.ðo/",
    definition: "Purple.",
    register: "neutral",
    examples: [{ es: "un vestido morado", en: "a purple dress" }],
    etymology: "From mora ('mulberry/blackberry'), from Latin morum — the color of the fruit.",
    synonyms: ["violeta (invariable)", "púrpura", "lila"], antonyms: [],
    dialect: "Agrees fully: morado / morada / morados / moradas. violeta and lila (from flower names) tend to stay invariable.",
    family: ["mora"], lessons: ["a1-16"], conjugation: null,
  });

  /* ---------- Demonstratives (este / ese / aquel) ---------- */
  add("este-dem", {
    word: "este / esta / estos / estas", pos: "adjetivo/pronombre demostrativo", gender: "m. este (f. esta)", plural: "estos / estas", pron: "/ˈes.te/",
    definition: "This / these — points to something near the speaker.",
    register: "neutral",
    examples: [{ es: "Me llevo esta camisa.", en: "I'll take this shirt." },
               { es: "Estos zapatos son cómodos.", en: "These shoes are comfortable." }],
    etymology: "From Latin iste ('that of yours').",
    synonyms: [], antonyms: ["ese-dem", "aquel-dem"],
    dialect: "Agrees with its noun: este (m.sg.), esta (f.sg.), estos (m.pl.), estas (f.pl.). Neuter esto refers to an unnamed thing/idea ('this').",
    family: ["ese-dem", "aquel-dem"], lessons: ["a1-16"], conjugation: null,
  });
  add("ese-dem", {
    word: "ese / esa / esos / esas", pos: "adjetivo/pronombre demostrativo", gender: "m. ese (f. esa)", plural: "esos / esas", pron: "/ˈe.se/",
    definition: "That / those — points to something near the listener or a bit away.",
    register: "neutral",
    examples: [{ es: "¿Cuánto cuesta ese suéter?", en: "How much is that sweater?" },
               { es: "Esas faldas son bonitas.", en: "Those skirts are pretty." }],
    etymology: "From Latin ipse ('that same one').",
    synonyms: [], antonyms: ["este-dem"],
    dialect: "Agrees: ese / esa / esos / esas. Neuter eso = 'that (thing/idea)'. Middle distance: nearer than aquel, farther than este.",
    family: ["este-dem", "aquel-dem"], lessons: ["a1-16"], conjugation: null,
  });
  add("aquel-dem", {
    word: "aquel / aquella / aquellos / aquellas", pos: "adjetivo/pronombre demostrativo", gender: "m. aquel (f. aquella)", plural: "aquellos / aquellas", pron: "/aˈkel/",
    definition: "That / those (over there) — points to something far from both speaker and listener.",
    register: "neutral",
    examples: [{ es: "Aquel abrigo del fondo.", en: "That coat at the back." },
               { es: "Aquellas botas son caras.", en: "Those boots (over there) are expensive." }],
    etymology: "From Latin eccum + ille ('behold that one yonder').",
    synonyms: [], antonyms: ["este-dem"],
    dialect: "The 'far' demonstrative: aquel / aquella / aquellos / aquellas. In shops, este/ese cover most needs; aquel marks things clearly across the room.",
    family: ["este-dem", "ese-dem"], lessons: ["a1-16"], conjugation: null,
  });

  /* ---------- Verbs ---------- */
  add("llevar", {
    word: "llevar", pos: "verbo (1.ª conj. -ar), transitivo", gender: null, plural: null, pron: "/ʝeˈβaɾ/",
    definition: "To wear (clothes); also 'to carry', 'to take (away)'. In shops, llevarse = 'to take/buy': me lo llevo ('I'll take it').",
    register: "neutral",
    examples: [{ es: "Llevo una camisa azul.", en: "I'm wearing a blue shirt." },
               { es: "Me llevo estos zapatos.", en: "I'll take these shoes." }],
    etymology: "From Latin levare ('to raise, lift'), which shifted toward 'carry' and then 'wear'.",
    synonyms: ["usar (to wear)", "vestir", "portar (formal)"], antonyms: ["traer"],
    dialect: "For clothing, llevar and usar are interchangeable: llevo/uso una gorra. The reflexive llevarse is the shop word for buying: me lo llevo.",
    family: ["llevarse", "llevado"], lessons: ["a1-16"],
    conjugation: { label: "Presente de indicativo — llevar (model -AR)",
      rows: [["yo", "llevo"], ["tú / vos", "llevas / llevás"], ["él, ella, usted", "lleva"],
             ["nosotros/as", "llevamos"], ["vosotros/as", "lleváis"], ["ellos/as, ustedes", "llevan"]] },
  });

  /* ---------- Shopping (las compras) ---------- */
  add("comprar", {
    word: "comprar", pos: "verbo (1.ª conj. -ar), transitivo", gender: null, plural: null, pron: "/komˈpɾaɾ/",
    definition: "To buy, to purchase. las compras = 'the shopping / purchases'; ir de compras = 'to go shopping'.",
    register: "neutral",
    examples: [{ es: "Quiero comprar una chaqueta.", en: "I want to buy a jacket." },
               { es: "Vamos de compras.", en: "Let's go shopping." }],
    etymology: "From Latin comparare ('to procure, obtain by paying').",
    synonyms: ["adquirir"], antonyms: ["vender"],
    dialect: "las compras = the shopping/errands; hacer las compras = to do the (grocery) shopping; ir de compras = to go shopping (for pleasure).",
    family: ["compra", "comprador", "compras"], lessons: ["a1-16"],
    conjugation: { label: "Presente — comprar",
      rows: [["yo", "compro"], ["tú / vos", "compras / comprás"], ["él, ella, usted", "compra"],
             ["nosotros/as", "compramos"], ["vosotros/as", "compráis"], ["ellos/as, ustedes", "compran"]] },
  });
  add("talla", {
    word: "talla", pos: "sustantivo", gender: "f.", plural: "tallas", pron: "/ˈta.ʝa/",
    definition: "Size (of clothing). ¿Qué talla usa? = 'What size do you take?'.",
    register: "neutral",
    examples: [{ es: "Uso la talla mediana.", en: "I take a medium size." },
               { es: "¿Tiene una talla más grande?", en: "Do you have a bigger size?" }],
    etymology: "From tallar ('to cut, carve'), from Late Latin taliare.",
    synonyms: ["talle (Arg./Uru.)"], antonyms: [],
    dialect: "Clothing size is talla (talle in the Río de la Plata). SHOE size is número, not talla: ¿Qué número usa? Sizes: chica/pequeña (S), mediana (M), grande (L).",
    family: ["tallar", "número"], lessons: ["a1-16"], conjugation: null,
  });
  add("probador", {
    word: "probador", pos: "sustantivo", gender: "m.", plural: "probadores", pron: "/pɾo.βaˈðoɾ/",
    definition: "Fitting room, changing room (in a shop).",
    register: "neutral",
    examples: [{ es: "¿Dónde está el probador?", en: "Where is the fitting room?" },
               { es: "¿Puedo probarme esto en el probador?", en: "Can I try this on in the fitting room?" }],
    etymology: "From probar ('to try, test'), from Latin probare; -dor names the place/agent.",
    synonyms: ["vestidor"], antonyms: [],
    dialect: "'To try on' is probarse: ¿Puedo probarme la chaqueta? The place is el probador (sometimes el vestidor).",
    family: ["probar", "probarse"], lessons: ["a1-16"], conjugation: null,
  });
  add("efectivo", {
    word: "efectivo", pos: "sustantivo / adjetivo", gender: "m.", plural: null, pron: "/e.fekˈti.βo/",
    definition: "Cash. pagar en efectivo = 'to pay in cash'. Contrast con tarjeta = 'by card'.",
    register: "neutral",
    examples: [{ es: "¿Paga en efectivo o con tarjeta?", en: "Are you paying in cash or by card?" },
               { es: "Pago en efectivo.", en: "I'll pay in cash." }],
    etymology: "From efecto ('effect'), from Latin effectivus; 'effective/ready money'.",
    synonyms: ["plata en mano", "cash (coll.)"], antonyms: ["tarjeta"],
    dialect: "pagar en efectivo (cash) vs. pagar con tarjeta (card). In some countries plata/dinero en efectivo is common.",
    family: ["efecto", "tarjeta"], lessons: ["a1-16"], conjugation: null,
  });
  add("tarjeta", {
    word: "tarjeta", pos: "sustantivo", gender: "f.", plural: "tarjetas", pron: "/taɾˈxe.ta/",
    definition: "Card, esp. a payment card. tarjeta de crédito / de débito. pagar con tarjeta = 'to pay by card'.",
    register: "neutral",
    examples: [{ es: "Pago con tarjeta.", en: "I'll pay by card." },
               { es: "¿Aceptan tarjeta?", en: "Do you take cards?" }],
    etymology: "Diminutive of tarja ('plate, tally'), from French targe.",
    synonyms: [], antonyms: ["efectivo"],
    dialect: "pagar con tarjeta (by card) vs. en efectivo (cash). Also tarjeta de crédito/débito and, generally, a small printed card.",
    family: ["tarjetero"], lessons: ["a1-16"], conjugation: null,
  });

  document.dispatchEvent(new Event("sp-content-ready"));
})();
