// Generated from src/glaze/input-group.rx: change that.

import { omit } from "solid-js";
import styles from "./input-group.module.css";
import { type DivProps } from "bisque-ui/solid/types";

// Keep the input full width: Bisque anchors the popup to its border box.
export function InputGroup(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-input-group"], rest.class]}>
      {props.children}
    </div>
  );
}
