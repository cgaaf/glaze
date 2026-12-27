// Generated from src/glaze/voice-glow.rx: change that.

import { omit } from "solid-js";
import styles from "./voice-glow.module.css";
import type { JSX } from "@solidjs/web";

export type VoiceGlowProps = {
  state?: "idle" | "listening" | "speaking" | "processing";
  // The voice level from 0 to 1.
  level?: number;
  children: JSX.Element;
  class?: string;
  id?: string;
};

// A surface whose bottom edge lights up with a voice: the light rises with `level`, and sweeps from side to side
// while `processing`. It draws the card itself, so what goes inside (a text field, a row of buttons) should have
// no background of its own.
export function VoiceGlow(props: VoiceGlowProps) {
  const rest = omit(props, "state", "level", "children");
  return (
    <div
      {...rest}
      class={[styles["glaze-voice-glow"], rest.class]}
      data-state={props.state === undefined ? "idle" : props.state}
      style={{ "--voice-level": `${props.level === undefined ? 0 : props.level}` }}
    >
      <span class={styles["glaze-voice-glow-light"]} aria-hidden="true" />
      {props.children}
    </div>
  );
}
