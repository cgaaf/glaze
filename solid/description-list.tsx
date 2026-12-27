// Generated from src/glaze/description-list.rx: change that.

import { createMemo, omit } from "solid-js";
import styles from "./description-list.module.css";
import { type DivProps, type DlProps, type DtProps, type DdProps } from "bisque-ui/solid/types";
import { panelStyles } from "./internal/panel.tsx";

// No aliases for <dl>, <dt> and <dd> in Bisque's types.rx.
export type DescriptionListProps = {
  // `card` draws the list as one panel. `plain` leaves it on what is behind.
  variant?: "card" | "plain";
} & DlProps;

export type DescriptionTermProps = DtProps;

export type DescriptionDetailsProps = DdProps;

// What a record says, a line for each: a `<dl>` with each label beside its value, or above it where the list is narrow.
export function DescriptionListRoot(props: DescriptionListProps) {
  const variant = createMemo(() => (props.variant === undefined ? "card" : props.variant));
  const rest = omit(props, "variant", "children");
  return (
    <dl
      {...rest}
      class={[
        variant() === "card" ? panelStyles["glaze-panel"] : undefined,
        styles["glaze-description-list-root"],
        rest.class,
      ]}
      data-variant={variant()}
    >
      {props.children}
    </dl>
  );
}

// One label and its value.
export function DescriptionListItem(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-description-list-item"], rest.class]}>
      {props.children}
    </div>
  );
}

export function DescriptionListTerm(props: DescriptionTermProps) {
  const rest = omit(props, "children");
  return (
    <dt {...rest} class={[styles["glaze-description-list-term"], rest.class]}>
      {props.children}
    </dt>
  );
}

export function DescriptionListDetails(props: DescriptionDetailsProps) {
  const rest = omit(props, "children");
  return (
    <dd {...rest} class={[styles["glaze-description-list-details"], rest.class]}>
      {props.children}
    </dd>
  );
}
