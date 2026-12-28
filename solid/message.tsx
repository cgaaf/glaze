// Generated from src/glaze/message.rx: change that.

import { createMemo, omit } from "solid-js";
import styles from "./message.module.css";
import { type DivProps } from "bisque-ui/solid/types";

export type MessageRootProps = {
  // Who wrote it. What a `user` wrote is a bubble at the end of the line; an `assistant` writes on the page itself.
  from: "user" | "assistant";
  // The writer's name for a screen reader, which can't see the side it is on. Default: "You" or "Assistant".
  label?: string;
} & DivProps;

// One message of a conversation: MessageContent, whatever else it holds, and a MessageFooter.
export function MessageRoot(props: MessageRootProps) {
  const writer = createMemo(() => props.from);
  const rest = omit(props, "from", "label", "children");
  return (
    <div
      role="article"
      aria-label={props.label ?? (writer() === "user" ? "You" : "Assistant")}
      {...rest}
      class={[styles["glaze-message-root"], rest.class]}
      data-from={writer()}
    >
      {props.children}
    </div>
  );
}

// The words. Write paragraphs, lists, `<strong>` and `<code>` in it. Next to it in the MessageRoot goes what a reply has besides
// words: rows, a table, a picture.
export function MessageContent(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-message-content"], rest.class]}>
      {props.children}
    </div>
  );
}

// One quiet line under a message: its actions, or that it was stopped.
export function MessageFooter(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-message-footer"], rest.class]}>
      {props.children}
    </div>
  );
}
