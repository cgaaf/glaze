// What the calendar demos show: a made-up town's events and room bookings, the same each time.
const KINDS = [
  { id: "music", name: "Music", tone: "info", color: "var(--info)" },
  { id: "food", name: "Food", tone: "warning", color: "var(--warning)" },
  { id: "outdoors", name: "Outdoors", tone: "success", color: "var(--success)" },
  { id: "stage", name: "Stage", tone: "destructive", color: "var(--destructive)" },
  { id: "talks", name: "Talks", tone: "default", color: "var(--muted-foreground)" },
];
const TITLES = {
  music: ["Brass at noon", "Open mic", "Late jazz", "Choir practice, all voices welcome"],
  food: [
    "Farmers' market",
    "Dumpling night",
    "Bread for beginners",
    "Long table supper by the river",
  ],
  outdoors: ["Kite morning", "Bird walk", "Sunrise swim", "Bike repair and a slow ride home"],
  stage: ["Puppet show", "Improv", "One-act plays", "Shadow theatre for the very young"],
  talks: ["Map club", "Star stories", "Book swap", "How the old bridge was built"],
};
const PLACES = ["Pier", "Old mill", "Library", "Green", "Boathouse", "Town hall"];

const hour = (at) => `${((at + 11) % 12) + 1} ${at < 12 ? "AM" : "PM"}`;

export const allKinds = () => KINDS;

/** Events for each day of a month's weeks: about `perDay`, more at weekends, in the order they start. */
export const makeEvents = (weeks, perDay) =>
  weeks.flatMap(({ days }) =>
    days
      .filter((day) => !day.outsideMonth)
      .flatMap(({ key, date }) => {
        const count = Math.round(
          perDay * (date.dayOfWeek > 5 ? 1.4 : 0.6 + ((date.day * 7) % 5) / 8),
        );
        return Array.from({ length: count }, (_, at) => {
          const seed = date.day * 13 + date.month * 5 + at * 7 + (at >> 2);
          const kind = KINDS[seed % KINDS.length];
          const starts = 8 + Math.floor((at / count) * 14);
          return {
            id: `${key}/${at}`,
            day: key,
            title: TITLES[kind.id][(seed >> 1) % 4],
            place: PLACES[(seed + at) % PLACES.length],
            time: hour(starts),
            kind: kind.id,
            kindName: kind.name,
            tone: kind.tone,
          };
        });
      }),
  );
export const dayOf = (event) => event.day;
export const dayKey = (week, weekday) =>
  week.days.find((day) => day.dayOfWeek === weekday.dayOfWeek).key;

/** Those of some kinds (or of any, with none) that have every word of a text in them. */
export const findEvents = (events, text, some) => {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  const wanted = new Set(some);
  return events.filter(
    ({ kind, title, place }) =>
      (wanted.size === 0 || wanted.has(kind)) &&
      words.every(
        (word) => title.toLowerCase().includes(word) || place.toLowerCase().includes(word),
      ),
  );
};
/** How many there are on each day. */
export const countByDay = (events) => {
  const counts = {};
  for (const { day } of events) counts[day] = (counts[day] ?? 0) + 1;
  return counts;
};
/** The first few of each day, and all of the days that are open. */
export const firstOfDays = (events, few, open) => {
  const all = new Set(open);
  const taken = {};
  return events.filter(({ day }) => (taken[day] = (taken[day] ?? 0) + 1) <= few || all.has(day));
};
export const toggled = (list, one) =>
  list.includes(one) ? list.filter((each) => each !== one) : [...list, one];
/** A month is kept as text, such as "2027-03". */
export const thisMonth = () => Temporal.Now.plainDateISO().toPlainYearMonth().toString();
export const toMonth = (month) => Temporal.PlainYearMonth.from(month);
export const addMonths = (month, months) => toMonth(month).add({ months }).toString();
export const monthName = (month) =>
  toMonth(month)
    .toPlainDate({ day: 1 })
    .toLocaleString("en-US", { month: "long", year: "numeric" });

/** For an element's `ref`: writes into its `[data-meter]` how long each press or key took to be on screen, and how many
 * events were rendered for it. */
export const meter = (root) => {
  const output = root.querySelector("[data-meter]");
  const time = (event) => {
    const from = event.timeStamp;
    // The task after the next frame has been painted.
    requestAnimationFrame(() =>
      setTimeout(() => {
        const shown = root.querySelectorAll("[data-item]").length;
        output.textContent = `${Math.round(performance.now() - from)} ms to the screen, ${shown} rendered.`;
      }),
    );
  };
  for (const type of ["click", "input"]) root.addEventListener(type, time, { capture: true });
};

/** Two weeks of 200 rooms, a few bookings each. */
export const makeRooms = () =>
  Array.from({ length: 200 }, (_, at) => ({ id: `r${at}`, name: `Room ${101 + at}` }));
export const makeDates = () =>
  Array.from({ length: 14 }, (_, at) => ({ id: `d${at}`, day: at + 1 }));
export const makeBookings = () =>
  makeRooms().flatMap((room, row) =>
    makeDates().flatMap((date, column) =>
      Array.from({ length: [1, 0, 1, 0, 0, 2, 0][(row * 3 + column) % 7] }, (_, at) => {
        const kind = KINDS[(row + column + at) % KINDS.length];
        const starts = 9 + ((row + at * 5) % 8);
        return {
          id: `${room.id}/${date.id}/${at}`,
          cell: `${room.id}/${date.id}`,
          room: room.name,
          title: TITLES[kind.id][(row + column) % 3],
          time: hour(starts),
          tone: kind.tone,
        };
      }),
    ),
  );
export const cellOf = (booking) => booking.cell;
export const cellId = (room, date) => `${room.id}/${date.id}`;
