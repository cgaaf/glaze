// Generated from src/glaze/date-range-picker.rx: change that.

import styles from "./date-range-picker.module.css";
import {
  DateRangePickerRoot as BaseDateRangePickerRoot,
  DateRangePickerGroup as BaseDateRangePickerGroup,
  DateRangePickerStart as BaseDateRangePickerStart,
  DateRangePickerEnd as BaseDateRangePickerEnd,
  DateRangePickerSeparator as BaseDateRangePickerSeparator,
  DateRangePickerTrigger as BaseDateRangePickerTrigger,
  DateRangePickerPopup as BaseDateRangePickerPopup,
  DateRangePickerCalendar as BaseDateRangePickerCalendar,
} from "bisque-ui/solid/date-range-picker/date-range-picker";
import { dateStyles } from "./internal/date.tsx";
import { popupStyles } from "./internal/popup.tsx";

export function DateRangePickerRoot(props: Parameters<typeof BaseDateRangePickerRoot>[0]) {
  return <BaseDateRangePickerRoot {...props}>{props.children}</BaseDateRangePickerRoot>;
}

export function DateRangePickerGroup(props: Parameters<typeof BaseDateRangePickerGroup>[0]) {
  return (
    <BaseDateRangePickerGroup
      {...props}
      class={[dateStyles["glaze-date-frame"], styles["glaze-date-range-picker-group"], props.class]}
    >
      {props.children}
    </BaseDateRangePickerGroup>
  );
}

export function DateRangePickerStart(props: Parameters<typeof BaseDateRangePickerStart>[0]) {
  return (
    <BaseDateRangePickerStart {...props} class={["glaze-date-range-picker-start", props.class]}>
      {props.children}
    </BaseDateRangePickerStart>
  );
}

export function DateRangePickerEnd(props: Parameters<typeof BaseDateRangePickerEnd>[0]) {
  return (
    <BaseDateRangePickerEnd {...props} class={["glaze-date-range-picker-end", props.class]}>
      {props.children}
    </BaseDateRangePickerEnd>
  );
}

export function DateRangePickerSeparator(
  props: Parameters<typeof BaseDateRangePickerSeparator>[0],
) {
  return (
    <BaseDateRangePickerSeparator
      {...props}
      class={[dateStyles["glaze-date-separator"], "glaze-date-range-picker-separator", props.class]}
    >
      {props.children}
    </BaseDateRangePickerSeparator>
  );
}

export function DateRangePickerTrigger(props: Parameters<typeof BaseDateRangePickerTrigger>[0]) {
  return (
    <BaseDateRangePickerTrigger
      {...props}
      class={[
        "glaze-glyph",
        dateStyles["glaze-date-button"],
        "glaze-date-range-picker-trigger",
        props.class,
      ]}
    >
      {props.children}
    </BaseDateRangePickerTrigger>
  );
}

export function DateRangePickerPopup(props: Parameters<typeof BaseDateRangePickerPopup>[0]) {
  return (
    <BaseDateRangePickerPopup
      {...props}
      class={[
        "glaze-floating",
        popupStyles["glaze-popup"],
        popupStyles["glaze-anchored"],
        dateStyles["glaze-date-popup"],
        "glaze-date-range-picker-popup",
        props.class,
      ]}
    >
      {props.children}
    </BaseDateRangePickerPopup>
  );
}

export function DateRangePickerCalendar(props: Parameters<typeof BaseDateRangePickerCalendar>[0]) {
  return (
    <BaseDateRangePickerCalendar
      {...props}
      class={["glaze-date-range-picker-calendar", props.class]}
    >
      {props.children}
    </BaseDateRangePickerCalendar>
  );
}
