// The questions of the quiz example.
export type QuizQuestion = {
  id: string;
  topic: string;
  text: string;
  choices: string[];
  answer: string[];
  why: string;
};
export declare function quizQuestions(): QuizQuestion[];
export declare function quizTopics(): string[];
