// Generated from src/glaze/voice-ring.rx: change that.

import { createMemo, omit } from "solid-js";
import styles from "./voice-ring.module.css";

// Where a voice conversation is. `listening` and `speaking` follow `level`; `processing` chases its own tail.
export type VoiceState = "idle" | "listening" | "speaking" | "processing";

export type VoiceRingProps = {
  state?: VoiceState;
  // The voice level from 0 to 1: a microphone's while listening, the reply's while speaking.
  level?: number;
  // `spectrum` blends the theme's three glow hues. `mono` draws in the text color.
  tone?: "spectrum" | "mono";
  size?: "sm" | "default" | "lg";
  // Names the ring for assistive technology. Leave it out when text beside the ring says the same thing.
  label?: string;
  class?: string;
  id?: string;
};

// A ring of light for a voice interface: three loops that open and wobble as the voice gets louder. It is drawn
// in CSS from the theme's glow hues and one custom property, `--voice-level`.
export function VoiceRing(props: VoiceRingProps) {
  const label = createMemo(() => props.label);
  const rest = omit(props, "state", "level", "tone", "size", "label");
  return (
    <span
      {...rest}
      class={[styles["glaze-voice-ring"], rest.class]}
      data-state={props.state === undefined ? "idle" : props.state}
      data-tone={props.tone === undefined ? "spectrum" : props.tone}
      data-size={props.size === undefined ? "default" : props.size}
      style={{ "--voice-level": `${props.level === undefined ? 0 : props.level}` }}
      role={label() === undefined ? undefined : "img"}
      aria-label={label()}
      aria-hidden={label() === undefined ? "true" : undefined}
    >
      <span class={styles["glaze-voice-ring-halo"]} />
      <span class={styles["glaze-voice-ring-loop"]} />
      <span class={styles["glaze-voice-ring-loop"]} />
      <span class={styles["glaze-voice-ring-loop"]} />
    </span>
  );
}
