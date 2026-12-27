// Generated from src/glaze/context-menu.rx: change that.

import { omit } from "solid-js";
import styles from "./context-menu.module.css";
import {
  ContextMenuButton as BaseContextMenuButton,
  ContextMenuRoot as BaseContextMenuRoot,
  ContextMenuTrigger as BaseContextMenuTrigger,
  ContextMenuPopup as BaseContextMenuPopup,
  ContextMenuItem as BaseContextMenuItem,
  ContextMenuLinkItem as BaseContextMenuLinkItem,
  ContextMenuCheckboxItem as BaseContextMenuCheckboxItem,
  ContextMenuRadioGroup as BaseContextMenuRadioGroup,
  ContextMenuRadioItem as BaseContextMenuRadioItem,
  ContextMenuGroup as BaseContextMenuGroup,
  ContextMenuGroupLabel as BaseContextMenuGroupLabel,
  ContextMenuSeparator as BaseContextMenuSeparator,
  ContextMenuSubmenuRoot as BaseContextMenuSubmenuRoot,
  ContextMenuSubmenuTrigger as BaseContextMenuSubmenuTrigger,
} from "bisque-ui/solid/context-menu/context-menu";
import { buttonStyles } from "./button.tsx";
import { itemStyles } from "./internal/item.tsx";
import { popupStyles } from "./internal/popup.tsx";

export function ContextMenuRoot(props: Parameters<typeof BaseContextMenuRoot>[0]) {
  return <BaseContextMenuRoot {...props}>{props.children}</BaseContextMenuRoot>;
}

export function ContextMenuTrigger(props: Parameters<typeof BaseContextMenuTrigger>[0]) {
  return (
    <BaseContextMenuTrigger {...props} class={[styles["glaze-context-menu-trigger"], props.class]}>
      {props.children}
    </BaseContextMenuTrigger>
  );
}

export function ContextMenuButton(props: Parameters<typeof BaseContextMenuButton>[0]) {
  return (
    <BaseContextMenuButton
      {...props}
      class={[buttonStyles["glaze-button"], "glaze-context-menu-button", props.class]}
    >
      {props.children}
    </BaseContextMenuButton>
  );
}

export function ContextMenuPopup(props: Parameters<typeof BaseContextMenuPopup>[0]) {
  return (
    <BaseContextMenuPopup
      {...props}
      class={[
        "glaze-floating",
        itemStyles["glaze-list"],
        popupStyles["glaze-anchored"],
        styles["glaze-context-menu-popup"],
        props.class,
      ]}
    >
      {props.children}
    </BaseContextMenuPopup>
  );
}

// `variant="destructive"` marks an item that deletes or discards something.
export function ContextMenuItem(
  props: Parameters<typeof BaseContextMenuItem>[0] & { variant?: "default" | "destructive" },
) {
  const rest = omit(props, "variant", "children");
  return (
    <BaseContextMenuItem
      {...rest}
      class={[itemStyles["glaze-item"], "glaze-context-menu-item", rest.class]}
      data-variant={props.variant}
    >
      {props.children}
    </BaseContextMenuItem>
  );
}

export function ContextMenuLinkItem(props: Parameters<typeof BaseContextMenuLinkItem>[0]) {
  return (
    <BaseContextMenuLinkItem
      {...props}
      class={[itemStyles["glaze-item"], "glaze-context-menu-link-item", props.class]}
    >
      {props.children}
    </BaseContextMenuLinkItem>
  );
}

export function ContextMenuCheckboxItem(props: Parameters<typeof BaseContextMenuCheckboxItem>[0]) {
  return (
    <BaseContextMenuCheckboxItem
      {...props}
      class={[
        itemStyles["glaze-item"],
        itemStyles["glaze-item-check"],
        "glaze-context-menu-checkbox-item",
        props.class,
      ]}
    >
      {props.children}
    </BaseContextMenuCheckboxItem>
  );
}

export function ContextMenuRadioGroup(props: Parameters<typeof BaseContextMenuRadioGroup>[0]) {
  return (
    <BaseContextMenuRadioGroup {...props} class={["glaze-context-menu-radio-group", props.class]}>
      {props.children}
    </BaseContextMenuRadioGroup>
  );
}

export function ContextMenuRadioItem(props: Parameters<typeof BaseContextMenuRadioItem>[0]) {
  return (
    <BaseContextMenuRadioItem
      {...props}
      class={[
        itemStyles["glaze-item"],
        itemStyles["glaze-item-check"],
        "glaze-context-menu-radio-item",
        props.class,
      ]}
    >
      {props.children}
    </BaseContextMenuRadioItem>
  );
}

export function ContextMenuGroup(props: Parameters<typeof BaseContextMenuGroup>[0]) {
  return (
    <BaseContextMenuGroup {...props} class={["glaze-context-menu-group", props.class]}>
      {props.children}
    </BaseContextMenuGroup>
  );
}

export function ContextMenuGroupLabel(props: Parameters<typeof BaseContextMenuGroupLabel>[0]) {
  return (
    <BaseContextMenuGroupLabel
      {...props}
      class={[itemStyles["glaze-group-label"], "glaze-context-menu-group-label", props.class]}
    >
      {props.children}
    </BaseContextMenuGroupLabel>
  );
}

export function ContextMenuSeparator(props: Parameters<typeof BaseContextMenuSeparator>[0]) {
  return (
    <BaseContextMenuSeparator
      {...props}
      class={["glaze-separator", "glaze-context-menu-separator", props.class]}
    >
      {props.children}
    </BaseContextMenuSeparator>
  );
}

export function ContextMenuSubmenuRoot(props: Parameters<typeof BaseContextMenuSubmenuRoot>[0]) {
  return <BaseContextMenuSubmenuRoot {...props}>{props.children}</BaseContextMenuSubmenuRoot>;
}

export function ContextMenuSubmenuTrigger(
  props: Parameters<typeof BaseContextMenuSubmenuTrigger>[0],
) {
  return (
    <BaseContextMenuSubmenuTrigger
      {...props}
      class={[
        itemStyles["glaze-item"],
        "glaze-glyph",
        itemStyles["glaze-item-submenu"],
        "glaze-context-menu-submenu-trigger",
        props.class,
      ]}
    >
      {props.children}
    </BaseContextMenuSubmenuTrigger>
  );
}
