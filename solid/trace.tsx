// Generated from src/glaze/trace.rx: change that.

import { Show, createMemo, omit, useContext } from "solid-js";
import { latest } from "bisque-ui/solid/watch";
import styles from "./trace.module.css";
import {
  traceStep,
  TraceRoot as BaseTraceRoot,
  TraceTrigger as BaseTraceTrigger,
  TracePanel as BaseTracePanel,
  TraceList as BaseTraceList,
  TraceStep as BaseTraceStep,
  TraceStatus as BaseTraceStatus,
  type TraceStatusKind as StatusKind,
} from "bisque-ui/solid/trace/trace";
import { type DivProps } from "bisque-ui/solid/types";
import { createSafeProps, guardProps } from "bisque-ui/solid/functions";
import { type IconName } from "./icon.tsx";
import { disclosureStyles } from "./internal/disclosure.tsx";
import { panelStyles } from "./internal/panel.tsx";
import { shimmerStyles } from "./internal/shimmer.tsx";
import { Spinner } from "./spinner.tsx";
import type { JSX } from "@solidjs/web";

export type TraceStatusKind = StatusKind;

export type TraceRootProps = {
  // `card` draws the details as a panel, for a tool call or a queue. `plain` leaves them on what is behind. Default: "plain".
  variant?: "plain" | "card";
} & Parameters<typeof BaseTraceRoot>[0];

export function TraceRoot(props: TraceRootProps) {
  // The part guards the props that can fail. This passes them on as they are, without the compiler asking for a `catch`.
  const safe: TraceRootProps = createSafeProps();
  guardProps(
    () => safe,
    () => props,
    [],
    [],
  );
  const variant = createMemo(() => (safe.variant === undefined ? "plain" : safe.variant));
  const rest = omit(safe, "variant");
  return (
    <BaseTraceRoot
      {...rest}
      class={[
        variant() === "card" ? panelStyles["glaze-panel"] : undefined,
        styles["glaze-trace-root"],
        rest.class,
      ]}
      data-variant={variant()}
    >
      {props.children}
    </BaseTraceRoot>
  );
}

export type TraceTitleProps = {
  // An icon of its own, such as a tool's. Its color says how it went. The default is an icon for each status.
  icon?: IconName;
  // The status in your own words, such as `Refused`. They are shown. The default words are shown only while it waits for a
  // person, and when it failed or was canceled; a screen reader hears them always.
  statusLabel?: string;
};

// The line that opens the details, with a mark for the status.
export function TraceTrigger(props: TraceTitleProps & Parameters<typeof BaseTraceTrigger>[0]) {
  const rest = omit(props, "icon", "statusLabel");
  const status = useContext(traceStep);
  return (
    <BaseTraceTrigger
      {...rest}
      class={[
        disclosureStyles["glaze-disclosure-trigger"],
        styles["glaze-trace-trigger"],
        rest.class,
      ]}
    >
      <Mark status={status()} icon={props.icon} />
      <span class={styles["glaze-trace-title"]}>
        <Words status={status()} statusLabel={props.statusLabel}>
          {props.children}
        </Words>
      </span>
    </BaseTraceTrigger>
  );
}

export function TracePanel(props: Parameters<typeof BaseTracePanel>[0]) {
  return (
    <BaseTracePanel
      {...props}
      class={[disclosureStyles["glaze-disclosure-panel"], styles["glaze-trace-panel"], props.class]}
    >
      <div class={styles["glaze-trace-content"]}>{props.children}</div>
    </BaseTracePanel>
  );
}

export type TraceListProps = {
  // `line` joins the steps with a line, for what happens one after the other. Default: "plain".
  variant?: "plain" | "line";
  // A step that has not started shows its number, for a plan. Default: false.
  numbered?: boolean;
} & Parameters<typeof BaseTraceList>[0];

export function TraceList(props: TraceListProps) {
  const rest = omit(props, "variant", "numbered", "children");
  return (
    <BaseTraceList
      {...rest}
      class={[styles["glaze-trace-list"], rest.class]}
      data-variant={props.variant === undefined ? "plain" : props.variant}
      data-numbered={(props.numbered === undefined ? false : props.numbered) ? "" : undefined}
    >
      {props.children}
    </BaseTraceList>
  );
}

export type TraceStepProps = {
  // An icon of its own. Its color says how it went. The default is an icon for each status.
  icon?: IconName;
} & Parameters<typeof BaseTraceStep>[0];

// One step: a TraceTitle, or a TraceRoot for one with details, then a TraceNote and TraceActions if it has them. The step
// draws the mark, so its status and its icon go here and not on the details in it.
export function TraceStep(props: TraceStepProps) {
  const rest = omit(props, "icon");
  return (
    <BaseTraceStep {...rest} class={[styles["glaze-trace-step"], rest.class]}>
      <Mark status={latest(() => rest.status) ?? "done"} icon={props.icon} />
      {props.children}
    </BaseTraceStep>
  );
}

// What a step does, or did.
export function TraceTitle(props: Omit<TraceTitleProps, "icon"> & DivProps) {
  const rest = omit(props, "statusLabel", "children");
  const status = useContext(traceStep);
  return (
    <div {...rest} class={[styles["glaze-trace-title"], rest.class]}>
      <Words status={status()} statusLabel={props.statusLabel}>
        {props.children}
      </Words>
    </div>
  );
}

// More about a step, on a line below its title.
export function TraceNote(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-trace-note"], rest.class]}>
      {props.children}
    </div>
  );
}

// Small buttons at the end of a step's line.
export function TraceActions(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-trace-actions"], rest.class]}>
      {props.children}
    </div>
  );
}

function Mark(props: { status: TraceStatusKind | undefined; icon: IconName | undefined }) {
  return (
    <Show when={props.status !== undefined || props.icon !== undefined}>
      <span
        class={styles["glaze-trace-mark"]}
        data-status={props.status}
        style={props.icon === undefined ? undefined : { "--icon": `var(--icon-${props.icon})` }}
        aria-hidden="true"
      >
        <Show when={props.status === "running" && props.icon === undefined}>
          <Spinner />
        </Show>
      </span>
    </Show>
  );
}

function Words(props: {
  status: TraceStatusKind | undefined;
  statusLabel: string | undefined;
  children?: JSX.Element;
}) {
  const isShown = createMemo(
    () =>
      props.statusLabel !== undefined ||
      props.status === "waiting" ||
      props.status === "failed" ||
      props.status === "canceled",
  );
  return (
    <>
      <span
        class={shimmerStyles["glaze-shimmer"]}
        data-shimmer={props.status === "running" ? "" : undefined}
      >
        {props.children}
      </span>{" "}
      {props.status !== undefined ? (
        <BaseTraceStatus
          class={isShown() ? styles["glaze-trace-status"] : "glaze-sr-only"}
          getStatusLabel={
            props.statusLabel === undefined ? undefined : () => props.statusLabel ?? ""
          }
        />
      ) : null}
    </>
  );
}
