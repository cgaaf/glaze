// Generated from src/glaze/drawer.rx: change that.

import { omit } from "solid-js";
import styles from "./drawer.module.css";
import {
  DrawerRoot as BaseDrawerRoot,
  DrawerTrigger as BaseDrawerTrigger,
  DrawerPopup as BaseDrawerPopup,
  DrawerContent as BaseDrawerContent,
  DrawerTitle as BaseDrawerTitle,
  DrawerDescription as BaseDrawerDescription,
  DrawerClose as BaseDrawerClose,
} from "bisque-ui/solid/drawer/drawer";
import { type DivProps } from "bisque-ui/solid/types";
import { buttonStyles, type ButtonStyle } from "./button.tsx";
import { modalStyles } from "./internal/modal.tsx";
import { popupStyles } from "./internal/popup.tsx";

export function DrawerRoot(props: Parameters<typeof BaseDrawerRoot>[0]) {
  return <BaseDrawerRoot {...props}>{props.children}</BaseDrawerRoot>;
}

export function DrawerTrigger(props: Parameters<typeof BaseDrawerTrigger>[0] & ButtonStyle) {
  const rest = omit(props, "variant", "tone", "size", "children");
  return (
    <BaseDrawerTrigger
      {...rest}
      class={[buttonStyles["glaze-button"], "glaze-drawer-trigger", rest.class]}
      data-variant={props.variant === undefined ? "outline" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "default" : props.size}
    >
      {props.children}
    </BaseDrawerTrigger>
  );
}

export function DrawerPopup(props: Parameters<typeof BaseDrawerPopup>[0]) {
  return (
    <BaseDrawerPopup
      {...props}
      class={[
        "glaze-floating",
        popupStyles["glaze-popup"],
        modalStyles["glaze-modal-backdrop"],
        styles["glaze-drawer-popup"],
        props.class,
      ]}
    >
      {props.children}
    </BaseDrawerPopup>
  );
}

export function DrawerContent(props: Parameters<typeof BaseDrawerContent>[0]) {
  return (
    <BaseDrawerContent {...props} class={["glaze-drawer-content", props.class]}>
      {props.children}
    </BaseDrawerContent>
  );
}

export function DrawerTitle(props: Parameters<typeof BaseDrawerTitle>[0]) {
  return (
    <BaseDrawerTitle
      {...props}
      class={[popupStyles["glaze-title"], "glaze-drawer-title", props.class]}
    >
      {props.children}
    </BaseDrawerTitle>
  );
}

export function DrawerDescription(props: Parameters<typeof BaseDrawerDescription>[0]) {
  return (
    <BaseDrawerDescription
      {...props}
      class={[popupStyles["glaze-description"], "glaze-drawer-description", props.class]}
    >
      {props.children}
    </BaseDrawerDescription>
  );
}

export function DrawerClose(props: Parameters<typeof BaseDrawerClose>[0] & ButtonStyle) {
  const rest = omit(props, "variant", "tone", "size", "children");
  return (
    <BaseDrawerClose
      {...rest}
      class={[buttonStyles["glaze-button"], "glaze-drawer-close", rest.class]}
      data-variant={props.variant === undefined ? "outline" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "default" : props.size}
    >
      {props.children}
    </BaseDrawerClose>
  );
}

// A Glaze addition with no Bisque part: the row of actions that ends the popup. Put the primary action last.
export function DrawerFooter(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[popupStyles["glaze-footer"], "glaze-drawer-footer", rest.class]}>
      {props.children}
    </div>
  );
}
