export type Shift = {
  id: string;
  day: string;
  person: string;
  site: string;
  tone: string;
  time: string;
  short: string;
};
export type Person = { id: string; name: string };
export type Slot = { id: string; day: number };
export type RosterShift = {
  id: string;
  cell: string;
  person: string;
  day: number;
  site: string;
  tone: string;
  time: string;
  short: string;
};
export declare function makeShifts(weeks: object[]): Shift[];
export declare function dayOf(shift: Shift): string;
export declare function dayKey(week: object, weekday: object): string;
export declare function makePeople(): Person[];
export declare function makeDates(): Slot[];
export declare function makeRoster(): RosterShift[];
export declare function cellOf(shift: RosterShift): string;
export declare function cellId(person: Person, date: Slot): string;
