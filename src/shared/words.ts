import type { WordCard } from "./types";

// Starter list (expand anytime). Keep ids stable so the "jar" doesn't duplicate.
export const WORDS: WordCard[] = [
  { id: "hallo", de: "Hallo", en: "Hello", partOfSpeech: "interjection" },
  { id: "danke", de: "Danke", en: "Thank you", partOfSpeech: "interjection" },
  { id: "bitte", de: "Bitte", en: "Please / You're welcome", partOfSpeech: "interjection" },
  { id: "entschuldigung", de: "Entschuldigung", en: "Excuse me / Sorry", partOfSpeech: "noun" },
  { id: "freund", de: "Freund", en: "Friend (male) / Boyfriend", partOfSpeech: "noun" },
  { id: "freundin", de: "Freundin", en: "Friend (female) / Girlfriend", partOfSpeech: "noun" },
  { id: "haus", de: "Haus", en: "House", partOfSpeech: "noun" },
  { id: "wasser", de: "Wasser", en: "Water", partOfSpeech: "noun" },
  { id: "zeit", de: "Zeit", en: "Time", partOfSpeech: "noun" },
  { id: "lernen", de: "lernen", en: "to learn", partOfSpeech: "verb" },
  {
    id: "verstehen",
    de: "verstehen",
    en: "to understand",
    partOfSpeech: "verb",
    exampleDe: "Ich verstehe dich.",
    exampleEn: "I understand you."
  },
  { id: "machen", de: "machen", en: "to do / to make", partOfSpeech: "verb" },
  { id: "gehen", de: "gehen", en: "to go / to walk", partOfSpeech: "verb" },
  { id: "kommen", de: "kommen", en: "to come", partOfSpeech: "verb" },
  { id: "essen", de: "essen", en: "to eat", partOfSpeech: "verb" },
  { id: "trinken", de: "trinken", en: "to drink", partOfSpeech: "verb" },
  { id: "schnell", de: "schnell", en: "fast / quick", partOfSpeech: "adjective" },
  { id: "langsam", de: "langsam", en: "slow", partOfSpeech: "adjective" },
  { id: "schön", de: "schön", en: "beautiful / nice", partOfSpeech: "adjective" },
  { id: "wichtig", de: "wichtig", en: "important", partOfSpeech: "adjective" }
];

