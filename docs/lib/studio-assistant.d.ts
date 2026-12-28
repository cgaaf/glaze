// An assistant for a made-up pottery studio, in place of a server.
export type Part =
  | { kind: "text"; text: string }
  | { kind: "table"; columns: string[]; rows: string[][]; more: string }
  | { kind: "choice"; question: string; options: { label: string; detail: string }[] };
export type Message = {
  id: string;
  text: string;
  about: string;
  state: "working" | "done" | "stopped";
  doing: string;
  parts: Part[];
};
export type Block = {
  id: number;
  kind: "text" | "bullets" | "numbers";
  lines: { text: string; strong: boolean }[][];
};
export declare function createStudioAssistant(): [
  Message[],
  (text: string, about: string) => Promise<void>,
  () => void,
];
export declare function blocksOf(text: string): Block[];
