// Generated from src/glaze/waterfall.rx: change that.

import { For, omit, useContext } from "solid-js";
import styles from "./waterfall.module.css";
import {
  WaterfallRoot as BaseWaterfallRoot,
  WaterfallHeader as BaseWaterfallHeader,
  WaterfallColumnHeader as BaseWaterfallColumnHeader,
  WaterfallAxis as BaseWaterfallAxis,
  WaterfallTick as BaseWaterfallTick,
  WaterfallMark as BaseWaterfallMark,
  WaterfallRow as BaseWaterfallRow,
  WaterfallRowHeader as BaseWaterfallRowHeader,
  WaterfallToggle as BaseWaterfallToggle,
  WaterfallCell as BaseWaterfallCell,
  WaterfallBar as BaseWaterfallBar,
  waterfall,
} from "bisque-ui/solid/waterfall/waterfall";
import { type DivProps } from "bisque-ui/solid/types";
import { panelStyles } from "./internal/panel.tsx";
import { treeStyles } from "./tree.tsx";

export function WaterfallRoot(props: Parameters<typeof BaseWaterfallRoot>[0]) {
  return (
    <BaseWaterfallRoot
      {...props}
      class={[panelStyles["glaze-panel"], styles["glaze-waterfall-root"], props.class]}
    >
      {props.children}
    </BaseWaterfallRoot>
  );
}

export function WaterfallHeader(props: Parameters<typeof BaseWaterfallHeader>[0]) {
  return (
    <BaseWaterfallHeader {...props} class={[styles["glaze-waterfall-header"], props.class]}>
      {props.children}
    </BaseWaterfallHeader>
  );
}

export function WaterfallColumnHeader(props: Parameters<typeof BaseWaterfallColumnHeader>[0]) {
  return (
    <BaseWaterfallColumnHeader
      {...props}
      class={[styles["glaze-waterfall-column-header"], props.class]}
    >
      {props.children}
    </BaseWaterfallColumnHeader>
  );
}

export function WaterfallAxis(props: Parameters<typeof BaseWaterfallAxis>[0]) {
  return (
    <BaseWaterfallAxis {...props} class={[styles["glaze-waterfall-axis"], props.class]}>
      {props.children}
    </BaseWaterfallAxis>
  );
}

export function WaterfallTick(props: Parameters<typeof BaseWaterfallTick>[0]) {
  return (
    <BaseWaterfallTick {...props} class={[styles["glaze-waterfall-tick"], props.class]}>
      {props.children}
    </BaseWaterfallTick>
  );
}

// A Glaze addition with no Bisque part: a line down the rows at each tick. Put it after the header, and the
// WaterfallMarks in it.
export function WaterfallLines(props: DivProps) {
  const rest = omit(props, "children");
  const w = useContext(waterfall);
  return (
    <div {...rest} class={[styles["glaze-waterfall-lines"], rest.class]} aria-hidden="true">
      <div>
        <For each={w().ticks}>
          {(tick) => <BaseWaterfallMark time={tick.time} class={styles["glaze-waterfall-line"]} />}
        </For>
        {props.children}
      </div>
    </div>
  );
}

export function WaterfallMark(props: Parameters<typeof BaseWaterfallMark>[0]) {
  return (
    <BaseWaterfallMark {...props} class={[styles["glaze-waterfall-mark"], props.class]}>
      {props.children}
    </BaseWaterfallMark>
  );
}

export function WaterfallRow(props: Parameters<typeof BaseWaterfallRow>[0]) {
  return (
    <BaseWaterfallRow {...props} class={[styles["glaze-waterfall-row"], props.class]}>
      {props.children}
    </BaseWaterfallRow>
  );
}

export function WaterfallRowHeader(props: Parameters<typeof BaseWaterfallRowHeader>[0]) {
  return (
    <BaseWaterfallRowHeader {...props} class={[styles["glaze-waterfall-row-header"], props.class]}>
      {props.children}
    </BaseWaterfallRowHeader>
  );
}

export function WaterfallToggle(props: Parameters<typeof BaseWaterfallToggle>[0]) {
  return (
    <BaseWaterfallToggle
      {...props}
      class={[
        "glaze-glyph",
        treeStyles["glaze-tree-item-toggle"],
        styles["glaze-waterfall-toggle"],
        props.class,
      ]}
    >
      {props.children}
    </BaseWaterfallToggle>
  );
}

export function WaterfallCell(props: Parameters<typeof BaseWaterfallCell>[0]) {
  return (
    <BaseWaterfallCell {...props} class={[styles["glaze-waterfall-cell"], props.class]}>
      {props.children}
    </BaseWaterfallCell>
  );
}

// Its color is `--waterfall-bar-color`, on the bar or on its row.
export function WaterfallBar(props: Parameters<typeof BaseWaterfallBar>[0]) {
  return (
    <BaseWaterfallBar {...props} class={[styles["glaze-waterfall-bar"], props.class]}>
      {props.children}
    </BaseWaterfallBar>
  );
}
