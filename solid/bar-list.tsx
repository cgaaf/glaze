// Generated from src/glaze/bar-list.rx: change that.

import { Show, createMemo, omit } from "solid-js";
import styles from "./bar-list.module.css";
import { type ListItemProps, type ListProps } from "bisque-ui/solid/types";

// Bars that lie flat, a BarListItem each, such as how many people gave each answer to a question.
export function BarListRoot(props: ListProps) {
  const rest = omit(props, "children");
  return (
    <ul {...rest} class={[styles["glaze-bar-list-root"], rest.class]}>
      {props.children}
    </ul>
  );
}

export type BarListItemProps = {
  // How much of the bar is filled, from 0 to 1.
  share: number;
  // The number in words. Default: the share in percent.
  value?: string;
  // More about it, in a quiet color, such as how many people that is.
  detail?: string;
  // Marks a place on the bar to compare with, from 0 to 1, such as an average. Say what it is in `detail` or beside the list.
  mark?: number;
} & Omit<ListItemProps, "value">;

function percent(share: number): string {
  return `${share * 100}%`;
}

// Its children are what the number is of.
export function BarListItem(props: BarListItemProps) {
  const share = createMemo(() => props.share);
  const detail = createMemo(() => props.detail);
  const mark = createMemo(() => props.mark);
  const rest = omit(props, "share", "value", "detail", "mark", "children");
  return (
    <li {...rest} class={[styles["glaze-bar-list-item"], rest.class]}>
      <span class={styles["glaze-bar-list-label"]}>{props.children}</span>
      <span class={styles["glaze-bar-list-value"]}>
        {props.value ?? share().toLocaleString(undefined, { style: "percent" })}
        <Show when={detail() !== undefined}>
          {" "}
          <span class={styles["glaze-bar-list-detail"]}>{detail()}</span>
        </Show>
      </span>
      <span class={styles["glaze-bar-list-track"]} aria-hidden="true">
        <span class={styles["glaze-bar-list-bar"]} style={{ width: percent(share()) }} />
        <Show when={mark() !== undefined}>
          <span
            class={styles["glaze-bar-list-mark"]}
            style={{ "inset-inline-start": percent(mark()!) }}
          />
        </Show>
      </span>
    </li>
  );
}
