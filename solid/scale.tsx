// Generated from src/glaze/scale.rx: change that.

import { For, Show, createContext, createMemo, omit, useContext, type Accessor } from "solid-js";
import styles from "./scale.module.css";
import {
  RadioGroup as BaseRadioGroup,
  RadioRoot as BaseRadioRoot,
} from "bisque-ui/solid/radio/radio";
import { createId, createSafeProps, guardProps } from "bisque-ui/solid/functions";
import { type DivProps } from "bisque-ui/solid/types";
import { checkStyles, radioStyles } from "./internal/check.tsx";

export type ScaleStep = {
  value: string;
  // What is written on it. Default: the value.
  label?: string;
  // An answer beside the scale, such as "Not seen".
  apart?: boolean;
};

type ScaleLook = {
  // Default: 1 to 5.
  steps?: ScaleStep[];
  // What the first step means, and the last one. A screen reader hears them with those steps.
  low?: string;
  high?: string;
};

function oneToFive(): ScaleStep[] {
  return [{ value: "1" }, { value: "2" }, { value: "3" }, { value: "4" }, { value: "5" }];
}

function onScale(steps: ScaleStep[]): ScaleStep[] {
  return steps.filter((step) => !step.apart);
}

function labelOf(step: ScaleStep): string {
  return step.label ?? step.value;
}

// What the step means, if it is an end of the scale.
function endOf(
  step: ScaleStep,
  scale: ScaleStep[],
  low: string | undefined,
  high: string | undefined,
): string | undefined {
  return step.value === scale[0]?.value
    ? low
    : step.value === scale[scale.length - 1]?.value
      ? high
      : undefined;
}

// What a screen reader hears for it.
function nameOf(step: ScaleStep, end: string | undefined): string {
  return end === undefined ? labelOf(step) : `${labelOf(step)}, ${end}`;
}

export type ScaleProps = ScaleLook & Omit<Parameters<typeof BaseRadioGroup>[0], "children">;

// An answer on a scale, such as 1 to 5, as a row of boxes: a Radio Group with its props. Name it with `aria-label`,
// `aria-labelledby` or a FieldLabel.
export function Scale(props: ScaleProps) {
  // As in RadioGroup: the part guards the props that can fail.
  const safe: Parameters<typeof BaseRadioGroup>[0] = createSafeProps();
  const low = createMemo(() => props.low);
  const high = createMemo(() => props.high);
  const group = omit(props, "steps", "low", "high");
  guardProps(
    () => safe,
    () => group,
    [],
    [],
  );
  const steps = createMemo(() => props.steps ?? oneToFive());
  const scale = createMemo(() => onScale(steps()));
  return (
    <BaseRadioGroup {...safe} class={[styles["glaze-scale"], props.class]}>
      <For each={steps()}>
        {(step) => (
          <label
            class={styles["glaze-scale-step"]}
            data-apart={step.apart ? "" : undefined}
            data-last={step.value === scale()[scale().length - 1]?.value ? "" : undefined}
          >
            <BaseRadioRoot
              class={styles["glaze-scale-input"]}
              value={step.value}
              aria-label={nameOf(step, endOf(step, scale(), low(), high()))}
            />
            <span aria-hidden="true">{labelOf(step)}</span>
          </label>
        )}
      </For>
      <Show when={low() !== undefined || high() !== undefined}>
        <span
          class={styles["glaze-scale-ends"]}
          aria-hidden="true"
          style={{ "grid-column": `1 / span ${scale().length}` }}
        >
          <span>{low()}</span>
          <span>{high()}</span>
        </span>
      </Show>
    </BaseRadioGroup>
  );
}

type ScaleGridContext = {
  steps: ScaleStep[];
  scale: ScaleStep[];
  low: string | undefined;
  high: string | undefined;
};

const scaleGrid = createContext<Accessor<ScaleGridContext>>();

export type ScaleGridRootProps = ScaleLook & DivProps;

// Several things rated on one scale, a ScaleGridRow each. Name it with `aria-label` or `aria-labelledby`.
export function ScaleGridRoot(props: ScaleGridRootProps) {
  const steps = createMemo(() => props.steps ?? oneToFive());
  // Such as "1, Poor – 5, Excellent".
  const scale = createMemo(() => onScale(steps()));
  const note = createMemo(() =>
    scale()
      .filter((step) => endOf(step, scale(), props.low, props.high) !== undefined)
      .map((step) => nameOf(step, endOf(step, scale(), props.low, props.high)))
      .join(" – "),
  );
  const rest = omit(props, "children", "steps", "low", "high");
  return (
    <ScaleGridProvider
      value={createMemo(() => ({
        steps: steps(),
        scale: scale(),
        low: props.low,
        high: props.high,
      }))}
    >
      <div role="group" {...rest} class={[styles["glaze-scale-grid"], rest.class]}>
        <div class={styles["glaze-scale-grid-head"]} aria-hidden="true">
          <span class="glaze-scale-grid-note">{note()}</span>
          <For each={steps()}>
            {(step) => <span data-step={step.apart ? "apart" : ""}>{labelOf(step)}</span>}
          </For>
        </div>
        {props.children}
      </div>
    </ScaleGridProvider>
  );
}

export type ScaleGridRowProps = {
  // What is rated.
  label: string;
} & Omit<Parameters<typeof BaseRadioGroup>[0], "children">;

// One thing and its scale: a Radio Group with its props, named by `label`.
export function ScaleGridRow(props: ScaleGridRowProps) {
  const c = useContext(scaleGrid);
  const safe: Parameters<typeof BaseRadioGroup>[0] = createSafeProps();
  const group = omit(props, "label");
  guardProps(
    () => safe,
    () => group,
    [],
    [],
  );
  const id = createId("glaze-scale-row");
  return (
    <BaseRadioGroup
      aria-labelledby={id}
      {...safe}
      class={[styles["glaze-scale-grid-row"], props.class]}
    >
      <span class={styles["glaze-scale-grid-label"]} id={id}>
        {props.label}
      </span>
      <For each={c().steps}>
        {(step) => (
          <label class={styles["glaze-scale-grid-cell"]} data-step={step.apart ? "apart" : ""}>
            <span class={[checkStyles["glaze-check-shell"], "glaze-radio-shell"]}>
              <BaseRadioRoot
                class={[checkStyles["glaze-check"], radioStyles["glaze-radio-root"]]}
                value={step.value}
                aria-label={nameOf(step, endOf(step, c().scale, c().low, c().high))}
              />
            </span>
            <span class={styles["glaze-scale-grid-step"]} aria-hidden="true">
              {labelOf(step)}
            </span>
          </label>
        )}
      </For>
    </BaseRadioGroup>
  );
}

// A context is its own provider. These are names JSX takes for a component.
const ScaleGridProvider = scaleGrid;
