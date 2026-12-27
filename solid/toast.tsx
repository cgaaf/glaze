// Generated from src/glaze/toast.rx: change that.

import { omit } from "solid-js";
import styles from "./toast.module.css";
import {
  ToastProvider as BaseToastProvider,
  ToastViewport as BaseToastViewport,
  ToastRoot as BaseToastRoot,
  ToastContent as BaseToastContent,
  ToastTitle as BaseToastTitle,
  ToastDescription as BaseToastDescription,
  ToastAction as BaseToastAction,
  ToastClose as BaseToastClose,
} from "bisque-ui/solid/toast/toast";
import { buttonStyles, type ButtonStyle } from "./button.tsx";
import { iconButtonStyles } from "./internal/icon-button.tsx";
import { popupStyles } from "./internal/popup.tsx";

export function ToastProvider(props: Parameters<typeof BaseToastProvider>[0]) {
  return <BaseToastProvider {...props}>{props.children}</BaseToastProvider>;
}

export function ToastViewport(props: Parameters<typeof BaseToastViewport>[0]) {
  return (
    <BaseToastViewport {...props} class={[styles["glaze-toast-viewport"], props.class]}>
      {props.children}
    </BaseToastViewport>
  );
}

export function ToastRoot(props: Parameters<typeof BaseToastRoot>[0]) {
  return (
    <BaseToastRoot {...props} class={["glaze-floating", styles["glaze-toast-root"], props.class]}>
      {props.children}
    </BaseToastRoot>
  );
}

export function ToastContent(props: Parameters<typeof BaseToastContent>[0]) {
  return (
    <BaseToastContent {...props} class={[styles["glaze-toast-content"], props.class]}>
      {props.children}
    </BaseToastContent>
  );
}

export function ToastTitle(props: Parameters<typeof BaseToastTitle>[0]) {
  return (
    <BaseToastTitle
      {...props}
      class={[popupStyles["glaze-title"], "glaze-toast-title", props.class]}
    >
      {props.children}
    </BaseToastTitle>
  );
}

export function ToastDescription(props: Parameters<typeof BaseToastDescription>[0]) {
  return (
    <BaseToastDescription
      {...props}
      class={[popupStyles["glaze-description"], styles["glaze-toast-description"], props.class]}
    >
      {props.children}
    </BaseToastDescription>
  );
}

export function ToastAction(props: Parameters<typeof BaseToastAction>[0] & ButtonStyle) {
  const rest = omit(props, "variant", "tone", "size", "children");
  return (
    <BaseToastAction
      {...rest}
      class={[buttonStyles["glaze-button"], "glaze-toast-action", rest.class]}
      data-variant={props.variant === undefined ? "outline" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "default" : props.size}
    >
      {props.children}
    </BaseToastAction>
  );
}

export function ToastClose(props: Parameters<typeof BaseToastClose>[0]) {
  return (
    <BaseToastClose
      {...props}
      class={[
        "glaze-glyph",
        iconButtonStyles["glaze-icon-button"],
        iconButtonStyles["glaze-icon-button-label"],
        "glaze-toast-close",
        props.class,
      ]}
    >
      {props.children}
    </BaseToastClose>
  );
}
