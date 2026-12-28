import { createSignal, onCleanup } from "solid-js";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * The steps with how far each one is, what works through those that are not done, and what changes one. A step takes
 * about a second and then has the status in its `ends`.
 */
export function createStudioWork(steps) {
  let current = steps;
  let isGone = false;
  const [work, setWork] = createSignal(steps);
  const change = (id, status) => {
    current = current.map((step) => (step.id === id ? { ...step, status } : step));
    if (!isGone) setWork(current);
  };
  onCleanup(() => (isGone = true));
  const run = async () => {
    // What failed is tried again, and works this time.
    const isAgain = current.some(({ status }) => status === "failed");
    const left = current.filter(({ status }) => status === (isAgain ? "failed" : "pending"));
    for (const { id, ends } of left) {
      if (isGone) return;
      change(id, "running");
      await wait(1100);
      change(id, isAgain ? "done" : (ends ?? "done"));
    }
  };
  const set = async (id, status) => {
    change(id, "running");
    await wait(900);
    change(id, status);
  };
  return [work, run, set];
}
