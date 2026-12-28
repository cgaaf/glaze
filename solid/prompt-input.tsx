// Generated from src/glaze/prompt-input.rx: change that.

import { Show, createMemo, omit, useContext } from "solid-js";
import styles from "./prompt-input.module.css";
import {
  promptInput,
  PromptInputRoot as BasePromptInputRoot,
  PromptInputField as BasePromptInputField,
  PromptInputSend as BasePromptInputSend,
} from "bisque-ui/solid/prompt-input/prompt-input";
import { type DivProps } from "bisque-ui/solid/types";
import { buttonStyles, type ButtonStyle } from "./button.tsx";
import { iconButtonStyles } from "./internal/icon-button.tsx";
import { inputStyles } from "./internal/input.tsx";
import { tagStyles } from "./internal/tag.tsx";
import { spinnerStyles } from "./spinner.tsx";
import type { JSX } from "@solidjs/web";

export function PromptInputRoot(props: Parameters<typeof BasePromptInputRoot>[0]) {
  return (
    <BasePromptInputRoot
      {...props}
      class={[inputStyles["glaze-input-frame"], styles["glaze-prompt-input-root"], props.class]}
    >
      {props.children}
    </BasePromptInputRoot>
  );
}

export function PromptInputField(props: Parameters<typeof BasePromptInputField>[0]) {
  return (
    <BasePromptInputField {...props} class={[styles["glaze-prompt-input-field"], props.class]} />
  );
}

export type PromptInputSendProps = {
  // Its name while it sends. Default: "Send".
  sendLabel?: string;
  // Its name while it stops the reply. Default: "Stop".
  stopLabel?: string;
} & Parameters<typeof BasePromptInputSend>[0] &
  ButtonStyle;

// An arrow that sends, and a square while it stops the reply.
export function PromptInputSend(props: PromptInputSendProps) {
  const rest = omit(props, "variant", "tone", "size", "sendLabel", "stopLabel", "children");
  const c = useContext(promptInput);
  return (
    <BasePromptInputSend
      aria-label={
        c().replying
          ? props.stopLabel === undefined
            ? "Stop"
            : props.stopLabel
          : props.sendLabel === undefined
            ? "Send"
            : props.sendLabel
      }
      {...rest}
      class={[
        "glaze-glyph",
        buttonStyles["glaze-button"],
        spinnerStyles["glaze-ring"],
        styles["glaze-prompt-input-send"],
        rest.class,
      ]}
      data-variant={props.variant === undefined ? "default" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "icon-sm" : props.size}
      data-pending={c().sending && !c().replying ? "" : undefined}
    >
      {props.children}
    </BasePromptInputSend>
  );
}

// A Glaze addition with no Bisque part: what the text is about, above the field. Tags go in it, or files.
export function PromptInputHeader(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-prompt-input-header"], rest.class]}>
      {props.children}
    </div>
  );
}

// A Glaze addition with no Bisque part: controls below the field, with the PromptInputSend last.
export function PromptInputFooter(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-prompt-input-footer"], rest.class]}>
      {props.children}
    </div>
  );
}

export type PromptInputTagProps = {
  // Takes it away. Without it there is no button to.
  onRemove?: () => void;
  // The name of that button. Default: "Remove".
  removeLabel?: string;
  children: JSX.Element;
  class?: string;
  id?: string;
};

// A Glaze addition with no Bisque part: one thing the text is about, such as the page a person is on.
export function PromptInputTag(props: PromptInputTagProps) {
  const onRemove = createMemo(() => props.onRemove);
  const rest = omit(props, "onRemove", "removeLabel", "children");
  return (
    <span {...rest} class={[tagStyles["glaze-tag"], styles["glaze-prompt-input-tag"], rest.class]}>
      <span class={styles["glaze-prompt-input-tag-text"]}>{props.children}</span>
      <Show when={onRemove()}>
        {(onRemove) => (
          <button
            type="button"
            class={["glaze-glyph", iconButtonStyles["glaze-icon-button"]]}
            aria-label={props.removeLabel === undefined ? "Remove" : props.removeLabel}
            onClick={() => {
              if (onRemove()) {
                onRemove()();
              }
            }}
          />
        )}
      </Show>
    </span>
  );
}
