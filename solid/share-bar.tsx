// Generated from src/glaze/share-bar.rx: change that.

import { For, createMemo, omit } from "solid-js";
import styles from "./share-bar.module.css";
import { type ListProps } from "bisque-ui/solid/types";

export type SharePart = {
  key: string;
  label: string;
  value: number;
  // Default: a step of one hue, by its place. Give parts that have no order the colors of a chart, `var(--chart-1)` and on.
  color?: string;
};

type Drawn = {
  part: SharePart;
  percent: number;
  share: string;
  look: Record<string, string | undefined>;
};

function sumOf(parts: SharePart[]): number {
  return parts.reduce((sum, part) => sum + part.value, 0);
}

// With their place on the scale, from 0 to 1, and in percent of the whole.
function drawn(parts: SharePart[], total: number): Drawn[] {
  return parts.map((part, index) => ({
    part: part,
    percent: total === 0 ? 0 : (part.value / total) * 100,
    share: (total === 0 ? 0 : part.value / total).toLocaleString(undefined, { style: "percent" }),
    look: {
      "--step": `${parts.length < 2 ? 0.5 : index / (parts.length - 1)}`,
      "--chart-color": part.color,
    },
  }));
}

export type ShareBarProps = {
  // The parts in their order, `{ key, label, value, color }` each. Their values are added up.
  parts: SharePart[];
} & Omit<ListProps, "children">;

// A whole in its parts, such as how answers are spread over a scale. It is a list with the numbers for a screen reader. Name
// it with `aria-label`, and show a ShareBarLegend for one bar or for several with the same parts.
export function ShareBar(props: ShareBarProps) {
  const parts = createMemo(() => props.parts);
  const rest = omit(props, "parts");
  return (
    <ul {...rest} class={[styles["glaze-share-bar"], rest.class]}>
      <For each={drawn(parts(), sumOf(parts()))}>
        {(each) => (
          <li
            class={styles["glaze-share-bar-part"]}
            style={{ ...each.look, "flex-grow": each.percent }}
            hidden={each.part.value === 0}
            title={`${each.part.label}: ${each.part.value} (${each.share})`}
          >
            <span class="glaze-sr-only">
              {each.part.label}
              {": "}
              {each.part.value} ({each.share})
            </span>
          </li>
        )}
      </For>
    </ul>
  );
}

// What the colors of a ShareBar mean.
export function ShareBarLegend(props: ShareBarProps) {
  const parts = createMemo(() => props.parts);
  const rest = omit(props, "parts");
  return (
    <ul {...rest} class={[styles["glaze-share-bar-legend"], rest.class]}>
      <For each={drawn(parts(), sumOf(parts()))}>
        {(each) => (
          <li>
            <span class={styles["glaze-share-bar-key"]} style={each.look} />
            {each.part.label}
          </li>
        )}
      </For>
    </ul>
  );
}
