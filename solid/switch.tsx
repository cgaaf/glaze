// Generated from src/glaze/switch.rx: change that.

import styles from "./switch.module.css";
import {
  SwitchRoot as BaseSwitchRoot,
  SwitchThumb as BaseSwitchThumb,
} from "bisque-ui/solid/switch/switch";
import { createSafeProps, guardProps } from "bisque-ui/solid/functions";
import { checkStyles } from "./internal/check.tsx";

export function SwitchRoot(props: Parameters<typeof BaseSwitchRoot>[0]) {
  // The part guards the props that can fail. This passes them on as they are, without the compiler asking for a `catch`.
  const safe: Parameters<typeof BaseSwitchRoot>[0] = createSafeProps();
  guardProps(
    () => safe,
    () => props,
    [],
    [],
  );
  return (
    <span class={[checkStyles["glaze-check-shell"], "glaze-switch-shell"]}>
      <BaseSwitchRoot
        {...safe}
        class={[checkStyles["glaze-check"], styles["glaze-switch-root"], props.class]}
      >
        {props.children}
      </BaseSwitchRoot>
    </span>
  );
}

export function SwitchThumb(props: Parameters<typeof BaseSwitchThumb>[0]) {
  return (
    <BaseSwitchThumb {...props} class={[styles["glaze-switch-thumb"], props.class]}>
      {props.children}
    </BaseSwitchThumb>
  );
}
