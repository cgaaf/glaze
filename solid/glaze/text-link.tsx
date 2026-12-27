import { omit } from "solid-js";
import styles from "./text-link.module.css";
import { type AnchorProps } from "../bisque/types.tsx";

// A link on its own or in a sentence, in the theme's primary color.
export function TextLink(props: AnchorProps) {
  const rest = omit(props, "children");
  return (
    <a {...rest} class={[styles["glaze-text-link"], rest.class]}>
      {props.children}
    </a>
  );
}
