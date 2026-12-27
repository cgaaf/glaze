// Generated from src/glaze/select.rx: change that.

import styles from "./select.module.css";
import {
  SelectRoot as BaseSelectRoot,
  SelectTrigger as BaseSelectTrigger,
  SelectValue as BaseSelectValue,
  SelectIcon as BaseSelectIcon,
  SelectPopup as BaseSelectPopup,
  SelectItem as BaseSelectItem,
  SelectItemText as BaseSelectItemText,
  SelectItemIndicator as BaseSelectItemIndicator,
  SelectGroup as BaseSelectGroup,
  SelectGroupLabel as BaseSelectGroupLabel,
  SelectSeparator as BaseSelectSeparator,
  SelectArrow as BaseSelectArrow,
} from "bisque-ui/solid/select/select";
import { buttonStyles } from "./button.tsx";
import { itemStyles } from "./internal/item.tsx";
import { popupStyles } from "./internal/popup.tsx";

export function SelectRoot(props: Parameters<typeof BaseSelectRoot>[0]) {
  return <BaseSelectRoot {...props}>{props.children}</BaseSelectRoot>;
}

export function SelectTrigger(props: Parameters<typeof BaseSelectTrigger>[0]) {
  return (
    <BaseSelectTrigger
      {...props}
      class={[buttonStyles["glaze-button"], styles["glaze-select-trigger"], props.class]}
    >
      {props.children}
    </BaseSelectTrigger>
  );
}

export function SelectValue(props: Parameters<typeof BaseSelectValue>[0]) {
  return (
    <BaseSelectValue {...props} class={[styles["glaze-select-value"], props.class]}>
      {props.children}
    </BaseSelectValue>
  );
}

export function SelectIcon(props: Parameters<typeof BaseSelectIcon>[0]) {
  return (
    <BaseSelectIcon {...props} class={["glaze-glyph", styles["glaze-select-icon"], props.class]}>
      {props.children}
    </BaseSelectIcon>
  );
}

export function SelectPopup(props: Parameters<typeof BaseSelectPopup>[0]) {
  return (
    <BaseSelectPopup
      {...props}
      sideOffset={props.sideOffset ?? 6}
      class={[
        "glaze-floating",
        itemStyles["glaze-list"],
        popupStyles["glaze-anchored"],
        "glaze-select-popup",
        props.class,
      ]}
    >
      {props.children}
    </BaseSelectPopup>
  );
}

export function SelectItem(props: Parameters<typeof BaseSelectItem>[0]) {
  return (
    <BaseSelectItem
      {...props}
      class={[
        itemStyles["glaze-item"],
        itemStyles["glaze-item-option"],
        "glaze-select-item",
        props.class,
      ]}
    >
      {props.children}
    </BaseSelectItem>
  );
}

export function SelectItemText(props: Parameters<typeof BaseSelectItemText>[0]) {
  return (
    <BaseSelectItemText {...props} class={["glaze-select-item-text", props.class]}>
      {props.children}
    </BaseSelectItemText>
  );
}

export function SelectItemIndicator(props: Parameters<typeof BaseSelectItemIndicator>[0]) {
  return (
    <BaseSelectItemIndicator
      {...props}
      class={[
        "glaze-glyph",
        itemStyles["glaze-item-indicator"],
        "glaze-select-item-indicator",
        props.class,
      ]}
    >
      {props.children}
    </BaseSelectItemIndicator>
  );
}

export function SelectGroup(props: Parameters<typeof BaseSelectGroup>[0]) {
  return (
    <BaseSelectGroup {...props} class={["glaze-select-group", props.class]}>
      {props.children}
    </BaseSelectGroup>
  );
}

export function SelectGroupLabel(props: Parameters<typeof BaseSelectGroupLabel>[0]) {
  return (
    <BaseSelectGroupLabel
      {...props}
      class={[itemStyles["glaze-group-label"], "glaze-select-group-label", props.class]}
    >
      {props.children}
    </BaseSelectGroupLabel>
  );
}

export function SelectSeparator(props: Parameters<typeof BaseSelectSeparator>[0]) {
  return (
    <BaseSelectSeparator
      {...props}
      class={["glaze-separator", "glaze-select-separator", props.class]}
    />
  );
}

export function SelectArrow(props: Parameters<typeof BaseSelectArrow>[0]) {
  return (
    <BaseSelectArrow
      {...props}
      class={[popupStyles["glaze-arrow"], "glaze-select-arrow", props.class]}
    >
      {props.children}
    </BaseSelectArrow>
  );
}
