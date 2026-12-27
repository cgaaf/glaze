// The added-up answers of the report example.
export type Rated = {
  name: string;
  total: number;
  average: number;
  parts: { key: string; label: string; value: number }[];
};
export type Found = {
  average: number;
  change: number;
  again: number;
  now: number[];
  before: number[];
  rated: Rated[];
  want: { text: string; count: number }[];
  said: string[];
};
export type Report = { asked: number; answers: number; found: Found | undefined };
export declare function monthNames(): string[];
export declare function few(): number;
export declare function reportOf(group: string): Report;
