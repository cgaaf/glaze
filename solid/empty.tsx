// Generated from src/glaze/empty.rx: change that.

import { omit } from "solid-js";
import styles from "./empty.module.css";
import { type DivProps, type ParagraphProps } from "bisque-ui/solid/types";

// Says that there is nothing to show, and how to change that. Tell an empty list from a search with no matches.
export function EmptyRoot(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-empty-root"], rest.class]}>
      {props.children}
    </div>
  );
}

// A symbol on a quiet tile, or a picture of your own.
export function EmptyMedia(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-empty-media"], rest.class]}>
      {props.children}
    </div>
  );
}

export function EmptyTitle(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-empty-title"], rest.class]}>
      {props.children}
    </div>
  );
}

export function EmptyDescription(props: ParagraphProps) {
  const rest = omit(props, "children");
  return (
    <p {...rest} class={[styles["glaze-empty-description"], rest.class]}>
      {props.children}
    </p>
  );
}

export function EmptyActions(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-empty-actions"], rest.class]}>
      {props.children}
    </div>
  );
}
