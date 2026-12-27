// Generated from src/glaze: change that.

import { type SpanProps } from "bisque-ui/solid/types";
import { type Tone } from "./internal/tone.tsx";
export type BadgeProps = {
    variant?: "default" | "secondary" | "outline";
    tone?: Tone;
} & SpanProps;
export declare function Badge(props: BadgeProps): import("@solidjs/web").JSX.Element;
