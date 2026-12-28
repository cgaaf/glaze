import { createSignal, onCleanup } from "solid-js";

const KILNS = [
  ["Big Bertha", "Fri 9:00", "Cone 6"],
  ["The Toaster", "Fri 13:00", "Cone 04"],
  ["Old Faithful", "Fri 18:30", "Cone 10"],
];
const CRAWLING = `Glaze crawls when it lets go of the clay as it melts. Three things help most:

1. **Wipe the pot** with a damp sponge first. Dust and hand cream keep the glaze off.
2. **Put it on thinner.** Two thin coats hold better than one thick one.
3. **Let it dry** overnight before it goes in the kiln.

If it still crawls, look at the glaze and not at you:

- One with a lot of **clay** in it shrinks as it dries. Ask for the calcined kind.
- One that has stood for months has settled. Stir it, and sieve it.

Bring the pot along on Friday and we can look at it together.`;

const REPLIES = [
  {
    asks: /free/i,
    steps: ["Looking at the kiln calendar…", "Comparing three kilns…"],
    parts: [
      {
        kind: "text",
        text: "Three kilns are free on Friday. **Old Faithful** is the only one that goes to cone 10.",
      },
      {
        kind: "table",
        columns: ["Kiln", "Free from", "Up to"],
        rows: KILNS,
        more: "The kiln calendar",
      },
    ],
  },
  {
    asks: /crawl/i,
    steps: ["Reading the glaze notes…"],
    parts: [{ kind: "text", text: CRAWLING }],
  },
  {
    asks: /^the \w+ firing$/i,
    steps: ["Looking at next week…"],
    parts: [
      {
        kind: "text",
        text: "There is room next **Tuesday at 10:00**. I asked the studio to move it there.",
      },
    ],
  },
  {
    asks: /move|firing/i,
    steps: ["Looking for your firings…"],
    parts: [
      { kind: "text", text: "You have two firings booked this week." },
      {
        kind: "choice",
        question: "Which one should move?",
        options: [
          { label: "The bisque firing", detail: "Thursday 10:00, The Toaster" },
          { label: "The glaze firing", detail: "Friday 9:00, Big Bertha" },
        ],
      },
    ],
  },
  {
    asks: /.*/,
    steps: ["Thinking…"],
    parts: [
      {
        kind: "text",
        text: "I only know a few things about this studio. Ask which kilns are free, or why a glaze crawls.",
      },
    ],
  },
];

/**
 * The messages, what sends one and what stops the reply. A reply comes in pieces, and each time the whole
 * conversation is new, as it is when a page asks its server for it again.
 */
export function createStudioAssistant() {
  let messages = [];
  let timer;
  let busy = false;
  const [conversation, setConversation] = createSignal([]);
  const publish = () => setConversation(structuredClone(messages));
  const change = (fields) => {
    messages = [...messages.slice(0, -1), { ...messages.at(-1), ...fields }];
    publish();
  };
  onCleanup(() => clearTimeout(timer));

  const send = async (text, about) => {
    if (busy) return;
    busy = true;
    await new Promise((resolve) => setTimeout(resolve, 250));
    const reply = REPLIES.find(({ asks }) => asks.test(text));
    const id = `message-${messages.length + 1}`;
    messages = [
      ...messages,
      { id, text, about, state: "working", doing: reply.steps[0], parts: [] },
    ];
    publish();
    // What it says it is doing, then the parts one by one, a text paragraph by paragraph.
    const moments = [
      ...reply.steps.slice(1).map((doing) => ({ doing })),
      ...reply.parts.flatMap((part, at) => {
        const before = reply.parts.slice(0, at);
        if (part.kind !== "text") return [{ parts: [...before, part] }];
        const paragraphs = part.text.split("\n\n");
        return paragraphs.map((_, end) => ({
          parts: [...before, { kind: "text", text: paragraphs.slice(0, end + 1).join("\n\n") }],
        }));
      }),
      { state: "done", doing: "" },
    ];
    const next = () => {
      timer = setTimeout(() => {
        change(moments.shift());
        busy = moments.length > 0;
        if (busy) next();
      }, 700);
    };
    next();
  };
  const stop = () => {
    clearTimeout(timer);
    busy = false;
    change({ state: "stopped", doing: "" });
  };
  return [conversation, send, stop];
}

const wordsOf = (line) =>
  line
    .split("**")
    .map((text, at) => ({ text, strong: at % 2 === 1 }))
    .filter(({ text }) => text !== "");

/** Paragraphs and lists, from text with "- ", "1. " and **bold** in it. Each has its place as its `id`. */
export const blocksOf = (text) =>
  text.split("\n\n").map((block, id) => {
    const kind = block.startsWith("- ") ? "bullets" : /^\d+\. /.test(block) ? "numbers" : "text";
    const lines = kind === "text" ? [block] : block.split("\n");
    return { id, kind, lines: lines.map((line) => wordsOf(line.replace(/^(- |\d+\. )/, ""))) };
  });
