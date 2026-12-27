// Generated from src/glaze: change that.

import { type Accessor } from "solid-js";
type State = "thinking" | "working" | "searching" | "listening" | "composing";
type Tone = "mono" | "spectrum";
type Options = {
    state: State;
    tone: Tone;
    level: number;
    paused: boolean;
};
/**
 * Draws a thinking orb on `canvas` for as long as the calling component lives. `options` is read on every
 * frame, so a new state, tone, level or pause shows without restarting anything.
 */
export declare function createOrb(canvas: Accessor<HTMLCanvasElement | undefined>, options: Accessor<Options>): void;
export {};
