// Generated from src/glaze/card.rx: change that.

import { createMemo, omit } from "solid-js";
import styles from "./card.module.css";
import { type DivProps, type HeadingProps, type ParagraphProps } from "bisque-ui/solid/types";
import { panelStyles } from "./internal/panel.tsx";

export type CardRootProps = {
  // `sm` has less room inside.
  size?: "default" | "sm";
} & DivProps;

// A panel that holds one thing. A card never holds another card. What goes edge to edge (a picture, a table, a
// list of rows) sits directly in it; the rest goes in CardContent, which keeps the card's padding.
export function CardRoot(props: CardRootProps) {
  const rest = omit(props, "size", "children");
  return (
    <div
      {...rest}
      class={[panelStyles["glaze-panel"], styles["glaze-card-root"], rest.class]}
      data-size={props.size === undefined ? "default" : props.size}
    >
      {props.children}
    </div>
  );
}

// The title and its description, with a CardAction at the end of the row.
export function CardHeader(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-card-header"], rest.class]}>
      {props.children}
    </div>
  );
}

export type CardTitleProps = {
  // Its place in the page's outline.
  level?: 2 | 3 | 4 | 5 | 6;
} & HeadingProps;

export function CardTitle(props: CardTitleProps) {
  const level = createMemo(() => (props.level === undefined ? 3 : props.level));
  const rest = omit(props, "level", "children");
  return (
    <h3
      {...rest}
      class={[styles["glaze-card-title"], rest.class]}
      aria-level={level() === 3 ? undefined : level()}
    >
      {props.children}
    </h3>
  );
}

export function CardDescription(props: ParagraphProps) {
  const rest = omit(props, "children");
  return (
    <p {...rest} class={[styles["glaze-card-description"], rest.class]}>
      {props.children}
    </p>
  );
}

export function CardAction(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-card-action"], rest.class]}>
      {props.children}
    </div>
  );
}

export function CardContent(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-card-content"], rest.class]}>
      {props.children}
    </div>
  );
}

// The card's actions. Put the primary one last.
export function CardFooter(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-card-footer"], rest.class]}>
      {props.children}
    </div>
  );
}
