// Generated from src/glaze/dialog.rx: change that.

import { omit } from "solid-js";
import styles from "./dialog.module.css";
import {
  DialogRoot as BaseDialogRoot,
  DialogTrigger as BaseDialogTrigger,
  DialogPopup as BaseDialogPopup,
  DialogTitle as BaseDialogTitle,
  DialogDescription as BaseDialogDescription,
  DialogClose as BaseDialogClose,
} from "bisque-ui/solid/dialog/dialog";
import { type DivProps } from "bisque-ui/solid/types";
import { buttonStyles, type ButtonStyle } from "./button.tsx";
import { modalStyles } from "./internal/modal.tsx";
import { popupStyles } from "./internal/popup.tsx";

export function DialogRoot(props: Parameters<typeof BaseDialogRoot>[0]) {
  return <BaseDialogRoot {...props}>{props.children}</BaseDialogRoot>;
}

export function DialogTrigger(props: Parameters<typeof BaseDialogTrigger>[0] & ButtonStyle) {
  const rest = omit(props, "variant", "tone", "size", "children");
  return (
    <BaseDialogTrigger
      {...rest}
      class={[buttonStyles["glaze-button"], "glaze-dialog-trigger", rest.class]}
      data-variant={props.variant === undefined ? "outline" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "default" : props.size}
    >
      {props.children}
    </BaseDialogTrigger>
  );
}

export function DialogPopup(props: Parameters<typeof BaseDialogPopup>[0]) {
  return (
    <BaseDialogPopup
      {...props}
      class={[
        "glaze-floating",
        popupStyles["glaze-popup"],
        modalStyles["glaze-modal"],
        modalStyles["glaze-modal-backdrop"],
        styles["glaze-dialog-popup"],
        props.class,
      ]}
    >
      {props.children}
    </BaseDialogPopup>
  );
}

export function DialogTitle(props: Parameters<typeof BaseDialogTitle>[0]) {
  return (
    <BaseDialogTitle
      {...props}
      class={[popupStyles["glaze-title"], "glaze-dialog-title", props.class]}
    >
      {props.children}
    </BaseDialogTitle>
  );
}

export function DialogDescription(props: Parameters<typeof BaseDialogDescription>[0]) {
  return (
    <BaseDialogDescription
      {...props}
      class={[popupStyles["glaze-description"], "glaze-dialog-description", props.class]}
    >
      {props.children}
    </BaseDialogDescription>
  );
}

export function DialogClose(props: Parameters<typeof BaseDialogClose>[0] & ButtonStyle) {
  const rest = omit(props, "variant", "tone", "size", "children");
  return (
    <BaseDialogClose
      {...rest}
      class={[buttonStyles["glaze-button"], "glaze-dialog-close", rest.class]}
      data-variant={props.variant === undefined ? "outline" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "default" : props.size}
    >
      {props.children}
    </BaseDialogClose>
  );
}

// A Glaze addition with no Bisque part: the row of actions that ends the popup. Put the primary action last.
export function DialogFooter(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[popupStyles["glaze-footer"], "glaze-dialog-footer", rest.class]}>
      {props.children}
    </div>
  );
}
