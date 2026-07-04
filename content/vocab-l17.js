/* =============================================================================
   vocab-l17.js — dictionary entries for Lesson 17 (questions, interrogatives &
   negation — a consolidation lesson). These are function words: interrogatives
   (all written with an accent) and the negative words. conjugation is null
   throughout. Extends window.SP_CONTENT.vocab.
   ========================================================================== */
(function () {
  const C = (window.SP_CONTENT = window.SP_CONTENT || {});
  const V = (C.vocab = C.vocab || {});
  function add(slug, e) { e.slug = slug; V[slug] = e; }

  /* ---------- Interrogatives (all carry a written accent) ---------- */
  add("que-interr", {
    word: "qué", pos: "pronombre / adjetivo interrogativo", gender: null, plural: null, pron: "/ke/",
    definition: "Interrogative 'what' or 'which'. Asks for a definition or identification, and combines directly with a noun (qué + noun). The written accent distinguishes it from the conjunction/relative que ('that, which').",
    register: "neutral",
    examples: [
      { es: "¿Qué es esto?", en: "What is this?" },
      { es: "¿Qué libro lees?", en: "Which book are you reading?" },
    ],
    etymology: "From Latin quid ('what'). The accent is diacritic — it marks the interrogative/exclamative use, not stress alone.",
    synonyms: ["cuál (before de or ser, for choosing)"], antonyms: [],
    dialect: "Universal. With a noun, always qué (¿Qué color prefieres?), never cuál, in careful Spanish across all regions.",
    family: ["por qué", "para qué", "qué tal"], lessons: ["a1-17"], conjugation: null,
  });
  add("quien", {
    word: "quién", pos: "pronombre interrogativo (pl. quiénes)", gender: null, plural: "quiénes", pron: "/kjen/",
    definition: "Interrogative 'who'. Refers only to people; the plural quiénes is used when more than one person is expected.",
    register: "neutral",
    examples: [
      { es: "¿Quién es ella?", en: "Who is she?" },
      { es: "¿Con quién hablas?", en: "Who are you talking to?" },
      { es: "¿Quiénes vienen a la fiesta?", en: "Who (all) are coming to the party?" },
    ],
    etymology: "From Latin quem, accusative of quis ('who'). Diacritic accent marks the interrogative.",
    synonyms: [], antonyms: [],
    dialect: "A preposition must precede quién, never follow the verb at the end: ¿De quién es esto? ('Whose is this?'), not '¿Quién es esto de?'.",
    family: ["quiénes", "de quién", "a quién"], lessons: ["a1-17"], conjugation: null,
  });
  add("cual", {
    word: "cuál", pos: "pronombre interrogativo (pl. cuáles)", gender: null, plural: "cuáles", pron: "/kwal/",
    definition: "Interrogative 'which (one)'. Asks you to choose from a set; used with de (cuál de…) and before ser to identify/select. Rarely placed before a noun in careful Latin American Spanish.",
    register: "neutral",
    examples: [
      { es: "¿Cuál prefieres?", en: "Which one do you prefer?" },
      { es: "¿Cuál de los dos es tuyo?", en: "Which of the two is yours?" },
      { es: "¿Cuál es tu nombre?", en: "What is your name?" },
    ],
    etymology: "From Latin qualis ('of what kind'). Diacritic accent marks the interrogative.",
    synonyms: ["qué (before a noun)"], antonyms: [],
    dialect: "¿Cuál es tu nombre? and ¿Cuál es tu número? are the everyday choosing questions in Latin America; standard Spanish avoids cuál + noun (say qué libro, not cuál libro).",
    family: ["cuáles", "cuál de"], lessons: ["a1-17"], conjugation: null,
  });
  add("como-interr", {
    word: "cómo", pos: "adverbio interrogativo", gender: null, plural: null, pron: "/ˈko.mo/",
    definition: "Interrogative 'how'; asks about manner or state. Also 'what?' as a request to repeat something (¿Cómo?). The accent distinguishes it from como ('like, as; I eat').",
    register: "neutral",
    examples: [
      { es: "¿Cómo estás?", en: "How are you?" },
      { es: "¿Cómo se dice esto en español?", en: "How do you say this in Spanish?" },
      { es: "¿Cómo? No te oí.", en: "What (sorry)? I didn't hear you." },
    ],
    etymology: "From Latin quomodo ('in what manner'). Diacritic accent marks the interrogative.",
    synonyms: ["de qué manera"], antonyms: [],
    dialect: "As 'what did you say?', ¿Cómo? is neutral everywhere; Mexico often uses ¿Mande?, and ¿Perdón? is a polite alternative.",
    family: ["cómo no", "cómo se llama"], lessons: ["a1-17"], conjugation: null,
  });
  add("cuando", {
    word: "cuándo", pos: "adverbio interrogativo", gender: null, plural: null, pron: "/ˈkwan.do/",
    definition: "Interrogative 'when'; asks about time. The accent distinguishes it from cuando ('when', as a linking word: cuando llegue…).",
    register: "neutral",
    examples: [
      { es: "¿Cuándo llegas?", en: "When do you arrive?" },
      { es: "¿Desde cuándo vives aquí?", en: "Since when have you lived here?" },
    ],
    etymology: "From Latin quando ('when'). Diacritic accent marks the interrogative.",
    synonyms: ["a qué hora (for clock time)"], antonyms: [],
    dialect: "",
    family: ["desde cuándo", "hasta cuándo"], lessons: ["a1-17"], conjugation: null,
  });
  add("donde-interr", {
    word: "dónde", pos: "adverbio interrogativo", gender: null, plural: null, pron: "/ˈdon.de/",
    definition: "Interrogative 'where'; asks about place. Combines with prepositions: adónde ('to where'), de dónde ('from where'). The accent distinguishes it from donde ('where', relative).",
    register: "neutral",
    examples: [
      { es: "¿Dónde vives?", en: "Where do you live?" },
      { es: "¿De dónde eres?", en: "Where are you from?" },
      { es: "¿Adónde vas?", en: "Where are you going (to)?" },
    ],
    etymology: "From Latin de + unde ('from where'). Diacritic accent marks the interrogative.",
    synonyms: [], antonyms: [],
    dialect: "adónde (or a dónde) is used with verbs of motion; both spellings are accepted by the RAE.",
    family: ["adónde", "de dónde", "por dónde"], lessons: ["a1-17"], conjugation: null,
  });
  add("cuanto-interr", {
    word: "cuánto", pos: "adjetivo / pronombre interrogativo (cuánta, cuántos, cuántas)", gender: "m. (f. cuánta)", plural: "cuántos / cuántas", pron: "/ˈkwan.to/",
    definition: "Interrogative 'how much / how many'. Agrees in gender and number with the noun it questions: cuánto, cuánta, cuántos, cuántas.",
    register: "neutral",
    examples: [
      { es: "¿Cuánto cuesta?", en: "How much does it cost?" },
      { es: "¿Cuántos hermanos tienes?", en: "How many siblings do you have?" },
      { es: "¿Cuántas personas hay?", en: "How many people are there?" },
    ],
    etymology: "From Latin quantus ('how great, how much'). Diacritic accent marks the interrogative.",
    synonyms: [], antonyms: [],
    dialect: "Unlike English 'how much/many', cuánto changes its ending to match the noun: cuántos libros, cuántas sillas.",
    family: ["cuánta", "cuántos", "cuántas"], lessons: ["a1-17"], conjugation: null,
  });
  add("por-que", {
    word: "por qué", pos: "locución interrogativa", gender: null, plural: null, pron: "/poɾ ˈke/",
    definition: "Interrogative 'why' (two words, with an accent). Its answer, porque ('because'), is one word with no accent — do not confuse the two. The noun el porqué means 'the reason'.",
    register: "neutral",
    examples: [
      { es: "¿Por qué estudias español?", en: "Why do you study Spanish?" },
      { es: "Estudio porque me gusta.", en: "I study because I like it." },
    ],
    etymology: "From por ('for') + qué ('what') — literally 'for what'. Answer porque = por + que ('for that').",
    synonyms: ["por qué motivo", "para qué (for what purpose)"], antonyms: [],
    dialect: "Four forms to keep apart: ¿por qué? (why, question), porque (because, answer), el porqué (the reason, noun), and por que (relative, rare).",
    family: ["porque", "el porqué", "para qué"], lessons: ["a1-17"], conjugation: null,
  });

  /* ---------- Negative words ---------- */
  add("nunca", {
    word: "nunca", pos: "adverbio de negación", gender: null, plural: null, pron: "/ˈnun.ka/",
    definition: "'Never'. Before the verb it stands alone (Nunca fumo); after the verb, Spanish requires a second no before the verb (No fumo nunca) — both mean 'I never smoke'.",
    register: "neutral",
    examples: [
      { es: "Nunca como carne.", en: "I never eat meat." },
      { es: "No como carne nunca.", en: "I never eat meat." },
    ],
    etymology: "From Latin numquam ('never').",
    synonyms: ["jamás"], antonyms: ["siempre"],
    dialect: "nunca jamás piles the two words for emphasis ('never ever'); it is normal, not a grammatical error.",
    family: ["jamás", "nunca jamás"], lessons: ["a1-17"], conjugation: null,
  });
  add("nada-neg", {
    word: "nada", pos: "pronombre indefinido de negación", gender: null, plural: null, pron: "/ˈna.ða/",
    definition: "'Nothing, (not) anything'. After the verb it needs a preceding no: No veo nada ('I don't see anything'). Before the verb it stands alone: Nada me sorprende.",
    register: "neutral",
    examples: [
      { es: "No tengo nada.", en: "I don't have anything." },
      { es: "—¿Qué quieres? —Nada, gracias.", en: "—What do you want? —Nothing, thanks." },
    ],
    etymology: "From Latin (res) nata ('(thing) born'), which came to mean 'nothing at all'.",
    synonyms: [], antonyms: ["todo", "algo"],
    dialect: "de nada ('you're welcome') and para nada ('not at all') are frozen expressions built on this word.",
    family: ["de nada", "para nada"], lessons: ["a1-17"], conjugation: null,
  });
  add("nadie", {
    word: "nadie", pos: "pronombre indefinido de negación", gender: null, plural: null, pron: "/ˈna.ðje/",
    definition: "'Nobody, no one; (not) anybody'. Refers to people. After the verb it needs a preceding no: No viene nadie ('Nobody is coming'). Before the verb it stands alone: Nadie viene.",
    register: "neutral",
    examples: [
      { es: "No hay nadie en casa.", en: "There is nobody at home." },
      { es: "Nadie sabe la respuesta.", en: "Nobody knows the answer." },
    ],
    etymology: "From Latin nati ('(people) born'), parallel to nada; came to mean 'no person'.",
    synonyms: [], antonyms: ["alguien", "todos"],
    dialect: "Contrast the negative nadie ('nobody') with the affirmative alguien ('somebody').",
    family: ["alguien"], lessons: ["a1-17"], conjugation: null,
  });
  add("ninguno", {
    word: "ninguno", pos: "adjetivo / pronombre indefinido de negación (ningún, ninguna)", gender: "m. (f. ninguna)", plural: null, pron: "/niŋˈɡu.no/",
    definition: "'No, none, (not) any'. Shortens to ningún before a masculine singular noun (ningún problema). Feminine: ninguna. It is normally used only in the singular.",
    register: "neutral",
    examples: [
      { es: "No tengo ningún problema.", en: "I don't have any problem." },
      { es: "—¿Cuántos quieres? —Ninguno.", en: "—How many do you want? —None." },
      { es: "No hay ninguna silla libre.", en: "There isn't any free chair." },
    ],
    etymology: "From Latin nec + unus ('not even one').",
    synonyms: [], antonyms: ["algún", "alguno", "alguna"],
    dialect: "Like ningún, the affirmative alguno shortens to algún before a masculine singular noun (algún día).",
    family: ["ningún", "ninguna", "alguno"], lessons: ["a1-17"], conjugation: null,
  });

  document.dispatchEvent(new Event("sp-content-ready"));
})();
