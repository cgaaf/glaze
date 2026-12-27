// Generated from src/glaze/time-picker.rx: change that.

import styles from "./time-picker.module.css";
import {
  TimePickerRoot as BaseTimePickerRoot,
  type TimePickerRootProps,
  TimePickerField as BaseTimePickerField,
  TimePickerTrigger as BaseTimePickerTrigger,
  TimePickerPopup as BaseTimePickerPopup,
  TimePickerHours as BaseTimePickerHours,
  TimePickerMinutes as BaseTimePickerMinutes,
  TimePickerSeconds as BaseTimePickerSeconds,
  TimePickerDayPeriod as BaseTimePickerDayPeriod,
  TimePickerOptions as BaseTimePickerOptions,
} from "bisque-ui/solid/time-picker/time-picker";
import { dateStyles } from "./internal/date.tsx";
import { popupStyles } from "./internal/popup.tsx";

// Explicit props let ReactiveScript trace the required timePicker context across this provider.
export function TimePickerRoot(props: TimePickerRootProps) {
  return (
    <BaseTimePickerRoot
      value={props.value}
      defaultValue={props.defaultValue}
      onValueChange={props.onValueChange}
      open={props.open}
      defaultOpen={props.defaultOpen}
      onOpenChange={props.onOpenChange}
      min={props.min}
      max={props.max}
      locale={props.locale}
      granularity={props.granularity}
      hourCycle={props.hourCycle}
      minuteStep={props.minuteStep}
      secondStep={props.secondStep}
      placeholderValue={props.placeholderValue}
      disabled={props.disabled}
      readOnly={props.readOnly}
      required={props.required}
      name={props.name}
      form={props.form}
      invalid={props.invalid}
      describedBy={props.describedBy}
      onIncompleteChange={props.onIncompleteChange}
    >
      {props.children}
    </BaseTimePickerRoot>
  );
}

export function TimePickerField(props: Parameters<typeof BaseTimePickerField>[0]) {
  return (
    <BaseTimePickerField
      {...props}
      class={[dateStyles["glaze-date-frame"], "glaze-time-picker-field", props.class]}
    >
      {props.children}
    </BaseTimePickerField>
  );
}

export function TimePickerTrigger(props: Parameters<typeof BaseTimePickerTrigger>[0]) {
  return (
    <BaseTimePickerTrigger
      {...props}
      class={[
        "glaze-glyph",
        dateStyles["glaze-date-button"],
        styles["glaze-time-picker-trigger"],
        props.class,
      ]}
    >
      {props.children}
    </BaseTimePickerTrigger>
  );
}

export function TimePickerPopup(props: Parameters<typeof BaseTimePickerPopup>[0]) {
  return (
    <BaseTimePickerPopup
      {...props}
      class={[
        "glaze-floating",
        popupStyles["glaze-popup"],
        popupStyles["glaze-anchored"],
        dateStyles["glaze-date-popup"],
        "glaze-time-picker-popup",
        props.class,
      ]}
    >
      {props.children}
    </BaseTimePickerPopup>
  );
}

export function TimePickerHours(props: Parameters<typeof BaseTimePickerHours>[0]) {
  return (
    <BaseTimePickerHours
      {...props}
      class={[styles["glaze-time-picker-column"], "glaze-time-picker-hours", props.class]}
    />
  );
}

export function TimePickerMinutes(props: Parameters<typeof BaseTimePickerMinutes>[0]) {
  return (
    <BaseTimePickerMinutes
      {...props}
      class={[styles["glaze-time-picker-column"], "glaze-time-picker-minutes", props.class]}
    />
  );
}

export function TimePickerSeconds(props: Parameters<typeof BaseTimePickerSeconds>[0]) {
  return (
    <BaseTimePickerSeconds
      {...props}
      class={[styles["glaze-time-picker-column"], "glaze-time-picker-seconds", props.class]}
    />
  );
}

export function TimePickerDayPeriod(props: Parameters<typeof BaseTimePickerDayPeriod>[0]) {
  return (
    <BaseTimePickerDayPeriod
      {...props}
      class={[styles["glaze-time-picker-column"], "glaze-time-picker-day-period", props.class]}
    />
  );
}

export function TimePickerOptions(props: Parameters<typeof BaseTimePickerOptions>[0]) {
  return (
    <BaseTimePickerOptions
      {...props}
      class={[styles["glaze-time-picker-column"], styles["glaze-time-picker-options"], props.class]}
    />
  );
}
