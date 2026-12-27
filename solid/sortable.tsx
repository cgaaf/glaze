// Generated from src/glaze/sortable.rx: change that.

import styles from "./sortable.module.css";
import {
  SortableGroup as BaseSortableGroup,
  SortableRoot as BaseSortableRoot,
  SortableItem as BaseSortableItem,
  SortableHandle as BaseSortableHandle,
} from "bisque-ui/solid/sortable/sortable";
import { createSafeProps, guardProps } from "bisque-ui/solid/functions";

export function SortableGroup(props: Parameters<typeof BaseSortableGroup>[0]) {
  // The part guards the props that can fail. This passes them on as they are, without the compiler asking for a `catch`.
  const safe: Parameters<typeof BaseSortableGroup>[0] = createSafeProps();
  guardProps(
    () => safe,
    () => props,
    [],
    [],
  );
  return (
    <BaseSortableGroup {...safe} class={["glaze-sortable-group", props.class]}>
      {props.children}
    </BaseSortableGroup>
  );
}

export function SortableRoot(props: Parameters<typeof BaseSortableRoot>[0]) {
  // The part guards the props that can fail. This passes them on as they are, without the compiler asking for a `catch`.
  const safe: Parameters<typeof BaseSortableRoot>[0] = createSafeProps();
  guardProps(
    () => safe,
    () => props,
    [],
    [],
  );
  return (
    <BaseSortableRoot {...safe} class={[styles["glaze-sortable-root"], props.class]}>
      {props.children}
    </BaseSortableRoot>
  );
}

export function SortableItem(props: Parameters<typeof BaseSortableItem>[0]) {
  return (
    <BaseSortableItem {...props} class={[styles["glaze-sortable-item"], props.class]}>
      {props.children}
    </BaseSortableItem>
  );
}

export function SortableHandle(props: Parameters<typeof BaseSortableHandle>[0]) {
  return (
    <BaseSortableHandle
      {...props}
      class={["glaze-glyph", styles["glaze-sortable-handle"], props.class]}
    >
      {props.children}
    </BaseSortableHandle>
  );
}
