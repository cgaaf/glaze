// Generated from src/glaze/date-field.rx: change that.

import {
  DateFieldRoot as BaseDateFieldRoot,
  DateFieldInput as BaseDateFieldInput,
  DateFieldSegment as BaseDateFieldSegment,
} from "bisque-ui/solid/date-field/date-field";
import { dateStyles } from "./internal/date.tsx";

export function DateFieldRoot(props: Parameters<typeof BaseDateFieldRoot>[0]) {
  return (
    <BaseDateFieldRoot {...props} class={["glaze-date-field-root", props.class]}>
      {props.children}
    </BaseDateFieldRoot>
  );
}

export function DateFieldInput(props: Parameters<typeof BaseDateFieldInput>[0]) {
  return (
    <BaseDateFieldInput
      {...props}
      class={[dateStyles["glaze-date-frame"], "glaze-date-field-input", props.class]}
    >
      {props.children}
    </BaseDateFieldInput>
  );
}

export function DateFieldSegment(props: Parameters<typeof BaseDateFieldSegment>[0]) {
  return (
    <BaseDateFieldSegment
      {...props}
      class={[dateStyles["glaze-date-segment"], "glaze-date-field-segment", props.class]}
    />
  );
}
