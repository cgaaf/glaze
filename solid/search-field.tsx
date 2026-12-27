// Generated from src/glaze/search-field.rx: change that.

import { omit } from "solid-js";
import styles from "./search-field.module.css";
import { Input } from "./input.tsx";
import { Icon } from "./icon.tsx";

export type SearchFieldProps = Parameters<typeof Input>[0];

// A search box: a native `<input type="search">`, a FieldRoot's control like Input, with a magnifier inside its
// start. `class` and `style` go on the box; everything else goes on the input. Name it with a FieldLabel or `aria-label`.
export function SearchField(props: SearchFieldProps) {
  const rest = omit(props, "class", "style");
  return (
    <span class={[styles["glaze-search-field"], props.class]} style={props.style}>
      <Input type="search" autocomplete="off" {...rest} />
      <span class={styles["glaze-search-field-icon"]}>
        <Icon name="search" />
      </span>
    </span>
  );
}
