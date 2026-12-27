// Generated from src/glaze/toolbar.rx: change that.

import styles from "./toolbar.module.css";
import {
  ToolbarRoot as BaseToolbarRoot,
  ToolbarButton as BaseToolbarButton,
  ToolbarLink as BaseToolbarLink,
  ToolbarInput as BaseToolbarInput,
  ToolbarGroup as BaseToolbarGroup,
  ToolbarSeparator as BaseToolbarSeparator,
} from "bisque-ui/solid/toolbar/toolbar";
import { barStyles } from "./internal/bar.tsx";
import { buttonStyles } from "./button.tsx";
import { inputStyles } from "./internal/input.tsx";

export function ToolbarRoot(props: Parameters<typeof BaseToolbarRoot>[0]) {
  return (
    <BaseToolbarRoot
      {...props}
      class={[
        barStyles["glaze-bar"],
        barStyles["glaze-bar-frame"],
        styles["glaze-toolbar-root"],
        props.class,
      ]}
    >
      {props.children}
    </BaseToolbarRoot>
  );
}

export function ToolbarButton(props: Parameters<typeof BaseToolbarButton>[0]) {
  return (
    <BaseToolbarButton
      {...props}
      class={[buttonStyles["glaze-button"], "glaze-toolbar-button", props.class]}
    >
      {props.children}
    </BaseToolbarButton>
  );
}

export function ToolbarLink(props: Parameters<typeof BaseToolbarLink>[0]) {
  return (
    <BaseToolbarLink
      {...props}
      class={[buttonStyles["glaze-button"], "glaze-toolbar-link", props.class]}
    >
      {props.children}
    </BaseToolbarLink>
  );
}

export function ToolbarInput(props: Parameters<typeof BaseToolbarInput>[0]) {
  return (
    <BaseToolbarInput
      {...props}
      class={[inputStyles["glaze-input"], "glaze-toolbar-input", props.class]}
    />
  );
}

export function ToolbarGroup(props: Parameters<typeof BaseToolbarGroup>[0]) {
  return (
    <BaseToolbarGroup
      {...props}
      class={[barStyles["glaze-bar"], "glaze-toolbar-group", props.class]}
    >
      {props.children}
    </BaseToolbarGroup>
  );
}

export function ToolbarSeparator(props: Parameters<typeof BaseToolbarSeparator>[0]) {
  return (
    <BaseToolbarSeparator
      {...props}
      class={["glaze-separator", "glaze-toolbar-separator", props.class]}
    />
  );
}
