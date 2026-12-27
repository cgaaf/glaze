// Generated from src/glaze/menu.rx: change that.

import { omit } from "solid-js";
import styles from "./menu.module.css";
import {
  MenuRoot as BaseMenuRoot,
  MenuTrigger as BaseMenuTrigger,
  MenuPopup as BaseMenuPopup,
  MenuItem as BaseMenuItem,
  MenuLinkItem as BaseMenuLinkItem,
  MenuCheckboxItem as BaseMenuCheckboxItem,
  MenuRadioGroup as BaseMenuRadioGroup,
  MenuRadioItem as BaseMenuRadioItem,
  MenuGroup as BaseMenuGroup,
  MenuGroupLabel as BaseMenuGroupLabel,
  MenuSeparator as BaseMenuSeparator,
  MenuSubmenuRoot as BaseMenuSubmenuRoot,
  MenuSubmenuTrigger as BaseMenuSubmenuTrigger,
  MenuArrow as BaseMenuArrow,
} from "bisque-ui/solid/menu/menu";
import { buttonStyles, type ButtonStyle } from "./button.tsx";
import { itemStyles } from "./internal/item.tsx";
import { popupStyles } from "./internal/popup.tsx";

export function MenuRoot(props: Parameters<typeof BaseMenuRoot>[0]) {
  return <BaseMenuRoot {...props}>{props.children}</BaseMenuRoot>;
}

export function MenuTrigger(props: Parameters<typeof BaseMenuTrigger>[0] & ButtonStyle) {
  const rest = omit(props, "variant", "tone", "size", "children");
  return (
    <BaseMenuTrigger
      {...rest}
      class={[buttonStyles["glaze-button"], "glaze-menu-trigger", rest.class]}
      data-variant={props.variant === undefined ? "outline" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "default" : props.size}
    >
      {props.children}
    </BaseMenuTrigger>
  );
}

export function MenuPopup(props: Parameters<typeof BaseMenuPopup>[0]) {
  return (
    <BaseMenuPopup
      {...props}
      class={[
        "glaze-floating",
        itemStyles["glaze-list"],
        popupStyles["glaze-anchored"],
        styles["glaze-menu-popup"],
        props.class,
      ]}
    >
      {props.children}
    </BaseMenuPopup>
  );
}

// `variant="destructive"` marks an item that deletes or discards something.
export function MenuItem(
  props: Parameters<typeof BaseMenuItem>[0] & { variant?: "default" | "destructive" },
) {
  const rest = omit(props, "variant", "children");
  return (
    <BaseMenuItem
      {...rest}
      class={[itemStyles["glaze-item"], "glaze-menu-item", rest.class]}
      data-variant={props.variant}
    >
      {props.children}
    </BaseMenuItem>
  );
}

export function MenuLinkItem(props: Parameters<typeof BaseMenuLinkItem>[0]) {
  return (
    <BaseMenuLinkItem
      {...props}
      class={[itemStyles["glaze-item"], "glaze-menu-link-item", props.class]}
    >
      {props.children}
    </BaseMenuLinkItem>
  );
}

export function MenuCheckboxItem(props: Parameters<typeof BaseMenuCheckboxItem>[0]) {
  return (
    <BaseMenuCheckboxItem
      {...props}
      class={[
        itemStyles["glaze-item"],
        itemStyles["glaze-item-check"],
        "glaze-menu-checkbox-item",
        props.class,
      ]}
    >
      {props.children}
    </BaseMenuCheckboxItem>
  );
}

export function MenuRadioGroup(props: Parameters<typeof BaseMenuRadioGroup>[0]) {
  return (
    <BaseMenuRadioGroup {...props} class={["glaze-menu-radio-group", props.class]}>
      {props.children}
    </BaseMenuRadioGroup>
  );
}

export function MenuRadioItem(props: Parameters<typeof BaseMenuRadioItem>[0]) {
  return (
    <BaseMenuRadioItem
      {...props}
      class={[
        itemStyles["glaze-item"],
        itemStyles["glaze-item-check"],
        "glaze-menu-radio-item",
        props.class,
      ]}
    >
      {props.children}
    </BaseMenuRadioItem>
  );
}

export function MenuGroup(props: Parameters<typeof BaseMenuGroup>[0]) {
  return (
    <BaseMenuGroup {...props} class={["glaze-menu-group", props.class]}>
      {props.children}
    </BaseMenuGroup>
  );
}

export function MenuGroupLabel(props: Parameters<typeof BaseMenuGroupLabel>[0]) {
  return (
    <BaseMenuGroupLabel
      {...props}
      class={[itemStyles["glaze-group-label"], "glaze-menu-group-label", props.class]}
    >
      {props.children}
    </BaseMenuGroupLabel>
  );
}

export function MenuSeparator(props: Parameters<typeof BaseMenuSeparator>[0]) {
  return (
    <BaseMenuSeparator
      {...props}
      class={["glaze-separator", "glaze-menu-separator", props.class]}
    />
  );
}

export function MenuSubmenuRoot(props: Parameters<typeof BaseMenuSubmenuRoot>[0]) {
  return <BaseMenuSubmenuRoot {...props}>{props.children}</BaseMenuSubmenuRoot>;
}

export function MenuSubmenuTrigger(props: Parameters<typeof BaseMenuSubmenuTrigger>[0]) {
  return (
    <BaseMenuSubmenuTrigger
      {...props}
      class={[
        itemStyles["glaze-item"],
        "glaze-glyph",
        itemStyles["glaze-item-submenu"],
        "glaze-menu-submenu-trigger",
        props.class,
      ]}
    >
      {props.children}
    </BaseMenuSubmenuTrigger>
  );
}

export function MenuArrow(props: Parameters<typeof BaseMenuArrow>[0]) {
  return (
    <BaseMenuArrow {...props} class={[popupStyles["glaze-arrow"], "glaze-menu-arrow", props.class]}>
      {props.children}
    </BaseMenuArrow>
  );
}
