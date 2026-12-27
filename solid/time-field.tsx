// Generated from src/glaze/time-field.rx: change that.

import {
  TimeFieldRoot as BaseTimeFieldRoot,
  TimeFieldInput as BaseTimeFieldInput,
  TimeFieldSegment as BaseTimeFieldSegment,
} from "bisque-ui/solid/time-field/time-field";
import { dateStyles } from "./internal/date.tsx";

export function TimeFieldRoot(props: Parameters<typeof BaseTimeFieldRoot>[0]) {
  return (
    <BaseTimeFieldRoot {...props} class={["glaze-time-field-root", props.class]}>
      {props.children}
    </BaseTimeFieldRoot>
  );
}

export function TimeFieldInput(props: Parameters<typeof BaseTimeFieldInput>[0]) {
  return (
    <BaseTimeFieldInput
      {...props}
      class={[dateStyles["glaze-date-frame"], "glaze-time-field-input", props.class]}
    >
      {props.children}
    </BaseTimeFieldInput>
  );
}

export function TimeFieldSegment(props: Parameters<typeof BaseTimeFieldSegment>[0]) {
  return (
    <BaseTimeFieldSegment
      {...props}
      class={[dateStyles["glaze-date-segment"], "glaze-time-field-segment", props.class]}
    />
  );
}
