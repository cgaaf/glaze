// Generated from src/glaze/stat.rx: change that.

import { omit } from "solid-js";
import styles from "./stat.module.css";
import { type DdProps, type DivProps, type DlProps, type DtProps } from "bisque-ui/solid/types";
import { panelStyles } from "./internal/panel.tsx";
import { type Tone, toneStyles } from "./internal/tone.tsx";

// The few numbers a report starts with, a StatItem each, in one panel: a `<dl>`.
export function StatRoot(props: DlProps) {
  const rest = omit(props, "children");
  return (
    <dl {...rest} class={[panelStyles["glaze-panel"], styles["glaze-stat-root"], rest.class]}>
      {props.children}
    </dl>
  );
}

// One number: its StatLabel, its StatValue and what else there is to say.
export function StatItem(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-stat-item"], rest.class]}>
      {props.children}
    </div>
  );
}

export function StatLabel(props: DtProps) {
  const rest = omit(props, "children");
  return (
    <dt {...rest} class={[styles["glaze-stat-label"], rest.class]}>
      {props.children}
    </dt>
  );
}

export function StatValue(props: DdProps) {
  const rest = omit(props, "children");
  return (
    <dd {...rest} class={[styles["glaze-stat-value"], rest.class]}>
      {props.children}
    </dd>
  );
}

export type StatNoteProps = {
  // Whether what it says is good or bad. Say it in words too, or with an arrow: `↑ 0.3 since last year`.
  tone?: Tone;
} & DdProps;

// What the number is compared with, or how many answers it is of.
export function StatNote(props: StatNoteProps) {
  const rest = omit(props, "tone", "children");
  return (
    <dd
      {...rest}
      class={[toneStyles["glaze-tone"], styles["glaze-stat-note"], rest.class]}
      data-tone={props.tone === undefined ? "default" : props.tone}
    >
      {props.children}
    </dd>
  );
}
