// Generated from src/glaze/field.rx: change that.

import styles from "./field.module.css";
import {
  FieldRoot as BaseFieldRoot,
  FieldLabel as BaseFieldLabel,
  FieldDescription as BaseFieldDescription,
  FieldError as BaseFieldError,
  FieldValidity as BaseFieldValidity,
  FieldControl as BaseFieldControl,
} from "bisque-ui/solid/field/field";
import { inputStyles } from "./internal/input.tsx";

export function FieldRoot(props: Parameters<typeof BaseFieldRoot>[0]) {
  return (
    <BaseFieldRoot {...props} class={[styles["glaze-field-root"], props.class]}>
      {props.children}
    </BaseFieldRoot>
  );
}

export function FieldLabel(props: Parameters<typeof BaseFieldLabel>[0]) {
  return (
    <BaseFieldLabel {...props} class={[styles["glaze-field-label"], props.class]}>
      {props.children}
    </BaseFieldLabel>
  );
}

export function FieldDescription(props: Parameters<typeof BaseFieldDescription>[0]) {
  return (
    <BaseFieldDescription {...props} class={[styles["glaze-field-description"], props.class]}>
      {props.children}
    </BaseFieldDescription>
  );
}

export function FieldError(props: Parameters<typeof BaseFieldError>[0]) {
  return (
    <BaseFieldError {...props} class={[styles["glaze-field-error"], props.class]}>
      {props.children}
    </BaseFieldError>
  );
}

export function FieldValidity(props: Parameters<typeof BaseFieldValidity>[0]) {
  return <BaseFieldValidity {...props}>{props.children}</BaseFieldValidity>;
}

export function FieldControl(props: Parameters<typeof BaseFieldControl>[0]) {
  return (
    <BaseFieldControl
      {...props}
      class={[inputStyles["glaze-input"], "glaze-field-control", props.class]}
    >
      {props.children}
    </BaseFieldControl>
  );
}
