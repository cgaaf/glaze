// Generated from src/glaze/command.rx: change that.

import { omit } from "solid-js";
import styles from "./command.module.css";
import {
  CommandRoot as BaseCommandRoot,
  CommandInput as BaseCommandInput,
  CommandList as BaseCommandList,
  CommandPage as BaseCommandPage,
  CommandItem as BaseCommandItem,
  CommandShortcut as BaseCommandShortcut,
  CommandGroup as BaseCommandGroup,
  CommandGroupLabel as BaseCommandGroupLabel,
  CommandSeparator as BaseCommandSeparator,
  CommandEmpty as BaseCommandEmpty,
  CommandStatus as BaseCommandStatus,
} from "bisque-ui/solid/command/command";
import { Icon } from "./icon.tsx";
import { itemStyles } from "./internal/item.tsx";
import { panelStyles } from "./internal/panel.tsx";

// A search over a list of actions: a panel in the page, or a command palette when it is put straight in a DialogPopup
// or a PopoverPopup.
export function CommandRoot(props: Parameters<typeof BaseCommandRoot>[0]) {
  return (
    <BaseCommandRoot
      {...props}
      class={[panelStyles["glaze-panel"], styles["glaze-command-root"], props.class]}
    >
      {props.children}
    </BaseCommandRoot>
  );
}

// The search field, with a magnifier before it. `class` goes on the `<input>`, like everything else.
export function CommandInput(props: Parameters<typeof BaseCommandInput>[0]) {
  return (
    <div class={styles["glaze-command-field"]}>
      <Icon name="search" />
      <BaseCommandInput {...props} class={[styles["glaze-command-input"], props.class]} />
    </div>
  );
}

export function CommandList(props: Parameters<typeof BaseCommandList>[0]) {
  return (
    <BaseCommandList
      {...props}
      class={[itemStyles["glaze-list"], "glaze-command-list", props.class]}
    >
      {props.children}
    </BaseCommandList>
  );
}

export function CommandPage(props: Parameters<typeof BaseCommandPage>[0]) {
  return (
    <BaseCommandPage {...props} class={["glaze-command-page", props.class]}>
      {props.children}
    </BaseCommandPage>
  );
}

export type CommandItemProps = {
  // `destructive` is for a command that deletes or discards something.
  variant?: "default" | "destructive";
} & Parameters<typeof BaseCommandItem>[0];

export function CommandItem(props: CommandItemProps) {
  const rest = omit(props, "variant");
  return (
    <BaseCommandItem
      {...rest}
      class={[
        itemStyles["glaze-item"],
        itemStyles["glaze-item-match"],
        styles["glaze-command-item"],
        rest.class,
      ]}
      data-variant={props.variant === undefined ? "default" : props.variant}
    >
      {rest.children}
    </BaseCommandItem>
  );
}

export function CommandShortcut(props: Parameters<typeof BaseCommandShortcut>[0]) {
  return <BaseCommandShortcut {...props} class={[styles["glaze-command-shortcut"], props.class]} />;
}

export function CommandGroup(props: Parameters<typeof BaseCommandGroup>[0]) {
  return (
    <BaseCommandGroup {...props} class={["glaze-command-group", props.class]}>
      {props.children}
    </BaseCommandGroup>
  );
}

export function CommandGroupLabel(props: Parameters<typeof BaseCommandGroupLabel>[0]) {
  return (
    <BaseCommandGroupLabel
      {...props}
      class={[itemStyles["glaze-group-label"], "glaze-command-group-label", props.class]}
    >
      {props.children}
    </BaseCommandGroupLabel>
  );
}

export function CommandSeparator(props: Parameters<typeof BaseCommandSeparator>[0]) {
  return (
    <BaseCommandSeparator
      {...props}
      class={["glaze-separator", styles["glaze-command-separator"], props.class]}
    />
  );
}

export function CommandEmpty(props: Parameters<typeof BaseCommandEmpty>[0]) {
  return (
    <BaseCommandEmpty
      {...props}
      class={[itemStyles["glaze-list-empty"], "glaze-command-empty", props.class]}
    >
      {props.children}
    </BaseCommandEmpty>
  );
}

export function CommandStatus(props: Parameters<typeof BaseCommandStatus>[0]) {
  return (
    <BaseCommandStatus
      {...props}
      class={[itemStyles["glaze-list-empty"], "glaze-command-status", props.class]}
    >
      {props.children}
    </BaseCommandStatus>
  );
}
