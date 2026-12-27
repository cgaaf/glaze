// Generated from src/glaze/alert.rx: change that.

import { createMemo, omit } from "solid-js";
import styles from "./alert.module.css";
import { type DivProps } from "bisque-ui/solid/types";
import { Icon, type IconName } from "./icon.tsx";
import { type Tone, toneStyles } from "./internal/tone.tsx";

export type AlertRootProps = {
  tone?: Tone;
  // The symbol before the words. Each tone has its own.
  icon?: IconName;
} & DivProps;

function iconFor(tone: Tone): IconName {
  return tone === "success"
    ? "circle-check"
    : tone === "warning"
      ? "triangle-alert"
      : tone === "destructive"
        ? "circle-alert"
        : "info";
}

// A notice in the page, where what it is about stands: a failure and its retry, a limit, a result. For something
// that must be answered before going on, use AlertDialog; for a passing confirmation, Toast.
// A warning or a failure is announced when it appears (`role="alert"`). The other tones are not: pass
// `role="status"` when one appears in answer to what the person did.
export function AlertRoot(props: AlertRootProps) {
  const tone = createMemo(() => (props.tone === undefined ? "default" : props.tone));
  const rest = omit(props, "tone", "icon", "children");
  return (
    <div
      role={tone() === "warning" || tone() === "destructive" ? "alert" : undefined}
      {...rest}
      class={[toneStyles["glaze-tone"], styles["glaze-alert-root"], rest.class]}
      data-tone={tone()}
    >
      <span class={styles["glaze-alert-icon"]}>
        <Icon name={props.icon ?? iconFor(tone())} />
      </span>
      <div class={styles["glaze-alert-body"]}>{props.children}</div>
    </div>
  );
}

// What happened, in a few words. It is not a heading: a notice is not a section of the page.
export function AlertTitle(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-alert-title"], rest.class]}>
      {props.children}
    </div>
  );
}

export function AlertDescription(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-alert-description"], rest.class]}>
      {props.children}
    </div>
  );
}

// What can be done about it, under the words, where it never covers them on a phone.
export function AlertActions(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-alert-actions"], rest.class]}>
      {props.children}
    </div>
  );
}
