// Generated from src/glaze/radio.rx: change that.

import styles from "./radio.module.css";
import {
  RadioGroup as BaseRadioGroup,
  RadioRoot as BaseRadioRoot,
  RadioIndicator as BaseRadioIndicator,
} from "bisque-ui/solid/radio/radio";
import { createSafeProps, guardProps } from "bisque-ui/solid/functions";
import { checkStyles, radioStyles } from "./internal/check.tsx";

export function RadioGroup(props: Parameters<typeof BaseRadioGroup>[0]) {
  // The part guards the props that can fail. This passes them on as they are, without the compiler asking for a `catch`.
  const safe: Parameters<typeof BaseRadioGroup>[0] = createSafeProps();
  guardProps(
    () => safe,
    () => props,
    [],
    [],
  );
  return (
    <BaseRadioGroup {...safe} class={[styles["glaze-radio-group"], props.class]}>
      {props.children}
    </BaseRadioGroup>
  );
}

export function RadioRoot(props: Parameters<typeof BaseRadioRoot>[0]) {
  return (
    <span class={[checkStyles["glaze-check-shell"], "glaze-radio-shell"]}>
      <BaseRadioRoot
        {...props}
        class={[checkStyles["glaze-check"], radioStyles["glaze-radio-root"], props.class]}
      >
        {props.children}
      </BaseRadioRoot>
    </span>
  );
}

export function RadioIndicator(props: Parameters<typeof BaseRadioIndicator>[0]) {
  return (
    <BaseRadioIndicator
      {...props}
      class={[checkStyles["glaze-check-indicator"], "glaze-radio-indicator", props.class]}
    >
      {props.children}
    </BaseRadioIndicator>
  );
}
