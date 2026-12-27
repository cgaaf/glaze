// Generated from src/glaze: change that.

import type { JSX } from "@solidjs/web";
export type VoiceGlowProps = {
    state?: "idle" | "listening" | "speaking" | "processing";
    level?: number;
    children: JSX.Element;
    class?: string;
    id?: string;
};
export declare function VoiceGlow(props: VoiceGlowProps): JSX.Element;
