// Work of a made-up pottery studio, in place of a server.
export type Status = "pending" | "running" | "waiting" | "done" | "failed" | "canceled";
export type Step = { id: string; title: string; note: string; status: Status; ends?: Status };
export declare function createStudioWork(
  steps: Step[],
): [Step[], () => Promise<void>, (id: string, status: Status) => Promise<void>];
