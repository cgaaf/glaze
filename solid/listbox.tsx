// Generated from src/glaze/listbox.rx: change that.

import styles from "./listbox.module.css";
import {
  ListboxRoot as BaseListboxRoot,
  ListboxItem as BaseListboxItem,
  ListboxItemText as BaseListboxItemText,
  ListboxItemIndicator as BaseListboxItemIndicator,
  ListboxGroup as BaseListboxGroup,
  ListboxGroupLabel as BaseListboxGroupLabel,
} from "bisque-ui/solid/listbox/listbox";
import { itemStyles } from "./internal/item.tsx";

export function ListboxRoot(props: Parameters<typeof BaseListboxRoot>[0]) {
  return (
    <BaseListboxRoot
      {...props}
      class={[itemStyles["glaze-list"], styles["glaze-listbox-root"], props.class]}
    >
      {props.children}
    </BaseListboxRoot>
  );
}

export function ListboxItem(props: Parameters<typeof BaseListboxItem>[0]) {
  return (
    <BaseListboxItem
      {...props}
      class={[
        itemStyles["glaze-item"],
        itemStyles["glaze-item-option"],
        styles["glaze-listbox-item"],
        props.class,
      ]}
    >
      {props.children}
    </BaseListboxItem>
  );
}

export function ListboxItemText(props: Parameters<typeof BaseListboxItemText>[0]) {
  return (
    <BaseListboxItemText {...props} class={["glaze-listbox-item-text", props.class]}>
      {props.children}
    </BaseListboxItemText>
  );
}

export function ListboxItemIndicator(props: Parameters<typeof BaseListboxItemIndicator>[0]) {
  return (
    <BaseListboxItemIndicator
      {...props}
      class={[
        "glaze-glyph",
        itemStyles["glaze-item-indicator"],
        "glaze-listbox-item-indicator",
        props.class,
      ]}
    >
      {props.children}
    </BaseListboxItemIndicator>
  );
}

export function ListboxGroup(props: Parameters<typeof BaseListboxGroup>[0]) {
  return (
    <BaseListboxGroup {...props} class={["glaze-listbox-group", props.class]}>
      {props.children}
    </BaseListboxGroup>
  );
}

export function ListboxGroupLabel(props: Parameters<typeof BaseListboxGroupLabel>[0]) {
  return (
    <BaseListboxGroupLabel
      {...props}
      class={[itemStyles["glaze-group-label"], "glaze-listbox-group-label", props.class]}
    >
      {props.children}
    </BaseListboxGroupLabel>
  );
}
