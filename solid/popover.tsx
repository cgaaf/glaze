// Generated from src/glaze/popover.rx: change that.

import { omit } from "solid-js";
import styles from "./popover.module.css";
import {
  PopoverRoot as BasePopoverRoot,
  PopoverTrigger as BasePopoverTrigger,
  PopoverTriggerGroup as BasePopoverTriggerGroup,
  PopoverPopup as BasePopoverPopup,
  PopoverTitle as BasePopoverTitle,
  PopoverDescription as BasePopoverDescription,
  PopoverClose as BasePopoverClose,
  PopoverArrow as BasePopoverArrow,
} from "bisque-ui/solid/popover/popover";
import { type DivProps } from "bisque-ui/solid/types";
import { buttonStyles, type ButtonStyle } from "./button.tsx";
import { popupStyles } from "./internal/popup.tsx";

export function PopoverRoot(props: Parameters<typeof BasePopoverRoot>[0]) {
  return <BasePopoverRoot {...props}>{props.children}</BasePopoverRoot>;
}

export function PopoverTrigger(props: Parameters<typeof BasePopoverTrigger>[0] & ButtonStyle) {
  const rest = omit(props, "variant", "tone", "size", "children");
  return (
    <BasePopoverTrigger
      {...rest}
      class={[buttonStyles["glaze-button"], "glaze-popover-trigger", rest.class]}
      data-variant={props.variant === undefined ? "outline" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "default" : props.size}
    >
      {props.children}
    </BasePopoverTrigger>
  );
}

// One popover for many plain elements, each with `{...popoverGroupTrigger(value)}` of ../bisque/popover/popover.rx.
export function PopoverTriggerGroup(props: Parameters<typeof BasePopoverTriggerGroup>[0]) {
  return (
    <BasePopoverTriggerGroup {...props} class={["glaze-popover-trigger-group", props.class]}>
      {props.children}
    </BasePopoverTriggerGroup>
  );
}

export function PopoverPopup(props: Parameters<typeof BasePopoverPopup>[0]) {
  return (
    <BasePopoverPopup
      {...props}
      class={[
        "glaze-floating",
        popupStyles["glaze-popup"],
        popupStyles["glaze-anchored"],
        styles["glaze-popover-popup"],
        props.class,
      ]}
    >
      {props.children}
    </BasePopoverPopup>
  );
}

export function PopoverTitle(props: Parameters<typeof BasePopoverTitle>[0]) {
  return (
    <BasePopoverTitle
      {...props}
      class={[popupStyles["glaze-title"], "glaze-popover-title", props.class]}
    >
      {props.children}
    </BasePopoverTitle>
  );
}

export function PopoverDescription(props: Parameters<typeof BasePopoverDescription>[0]) {
  return (
    <BasePopoverDescription
      {...props}
      class={[popupStyles["glaze-description"], "glaze-popover-description", props.class]}
    >
      {props.children}
    </BasePopoverDescription>
  );
}

export function PopoverClose(props: Parameters<typeof BasePopoverClose>[0] & ButtonStyle) {
  const rest = omit(props, "variant", "tone", "size", "children");
  return (
    <BasePopoverClose
      {...rest}
      class={[buttonStyles["glaze-button"], "glaze-popover-close", rest.class]}
      data-variant={props.variant === undefined ? "outline" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "default" : props.size}
    >
      {props.children}
    </BasePopoverClose>
  );
}

export function PopoverArrow(props: Parameters<typeof BasePopoverArrow>[0]) {
  return (
    <BasePopoverArrow
      {...props}
      class={[popupStyles["glaze-arrow"], "glaze-popover-arrow", props.class]}
    >
      {props.children}
    </BasePopoverArrow>
  );
}

// A Glaze addition with no Bisque part: the row of actions that ends the popup. Put the primary action last.
export function PopoverFooter(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[popupStyles["glaze-footer"], "glaze-popover-footer", rest.class]}>
      {props.children}
    </div>
  );
}
