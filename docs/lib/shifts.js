// The rows and shifts of the schedule demos: invented people, and the same shifts each time.
const PEOPLE = [
  "Mira Bell",
  "Otto Lindqvist",
  "Ines Marin",
  "Aldo Reyes",
  "Bea Kim",
  "Pavel Oyelaran",
  "Hannah Ostrowska-Vance",
  "Idris Cole",
  "Rosa Delgado-Whitfield",
  "Theo Anand",
  "Leila Haddad",
  "Jonas Weir",
  "Samir Nasser",
  "Greta Holm",
];
const SITES = ["Harbor", "Old Mill", "Ridge clinic", "Airfield"];
const KINDS = [
  { tone: "info", time: "7 AM to 3 PM", short: "7–3" },
  { tone: "warning", time: "3 PM to 11 PM", short: "3–11" },
  { tone: "default", time: "11 PM to 7 AM", short: "11–7" },
];

/** Shifts for each day of a month's weeks, 14 to 24 a day. */
export const makeShifts = (weeks) =>
  weeks.flatMap(({ days }) =>
    days
      .filter((day) => !day.outsideMonth)
      .flatMap(({ key, date }) =>
        Array.from({ length: 14 + ((date.day * 7) % 11) }, (_, at) => ({
          id: `${key}/${at}`,
          day: key,
          person: PEOPLE[(date.day * 5 + at * 3) % PEOPLE.length],
          site: SITES[(date.day + at) % SITES.length],
          ...KINDS[at % KINDS.length],
        })),
      ),
  );
export const dayOf = (shift) => shift.day;
export const dayKey = (week, weekday) =>
  week.days.find((day) => day.dayOfWeek === weekday.dayOfWeek).key;

/** Two weeks of 200 people, a few shifts each. */
export const makePeople = () =>
  Array.from({ length: 200 }, (_, at) => ({
    id: `p${at}`,
    name: `${PEOPLE[at % PEOPLE.length].split(" ")[0]} ${String.fromCharCode(65 + (at % 26))}.`,
  }));
export const makeDates = () =>
  Array.from({ length: 14 }, (_, at) => ({ id: `d${at}`, day: at + 1 }));
export const makeRoster = () =>
  makePeople().flatMap((person, row) =>
    makeDates().flatMap((date, column) =>
      Array.from({ length: [1, 0, 1, 0, 0, 2, 0][(row * 3 + column) % 7] }, (_, at) => ({
        id: `${person.id}/${date.id}/${at}`,
        cell: `${person.id}/${date.id}`,
        person: person.name,
        day: date.day,
        site: SITES[(row + column) % SITES.length],
        ...KINDS[(row + column + at) % KINDS.length],
      })),
    ),
  );
export const cellOf = (shift) => shift.cell;
export const cellId = (person, date) => `${person.id}/${date.id}`;
