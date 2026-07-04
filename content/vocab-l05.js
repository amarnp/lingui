/* =============================================================================
   vocab-l05.js — dictionary entries for Lesson 5 (adjectives: agreement and
   describing people). Adjectives take `conjugation: null`; the four-form or
   invariable-for-gender behaviour is noted in `definition`/`dialect`.
   Extends window.SP_CONTENT.vocab.
   ========================================================================== */
(function () {
  const C = (window.SP_CONTENT = window.SP_CONTENT || {});
  const V = (C.vocab = C.vocab || {});
  function add(slug, e) { e.slug = slug; V[slug] = e; }

  /* ---------- Physical appearance (four-form -o/-a adjectives) ---------- */
  add("alto", {
    word: "alto, alta", pos: "adjetivo", gender: "m./f. (alto / alta)", plural: "altos / altas", pron: "/ˈal.to/",
    definition: "Tall; high. Four forms: alto, alta, altos, altas — agrees in gender and number.",
    register: "neutral",
    examples: [{ es: "Mi hermano es muy alto.", en: "My brother is very tall." },
               { es: "Las montañas son altas.", en: "The mountains are high/tall." }],
    etymology: "From Latin altus ('high, deep').",
    synonyms: ["elevado"], antonyms: ["bajo"],
    dialect: "Of people, alto = 'tall'; of things or places, also 'high'. Speaking 'in a loud voice' is en voz alta.",
    family: ["altura", "altitud", "enaltecer"], lessons: ["a1-05"], conjugation: null,
  });
  add("bajo", {
    word: "bajo, baja", pos: "adjetivo", gender: "m./f. (bajo / baja)", plural: "bajos / bajas", pron: "/ˈba.xo/",
    definition: "Short (in height); low. Four forms: bajo, baja, bajos, bajas.",
    register: "neutral",
    examples: [{ es: "Ella es baja y morena.", en: "She is short and dark-haired." },
               { es: "La mesa es muy baja.", en: "The table is very low." }],
    etymology: "From Late Latin bassus ('low, thick').",
    synonyms: ["pequeño (de estatura)", "chaparro (Mexico, coll.)"], antonyms: ["alto"],
    dialect: "For a short person, chaparro/chaparra is common and affectionate in Mexico and Central America; petiso/petisa in the Southern Cone.",
    family: ["bajar", "bajada", "rebajar"], lessons: ["a1-05"], conjugation: null,
  });
  add("guapo", {
    word: "guapo, guapa", pos: "adjetivo", gender: "m./f. (guapo / guapa)", plural: "guapos / guapas", pron: "/ˈɡwa.po/",
    definition: "Good-looking, handsome, pretty (of a person). Four forms: guapo, guapa, guapos, guapas.",
    register: "neutral / colloquial",
    examples: [{ es: "Tu novio es muy guapo.", en: "Your boyfriend is very handsome." },
               { es: "¡Qué guapa estás hoy!", en: "How pretty you look today!" }],
    etymology: "From an older sense 'bold, dashing', of expressive origin; the modern 'good-looking' sense is relatively recent.",
    synonyms: ["lindo (LatAm)", "bonito", "hermoso", "bello"], antonyms: ["feo"],
    dialect: "guapo for 'attractive' is the default in Spain and understood everywhere, but much of Latin America prefers lindo or bonito; in some areas guapo can also mean 'brave/tough' or even 'well-dressed'.",
    family: ["guapura", "guapetón"], lessons: ["a1-05"], conjugation: null,
  });
  add("feo", {
    word: "feo, fea", pos: "adjetivo", gender: "m./f. (feo / fea)", plural: "feos / feas", pron: "/ˈfe.o/",
    definition: "Ugly; unpleasant. Four forms: feo, fea, feos, feas.",
    register: "neutral (can be blunt)",
    examples: [{ es: "No es feo, es interesante.", en: "He's not ugly, he's interesting." },
               { es: "Hace un tiempo muy feo.", en: "The weather is really nasty." }],
    etymology: "From Latin foedus ('foul, hideous').",
    synonyms: ["horrible", "espantoso"], antonyms: ["guapo", "lindo", "bonito", "bello"],
    dialect: "Beyond looks, feo often means 'nasty/unpleasant' (un olor feo, un tiempo feo). In Mexico it can be an adverb: sabe feo ('it tastes bad').",
    family: ["fealdad", "afear"], lessons: ["a1-05"], conjugation: null,
  });
  add("delgado", {
    word: "delgado, delgada", pos: "adjetivo", gender: "m./f. (delgado / delgada)", plural: "delgados / delgadas", pron: "/delˈɡa.ðo/",
    definition: "Thin, slim, slender. Four forms: delgado, delgada, delgados, delgadas.",
    register: "neutral (polite)",
    examples: [{ es: "Es alta y delgada.", en: "She is tall and slim." }],
    etymology: "From Latin delicatus ('delicate, tender').",
    synonyms: ["flaco", "esbelto"], antonyms: ["gordo"],
    dialect: "delgado is the neutral, courteous word; flaco is more colloquial and, in the Southern Cone, also a friendly term of address (¡che, flaco!).",
    family: ["adelgazar", "delgadez"], lessons: ["a1-05"], conjugation: null,
  });
  add("gordo", {
    word: "gordo, gorda", pos: "adjetivo", gender: "m./f. (gordo / gorda)", plural: "gordos / gordas", pron: "/ˈɡoɾ.ðo/",
    definition: "Fat, plump; (of things) thick, big. Four forms: gordo, gorda, gordos, gordas.",
    register: "neutral (can be blunt about people)",
    examples: [{ es: "El gato está un poco gordo.", en: "The cat is a little fat." }],
    etymology: "From Latin gurdus ('dull, heavy').",
    synonyms: ["grueso", "robusto", "rellenito (euphemistic)"], antonyms: ["delgado", "flaco"],
    dialect: "As a term of endearment, gordo/gorda ('sweetie') is warm and very common in Argentina, Mexico and beyond, despite the literal meaning. el gordo also means the top lottery prize.",
    family: ["engordar", "gordura", "gordito"], lessons: ["a1-05"], conjugation: null,
  });
  add("moreno", {
    word: "moreno, morena", pos: "adjetivo", gender: "m./f. (moreno / morena)", plural: "morenos / morenas", pron: "/moˈɾe.no/",
    definition: "Dark-haired; dark-skinned; tanned. Four forms: moreno, morena, morenos, morenas.",
    register: "neutral",
    examples: [{ es: "Es morena, de pelo oscuro.", en: "She is dark-haired, with dark hair." },
               { es: "Está moreno del sol.", en: "He's tanned from the sun." }],
    etymology: "From moro ('Moor') + -eno, originally 'dark like a Moor'.",
    synonyms: ["trigueño", "prieto (Mexico/Caribbean)"], antonyms: ["rubio"],
    dialect: "moreno can mean dark hair, dark/brown skin, or a suntan depending on context; in much of the Caribbean and Latin America it is a courteous way to refer to skin colour. Use ser moreno for a natural trait, estar moreno for a tan.",
    family: ["morocho (LatAm)"], lessons: ["a1-05"], conjugation: null,
  });
  add("rubio", {
    word: "rubio, rubia", pos: "adjetivo", gender: "m./f. (rubio / rubia)", plural: "rubios / rubias", pron: "/ˈru.βjo/",
    definition: "Blond(e), fair-haired. Four forms: rubio, rubia, rubios, rubias.",
    register: "neutral",
    examples: [{ es: "Mi amiga es rubia.", en: "My friend is blonde." }],
    etymology: "From Latin rubeus ('reddish').",
    synonyms: ["güero (Mexico)", "catire (Venezuela/Colombia)", "mono (Colombia)"], antonyms: ["moreno"],
    dialect: "Very region-specific synonyms: güero/güera (Mexico), catire/catira (Venezuela), mono/mona (Colombia), chele (Central America). rubio is the neutral pan-Hispanic term.",
    family: [], lessons: ["a1-05"], conjugation: null,
  });

  /* ---------- Age (four-form + invariable) ---------- */
  add("viejo", {
    word: "viejo, vieja", pos: "adjetivo", gender: "m./f. (viejo / vieja)", plural: "viejos / viejas", pron: "/ˈbje.xo/",
    definition: "Old (of people or things). Four forms: viejo, vieja, viejos, viejas.",
    register: "neutral (of people, mayor is more polite)",
    examples: [{ es: "Es una casa muy vieja.", en: "It's a very old house." }],
    etymology: "From Latin vetulus, diminutive of vetus ('old').",
    synonyms: ["mayor (of people)", "anciano", "antiguo (of things)"], antonyms: ["joven", "nuevo"],
    dialect: "Of a person, mayor or de edad is gentler than viejo. Affectionately, mis viejos means 'my parents' and mi vieja 'my mum/wife' in much of Latin America.",
    family: ["envejecer", "vejez", "viejito"], lessons: ["a1-05"], conjugation: null,
  });
  add("joven", {
    word: "joven", pos: "adjetivo / sustantivo", gender: "m./f. (same form)", plural: "jóvenes", pron: "/ˈxo.βen/",
    definition: "Young; (as a noun) a young person. Ends in a consonant, so ONE form for both genders (el chico joven / la chica joven); plural adds -es: jóvenes.",
    register: "neutral",
    examples: [{ es: "Es un profesor joven.", en: "He is a young teacher." },
               { es: "Los jóvenes estudian mucho.", en: "Young people study a lot." }],
    etymology: "From Latin iuvenis ('young').",
    synonyms: ["juvenil"], antonyms: ["viejo", "mayor", "anciano"],
    dialect: "As a form of address to a young stranger, ¡Joven! ('Excuse me, young man/woman!') is common in Mexico. Note the accent shift: joven → jóvenes (stress stays on the same syllable, so the plural needs a written accent).",
    family: ["juventud", "juvenil", "rejuvenecer"], lessons: ["a1-05"], conjugation: null,
  });

  /* ---------- Two-form adjectives ending in -e ---------- */
  add("grande", {
    word: "grande", pos: "adjetivo", gender: "invariable for gender", plural: "grandes", pron: "/ˈɡɾan.de/",
    definition: "Big, large; (before a noun, apocopated to gran) great. Ends in -e: ONE form for both genders — un libro grande, una casa grande; plural grandes.",
    register: "neutral",
    examples: [{ es: "Viven en una casa grande.", en: "They live in a big house." },
               { es: "Es un gran hombre.", en: "He is a great man." }],
    etymology: "From Latin grandis ('full-grown, great').",
    synonyms: ["enorme", "amplio"], antonyms: ["pequeño", "chico"],
    dialect: "Position changes the meaning: una casa grande = 'a big house'; una gran casa = 'a great/impressive house'. Before ANY singular noun grande shortens to gran (gran ciudad, gran problema). In LatAm, chico often replaces pequeño for 'small'.",
    family: ["grandeza", "engrandecer", "grandioso"], lessons: ["a1-05"], conjugation: null,
  });
  add("inteligente", {
    word: "inteligente", pos: "adjetivo", gender: "invariable for gender", plural: "inteligentes", pron: "/in.te.liˈxen.te/",
    definition: "Intelligent, clever. Ends in -e: ONE form for both genders — un niño inteligente, una niña inteligente; plural inteligentes.",
    register: "neutral",
    examples: [{ es: "Es una mujer muy inteligente.", en: "She is a very intelligent woman." }],
    etymology: "From Latin intelligens, present participle of intelligere ('to understand').",
    synonyms: ["listo", "despierto", "brillante"], antonyms: ["tonto"],
    dialect: "Colloquially, listo/lista also means 'clever' — but note ser listo ('to be clever') vs. estar listo ('to be ready').",
    family: ["inteligencia", "inteligible"], lessons: ["a1-05"], conjugation: null,
  });
  add("amable", {
    word: "amable", pos: "adjetivo", gender: "invariable for gender", plural: "amables", pron: "/aˈma.βle/",
    definition: "Kind, friendly, nice (of manner). Ends in -e: ONE form for both genders; plural amables.",
    register: "neutral / polite",
    examples: [{ es: "Gracias, es usted muy amable.", en: "Thank you, that's very kind of you." }],
    etymology: "From Latin amabilis ('lovable, worthy of love'), from amare ('to love').",
    synonyms: ["gentil", "atento", "cortés"], antonyms: ["antipático", "grosero"],
    dialect: "In formal replies, muy amable is a set courtesy ('very kind of you'). Describes courteous manner, not deep affection.",
    family: ["amabilidad", "amar", "amistad"], lessons: ["a1-05"], conjugation: null,
  });

  /* ---------- Character (four-form -o/-a) ---------- */
  add("simpatico", {
    word: "simpático, simpática", pos: "adjetivo", gender: "m./f. (simpático / simpática)", plural: "simpáticos / simpáticas", pron: "/simˈpa.ti.ko/",
    definition: "Nice, likeable, friendly (of a person's warmth). Four forms: simpático, simpática, simpáticos, simpáticas. A 'false friend' — it does NOT mean 'sympathetic'.",
    register: "neutral",
    examples: [{ es: "Tus amigos son muy simpáticos.", en: "Your friends are very nice." }],
    etymology: "From Greek sympátheia ('fellow feeling'), via Latin.",
    synonyms: ["agradable", "amable", "majo (Spain, coll.)"], antonyms: ["antipático"],
    dialect: "False friend: simpático = 'likeable/nice', not 'sympathetic' (that is comprensivo or compasivo). In Spain, majo/maja is a common colloquial equivalent.",
    family: ["simpatía", "simpatizar"], lessons: ["a1-05"], conjugation: null,
  });
  add("antipatico", {
    word: "antipático, antipática", pos: "adjetivo", gender: "m./f. (antipático / antipática)", plural: "antipáticos / antipáticas", pron: "/an.tiˈpa.ti.ko/",
    definition: "Unpleasant, unfriendly, disagreeable (of a person). Four forms: antipático, antipática, antipáticos, antipáticas.",
    register: "neutral",
    examples: [{ es: "El vecino es un poco antipático.", en: "The neighbour is a bit unfriendly." }],
    etymology: "From Greek anti- ('against') + sympátheia; the opposite of simpático.",
    synonyms: ["desagradable", "borde (Spain, coll.)"], antonyms: ["simpático", "amable"],
    dialect: "The direct opposite of simpático. Describes an off-putting or cold manner.",
    family: ["antipatía"], lessons: ["a1-05"], conjugation: null,
  });
  add("tonto", {
    word: "tonto, tonta", pos: "adjetivo", gender: "m./f. (tonto / tonta)", plural: "tontos / tontas", pron: "/ˈton.to/",
    definition: "Silly, foolish, dumb. Four forms: tonto, tonta, tontos, tontas.",
    register: "colloquial (can be affectionate or insulting by tone)",
    examples: [{ es: "No seas tonto.", en: "Don't be silly." }],
    etymology: "Of expressive origin, perhaps imitative; attested in Spanish since the Middle Ages.",
    synonyms: ["bobo", "necio", "menso (Mexico)", "boludo (Arg., strong)"], antonyms: ["inteligente", "listo"],
    dialect: "Regional 'silly': menso (Mexico), boludo/pendejo (much stronger, Southern Cone/Mexico), bobo (Caribbean). Softened as tontito it can be affectionate.",
    family: ["tontería", "atontar"], lessons: ["a1-05"], conjugation: null,
  });
  add("serio", {
    word: "serio, seria", pos: "adjetivo", gender: "m./f. (serio / seria)", plural: "serios / serias", pron: "/ˈse.ɾjo/",
    definition: "Serious; earnest; reliable. Four forms: serio, seria, serios, serias.",
    register: "neutral",
    examples: [{ es: "Es una persona seria y trabajadora.", en: "He is a serious, hard-working person." }],
    etymology: "From Latin serius ('grave, weighty').",
    synonyms: ["formal", "responsable"], antonyms: ["bromista", "informal"],
    dialect: "Of character, serio is positive ('dependable, no-nonsense'), not just 'grim'. en serio = 'seriously, for real'.",
    family: ["seriedad"], lessons: ["a1-05"], conjugation: null,
  });

  /* ---------- Adjective ending in consonant with feminine -a (professions/qualities) ---------- */
  add("trabajador", {
    word: "trabajador, trabajadora", pos: "adjetivo / sustantivo", gender: "m./f. (trabajador / trabajadora)", plural: "trabajadores / trabajadoras", pron: "/tɾa.βa.xaˈðoɾ/",
    definition: "Hard-working, industrious; (as a noun) a worker. Adjectives in -dor add -a for the feminine: trabajador / trabajadora.",
    register: "neutral",
    examples: [{ es: "Es muy trabajadora.", en: "She is very hard-working." },
               { es: "Los trabajadores llegan temprano.", en: "The workers arrive early." }],
    etymology: "From trabajar + -dor (agent suffix), ultimately from Vulgar Latin tripaliare.",
    synonyms: ["laborioso", "aplicado"], antonyms: ["perezoso", "vago"],
    dialect: "Unlike most consonant-final adjectives (joven, fácil), those ending in -dor, -án, -ón, -ín DO mark the feminine with -a: trabajador → trabajadora; the same rule gives nationalities español → española.",
    family: ["trabajo", "trabajar"], lessons: ["a1-05"], conjugation: null,
  });
  add("perezoso", {
    word: "perezoso, perezosa", pos: "adjetivo", gender: "m./f. (perezoso / perezosa)", plural: "perezosos / perezosas", pron: "/pe.ɾeˈso.so/",
    definition: "Lazy, idle. Four forms: perezoso, perezosa, perezosos, perezosas. (Also 'a sloth', the animal.)",
    register: "neutral",
    examples: [{ es: "Mi gato es muy perezoso.", en: "My cat is very lazy." }],
    etymology: "From pereza ('laziness') + -oso, from Latin pigritia.",
    synonyms: ["vago", "flojo (Mexico/LatAm)", "haragán"], antonyms: ["trabajador", "aplicado"],
    dialect: "The everyday word for 'lazy' is flojo in Mexico and much of Latin America, and vago in Spain and the Southern Cone; perezoso is a touch more formal. It also names the animal 'sloth'.",
    family: ["pereza"], lessons: ["a1-05"], conjugation: null,
  });

  /* ---------- Nationality adjective (consonant + feminine -a) ---------- */

  /* ---------- Intensifier ---------- */
  add("muy", {
    word: "muy", pos: "adverbio", gender: null, plural: null, pron: "/mwi/",
    definition: "Very — an adverb that intensifies an adjective or another adverb: muy alto ('very tall'), muy inteligente. It never changes form and precedes the adjective.",
    register: "neutral",
    examples: [{ es: "Ella es muy simpática.", en: "She is very nice." },
               { es: "Es un problema muy grande.", en: "It's a very big problem." }],
    etymology: "From Latin multum ('much'), reduced before adjectives.",
    synonyms: ["sumamente", "bien (coll.)"], antonyms: ["poco"],
    dialect: "Use muy before an adjective/adverb; use mucho with a noun or verb (muy bueno vs. mucho trabajo). Colloquially bien intensifies too: bien grande ('really big'). Cannot stand alone — 'very much' as an answer is muchísimo, not *muy.",
    family: ["muchísimo"], lessons: ["a1-05"], conjugation: null,
  });

  document.dispatchEvent(new Event("sp-content-ready"));
})();
