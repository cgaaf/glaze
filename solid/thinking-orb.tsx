// Generated from src/glaze/thinking-orb.rx: change that.

import { action, createMemo, createSignal, omit } from "solid-js";
import styles from "./thinking-orb.module.css";
import { createOrb } from "../src/glaze/internal/impl/orb.ts";
import { shimmerStyles } from "./internal/shimmer.tsx";
import type { JSX } from "@solidjs/web";

// What the assistant is doing. Each state moves the dots differently; `listening` also follows `level`.
export type ThinkingState = "thinking" | "working" | "searching" | "listening" | "composing";

export type ThinkingOrbProps = {
  state?: ThinkingState;
  // `mono` draws in the text color. `spectrum` blends the theme's three glow hues.
  tone?: "mono" | "spectrum";
  size?: "sm" | "default" | "lg";
  // The voice level from 0 to 1, for `listening`.
  level?: number;
  // Holds a still frame.
  paused?: boolean;
  // Names the orb for assistive technology. Leave it out when text beside the orb says the same thing.
  label?: string;
  class?: string;
  style?: any;
  id?: string;
};

// A sphere of dots that shows the assistant is busy. It is one canvas, colored and sized by CSS.
export function ThinkingOrb(props: ThinkingOrbProps) {
  const writeCanvas = action(function* (element: HTMLCanvasElement): Generator<unknown, void, any> {
    setCanvas(element);
  });
  const state = createMemo(() => (props.state === undefined ? "thinking" : props.state));
  const tone = createMemo(() => (props.tone === undefined ? "mono" : props.tone));
  const label = createMemo(() => props.label);
  const rest = omit(props, "state", "tone", "size", "level", "paused", "label");
  const [canvas, setCanvas] = createSignal<HTMLCanvasElement | undefined>(undefined);
  createOrb(
    canvas,
    createMemo(() => ({
      state: state(),
      tone: tone(),
      level: props.level === undefined ? 0 : props.level,
      paused: props.paused === undefined ? false : props.paused,
    })),
  );
  return (
    <canvas
      {...rest}
      ref={writeCanvas}
      class={[styles["glaze-thinking-orb"], rest.class]}
      data-state={state()}
      data-tone={tone()}
      data-size={props.size === undefined ? "default" : props.size}
      role={label() === undefined ? undefined : "img"}
      aria-label={label()}
      aria-hidden={label() === undefined ? "true" : undefined}
    />
  );
}

export type ThinkingStatusProps = {
  state?: ThinkingState;
  tone?: "mono" | "spectrum";
  children: JSX.Element;
  // Hides the pill while keeping the live region in the page, so the next status is announced.
  hidden?: boolean;
  class?: string;
  style?: any;
  id?: string;
};

// A pill that says what the assistant is doing: an orb and a line of text that shimmers. It is a live region, so
// a screen reader announces the text when it changes.
export function ThinkingStatus(props: ThinkingStatusProps) {
  const state = createMemo(() => (props.state === undefined ? "thinking" : props.state));
  const rest = omit(props, "state", "tone", "children");
  return (
    <span
      {...rest}
      class={["glaze-glass", styles["glaze-thinking-status"], rest.class]}
      data-state={state()}
      role="status"
    >
      <ThinkingOrb
        state={state()}
        tone={props.tone === undefined ? "mono" : props.tone}
        size="sm"
      />
      <span
        class={[shimmerStyles["glaze-shimmer"], styles["glaze-thinking-status-label"]]}
        data-shimmer=""
      >
        {props.children}
      </span>
    </span>
  );
}
