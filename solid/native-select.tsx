// Generated from src/glaze/native-select.rx: change that.

import { omit } from "solid-js";
import styles from "./native-select.module.css";
import { NativeSelect as BaseNativeSelect } from "bisque-ui/solid/native-select/native-select";
import { inputStyles } from "./internal/input.tsx";
import { Icon } from "./icon.tsx";

export type NativeSelectProps = {
  // `sm` fits a table row or a toolbar, and is no wider than its words.
  size?: "default" | "sm";
} & Omit<Parameters<typeof BaseNativeSelect>[0], "size">;

// The browser's own select, for the app's `<option>`s: a FieldRoot's control, with the platform's list, keyboard and
// typeahead. `class` and `style` go on the box; everything else goes on the `<select>`.
export function NativeSelect(props: NativeSelectProps) {
  const rest = omit(props, "size", "class", "style", "children");
  return (
    <span
      class={[styles["glaze-native-select"], props.class]}
      style={props.style}
      data-size={props.size === undefined ? "default" : props.size}
    >
      <BaseNativeSelect
        {...rest}
        class={[inputStyles["glaze-input"], styles["glaze-native-select-control"]]}
      >
        {props.children}
      </BaseNativeSelect>
      <span class={styles["glaze-native-select-icon"]}>
        <Icon name="chevron-down" />
      </span>
    </span>
  );
}
