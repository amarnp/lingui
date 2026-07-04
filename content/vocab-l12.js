/* =============================================================================
   vocab-l12.js — dictionary entries for Lesson 12 (family & character
   description). Family nouns (kinship terms) and personality adjectives.
   Character-adjective slugs carry an "-adj" suffix to avoid collisions with
   earlier drafts. Extends window.SP_CONTENT.vocab.
   ========================================================================== */
(function () {
  const C = (window.SP_CONTENT = window.SP_CONTENT || {});
  const V = (C.vocab = C.vocab || {});
  function add(slug, e) { e.slug = slug; V[slug] = e; }

  /* =========================================================================
     FAMILY NOUNS (kinship terms)
     ====================================================================== */
  add("familia", {
    word: "familia", pos: "sustantivo", gender: "f.", plural: "familias", pron: "/faˈmi.lja/",
    definition: "Family; the group of people related by blood, marriage or adoption.",
    register: "neutral",
    examples: [{ es: "Mi familia es grande.", en: "My family is big." },
               { es: "Tengo una familia pequeña.", en: "I have a small family." }],
    etymology: "From Latin familia ('household', originally the servants of a house), from famulus ('servant').",
    synonyms: ["parientes", "los míos (coll.)"], antonyms: [],
    dialect: "Grammatically feminine singular even for a large group; the verb stays singular: la familia está aquí.",
    family: ["familiar", "familiaridad"], lessons: ["a1-12"], conjugation: null,
  });
  add("padre", {
    word: "padre", pos: "sustantivo", gender: "m.", plural: "padres", pron: "/ˈpa.ðɾe/",
    definition: "Father. IMPORTANT: the masculine plural los padres means 'parents' (father + mother), not only 'fathers'.",
    register: "neutral",
    examples: [{ es: "Mi padre es médico.", en: "My father is a doctor." },
               { es: "Mis padres viven en México.", en: "My parents live in Mexico." }],
    etymology: "From Latin pater, patrem.",
    synonyms: ["papá", "papi (affectionate)"], antonyms: ["madre"],
    dialect: "In everyday speech papá is far more common than padre for one's own father; padre is more neutral/formal. See the variant note in the lesson.",
    family: ["papá", "paternal", "padrino", "patria"], lessons: ["a1-12"], conjugation: null,
  });
  add("madre", {
    word: "madre", pos: "sustantivo", gender: "f.", plural: "madres", pron: "/ˈma.ðɾe/",
    definition: "Mother.",
    register: "neutral",
    examples: [{ es: "Mi madre se llama Ana.", en: "My mother's name is Ana." },
               { es: "Es la madre de Carlos.", en: "She is Carlos's mother." }],
    etymology: "From Latin mater, matrem.",
    synonyms: ["mamá", "mami (affectionate)"], antonyms: ["padre"],
    dialect: "Like padre, the everyday word is mamá; madre is neutral/formal. Note: ¡madre! and phrases with madre can be strong slang in some regions, especially Mexico.",
    family: ["mamá", "maternal", "madrina", "matriz"], lessons: ["a1-12"], conjugation: null,
  });
  add("hijo", {
    word: "hijo", pos: "sustantivo", gender: "m. (f. hija)", plural: "hijos", pron: "/ˈi.xo/",
    definition: "Son; child (offspring). Masculine plural los hijos = 'children' (of any mix of genders).",
    register: "neutral",
    examples: [{ es: "Tienen dos hijos y una hija.", en: "They have two sons and one daughter." },
               { es: "¿Cuántos hijos tiene usted?", en: "How many children do you have?" }],
    etymology: "From Latin filius; the initial f became a silent h (compare filial).",
    synonyms: [], antonyms: ["padre", "madre"],
    dialect: "mijo / mija (from mi hijo/hija) is a widespread affectionate term of address in Latin America, roughly 'dear'.",
    family: ["hija", "hijastro", "filial"], lessons: ["a1-12"], conjugation: null,
  });
  add("hija", {
    word: "hija", pos: "sustantivo", gender: "f.", plural: "hijas", pron: "/ˈi.xa/",
    definition: "Daughter.",
    register: "neutral",
    examples: [{ es: "Su hija estudia en la universidad.", en: "Their daughter studies at the university." }],
    etymology: "From Latin filia.",
    synonyms: [], antonyms: ["padre", "madre"],
    dialect: "",
    family: ["hijo", "filial"], lessons: ["a1-12"], conjugation: null,
  });
  add("hermano", {
    word: "hermano", pos: "sustantivo", gender: "m. (f. hermana)", plural: "hermanos", pron: "/eɾˈma.no/",
    definition: "Brother. Masculine plural los hermanos = 'siblings' (brothers and sisters together).",
    register: "neutral",
    examples: [{ es: "Tengo un hermano y una hermana.", en: "I have one brother and one sister." },
               { es: "Somos cuatro hermanos.", en: "There are four of us siblings." }],
    etymology: "From Latin germanus ('of the same parents'), which replaced the older frater.",
    synonyms: ["cuate (Mexico, coll. 'buddy')"], antonyms: [],
    dialect: "hermano is also a friendly form of address ('bro'); manito/mano (Mexico) and pana (Caribbean/Andes) fill the same slot.",
    family: ["hermana", "hermandad", "hermanastro"], lessons: ["a1-12"], conjugation: null,
  });
  add("hermana", {
    word: "hermana", pos: "sustantivo", gender: "f.", plural: "hermanas", pron: "/eɾˈma.na/",
    definition: "Sister.",
    register: "neutral",
    examples: [{ es: "Mi hermana es muy alegre.", en: "My sister is very cheerful." }],
    etymology: "From Latin germana.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["hermano", "hermandad"], lessons: ["a1-12"], conjugation: null,
  });
  add("abuelo", {
    word: "abuelo", pos: "sustantivo", gender: "m. (f. abuela)", plural: "abuelos", pron: "/aˈβwe.lo/",
    definition: "Grandfather. Masculine plural los abuelos = 'grandparents'.",
    register: "neutral",
    examples: [{ es: "Mis abuelos viven en el campo.", en: "My grandparents live in the countryside." }],
    etymology: "From Late Latin aviolus, a diminutive of avus ('grandfather').",
    synonyms: ["abuelito (affectionate)", "abue (coll.)"], antonyms: ["nieto"],
    dialect: "The affectionate abuelito/abuelita and the clipped abue are very common across Latin America.",
    family: ["abuela", "bisabuelo"], lessons: ["a1-12"], conjugation: null,
  });
  add("abuela", {
    word: "abuela", pos: "sustantivo", gender: "f.", plural: "abuelas", pron: "/aˈβwe.la/",
    definition: "Grandmother.",
    register: "neutral",
    examples: [{ es: "Escribo una carta a mi abuela.", en: "I'm writing a letter to my grandmother." }],
    etymology: "From Late Latin aviola.",
    synonyms: ["abuelita (affectionate)"], antonyms: ["nieta"],
    dialect: "",
    family: ["abuelo", "bisabuela"], lessons: ["a1-12"], conjugation: null,
  });
  add("tio", {
    word: "tío", pos: "sustantivo", gender: "m. (f. tía)", plural: "tíos", pron: "/ˈti.o/",
    definition: "Uncle. Masculine plural los tíos = 'aunt(s) and uncle(s)'.",
    register: "neutral",
    examples: [{ es: "Mi tío es el hermano de mi madre.", en: "My uncle is my mother's brother." }],
    etymology: "From Late Latin thius, from Greek theîos ('uncle').",
    synonyms: [], antonyms: ["sobrino"],
    dialect: "In SPAIN, tío/tía is also everyday slang for 'guy/girl, dude' (¡qué tío!); this sense is NOT used in Latin America, where it stays strictly 'uncle/aunt'.",
    family: ["tía", "tío abuelo"], lessons: ["a1-12"], conjugation: null,
  });
  add("tia", {
    word: "tía", pos: "sustantivo", gender: "f.", plural: "tías", pron: "/ˈti.a/",
    definition: "Aunt.",
    register: "neutral",
    examples: [{ es: "Mi tía Rosa es muy generosa.", en: "My aunt Rosa is very generous." }],
    etymology: "From Late Latin thia.",
    synonyms: [], antonyms: ["sobrina"],
    dialect: "See tío for the Spain-only 'girl/dude' slang sense.",
    family: ["tio"], lessons: ["a1-12"], conjugation: null,
  });
  add("primo", {
    word: "primo", pos: "sustantivo", gender: "m. (f. prima)", plural: "primos", pron: "/ˈpɾi.mo/",
    definition: "Cousin (male). Masculine plural los primos = 'cousins' (of any gender).",
    register: "neutral",
    examples: [{ es: "Tengo muchos primos.", en: "I have many cousins." }],
    etymology: "From Latin primus ('first'), as in consobrinus primus, a 'first cousin'.",
    synonyms: [], antonyms: [],
    dialect: "primo/prima is also a friendly form of address for a close friend in parts of Latin America.",
    family: ["prima", "primo hermano"], lessons: ["a1-12"], conjugation: null,
  });
  add("prima", {
    word: "prima", pos: "sustantivo", gender: "f.", plural: "primas", pron: "/ˈpɾi.ma/",
    definition: "Cousin (female).",
    register: "neutral",
    examples: [{ es: "Mi prima vive en Chile.", en: "My cousin lives in Chile." }],
    etymology: "From Latin prima ('first').",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["primo"], lessons: ["a1-12"], conjugation: null,
  });
  add("sobrino", {
    word: "sobrino", pos: "sustantivo", gender: "m. (f. sobrina)", plural: "sobrinos", pron: "/soˈβɾi.no/",
    definition: "Nephew. Masculine plural los sobrinos = 'nephews and nieces'.",
    register: "neutral",
    examples: [{ es: "Mi sobrino tiene cinco años.", en: "My nephew is five years old." }],
    etymology: "From Latin sobrinus ('cousin', later shifted to 'nephew' in Spanish).",
    synonyms: [], antonyms: ["tio"],
    dialect: "",
    family: ["sobrina"], lessons: ["a1-12"], conjugation: null,
  });
  add("sobrina", {
    word: "sobrina", pos: "sustantivo", gender: "f.", plural: "sobrinas", pron: "/soˈβɾi.na/",
    definition: "Niece.",
    register: "neutral",
    examples: [{ es: "Su sobrina es muy inteligente.", en: "Their niece is very intelligent." }],
    etymology: "From Latin sobrina.",
    synonyms: [], antonyms: ["tia"],
    dialect: "",
    family: ["sobrino"], lessons: ["a1-12"], conjugation: null,
  });
  add("nieto", {
    word: "nieto", pos: "sustantivo", gender: "m. (f. nieta)", plural: "nietos", pron: "/ˈnje.to/",
    definition: "Grandson. Masculine plural los nietos = 'grandchildren'.",
    register: "neutral",
    examples: [{ es: "Los abuelos quieren a sus nietos.", en: "Grandparents love their grandchildren." }],
    etymology: "From Latin nepos, neptus ('grandson, descendant').",
    synonyms: [], antonyms: ["abuelo"],
    dialect: "",
    family: ["nieta", "bisnieto"], lessons: ["a1-12"], conjugation: null,
  });
  add("nieta", {
    word: "nieta", pos: "sustantivo", gender: "f.", plural: "nietas", pron: "/ˈnje.ta/",
    definition: "Granddaughter.",
    register: "neutral",
    examples: [{ es: "Su nieta se llama Lucía.", en: "His granddaughter's name is Lucía." }],
    etymology: "From Latin nepta.",
    synonyms: [], antonyms: ["abuela"],
    dialect: "",
    family: ["nieto"], lessons: ["a1-12"], conjugation: null,
  });
  add("esposo", {
    word: "esposo", pos: "sustantivo", gender: "m. (f. esposa)", plural: "esposos", pron: "/esˈpo.so/",
    definition: "Husband; spouse. (f. esposa = wife.) Plural los esposos = 'the (married) couple'.",
    register: "neutral",
    examples: [{ es: "Mi esposo trabaja en un banco.", en: "My husband works in a bank." },
               { es: "Le presento a mi esposa.", en: "Let me introduce my wife (to you)." }],
    etymology: "From Latin sponsus ('betrothed'), from spondere ('to promise').",
    synonyms: ["marido (husband)", "pareja ('partner')"], antonyms: [],
    dialect: "In Latin America esposo/esposa is the standard neutral term. In Spain marido and mujer are the everyday words (see the variant note).",
    family: ["esposa", "esponsales", "marido"], lessons: ["a1-12"], conjugation: null,
  });
  add("esposa", {
    word: "esposa", pos: "sustantivo", gender: "f.", plural: "esposas", pron: "/esˈpo.sa/",
    definition: "Wife; spouse (female).",
    register: "neutral",
    examples: [{ es: "Su esposa es profesora.", en: "His wife is a teacher." }],
    etymology: "From Latin sponsa ('betrothed woman').",
    synonyms: ["mujer (wife)", "pareja"], antonyms: [],
    dialect: "In Spain, mujer commonly means 'wife'; in Latin America esposa is preferred to avoid ambiguity with mujer = 'woman'.",
    family: ["esposo"], lessons: ["a1-12"], conjugation: null,
  });
  add("novio", {
    word: "novio", pos: "sustantivo", gender: "m. (f. novia)", plural: "novios", pron: "/ˈno.βjo/",
    definition: "Boyfriend; also 'groom' at a wedding. (f. novia = girlfriend / bride.) Plural los novios = 'the couple / the bride and groom'.",
    register: "neutral",
    examples: [{ es: "Mi novia se llama Sofía.", en: "My girlfriend's name is Sofía." }],
    etymology: "From Latin novius ('newly-wed'), from novus ('new').",
    synonyms: ["pareja", "enamorado (Andes)"], antonyms: [],
    dialect: "In parts of the Andes (Peru, Ecuador) enamorado/enamorada is common for 'boyfriend/girlfriend'; pololo/polola is used in Chile.",
    family: ["novia", "noviazgo"], lessons: ["a1-12"], conjugation: null,
  });
  add("suegro", {
    word: "suegro", pos: "sustantivo", gender: "m. (f. suegra)", plural: "suegros", pron: "/ˈswe.ɣɾo/",
    definition: "Father-in-law. Masculine plural los suegros = 'parents-in-law'.",
    register: "neutral",
    examples: [{ es: "Mis suegros son muy amables.", en: "My parents-in-law are very kind." }],
    etymology: "From Latin socer, socrum.",
    synonyms: [], antonyms: ["yerno", "nuera"],
    dialect: "",
    family: ["suegra", "yerno", "nuera"], lessons: ["a1-12"], conjugation: null,
  });
  add("suegra", {
    word: "suegra", pos: "sustantivo", gender: "f.", plural: "suegras", pron: "/ˈswe.ɣɾa/",
    definition: "Mother-in-law.",
    register: "neutral",
    examples: [{ es: "La suegra de Ana es simpática.", en: "Ana's mother-in-law is nice." }],
    etymology: "From Latin socra.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["suegro"], lessons: ["a1-12"], conjugation: null,
  });
  add("cunado", {
    word: "cuñado", pos: "sustantivo", gender: "m. (f. cuñada)", plural: "cuñados", pron: "/kuˈɲa.ðo/",
    definition: "Brother-in-law. Masculine plural los cuñados = 'brothers- and sisters-in-law'.",
    register: "neutral",
    examples: [{ es: "Su cuñado es el esposo de su hermana.", en: "His brother-in-law is his sister's husband." }],
    etymology: "From Latin cognatus ('related by blood'), from co- + gnatus ('born').",
    synonyms: [], antonyms: [],
    dialect: "In Mexico and parts of Central America cuñado is also a jokey, friendly form of address among male friends.",
    family: ["cuñada"], lessons: ["a1-12"], conjugation: null,
  });
  add("cunada", {
    word: "cuñada", pos: "sustantivo", gender: "f.", plural: "cuñadas", pron: "/kuˈɲa.ða/",
    definition: "Sister-in-law.",
    register: "neutral",
    examples: [{ es: "Mi cuñada es la hermana de mi esposo.", en: "My sister-in-law is my husband's sister." }],
    etymology: "From Latin cognata.",
    synonyms: [], antonyms: [],
    dialect: "",
    family: ["cunado"], lessons: ["a1-12"], conjugation: null,
  });

  /* =========================================================================
     CHARACTER / PERSONALITY ADJECTIVES  (slugs suffixed "-adj")
     ====================================================================== */
  add("simpatico-adj", {
    word: "simpático, simpática", pos: "adjetivo", gender: "m./f. (simpático / simpática)", plural: "simpáticos / simpáticas", pron: "/simˈpa.ti.ko/",
    definition: "Nice, likeable, friendly (of a person's warmth). A 'false friend' — it does NOT mean 'sympathetic'.",
    register: "neutral",
    examples: [{ es: "Mi tía es muy simpática.", en: "My aunt is very nice." }],
    etymology: "From Greek sympátheia ('fellow feeling'), via Latin.",
    synonyms: ["agradable", "amable"], antonyms: ["antipatico-adj"],
    dialect: "Four forms in -o/-a/-os/-as. In Spain majo/maja is a colloquial equivalent.",
    family: ["antipatico-adj", "simpatía"], lessons: ["a1-12"], conjugation: null,
  });
  add("antipatico-adj", {
    word: "antipático, antipática", pos: "adjetivo", gender: "m./f. (antipático / antipática)", plural: "antipáticos / antipáticas", pron: "/an.tiˈpa.ti.ko/",
    definition: "Unpleasant, unfriendly, disagreeable (of a person). The opposite of simpático.",
    register: "neutral",
    examples: [{ es: "El vecino es un poco antipático.", en: "The neighbor is a bit unpleasant." }],
    etymology: "From Greek anti- ('against') + sympátheia.",
    synonyms: ["desagradable", "grosero"], antonyms: ["simpatico-adj"],
    dialect: "",
    family: ["simpatico-adj"], lessons: ["a1-12"], conjugation: null,
  });
  add("amable-adj", {
    word: "amable", pos: "adjetivo", gender: "invariable for gender", plural: "amables", pron: "/aˈma.βle/",
    definition: "Kind, friendly, courteous (of manner). Ends in -e: ONE form for both genders; plural amables.",
    register: "neutral / polite",
    examples: [{ es: "Sus abuelos son muy amables.", en: "Their grandparents are very kind." }],
    etymology: "From Latin amabilis ('lovable'), from amare ('to love').",
    synonyms: ["gentil", "atento", "cortés"], antonyms: ["antipatico-adj", "grosero"],
    dialect: "",
    family: ["amabilidad"], lessons: ["a1-12"], conjugation: null,
  });
  add("serio-adj", {
    word: "serio, seria", pos: "adjetivo", gender: "m./f. (serio / seria)", plural: "serios / serias", pron: "/ˈse.ɾjo/",
    definition: "Serious; reserved; also 'responsible, reliable'.",
    register: "neutral",
    examples: [{ es: "Mi padre es una persona seria.", en: "My father is a serious person." }],
    etymology: "From Latin serius ('grave, earnest').",
    synonyms: ["formal", "responsable"], antonyms: ["alegre-adj", "gracioso"],
    dialect: "Applied to a person, serio often carries the positive sense 'dependable, no-nonsense', not just 'grim'.",
    family: ["seriedad"], lessons: ["a1-12"], conjugation: null,
  });
  add("alegre-adj", {
    word: "alegre", pos: "adjetivo", gender: "invariable for gender", plural: "alegres", pron: "/aˈle.ɣɾe/",
    definition: "Cheerful, happy, lively (of temperament). Ends in -e: one form for both genders.",
    register: "neutral",
    examples: [{ es: "Mi hermana es muy alegre.", en: "My sister is very cheerful." }],
    etymology: "From Latin alacer ('lively, eager').",
    synonyms: ["contento", "animado"], antonyms: ["serio-adj", "triste"],
    dialect: "",
    family: ["alegría"], lessons: ["a1-12"], conjugation: null,
  });
  add("timido-adj", {
    word: "tímido, tímida", pos: "adjetivo", gender: "m./f. (tímido / tímida)", plural: "tímidos / tímidas", pron: "/ˈti.mi.ðo/",
    definition: "Shy, timid.",
    register: "neutral",
    examples: [{ es: "El niño es tímido con los desconocidos.", en: "The boy is shy with strangers." }],
    etymology: "From Latin timidus ('fearful'), from timere ('to fear').",
    synonyms: ["reservado", "vergonzoso"], antonyms: ["hablador-adj", "extrovertido"],
    dialect: "",
    family: ["timidez"], lessons: ["a1-12"], conjugation: null,
  });
  add("hablador-adj", {
    word: "hablador, habladora", pos: "adjetivo", gender: "m./f. (hablador / habladora)", plural: "habladores / habladoras", pron: "/a.βlaˈðoɾ/",
    definition: "Talkative, chatty. (Adjectives ending in -or add -a for the feminine: hablador → habladora.)",
    register: "neutral",
    examples: [{ es: "Mi prima es muy habladora.", en: "My cousin is very talkative." }],
    etymology: "From hablar ('to speak') + the agent suffix -dor.",
    synonyms: ["parlanchín", "conversador"], antonyms: ["timido-adj", "callado"],
    dialect: "In some regions hablador can also mean 'boaster' or even 'liar' from context; the neutral sense here is 'talkative'.",
    family: ["hablar", "habla"], lessons: ["a1-12"], conjugation: null,
  });
  add("trabajador-adj", {
    word: "trabajador, trabajadora", pos: "adjetivo / sustantivo", gender: "m./f. (trabajador / trabajadora)", plural: "trabajadores / trabajadoras", pron: "/tɾa.βa.xaˈðoɾ/",
    definition: "Hard-working, industrious (adjective). As a noun, 'worker'. Feminine: trabajadora.",
    register: "neutral",
    examples: [{ es: "Mis padres son muy trabajadores.", en: "My parents are very hard-working." }],
    etymology: "From trabajar ('to work') + -dor.",
    synonyms: ["aplicado", "diligente"], antonyms: ["perezoso", "vago"],
    dialect: "",
    family: ["trabajar", "trabajo"], lessons: ["a1-12"], conjugation: null,
  });
  add("honesto-adj", {
    word: "honesto, honesta", pos: "adjetivo", gender: "m./f. (honesto / honesta)", plural: "honestos / honestas", pron: "/oˈnes.to/",
    definition: "Honest; upright, truthful.",
    register: "neutral",
    examples: [{ es: "Es un hombre honesto y serio.", en: "He is an honest, serious man." }],
    etymology: "From Latin honestus ('honorable'), from honos ('honor'). The h is silent.",
    synonyms: ["sincero", "íntegro"], antonyms: ["deshonesto", "mentiroso"],
    dialect: "",
    family: ["honestidad", "honesto"], lessons: ["a1-12"], conjugation: null,
  });
  add("generoso-adj", {
    word: "generoso, generosa", pos: "adjetivo", gender: "m./f. (generoso / generosa)", plural: "generosos / generosas", pron: "/xe.neˈɾo.so/",
    definition: "Generous; giving, unselfish.",
    register: "neutral",
    examples: [{ es: "Mi abuela es muy generosa con todos.", en: "My grandmother is very generous with everyone." }],
    etymology: "From Latin generosus ('of noble birth', later 'magnanimous'), from genus ('birth, kind').",
    synonyms: ["desprendido", "dadivoso"], antonyms: ["tacaño", "egoísta"],
    dialect: "",
    family: ["generosidad"], lessons: ["a1-12"], conjugation: null,
  });
  add("inteligente-adj", {
    word: "inteligente", pos: "adjetivo", gender: "invariable for gender", plural: "inteligentes", pron: "/in.te.liˈxen.te/",
    definition: "Intelligent, clever, smart. Ends in -e: one form for both genders.",
    register: "neutral",
    examples: [{ es: "Su sobrina es muy inteligente.", en: "Their niece is very intelligent." }],
    etymology: "From Latin intelligens, from intelligere ('to understand').",
    synonyms: ["listo", "despierto"], antonyms: ["tonto"],
    dialect: "",
    family: ["inteligencia"], lessons: ["a1-12"], conjugation: null,
  });

  document.dispatchEvent(new Event("sp-content-ready"));
})();
