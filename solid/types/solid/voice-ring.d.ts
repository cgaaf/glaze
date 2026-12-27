// Generated from src/glaze: change that.

export type VoiceState = "idle" | "listening" | "speaking" | "processing";
export type VoiceRingProps = {
    state?: VoiceState;
    level?: number;
    tone?: "spectrum" | "mono";
    size?: "sm" | "default" | "lg";
    label?: string;
    class?: string;
    id?: string;
};
export declare function VoiceRing(props: VoiceRingProps): import("@solidjs/web").JSX.Element;
