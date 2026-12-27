// Generated from src/glaze/date-picker.rx: change that.

import {
  DatePickerRoot as BaseDatePickerRoot,
  DatePickerFieldState as BaseDatePickerFieldState,
  DatePickerGroup as BaseDatePickerGroup,
  DatePickerTrigger as BaseDatePickerTrigger,
  DatePickerPopup as BaseDatePickerPopup,
  DatePickerMonthFollower as BaseDatePickerMonthFollower,
  DatePickerCalendar as BaseDatePickerCalendar,
} from "bisque-ui/solid/date-picker/date-picker";
import { dateStyles } from "./internal/date.tsx";
import { popupStyles } from "./internal/popup.tsx";

export function DatePickerRoot(props: Parameters<typeof BaseDatePickerRoot>[0]) {
  return <BaseDatePickerRoot {...props}>{props.children}</BaseDatePickerRoot>;
}

export function DatePickerFieldState(props: Parameters<typeof BaseDatePickerFieldState>[0]) {
  return <BaseDatePickerFieldState {...props} />;
}

export function DatePickerGroup(props: Parameters<typeof BaseDatePickerGroup>[0]) {
  return (
    <BaseDatePickerGroup
      {...props}
      class={[dateStyles["glaze-date-frame"], "glaze-date-picker-group", props.class]}
    >
      {props.children}
    </BaseDatePickerGroup>
  );
}

export function DatePickerTrigger(props: Parameters<typeof BaseDatePickerTrigger>[0]) {
  return (
    <BaseDatePickerTrigger
      {...props}
      class={[
        "glaze-glyph",
        dateStyles["glaze-date-button"],
        "glaze-date-picker-trigger",
        props.class,
      ]}
    >
      {props.children}
    </BaseDatePickerTrigger>
  );
}

export function DatePickerPopup(props: Parameters<typeof BaseDatePickerPopup>[0]) {
  return (
    <BaseDatePickerPopup
      {...props}
      class={[
        "glaze-floating",
        popupStyles["glaze-popup"],
        popupStyles["glaze-anchored"],
        dateStyles["glaze-date-popup"],
        "glaze-date-picker-popup",
        props.class,
      ]}
    >
      {props.children}
    </BaseDatePickerPopup>
  );
}

export function DatePickerMonthFollower(props: Parameters<typeof BaseDatePickerMonthFollower>[0]) {
  return <BaseDatePickerMonthFollower {...props} />;
}

export function DatePickerCalendar(props: Parameters<typeof BaseDatePickerCalendar>[0]) {
  return (
    <BaseDatePickerCalendar {...props} class={["glaze-date-picker-calendar", props.class]}>
      {props.children}
    </BaseDatePickerCalendar>
  );
}
