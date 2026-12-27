// Generated from src/glaze/motion.rx: change that.

import { createMemo, type Accessor } from "solid-js";
import styles from "./motion.module.css";
import {
  MotionRoot as BaseMotionRoot,
  motionRoot as baseMotionRoot,
} from "bisque-ui/solid/motion/motion";
import { mergeProps } from "bisque-ui/solid/functions";
import { type PartProps } from "bisque-ui/solid/types";

// `list`: children open and close where they are. `swap`: one thing takes the place of another. `forward` and `back`: it
// comes from the end, or from the start, as the next or the previous step does.
export type MotionEffect = "list" | "swap" | "forward" | "back";

export type MotionRootProps = {
  // How a child enters and leaves. Default: `list`.
  effect?: MotionEffect;
} & Parameters<typeof BaseMotionRoot>[0];

// Children that enter, leave and change places in it do so smoothly, and its height goes along.
export function MotionRoot(props: MotionRootProps) {
  return (
    <BaseMotionRoot
      {...props}
      class={[styles["glaze-motion-root"], props.class]}
      data-effect={props.effect === undefined ? "list" : props.effect}
    >
      {props.children}
    </BaseMotionRoot>
  );
}

// The same for a part that holds the children itself, such as a CardRoot or a SortableRoot: spread it there.
export function motionRoot(
  change: Accessor<unknown>,
  effect: Accessor<MotionEffect>,
): Accessor<PartProps> {
  const own = baseMotionRoot(change);
  return createMemo<PartProps>(() =>
    mergeProps({ class: styles["glaze-motion-root"], "data-effect": effect() }, own()),
  );
}
