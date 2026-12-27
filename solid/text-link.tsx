// Generated from src/glaze/text-link.rx: change that.

import { omit } from "solid-js";
import styles from "./text-link.module.css";
import { type AnchorProps } from "bisque-ui/solid/types";

// A link on its own or in a sentence, in the theme's primary color.
export function TextLink(props: AnchorProps) {
  const rest = omit(props, "children");
  return (
    <a {...rest} class={[styles["glaze-text-link"], rest.class]}>
      {props.children}
    </a>
  );
}
