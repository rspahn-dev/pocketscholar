export interface Lesson {
  explainer: string;
  keyTakeaways: string[];
  flashcards: {
    question: string;
    answer: string;
  }[];
  quiz: {
    question: string;
    answer: string;
  }[];
}
