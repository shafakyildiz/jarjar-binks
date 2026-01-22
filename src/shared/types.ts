export type WordCard = {
  id: string; // stable key (we use the German word lowercased)
  de: string;
  en: string;
  partOfSpeech?: string;
  exampleDe?: string;
  exampleEn?: string;
};

