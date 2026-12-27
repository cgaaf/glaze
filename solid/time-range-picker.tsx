// Generated from src/glaze/time-range-picker.rx: change that.

import styles from "./time-range-picker.module.css";
import {
  TimeRangePickerRoot as BaseTimeRangePickerRoot,
  TimeRangePickerStart as BaseTimeRangePickerStart,
  TimeRangePickerEnd as BaseTimeRangePickerEnd,
  TimeRangePickerSeparator as BaseTimeRangePickerSeparator,
} from "bisque-ui/solid/time-range-picker/time-range-picker";
import { dateStyles } from "./internal/date.tsx";

export function TimeRangePickerRoot(props: Parameters<typeof BaseTimeRangePickerRoot>[0]) {
  return (
    <BaseTimeRangePickerRoot
      {...props}
      class={[styles["glaze-time-range-picker-root"], props.class]}
    >
      {props.children}
    </BaseTimeRangePickerRoot>
  );
}

export function TimeRangePickerStart(props: Parameters<typeof BaseTimeRangePickerStart>[0]) {
  return <BaseTimeRangePickerStart {...props}>{props.children}</BaseTimeRangePickerStart>;
}

export function TimeRangePickerEnd(props: Parameters<typeof BaseTimeRangePickerEnd>[0]) {
  return <BaseTimeRangePickerEnd {...props}>{props.children}</BaseTimeRangePickerEnd>;
}

export function TimeRangePickerSeparator(
  props: Parameters<typeof BaseTimeRangePickerSeparator>[0],
) {
  return (
    <BaseTimeRangePickerSeparator
      {...props}
      class={[dateStyles["glaze-date-separator"], "glaze-time-range-picker-separator", props.class]}
    >
      {props.children}
    </BaseTimeRangePickerSeparator>
  );
}
