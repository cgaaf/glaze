// Generated from src/glaze/number-field.rx: change that.

import styles from "./number-field.module.css";
import {
  NumberFieldRoot as BaseNumberFieldRoot,
  NumberFieldGroup as BaseNumberFieldGroup,
  NumberFieldInput as BaseNumberFieldInput,
  NumberFieldIncrement as BaseNumberFieldIncrement,
  NumberFieldDecrement as BaseNumberFieldDecrement,
  NumberFieldScrubArea as BaseNumberFieldScrubArea,
  NumberFieldScrubAreaCursor as BaseNumberFieldScrubAreaCursor,
} from "bisque-ui/solid/number-field/number-field";
import { createSafeProps, guardProps } from "bisque-ui/solid/functions";
import { iconButtonStyles } from "./internal/icon-button.tsx";
import { inputStyles } from "./internal/input.tsx";

export function NumberFieldRoot(props: Parameters<typeof BaseNumberFieldRoot>[0]) {
  // The part guards the props that can fail. This passes them on as they are, without the compiler asking for a `catch`.
  const safe: Parameters<typeof BaseNumberFieldRoot>[0] = createSafeProps();
  guardProps(
    () => safe,
    () => props,
    [],
    [],
  );
  return (
    <BaseNumberFieldRoot {...safe} class={[styles["glaze-number-field-root"], props.class]}>
      {props.children}
    </BaseNumberFieldRoot>
  );
}

export function NumberFieldGroup(props: Parameters<typeof BaseNumberFieldGroup>[0]) {
  return (
    <BaseNumberFieldGroup
      {...props}
      class={[inputStyles["glaze-input-frame"], styles["glaze-number-field-group"], props.class]}
    >
      {props.children}
    </BaseNumberFieldGroup>
  );
}

export function NumberFieldInput(props: Parameters<typeof BaseNumberFieldInput>[0]) {
  return (
    <BaseNumberFieldInput
      {...props}
      class={[inputStyles["glaze-input"], styles["glaze-number-field-input"], props.class]}
    />
  );
}

export function NumberFieldIncrement(props: Parameters<typeof BaseNumberFieldIncrement>[0]) {
  return (
    <BaseNumberFieldIncrement
      {...props}
      class={[
        "glaze-glyph",
        iconButtonStyles["glaze-icon-button"],
        styles["glaze-number-field-increment"],
        props.class,
      ]}
    >
      {props.children}
    </BaseNumberFieldIncrement>
  );
}

export function NumberFieldDecrement(props: Parameters<typeof BaseNumberFieldDecrement>[0]) {
  return (
    <BaseNumberFieldDecrement
      {...props}
      class={[
        "glaze-glyph",
        iconButtonStyles["glaze-icon-button"],
        styles["glaze-number-field-decrement"],
        props.class,
      ]}
    >
      {props.children}
    </BaseNumberFieldDecrement>
  );
}

export function NumberFieldScrubArea(props: Parameters<typeof BaseNumberFieldScrubArea>[0]) {
  return (
    <BaseNumberFieldScrubArea
      {...props}
      class={[styles["glaze-number-field-scrub-area"], props.class]}
    >
      {props.children}
    </BaseNumberFieldScrubArea>
  );
}

export function NumberFieldScrubAreaCursor(
  props: Parameters<typeof BaseNumberFieldScrubAreaCursor>[0],
) {
  return (
    <BaseNumberFieldScrubAreaCursor
      {...props}
      class={[styles["glaze-number-field-scrub-area-cursor"], props.class]}
    >
      {props.children}
    </BaseNumberFieldScrubAreaCursor>
  );
}
