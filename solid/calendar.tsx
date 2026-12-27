// Generated from src/glaze/calendar.rx: change that.

import styles from "./calendar.module.css";
import {
  CalendarRoot as BaseCalendarRoot,
  RangeCalendarRoot as BaseRangeCalendarRoot,
  CalendarMonthLabel as BaseCalendarMonthLabel,
  CalendarPreviousMonth as BaseCalendarPreviousMonth,
  CalendarNextMonth as BaseCalendarNextMonth,
  CalendarMonthSelect as BaseCalendarMonthSelect,
  CalendarYearSelect as BaseCalendarYearSelect,
  CalendarGrid as BaseCalendarGrid,
  CalendarGridHeader as BaseCalendarGridHeader,
  CalendarGridHeaderCell as BaseCalendarGridHeaderCell,
  CalendarGridBody as BaseCalendarGridBody,
  CalendarWeekNumber as BaseCalendarWeekNumber,
  CalendarDayCell as BaseCalendarDayCell,
  CalendarDay as BaseCalendarDay,
} from "bisque-ui/solid/calendar/calendar";
import { dateStyles } from "./internal/date.tsx";

export function CalendarRoot(props: Parameters<typeof BaseCalendarRoot>[0]) {
  return (
    <BaseCalendarRoot {...props} class={[styles["glaze-calendar-root"], props.class]}>
      {props.children}
    </BaseCalendarRoot>
  );
}

export function RangeCalendarRoot(props: Parameters<typeof BaseRangeCalendarRoot>[0]) {
  return (
    <BaseRangeCalendarRoot
      {...props}
      class={[styles["glaze-calendar-root"], "glaze-range-calendar-root", props.class]}
    >
      {props.children}
    </BaseRangeCalendarRoot>
  );
}

export function CalendarMonthLabel(props: Parameters<typeof BaseCalendarMonthLabel>[0]) {
  return (
    <BaseCalendarMonthLabel {...props} class={[styles["glaze-calendar-month-label"], props.class]}>
      {props.children}
    </BaseCalendarMonthLabel>
  );
}

export function CalendarPreviousMonth(props: Parameters<typeof BaseCalendarPreviousMonth>[0]) {
  return (
    <BaseCalendarPreviousMonth
      {...props}
      class={[
        "glaze-glyph",
        dateStyles["glaze-date-button"],
        styles["glaze-calendar-previous-month"],
        props.class,
      ]}
    >
      {props.children}
    </BaseCalendarPreviousMonth>
  );
}

export function CalendarNextMonth(props: Parameters<typeof BaseCalendarNextMonth>[0]) {
  return (
    <BaseCalendarNextMonth
      {...props}
      class={[
        "glaze-glyph",
        dateStyles["glaze-date-button"],
        styles["glaze-calendar-next-month"],
        props.class,
      ]}
    >
      {props.children}
    </BaseCalendarNextMonth>
  );
}

export function CalendarMonthSelect(props: Parameters<typeof BaseCalendarMonthSelect>[0]) {
  return (
    <BaseCalendarMonthSelect
      {...props}
      class={[dateStyles["glaze-date-button"], styles["glaze-calendar-month-select"], props.class]}
    >
      {props.children}
    </BaseCalendarMonthSelect>
  );
}

export function CalendarYearSelect(props: Parameters<typeof BaseCalendarYearSelect>[0]) {
  return (
    <BaseCalendarYearSelect
      {...props}
      class={[dateStyles["glaze-date-button"], styles["glaze-calendar-year-select"], props.class]}
    >
      {props.children}
    </BaseCalendarYearSelect>
  );
}

export function CalendarGrid(props: Parameters<typeof BaseCalendarGrid>[0]) {
  return (
    <BaseCalendarGrid {...props} class={[styles["glaze-calendar-grid"], props.class]}>
      {props.children}
    </BaseCalendarGrid>
  );
}

export function CalendarGridHeader(props: Parameters<typeof BaseCalendarGridHeader>[0]) {
  return (
    <BaseCalendarGridHeader {...props} class={["glaze-calendar-grid-header", props.class]}>
      {props.children}
    </BaseCalendarGridHeader>
  );
}

export function CalendarGridHeaderCell(props: Parameters<typeof BaseCalendarGridHeaderCell>[0]) {
  return (
    <BaseCalendarGridHeaderCell {...props} class={["glaze-calendar-grid-header-cell", props.class]}>
      {props.children}
    </BaseCalendarGridHeaderCell>
  );
}

export function CalendarGridBody(props: Parameters<typeof BaseCalendarGridBody>[0]) {
  return (
    <BaseCalendarGridBody {...props} class={["glaze-calendar-grid-body", props.class]}>
      {props.children}
    </BaseCalendarGridBody>
  );
}

export function CalendarWeekNumber(props: Parameters<typeof BaseCalendarWeekNumber>[0]) {
  return (
    <BaseCalendarWeekNumber {...props} class={[styles["glaze-calendar-week-number"], props.class]}>
      {props.children}
    </BaseCalendarWeekNumber>
  );
}

export function CalendarDayCell(props: Parameters<typeof BaseCalendarDayCell>[0]) {
  return (
    <BaseCalendarDayCell {...props} class={["glaze-calendar-day-cell", props.class]}>
      {props.children}
    </BaseCalendarDayCell>
  );
}

export function CalendarDay(props: Parameters<typeof BaseCalendarDay>[0]) {
  return (
    <BaseCalendarDay {...props} class={["glaze-calendar-day", props.class]}>
      {props.children}
    </BaseCalendarDay>
  );
}
