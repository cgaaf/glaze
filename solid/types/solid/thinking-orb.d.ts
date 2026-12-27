// Generated from src/glaze: change that.

import type { JSX } from "@solidjs/web";
export type ThinkingState = "thinking" | "working" | "searching" | "listening" | "composing";
export type ThinkingOrbProps = {
    state?: ThinkingState;
    tone?: "mono" | "spectrum";
    size?: "sm" | "default" | "lg";
    level?: number;
    paused?: boolean;
    label?: string;
    class?: string;
    style?: any;
    id?: string;
};
export declare function ThinkingOrb(props: ThinkingOrbProps): JSX.Element;
export type ThinkingStatusProps = {
    state?: ThinkingState;
    tone?: "mono" | "spectrum";
    children: JSX.Element;
    hidden?: boolean;
    class?: string;
    style?: any;
    id?: string;
};
export declare function ThinkingStatus(props: ThinkingStatusProps): JSX.Element;
