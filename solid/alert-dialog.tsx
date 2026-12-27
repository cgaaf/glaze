// Generated from src/glaze/alert-dialog.rx: change that.

import { omit } from "solid-js";
import styles from "./alert-dialog.module.css";
import {
  AlertDialogRoot as BaseAlertDialogRoot,
  AlertDialogTrigger as BaseAlertDialogTrigger,
  AlertDialogPopup as BaseAlertDialogPopup,
  AlertDialogTitle as BaseAlertDialogTitle,
  AlertDialogDescription as BaseAlertDialogDescription,
  AlertDialogClose as BaseAlertDialogClose,
} from "bisque-ui/solid/alert-dialog/alert-dialog";
import { type DivProps } from "bisque-ui/solid/types";
import { buttonStyles, type ButtonStyle } from "./button.tsx";
import { modalStyles } from "./internal/modal.tsx";
import { popupStyles } from "./internal/popup.tsx";

export function AlertDialogRoot(props: Parameters<typeof BaseAlertDialogRoot>[0]) {
  return <BaseAlertDialogRoot {...props}>{props.children}</BaseAlertDialogRoot>;
}

export function AlertDialogTrigger(
  props: Parameters<typeof BaseAlertDialogTrigger>[0] & ButtonStyle,
) {
  const rest = omit(props, "variant", "tone", "size", "children");
  return (
    <BaseAlertDialogTrigger
      {...rest}
      class={[buttonStyles["glaze-button"], "glaze-alert-dialog-trigger", rest.class]}
      data-variant={props.variant === undefined ? "outline" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "default" : props.size}
    >
      {props.children}
    </BaseAlertDialogTrigger>
  );
}

export function AlertDialogPopup(props: Parameters<typeof BaseAlertDialogPopup>[0]) {
  return (
    <BaseAlertDialogPopup
      {...props}
      class={[
        "glaze-floating",
        popupStyles["glaze-popup"],
        modalStyles["glaze-modal"],
        modalStyles["glaze-modal-backdrop"],
        styles["glaze-alert-dialog-popup"],
        props.class,
      ]}
    >
      {props.children}
    </BaseAlertDialogPopup>
  );
}

export function AlertDialogTitle(props: Parameters<typeof BaseAlertDialogTitle>[0]) {
  return (
    <BaseAlertDialogTitle
      {...props}
      class={[popupStyles["glaze-title"], "glaze-alert-dialog-title", props.class]}
    >
      {props.children}
    </BaseAlertDialogTitle>
  );
}

export function AlertDialogDescription(props: Parameters<typeof BaseAlertDialogDescription>[0]) {
  return (
    <BaseAlertDialogDescription
      {...props}
      class={[popupStyles["glaze-description"], "glaze-alert-dialog-description", props.class]}
    >
      {props.children}
    </BaseAlertDialogDescription>
  );
}

export function AlertDialogClose(props: Parameters<typeof BaseAlertDialogClose>[0] & ButtonStyle) {
  const rest = omit(props, "variant", "tone", "size", "children");
  return (
    <BaseAlertDialogClose
      {...rest}
      class={[buttonStyles["glaze-button"], "glaze-alert-dialog-close", rest.class]}
      data-variant={props.variant === undefined ? "outline" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "default" : props.size}
    >
      {props.children}
    </BaseAlertDialogClose>
  );
}

// A Glaze addition with no Bisque part: the row of actions that ends the popup. Put the primary action last.
export function AlertDialogFooter(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[popupStyles["glaze-footer"], "glaze-alert-dialog-footer", rest.class]}>
      {props.children}
    </div>
  );
}
