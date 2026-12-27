// The rows of the "A hundred thousand rows" table demo: the same readings each time, made when it is asked for them.
const KILNS = ["Front kiln", "Gas kiln", "Test kiln", "Raku kiln", "Studio kiln", "Yard kiln"];
const DAY = 24 * 60 * 60 * 1000;

export const makeReadings = (count = 100_000) =>
  Array.from({ length: count }, (_, at) => ({
    id: at + 1,
    kiln: KILNS[at % KILNS.length],
    day: new Date(Date.UTC(1980, 0, 1) + Math.floor(at / KILNS.length) * DAY)
      .toISOString()
      .slice(0, 10),
    peak: 980 + ((at * 7919) % 320),
    hours: 1.5 + ((at * 104_729) % 150) / 10,
  }));
