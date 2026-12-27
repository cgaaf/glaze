// Generated from src/glaze/badge.rx: change that.

import { omit } from "solid-js";
import styles from "./badge.module.css";
import { type SpanProps } from "bisque-ui/solid/types";
import { type Tone, toneStyles } from "./internal/tone.tsx";

export type BadgeProps = {
  // How loud it is: filled, softly tinted, or outlined.
  variant?: "default" | "secondary" | "outline";
  tone?: Tone;
} & SpanProps;

// A short label for a state or a category. Say the state in words: the color is never the only sign of it.
export function Badge(props: BadgeProps) {
  const rest = omit(props, "variant", "tone", "children");
  return (
    <span
      {...rest}
      class={[toneStyles["glaze-tone"], styles["glaze-badge"], rest.class]}
      data-variant={props.variant === undefined ? "secondary" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
    >
      {props.children}
    </span>
  );
}
