// The answers to a made-up town's survey about its festival, added up for each group of people. On a server, a group with
// fewer than `FEW` answers would be left out before it is sent.
const FEW = 5;
const EVENTS = ["Boat parade", "Night market", "Open-air concert", "Children's tent"];
const MONTHS = ["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"];
const GROUPS = {
  everyone: {
    asked: 980,
    answers: 412,
    average: [4.3, 4.1],
    again: 0.91,
    tickets: [
      [120, 180, 260, 410, 690, 940, 610, 240],
      [90, 150, 240, 380, 560, 720, 480, 210],
    ],
    rated: [
      [2, 6, 31, 118, 214],
      [14, 33, 87, 121, 72],
      [5, 11, 42, 96, 131],
      [3, 9, 28, 44, 39],
    ],
    want: { "Live music": 236, "A later end": 148, "More places to sit": 121, "Other food": 87 },
    said: [
      "The boats at dusk were the best part. Please keep the lanterns.",
      "I would have stayed longer if there had been somewhere to sit.",
      "Good that the market took cards this year.",
    ],
  },
  locals: {
    asked: 640,
    answers: 268,
    average: [4.1, 4.1],
    again: 0.88,
    tickets: [
      [80, 110, 150, 230, 380, 510, 350, 150],
      [70, 100, 150, 240, 350, 450, 310, 140],
    ],
    rated: [
      [2, 5, 24, 82, 126],
      [12, 27, 64, 71, 36],
      [4, 8, 30, 62, 74],
      [2, 6, 20, 31, 27],
    ],
    want: { "Live music": 131, "A later end": 74, "More places to sit": 97, "Other food": 63 },
    said: ["I would have stayed longer if there had been somewhere to sit."],
  },
  clubs: { asked: 12, answers: 3 },
};

export const monthNames = () => MONTHS;
export const few = () => FEW;

export function reportOf(group) {
  const { asked, answers, ...found } = GROUPS[group];
  if (answers < FEW) return { asked, answers, found: undefined };
  const { average, again, tickets, rated, want, said } = found;
  return {
    asked,
    answers,
    found: {
      average: average[0],
      change: average[0] - average[1],
      again,
      now: tickets[0],
      before: tickets[1],
      rated: EVENTS.map((name, at) => {
        const counts = rated[at];
        const total = counts.reduce((sum, count) => sum + count, 0);
        const sum = counts.reduce((all, count, step) => all + count * (step + 1), 0);
        const parts = counts.map((value, step) => ({
          key: `${step + 1}`,
          label: `${step + 1}`,
          value,
        }));
        return { name, total, average: sum / total, parts };
      }),
      want: Object.entries(want).map(([text, count]) => ({ text, count })),
      said,
    },
  };
}
