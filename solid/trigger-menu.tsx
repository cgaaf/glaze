// Generated from src/glaze/trigger-menu.rx: change that.

import { omit } from "solid-js";
import styles from "./trigger-menu.module.css";
import {
  TriggerMenuRoot as BaseTriggerMenuRoot,
  TriggerMenuTextarea as BaseTriggerMenuTextarea,
  TriggerMenuInput as BaseTriggerMenuInput,
  TriggerMenuTokenInput as BaseTriggerMenuTokenInput,
  TriggerMenuPopup as BaseTriggerMenuPopup,
  TriggerMenuList as BaseTriggerMenuList,
  TriggerMenuItem as BaseTriggerMenuItem,
  TriggerMenuGroup as BaseTriggerMenuGroup,
  TriggerMenuGroupLabel as BaseTriggerMenuGroupLabel,
  TriggerMenuEmpty as BaseTriggerMenuEmpty,
  TriggerMenuStatus as BaseTriggerMenuStatus,
  TriggerMenuButton as BaseTriggerMenuButton,
} from "bisque-ui/solid/trigger-menu/trigger-menu";
import { buttonStyles, type ButtonStyle } from "./button.tsx";
import { inputStyles } from "./internal/input.tsx";
import { itemStyles } from "./internal/item.tsx";
import { popupStyles } from "./internal/popup.tsx";
import { textareaStyles } from "./textarea.tsx";
import { tokenInputStyles } from "./token-input.tsx";

export function TriggerMenuRoot(props: Parameters<typeof BaseTriggerMenuRoot>[0]) {
  return <BaseTriggerMenuRoot {...props}>{props.children}</BaseTriggerMenuRoot>;
}

export function TriggerMenuTextarea(props: Parameters<typeof BaseTriggerMenuTextarea>[0]) {
  return (
    <BaseTriggerMenuTextarea
      {...props}
      class={[
        inputStyles["glaze-input"],
        textareaStyles["glaze-textarea"],
        "glaze-trigger-menu-textarea",
        props.class,
      ]}
    />
  );
}

export function TriggerMenuInput(props: Parameters<typeof BaseTriggerMenuInput>[0]) {
  return (
    <BaseTriggerMenuInput
      {...props}
      class={[inputStyles["glaze-input"], "glaze-trigger-menu-input", props.class]}
    />
  );
}

export function TriggerMenuTokenInput(props: Parameters<typeof BaseTriggerMenuTokenInput>[0]) {
  return (
    <BaseTriggerMenuTokenInput
      {...props}
      class={[
        inputStyles["glaze-input"],
        textareaStyles["glaze-textarea"],
        tokenInputStyles["glaze-token-input"],
        "glaze-trigger-menu-token-input",
        props.class,
      ]}
    />
  );
}

export function TriggerMenuPopup(props: Parameters<typeof BaseTriggerMenuPopup>[0]) {
  return (
    <BaseTriggerMenuPopup
      {...props}
      sideOffset={props.sideOffset ?? 6}
      class={[
        "glaze-floating",
        itemStyles["glaze-list"],
        popupStyles["glaze-anchored"],
        styles["glaze-trigger-menu-popup"],
        props.class,
      ]}
    >
      {props.children}
    </BaseTriggerMenuPopup>
  );
}

export function TriggerMenuList(props: Parameters<typeof BaseTriggerMenuList>[0]) {
  return (
    <BaseTriggerMenuList {...props} class={[styles["glaze-trigger-menu-list"], props.class]}>
      {props.children}
    </BaseTriggerMenuList>
  );
}

export function TriggerMenuItem(props: Parameters<typeof BaseTriggerMenuItem>[0]) {
  return (
    <BaseTriggerMenuItem
      {...props}
      class={[
        itemStyles["glaze-item"],
        itemStyles["glaze-item-match"],
        "glaze-trigger-menu-item",
        props.class,
      ]}
    >
      {props.children}
    </BaseTriggerMenuItem>
  );
}

export function TriggerMenuGroup(props: Parameters<typeof BaseTriggerMenuGroup>[0]) {
  return (
    <BaseTriggerMenuGroup {...props} class={["glaze-trigger-menu-group", props.class]}>
      {props.children}
    </BaseTriggerMenuGroup>
  );
}

export function TriggerMenuGroupLabel(props: Parameters<typeof BaseTriggerMenuGroupLabel>[0]) {
  return (
    <BaseTriggerMenuGroupLabel
      {...props}
      class={[itemStyles["glaze-group-label"], "glaze-trigger-menu-group-label", props.class]}
    >
      {props.children}
    </BaseTriggerMenuGroupLabel>
  );
}

export function TriggerMenuEmpty(props: Parameters<typeof BaseTriggerMenuEmpty>[0]) {
  return (
    <BaseTriggerMenuEmpty
      {...props}
      class={[itemStyles["glaze-list-empty"], "glaze-trigger-menu-empty", props.class]}
    >
      {props.children}
    </BaseTriggerMenuEmpty>
  );
}

// For screen readers only: the eye has the popup.
export function TriggerMenuStatus(props: Parameters<typeof BaseTriggerMenuStatus>[0]) {
  return (
    <BaseTriggerMenuStatus
      {...props}
      class={["glaze-sr-only", "glaze-trigger-menu-status", props.class]}
    >
      {props.children}
    </BaseTriggerMenuStatus>
  );
}

export function TriggerMenuButton(
  props: Parameters<typeof BaseTriggerMenuButton>[0] & ButtonStyle,
) {
  const rest = omit(props, "variant", "tone", "size", "children");
  return (
    <BaseTriggerMenuButton
      {...rest}
      class={[buttonStyles["glaze-button"], "glaze-trigger-menu-button", rest.class]}
      data-variant={props.variant === undefined ? "ghost" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "sm" : props.size}
    >
      {props.children}
    </BaseTriggerMenuButton>
  );
}
