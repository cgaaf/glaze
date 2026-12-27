// Generated from src/glaze/skeleton.rx: change that.

import { Show, createMemo, omit } from "solid-js";
import styles from "./skeleton.module.css";
import { type SpanProps } from "bisque-ui/solid/types";

export type SkeletonProps = {
  // `block` fills the size you give it, `text` is as tall as a line of the text around it, `circle` stands for a portrait.
  shape?: "block" | "text" | "circle";
  // Says what is loading to assistive technology. Give it to one skeleton of a group and leave the others silent.
  label?: string;
} & SpanProps;

// Holds the place of content that is loading, so nothing moves when it arrives. Size it with `class` or `style`.
export function Skeleton(props: SkeletonProps) {
  const label = createMemo(() => props.label);
  const rest = omit(props, "shape", "label");
  return (
    <span
      {...rest}
      class={[styles["glaze-skeleton"], rest.class]}
      data-shape={props.shape === undefined ? "block" : props.shape}
      role={label() === undefined ? undefined : "status"}
      aria-hidden={label() === undefined ? "true" : undefined}
    >
      <Show when={label() !== undefined}>
        <span class="glaze-sr-only">{label()}</span>
      </Show>
    </span>
  );
}
