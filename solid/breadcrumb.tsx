// Generated from src/glaze/breadcrumb.rx: change that.

import { omit } from "solid-js";
import styles from "./breadcrumb.module.css";
import {
  type AnchorProps,
  type ListItemProps,
  type NavProps,
  type SpanProps,
} from "bisque-ui/solid/types";

export type BreadcrumbRootProps = {
  // `heading` sets the trail at the size of a page's title, for a page opened from a list: put a PageHeaderTitle
  // in its BreadcrumbPage and the trail is both the title and the way back.
  size?: "default" | "heading";
} & NavProps;

// Where this page is, and the way back up: a `<nav>` around an ordered list. Name each trail with `aria-label` when
// a page has more than one.
export function BreadcrumbRoot(props: BreadcrumbRootProps) {
  const rest = omit(props, "size", "children");
  return (
    <nav
      aria-label="Breadcrumb"
      {...rest}
      class={[styles["glaze-breadcrumb-root"], rest.class]}
      data-size={props.size === undefined ? "default" : props.size}
    >
      <ol class={styles["glaze-breadcrumb-list"]} role="list">
        {props.children}
      </ol>
    </nav>
  );
}

// One step. The mark before every step but the first is `--breadcrumb-separator`, and is not read out.
export function BreadcrumbItem(props: ListItemProps) {
  const rest = omit(props, "children");
  return (
    <li {...rest} class={[styles["glaze-breadcrumb-item"], rest.class]}>
      {props.children}
    </li>
  );
}

export function BreadcrumbLink(props: AnchorProps) {
  const rest = omit(props, "children");
  return (
    <a {...rest} class={[styles["glaze-breadcrumb-link"], rest.class]}>
      {props.children}
    </a>
  );
}

// The page itself: not a link, and marked as the current one.
export function BreadcrumbPage(props: SpanProps) {
  const rest = omit(props, "children");
  return (
    <span aria-current="page" {...rest} class={[styles["glaze-breadcrumb-page"], rest.class]}>
      {props.children}
    </span>
  );
}
