// Generated from src/glaze/schedule.rx: change that.

// A month of events, a week, or rooms by dates: a grid whose cells hold any number of items, of which only what is in
// view is in the page. `createSchedule` (from ../bisque/functions.js) holds what that is. Rows, cells and items are plain
// elements with the attributes of a function from ../bisque/schedule/schedule.rx, because there are hundreds of them:
//
//   <ScheduleRoot schedule={schedule} aria-label="Events">
//     <ScheduleHeader>{for day in schedule.columns { <div role="columnheader">{day.label}</div> }}</ScheduleHeader>
//     <ScheduleBody schedule={schedule}>
//       {for row in schedule.rows {
//         <div {...scheduleRow(row)}>
//           {for cell in row.cells {
//             <div {...scheduleCell(cell)}>
//               {cell.count}
//               <div {...scheduleItems(cell)}>
//                 {for item in cell.items { <button type="button" {...scheduleItem(item)}>{item.data.name}</button> }}
//               </div>
//             </div>
//           }}
//         </div>
//       }}
//     </ScheduleBody>
//   </ScheduleRoot>
//
// A row that stands for a room or a person starts with a `<div role="rowheader">`, as wide as `--schedule-name-width`, which is set
// around the schedule. What is in a cell beside its items, such as a day's number, is small and quiet. A `<small>` in an
// item is its second line, and `data-tone` gives it the color of a status: "success", "warning", "info" or "destructive".
//
// They are styled by those attributes and not by a class: a component with a `<style>` of its own drops the class that a
// spread brings, and that is where an app writes them.
import { omit } from "solid-js";
import styles from "./schedule.module.css";
import {
  ScheduleRoot as BaseScheduleRoot,
  ScheduleHeader as BaseScheduleHeader,
  ScheduleBody as BaseScheduleBody,
} from "bisque-ui/solid/schedule/schedule";
import { toneStyles } from "./internal/tone.tsx";

export function ScheduleRoot(props: Parameters<typeof BaseScheduleRoot>[0]) {
  return (
    <BaseScheduleRoot {...props} class={[styles["glaze-schedule-root"], props.class]}>
      {props.children}
    </BaseScheduleRoot>
  );
}

export function ScheduleHeader(props: Parameters<typeof BaseScheduleHeader>[0]) {
  return (
    <BaseScheduleHeader {...props} class={[styles["glaze-schedule-header"], props.class]}>
      {props.children}
    </BaseScheduleHeader>
  );
}

export type ScheduleBodyProps = Parameters<typeof BaseScheduleBody>[0] & {
  // "sm" is lower and hides the `<small>` in each item. Give the schedule another `layout` with it, and rows and items
  // move to their new places. Default: "default".
  size?: "default" | "sm";
};

export function ScheduleBody(props: ScheduleBodyProps) {
  const rest = omit(props, "size", "children");
  return (
    <BaseScheduleBody
      {...rest}
      class={[toneStyles["glaze-tone"], styles["glaze-schedule-body"], rest.class]}
      data-size={props.size === undefined ? "default" : props.size}
      data-tone="default"
    >
      {props.children}
    </BaseScheduleBody>
  );
}
