// Generated from src/glaze/page-header.rx: change that.

import { omit } from "solid-js";
import styles from "./page-header.module.css";
import { type DivProps, type HeadingProps, type ParagraphProps } from "bisque-ui/solid/types";

// The top of a page: its title and a line about it, with what can be done to the whole page at the end of the row.
export function PageHeaderRoot(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-page-header-root"], rest.class]}>
      {props.children}
    </div>
  );
}

// The page's `<h1>`, with a Badge of its state beside the words. It can sit in a BreadcrumbPage.
export function PageHeaderTitle(props: HeadingProps) {
  const rest = omit(props, "children");
  return (
    <h1 {...rest} class={[styles["glaze-page-header-title"], rest.class]}>
      {props.children}
    </h1>
  );
}

export function PageHeaderDescription(props: ParagraphProps) {
  const rest = omit(props, "children");
  return (
    <p {...rest} class={[styles["glaze-page-header-description"], rest.class]}>
      {props.children}
    </p>
  );
}

// The page's actions. On a narrow page they go under the title.
export function PageHeaderActions(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-page-header-actions"], rest.class]}>
      {props.children}
    </div>
  );
}
