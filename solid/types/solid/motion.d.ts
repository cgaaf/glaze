// Generated from src/glaze: change that.

import { type Accessor } from "solid-js";
import { MotionRoot as BaseMotionRoot } from "bisque-ui/solid/motion/motion";
import { type PartProps } from "bisque-ui/solid/types";
export type MotionEffect = "list" | "swap" | "forward" | "back";
export type MotionRootProps = {
    effect?: MotionEffect;
} & Parameters<typeof BaseMotionRoot>[0];
export declare function MotionRoot(props: MotionRootProps): import("@solidjs/web").JSX.Element;
export declare function motionRoot(change: Accessor<unknown>, effect: Accessor<MotionEffect>): Accessor<PartProps>;
