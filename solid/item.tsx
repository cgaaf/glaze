// Generated from src/glaze/item.rx: change that.

import { createMemo, omit } from "solid-js";
import styles from "./item.module.css";
import {
  type AnchorProps,
  type ButtonProps,
  type DivProps,
  type ListProps,
  type ListItemProps,
  type SpanProps,
} from "bisque-ui/solid/types";
import { panelStyles } from "./internal/panel.tsx";
import { Icon } from "./icon.tsx";

export type ItemGroupProps = {
  // `card` draws the rows as one panel. `plain` leaves them on what is behind, such as inside a CardRoot.
  variant?: "card" | "plain";
} & ListProps;

// Rows of things: people, tasks, files. It is a `<ul>`, with a hairline between rows.
export function ItemGroup(props: ItemGroupProps) {
  const variant = createMemo(() => (props.variant === undefined ? "card" : props.variant));
  const rest = omit(props, "variant", "children");
  return (
    <ul
      role="list"
      {...rest}
      class={[
        variant() === "card" ? panelStyles["glaze-panel"] : undefined,
        styles["glaze-item-group"],
        rest.class,
      ]}
      data-variant={variant()}
    >
      {props.children}
    </ul>
  );
}

// One row: ItemMedia, ItemContent, then ItemActions or an ItemChevron.
export function ItemRoot(props: ListItemProps) {
  const rest = omit(props, "children");
  return (
    <li {...rest} class={[styles["glaze-item-root"], rest.class]}>
      {props.children}
    </li>
  );
}

// A portrait or a symbol at the start of the row.
export function ItemMedia(props: SpanProps) {
  const rest = omit(props, "children");
  return (
    <span {...rest} class={[styles["glaze-item-media"], rest.class]}>
      {props.children}
    </span>
  );
}

export function ItemContent(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-item-content"], rest.class]}>
      {props.children}
    </div>
  );
}

export function ItemTitle(props: SpanProps) {
  const rest = omit(props, "children");
  return (
    <span {...rest} class={[styles["glaze-item-title"], rest.class]}>
      {props.children}
    </span>
  );
}

// One quiet line under the title: when, where, a level.
export function ItemDescription(props: SpanProps) {
  const rest = omit(props, "children");
  return (
    <span {...rest} class={[styles["glaze-item-description"], rest.class]}>
      {props.children}
    </span>
  );
}

// Makes the whole row open a page. Put it in the ItemTitle, around the words that name the row: they are what a
// screen reader says, and ItemActions stay their own controls above it.
export function ItemLink(props: AnchorProps) {
  const rest = omit(props, "children");
  return (
    <a {...rest} class={[styles["glaze-item-link"], rest.class]}>
      {props.children}
    </a>
  );
}

// Makes the whole row a button, for a row that does something here: answers a question, asks for more, opens a dialog. It goes
// in the ItemTitle like an ItemLink. With `aria-pressed` the row can be chosen and shows it.
export function ItemButton(props: ButtonProps) {
  const rest = omit(props, "children");
  return (
    <button type="button" {...rest} class={[styles["glaze-item-button"], rest.class]}>
      {props.children}
    </button>
  );
}

// Controls of the row's own. In a row with an ItemLink or an ItemButton they are above it, so pressing one doesn't press the row.
export function ItemActions(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-item-actions"], rest.class]}>
      {props.children}
    </div>
  );
}

// The mark at the end of a row that opens a page.
export function ItemChevron(props: SpanProps) {
  const rest = omit(props, "children");
  return (
    <span aria-hidden="true" {...rest} class={[styles["glaze-item-chevron"], rest.class]}>
      <Icon name="chevron-right" />
    </span>
  );
}
