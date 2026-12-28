// Generated from src/glaze/button.rx: change that.

import { createMemo, omit } from "solid-js";
import { latest } from "bisque-ui/solid/watch";
import buttonStyles from "./button.module.css";
import { Button as BaseButton } from "bisque-ui/solid/button/button";
import { spinnerStyles } from "./spinner.tsx";

// The emphasis, tone and size shared by Button and every part that renders a button: triggers, close buttons,
// toast actions. `variant` is how loud the action is; `tone` is what it does. `tone="destructive"` keeps the
// variant's emphasis and draws it in the destructive color, so an action that deletes can be quiet too.
// `variant="destructive"` is the filled form, the same as `variant="default" tone="destructive"`.
export type ButtonStyle = {
  variant?: "default" | "secondary" | "outline" | "ghost" | "destructive" | "link";
  tone?: "default" | "destructive";
  size?: "default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg";
};

export type ButtonProps = {
  // Waiting for what the button started. It shows a spinner in place of its content, at the same size, keeps its
  // name and the focus, and ignores presses. `pending={pending? value}` lasts exactly as long as the request.
  pending?: boolean;
} & Parameters<typeof BaseButton>[0] &
  ButtonStyle;

export function Button(props: ButtonProps) {
  const rest = omit(
    props,
    "variant",
    "tone",
    "size",
    "pending",
    "disabled",
    "focusableWhenDisabled",
    "children",
  );
  const isPending = createMemo(() =>
    latest(() => (props.pending === undefined ? false : props.pending)),
  );
  return (
    <BaseButton
      {...rest}
      disabled={
        latest(() => (props.disabled === undefined ? false : props.disabled)) || isPending()
      }
      focusableWhenDisabled={
        latest(() =>
          props.focusableWhenDisabled === undefined ? false : props.focusableWhenDisabled,
        ) || isPending()
      }
      aria-busy={isPending() ? "true" : rest["aria-busy"]}
      class={[buttonStyles["glaze-button"], spinnerStyles["glaze-ring"], rest.class]}
      data-variant={props.variant === undefined ? "default" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "default" : props.size}
      data-pending={isPending() ? "" : undefined}
    >
      {props.children}
    </BaseButton>
  );
}

// The look of a button, for any part that renders one. Without the data attributes it is the outline variant.
export { buttonStyles };
