// The questions of a made-up pub quiz. In an app the right answers stay on the server until they may be seen.
const questions = [
  {
    id: "metal",
    topic: "Science",
    text: "Which metal is liquid at room temperature?",
    choices: ["Tin", "Mercury", "Zinc", "Lead"],
    answer: ["Mercury"],
    why: "It melts at −39 °C, which is why it was used in thermometers.",
  },
  {
    id: "gases",
    topic: "Science",
    text: "Which of these are noble gases? Choose all that are.",
    choices: ["Neon", "Nitrogen", "Argon", "Chlorine", "Helium"],
    answer: ["Neon", "Argon", "Helium"],
    why: "Nitrogen and chlorine form molecules with themselves; noble gases hardly react with anything.",
  },
  {
    id: "river",
    topic: "Geography",
    text: "Which river runs through Vienna, Budapest and Belgrade?",
    choices: ["The Rhine", "The Elbe", "The Danube", "The Po"],
    answer: ["The Danube"],
    why: "It passes through four capitals, Bratislava being the other one.",
  },
  {
    id: "strings",
    topic: "Music",
    text: "How many strings does a violin have?",
    choices: ["Four", "Five", "Six", "Eight"],
    answer: ["Four"],
    why: "They are tuned in fifths: G, D, A and E.",
  },
  {
    id: "wind",
    topic: "Music",
    text: "Which of these is a woodwind instrument, though it is made of brass?",
    choices: ["The trombone", "The saxophone", "The cornet", "The tuba"],
    answer: ["The saxophone"],
    why: "What counts is the reed in its mouthpiece, not what the body is made of.",
  },
];

export const quizQuestions = () => questions;
export const quizTopics = () => [...new Set(questions.map((question) => question.topic))];
