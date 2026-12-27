// Generated from src/glaze/password-input.rx: change that.

import styles from "./password-input.module.css";
import {
  PasswordInputRoot as BasePasswordInputRoot,
  PasswordInputControl as BasePasswordInputControl,
  PasswordInputToggle as BasePasswordInputToggle,
} from "bisque-ui/solid/password-input/password-input";
import { inputStyles } from "./internal/input.tsx";
import { iconButtonStyles } from "./internal/icon-button.tsx";

export function PasswordInputRoot(props: Parameters<typeof BasePasswordInputRoot>[0]) {
  return (
    <BasePasswordInputRoot {...props} class={[styles["glaze-password-input-root"], props.class]}>
      {props.children}
    </BasePasswordInputRoot>
  );
}

export function PasswordInputControl(props: Parameters<typeof BasePasswordInputControl>[0]) {
  return (
    <BasePasswordInputControl
      {...props}
      class={[inputStyles["glaze-input"], styles["glaze-password-input-control"], props.class]}
    />
  );
}

// An eye, named "Show password" in both states: whether it is on is in `aria-pressed`. Pass `aria-label` for another
// language, and children for another symbol.
export function PasswordInputToggle(props: Parameters<typeof BasePasswordInputToggle>[0]) {
  return (
    <BasePasswordInputToggle
      aria-label="Show password"
      {...props}
      class={[
        "glaze-glyph",
        iconButtonStyles["glaze-icon-button"],
        styles["glaze-password-input-toggle"],
        props.class,
      ]}
    >
      {props.children}
    </BasePasswordInputToggle>
  );
}
